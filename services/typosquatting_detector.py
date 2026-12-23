"""
PhishGuard AI - Typosquatting & Look-Alike Domain Detector
Centralized, explainable detection using Levenshtein/Damerau-Levenshtein edit distance,
character/number substitution normalization, insertion/deletion/transposition checks,
repeated-character collapsing, hyphen manipulation, and subdomain impersonation.

Legitimate domains are loaded from the single source of truth:
    data/legitimate_domains.json
"""

import json
import os
import re
from typing import Dict, Any, List, Tuple
from urllib.parse import urlparse
import tldextract

DATA_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "data",
    "legitimate_domains.json"
)

# Common visual / leetspeak substitutions used in deceptive look-alike domains
SINGLE_CHAR_SUBS = {
    "0": "o",
    "1": "l",  # also checked against 'i'
    "3": "e",
    "4": "a",
    "5": "s",
    "6": "g",
    "7": "t",
    "8": "b",
    "@": "a",
    "$": "s",
}

MULTI_CHAR_SUBS = {
    "rn": "m",
    "vv": "w",
    "cl": "d",
    "ii": "u",
}

# Cache loaded brand database
_BRAND_CACHE: Dict[str, List[str]] = {}


def load_legitimate_domains() -> Dict[str, List[str]]:
    """Loads legitimate brand -> official domain mappings from data/legitimate_domains.json."""
    global _BRAND_CACHE
    if _BRAND_CACHE:
        return _BRAND_CACHE

    try:
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            if isinstance(data, dict):
                _BRAND_CACHE = {
                    str(k).lower(): [str(d).lower() for d in v]
                    for k, v in data.items()
                    if isinstance(v, list) and v
                }
                return _BRAND_CACHE
    except Exception:
        pass

    # Safe minimal fallback if configuration file is temporarily missing
    return {
        "paypal": ["paypal.com"],
        "amazon": ["amazon.com"],
        "google": ["google.com"],
        "microsoft": ["microsoft.com"],
        "apple": ["apple.com"],
    }


def _normalize_substitutions(text: str) -> str:
    """Replaces multi-char and single-char leetspeak/digit look-alikes."""
    out = text.lower()
    for seq, target in MULTI_CHAR_SUBS.items():
        out = out.replace(seq, target)
    for ch, target in SINGLE_CHAR_SUBS.items():
        out = out.replace(ch, target)
    return out


def _collapse_repeats(text: str) -> str:
    """Collapses consecutive repeated characters (e.g., 'gooogle' -> 'gogle')."""
    return re.sub(r"(.)\1+", r"\1", text)


def levenshtein_distance(s1: str, s2: str) -> int:
    """Computes standard Levenshtein edit distance."""
    if len(s1) < len(s2):
        return levenshtein_distance(s2, s1)
    if not s2:
        return len(s1)

    prev = list(range(len(s2) + 1))
    for i, c1 in enumerate(s1):
        curr = [i + 1]
        for j, c2 in enumerate(s2):
            curr.append(min(
                prev[j + 1] + 1,
                curr[j] + 1,
                prev[j] + (0 if c1 == c2 else 1)
            ))
        prev = curr
    return prev[-1]


def damerau_levenshtein_distance(s1: str, s2: str) -> int:
    """Computes optimal string alignment distance (includes adjacent transpositions)."""
    len1, len2 = len(s1), len(s2)
    dp = [[0] * (len2 + 1) for _ in range(len1 + 1)]
    for i in range(len1 + 1):
        dp[i][0] = i
    for j in range(len2 + 1):
        dp[0][j] = j

    for i in range(1, len1 + 1):
        for j in range(1, len2 + 1):
            cost = 0 if s1[i - 1] == s2[j - 1] else 1
            dp[i][j] = min(
                dp[i - 1][j] + 1,        # deletion
                dp[i][j - 1] + 1,        # insertion
                dp[i - 1][j - 1] + cost  # substitution
            )
            if (
                i > 1 and j > 1
                and s1[i - 1] == s2[j - 2]
                and s1[i - 2] == s2[j - 1]
            ):
                dp[i][j] = min(dp[i][j], dp[i - 2][j - 2] + 1)  # transposition
    return dp[len1][len2]


def _similarity_percent(s1: str, s2: str) -> int:
    """Returns similarity percentage (0-100) based on Damerau-Levenshtein distance."""
    if not s1 and not s2:
        return 100
    max_len = max(len(s1), len(s2))
    if max_len == 0:
        return 100
    dist = damerau_levenshtein_distance(s1, s2)
    return max(0, min(100, int(round((1.0 - dist / max_len) * 100))))


def _find_substitution_details(entered: str, target: str) -> List[Tuple[str, str]]:
    """Finds specific single-character substitutions when lengths match."""
    diffs = []
    if len(entered) == len(target):
        for ec, tc in zip(entered, target):
            if ec != tc:
                diffs.append((tc, ec))
    return diffs


def _classify_attack(domain_label: str, target_label: str) -> Tuple[str, str, int]:
    """
    Compares domain_label against a legitimate target_label.
    Returns (attack_type, reason, similarity_score).
    """
    norm_domain = _normalize_substitutions(domain_label)
    dehyphen = domain_label.replace("-", "")
    norm_dehyphen = _normalize_substitutions(dehyphen)
    # Also test '1' -> 'i' alternate mapping for words like 'micros1ft' or 'tw1tter'
    alt_domain = domain_label.replace("1", "i")

    # Exact hyphen manipulation (e.g., pay-pal.com)
    if "-" in domain_label and dehyphen == target_label:
        return (
            "Hyphen manipulation",
            f'Potential hyphen insertion: "{domain_label}" mirrors "{target_label}" with added hyphens.',
            95
        )

    # Number / character substitution (e.g., paypa1 -> paypal, amaz0n -> amazon)
    if len(domain_label) == len(target_label):
        diffs = _find_substitution_details(domain_label, target_label)
        if diffs:
            if norm_domain == target_label or alt_domain == target_label:
                desc = ", ".join(f'"{t}" → "{e}"' for t, e in diffs)
                has_digit = any(e.isdigit() for _, e in diffs)
                attack = "Number substitution" if has_digit else "Character substitution"
                # High visual similarity for leetspeak/digit look-alikes
                sim = max(92, _similarity_percent(domain_label, target_label))
                return (
                    attack,
                    f"Potential {attack.lower()}: {desc}",
                    min(99, sim)
                )
            # Check transposition (exactly 2 adjacent swapped chars)
            if len(diffs) == 2:
                i_list = [i for i, (a, b) in enumerate(zip(domain_label, target_label)) if a != b]
                if (
                    len(i_list) == 2
                    and i_list[1] == i_list[0] + 1
                    and domain_label[i_list[0]] == target_label[i_list[1]]
                    and domain_label[i_list[1]] == target_label[i_list[0]]
                ):
                    pair_t = target_label[i_list[0]:i_list[1] + 1]
                    pair_e = domain_label[i_list[0]:i_list[1] + 1]
                    return (
                        "Character transposition",
                        f'Potential character transposition: "{pair_t}" swapped to "{pair_e}".',
                        max(88, _similarity_percent(domain_label, target_label))
                    )
            if len(diffs) == 1:
                tc, ec = diffs[0]
                return (
                    "Character substitution",
                    f'Potential character substitution: "{tc}" → "{ec}"',
                    _similarity_percent(domain_label, target_label)
                )

    # Repeated characters (e.g., gooogle -> google, amazzon -> amazon)
    if (
        len(domain_label) > len(target_label)
        and _collapse_repeats(domain_label) == _collapse_repeats(target_label)
    ):
        extra = len(domain_label) - len(target_label)
        return (
            "Repeated characters",
            f'Potential repeated-character trick: "{domain_label}" duplicates {extra} character(s) of "{target_label}".',
            max(86, _similarity_percent(domain_label, target_label))
        )

    # Extra character / insertion (e.g., googlex, paypall)
    if len(domain_label) == len(target_label) + 1 and levenshtein_distance(domain_label, target_label) == 1:
        return (
            "Character insertion",
            f'Potential character insertion: "{domain_label}" adds an extra character to "{target_label}".',
            _similarity_percent(domain_label, target_label)
        )

    # Missing character / deletion (e.g., gogle, paypl)
    if len(domain_label) == len(target_label) - 1 and levenshtein_distance(domain_label, target_label) == 1:
        return (
            "Character deletion",
            f'Potential missing character: "{domain_label}" omits a character from "{target_label}".',
            _similarity_percent(domain_label, target_label)
        )

    # Multi-char visual substitution (e.g., paypa1 vs rn->m like arnazon -> amazon)
    if norm_domain == target_label and domain_label != target_label:
        return (
            "Look-alike domain",
            f'Potential look-alike substitution: "{domain_label}" visually resembles "{target_label}".',
            93
        )

    # Hyphenated brand combined with extra lure tokens (e.g., paypal-login, amazon-verify)
    if "-" in domain_label and len(target_label) >= 4:
        tokens = [tok for tok in domain_label.split("-") if tok]
        if any(
            tok == target_label
            or _normalize_substitutions(tok) == target_label
            or (len(tok) >= 5 and damerau_levenshtein_distance(tok, target_label) == 1)
            for tok in tokens
        ):
            return (
                "Hyphen manipulation",
                f'Potential brand imitation using hyphenated domain "{domain_label}" resembling "{target_label}".',
                84
            )

    # General close edit distance (for brands >= 5 chars to minimize false positives)
    if len(target_label) >= 5:
        dist = damerau_levenshtein_distance(norm_dehyphen, target_label)
        sim = _similarity_percent(norm_dehyphen, target_label)
        if dist == 1 and domain_label != target_label:
            return (
                "Look-alike domain",
                f'Domain "{domain_label}" is 1 edit away from legitimate brand "{target_label}".',
                sim
            )
        if dist == 2 and len(target_label) >= 7 and sim >= 75:
            return (
                "Look-alike domain",
                f'Domain "{domain_label}" closely resembles legitimate brand "{target_label}" ({sim}% similarity).',
                sim
            )

    return ("", "", 0)


def _is_official_domain(registered_domain: str, full_host: str, official_domains: List[str]) -> bool:
    """Checks if the domain genuinely belongs to one of the brand's official domains."""
    reg = registered_domain.lower().strip(".")
    host = full_host.lower().strip(".")
    for off in official_domains:
        off_l = off.lower().strip(".")
        if reg == off_l or host == off_l or host.endswith("." + off_l):
            return True
    return False


def detect_typosquatting(url: str) -> Dict[str, Any]:
    """
    Passive, explainable typosquatting detector.

    Returns:
        {
            "detected": bool,
            "entered_domain": str,
            "possible_legitimate_domain": str | None,
            "target_brand": str | None,
            "similarity_score": int (0-100),
            "attack_type": str | None,
            "reason": str,
            "confidence": "None" | "Low" | "Medium" | "High"
        }
    """
    default_result = {
        "detected": False,
        "entered_domain": "",
        "possible_legitimate_domain": None,
        "target_brand": None,
        "similarity_score": 0,
        "attack_type": None,
        "reason": "No strong typosquatting pattern detected.",
        "confidence": "None",
    }

    if not url or not isinstance(url, str):
        return default_result

    candidate = url.strip()
    if not re.match(r"^https?://", candidate, re.IGNORECASE):
        candidate = "http://" + candidate

    try:
        parsed = urlparse(candidate)
        raw_host = (parsed.netloc or "").split("@")[-1].split(":")[0].lower().strip(".")
        extracted = tldextract.extract(candidate)
    except Exception:
        return default_result

    domain_label = (extracted.domain or "").lower()
    suffix = (extracted.suffix or "").lower()
    subdomain = (extracted.subdomain or "").lower()

    if not domain_label or not suffix:
        default_result["entered_domain"] = raw_host
        return default_result

    registered_domain = f"{domain_label}.{suffix}"
    full_host = f"{subdomain}.{registered_domain}".strip(".") if subdomain else registered_domain
    default_result["entered_domain"] = registered_domain

    # Ignore bare IP addresses
    if re.match(r"^\d{1,3}(\.\d{1,3}){3}$", raw_host):
        return default_result

    brands = load_legitimate_domains()

    # Fast pass: if the host IS genuinely an official domain for any brand, never flag it
    for _brand, official_domains in brands.items():
        if _is_official_domain(registered_domain, full_host, official_domains):
            return default_result

    best_match = None

    for brand, official_domains in brands.items():
        for official in official_domains:
            off_ext = tldextract.extract(f"http://{official}")
            off_label = (off_ext.domain or brand).lower()
            off_suffix = (off_ext.suffix or "com").lower()

            # 1. Exact label mismatch on a different TLD (e.g., paypal.top vs paypal.com)
            if domain_label == off_label and suffix != off_suffix:
                match = {
                    "detected": True,
                    "entered_domain": registered_domain,
                    "possible_legitimate_domain": official,
                    "target_brand": brand.capitalize(),
                    "similarity_score": 90,
                    "attack_type": "Look-alike domain",
                    "reason": f'Uses brand name "{off_label}" with a different domain extension (.{suffix} instead of .{off_suffix}).',
                    "confidence": "High",
                }
                if not best_match or match["similarity_score"] > best_match["similarity_score"]:
                    best_match = match
                continue

            # 2. Direct typosquatting checks on the registered domain label
            attack_type, reason, sim = _classify_attack(domain_label, off_label)
            if attack_type and sim >= 75:
                confidence = "High" if sim >= 88 else "Medium"
                match = {
                    "detected": True,
                    "entered_domain": registered_domain,
                    "possible_legitimate_domain": official,
                    "target_brand": brand.capitalize(),
                    "similarity_score": sim,
                    "attack_type": attack_type,
                    "reason": reason,
                    "confidence": confidence,
                }
                if not best_match or match["similarity_score"] > best_match["similarity_score"]:
                    best_match = match

            # 3. Suspicious subdomain impersonation (e.g., paypal.verify.example.xyz)
            if subdomain and len(off_label) >= 4:
                sub_tokens = [t for t in re.split(r"[.\-]", subdomain) if t]
                for tok in sub_tokens:
                    norm_tok = _normalize_substitutions(tok)
                    if tok == off_label or norm_tok == off_label:
                        match = {
                            "detected": True,
                            "entered_domain": full_host,
                            "possible_legitimate_domain": official,
                            "target_brand": brand.capitalize(),
                            "similarity_score": 88,
                            "attack_type": "Look-alike domain",
                            "reason": f'Potential brand impersonation: "{off_label}" appears inside a subdomain of unrelated root domain "{registered_domain}".',
                            "confidence": "High",
                        }
                        if not best_match or match["similarity_score"] > best_match["similarity_score"]:
                            best_match = match
                        break

    return best_match if best_match else default_result
