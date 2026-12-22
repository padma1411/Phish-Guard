"""
PhishGuard AI - Brand Impersonation & Lookalike Domain Engine
Identifies deceptive typosquatting, character substitution (leetspeak),
and illegitimate brand name embedding in domains and subdomains.
"""

import re
import tldextract

# High-value targets commonly impersonated in phishing campaigns
PROTECTED_BRANDS = {
    "paypal": ["paypal.com"],
    "apple": ["apple.com", "icloud.com"],
    "microsoft": ["microsoft.com", "live.com", "office.com", "outlook.com"],
    "google": ["google.com", "gmail.com", "drive.google.com"],
    "amazon": ["amazon.com", "aws.amazon.com"],
    "netflix": ["netflix.com"],
    "facebook": ["facebook.com", "meta.com"],
    "instagram": ["instagram.com"],
    "chase": ["chase.com"],
    "bankofamerica": ["bankofamerica.com"],
    "wellsfargo": ["wellsfargo.com"],
    "binance": ["binance.com"],
    "coinbase": ["coinbase.com"],
    "dhl": ["dhl.com"],
    "fedex": ["fedex.com"],
    "dropbox": ["dropbox.com"],
    "usps": ["usps.com"]
}

LEETSPEAK_MAP = {
    "0": "o",
    "1": "l",
    "3": "e",
    "4": "a",
    "5": "s",
    "8": "b",
    "@": "a",
    "vv": "w"
}


def normalize_leetspeak(text: str) -> str:
    """Normalize common character substitutions in deceptive domains."""
    res = text.lower()
    for leet, char in LEETSPEAK_MAP.items():
        res = res.replace(leet, char)
    return res


def levenshtein_distance(s1: str, s2: str) -> int:
    """Computes minimum edit distance between two strings."""
    if len(s1) < len(s2):
        return levenshtein_distance(s2, s1)
    if len(s2) == 0:
        return len(s1)

    previous_row = range(len(s2) + 1)
    for i, c1 in enumerate(s1):
        current_row = [i + 1]
        for j, c2 in enumerate(s2):
            insertions = previous_row[j + 1] + 1
            deletions = current_row[j] + 1
            substitutions = previous_row[j] + (c1 != c2)
            current_row.append(min(insertions, deletions, substitutions))
        previous_row = current_row

    return previous_row[-1]


def detect_brand_impersonation(url: str) -> dict:
    """
    Analyzes URL host for potential brand impersonation signals.
    Returns:
    {
        "is_impersonation": bool,
        "target_brand": str or None,
        "confidence": "Low" | "Medium" | "High",
        "evidence": str or None,
        "official_domain": str or None
    }
    """
    extracted = tldextract.extract(url)
    registered_domain = f"{extracted.domain}.{extracted.suffix}".lower()
    domain_name = extracted.domain.lower()
    subdomain = extracted.subdomain.lower()
    full_host = f"{subdomain}.{registered_domain}".strip(".")

    normalized_domain = normalize_leetspeak(domain_name)
    normalized_subdomain = normalize_leetspeak(subdomain)

    # Check each protected brand
    for brand, official_domains in PROTECTED_BRANDS.items():
        # Check if the domain is already an official domain
        is_official = any(registered_domain == off or registered_domain.endswith("." + off) for off in official_domains)
        if is_official:
            continue

        # 1. Exact brand in subdomain (e.g., paypal.com.account-verify.xyz)
        if brand in normalized_subdomain:
            return {
                "is_impersonation": True,
                "target_brand": brand.capitalize(),
                "confidence": "High",
                "evidence": f"Brand name '{brand}' embedded in subdomain on an unverified root domain ({registered_domain}).",
                "official_domain": official_domains[0]
            }

        # 2. Brand token combined with hyphen in registered domain (e.g., paypal-security-update.com)
        if brand in normalized_domain:
            return {
                "is_impersonation": True,
                "target_brand": brand.capitalize(),
                "confidence": "High",
                "evidence": f"Brand name '{brand}' merged with suspicious keywords in domain name ({domain_name}).",
                "official_domain": official_domains[0]
            }

        # 3. Typosquatting / Character Substitution (e.g. paypa1.com, micros0ft.com)
        if 1 <= len(domain_name) <= len(brand) + 2:
            dist = levenshtein_distance(domain_name, brand)
            if dist == 1 and domain_name != brand:
                return {
                    "is_impersonation": True,
                    "target_brand": brand.capitalize(),
                    "confidence": "High",
                    "evidence": f"Typosquatting variant of '{brand}' (single character substitution: {domain_name}).",
                    "official_domain": official_domains[0]
                }

    return {
        "is_impersonation": False,
        "target_brand": None,
        "confidence": "None",
        "evidence": "No unauthorized brand impersonation detected in domain structure.",
        "official_domain": None
    }


if __name__ == "__main__":
    test_urls = [
        "https://www.paypal.com/myaccount",
        "http://paypal.verify-account.top/login",
        "http://paypa1-update.com/auth",
        "https://appleid-support-portal.net",
        "https://google.com/search"
    ]
    for u in test_urls:
        print(f"URL: {u} -> {detect_brand_impersonation(u)}")

