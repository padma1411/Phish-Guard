"""
PhishGuard AI - All Indian Languages Translation & Registry Service
Supports English + all 22 Scheduled Languages of India (8th Schedule of the Constitution).
Provides disk-cached batch translation via Gemini API with Google Translate fallback.
"""

import os
import json
import threading
import requests
from dotenv import load_dotenv

load_dotenv()

# Complete registry: English + all 22 Scheduled Indian Languages
SUPPORTED_LANGUAGES = {
    "en":  {"name": "English",             "native": "English",             "rtl": False, "gt_code": "en"},
    "hi":  {"name": "Hindi",               "native": "हिन्दी",               "rtl": False, "gt_code": "hi"},
    "te":  {"name": "Telugu",              "native": "తెలుగు",              "rtl": False, "gt_code": "te"},
    "ta":  {"name": "Tamil",               "native": "தமிழ்",               "rtl": False, "gt_code": "ta"},
    "bn":  {"name": "Bengali",             "native": "বাংলা",               "rtl": False, "gt_code": "bn"},
    "mr":  {"name": "Marathi",             "native": "मराठी",               "rtl": False, "gt_code": "mr"},
    "gu":  {"name": "Gujarati",            "native": "ગુજરાતી",              "rtl": False, "gt_code": "gu"},
    "kn":  {"name": "Kannada",             "native": "ಕನ್ನಡ",               "rtl": False, "gt_code": "kn"},
    "ml":  {"name": "Malayalam",           "native": "മലയാളം",              "rtl": False, "gt_code": "ml"},
    "pa":  {"name": "Punjabi",             "native": "ਪੰਜਾਬੀ",               "rtl": False, "gt_code": "pa"},
    "or":  {"name": "Odia",                "native": "ଓଡ଼ିଆ",                "rtl": False, "gt_code": "or"},
    "as":  {"name": "Assamese",            "native": "অসমীয়া",              "rtl": False, "gt_code": "as"},
    "ur":  {"name": "Urdu",                "native": "اردو",                "rtl": True,  "gt_code": "ur"},
    "sa":  {"name": "Sanskrit",            "native": "संस्कृतम्",            "rtl": False, "gt_code": "sa"},
    "ne":  {"name": "Nepali",              "native": "नेपाली",               "rtl": False, "gt_code": "ne"},
    "kok": {"name": "Konkani",             "native": "कोंकणी",               "rtl": False, "gt_code": "gom"},
    "mai": {"name": "Maithili",            "native": "मैथिली",               "rtl": False, "gt_code": "mai"},
    "doi": {"name": "Dogri",               "native": "डोगरी",               "rtl": False, "gt_code": "doi"},
    "brx": {"name": "Bodo",                "native": "बर'",                 "rtl": False, "gt_code": "hi"},
    "ks":  {"name": "Kashmiri",            "native": "کٲشُر",               "rtl": True,  "gt_code": "ur"},
    "mni": {"name": "Manipuri (Meitei)",   "native": "মৈতৈলোন্",             "rtl": False, "gt_code": "mni-Mtei"},
    "sat": {"name": "Santali",             "native": "ᱥᱟᱱᱛᱟᱲᱤ",             "rtl": False, "gt_code": "sat"},
    "sd":  {"name": "Sindhi",              "native": "سنڌي",                "rtl": True,  "gt_code": "sd"},
}

CACHE_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "database",
    "i18n_cache.json"
)
_cache_lock = threading.Lock()


def normalize_lang(lang: str) -> str:
    """Normalizes a language code against SUPPORTED_LANGUAGES (defaults to 'en')."""
    code = (lang or "en").strip().lower()
    return code if code in SUPPORTED_LANGUAGES else "en"


def get_lang_meta(lang: str) -> dict:
    code = normalize_lang(lang)
    return SUPPORTED_LANGUAGES[code]


def _load_cache() -> dict:
    if not os.path.exists(CACHE_PATH):
        return {}
    try:
        with open(CACHE_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def _save_cache(cache: dict) -> None:
    try:
        os.makedirs(os.path.dirname(CACHE_PATH), exist_ok=True)
        with open(CACHE_PATH, "w", encoding="utf-8") as f:
            json.dump(cache, f, ensure_ascii=False, indent=2)
    except Exception:
        pass


def _translate_via_gemini(items: dict, lang_code: str) -> dict:
    """Translates a dict of {key: english_text} via Gemini API in chunks."""
    api_key = os.getenv("GENAI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        return {}

    meta = SUPPORTED_LANGUAGES[lang_code]
    target_label = f"{meta['name']} ({meta['native']})"
    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"

    translated = {}
    entries = list(items.items())
    chunk_size = 70

    for i in range(0, len(entries), chunk_size):
        chunk = dict(entries[i : i + chunk_size])
        prompt = (
            f"Translate the JSON values below from English into {target_label}.\n"
            "Rules:\n"
            "- Return ONLY a valid JSON object with the exact same keys.\n"
            "- Keep HTML tags (like <strong>...</strong>), emojis, URLs, numbers, and brand names ('PhishGuard AI', 'Firebase', 'Google', 'HTTPS', 'URL', 'QR', 'OTP', 'ML', 'AI') intact.\n"
            "- Use natural, clear wording suitable for a cybersecurity web app.\n\n"
            f"{json.dumps(chunk, ensure_ascii=False)}"
        )
        try:
            resp = requests.post(
                endpoint,
                headers={"Content-Type": "application/json"},
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"temperature": 0.1, "maxOutputTokens": 4096},
                },
                timeout=15,
            )
            if resp.status_code != 200:
                continue
            raw = resp.json()["candidates"][0]["content"]["parts"][0]["text"].strip()
            if "```json" in raw:
                raw = raw.split("```json")[1].split("```")[0].strip()
            elif "```" in raw:
                raw = raw.split("```")[1].split("```")[0].strip()
            parsed = json.loads(raw)
            if isinstance(parsed, dict):
                for k, v in parsed.items():
                    if k in chunk and isinstance(v, str) and v.strip():
                        translated[k] = v.strip()
        except Exception:
            continue

    return translated


def _translate_text_via_google(text: str, gt_code: str) -> str:
    """Fallback single-string translation via Google Translate public endpoint."""
    try:
        resp = requests.get(
            "https://translate.googleapis.com/translate_a/single",
            params={"client": "gtx", "sl": "en", "tl": gt_code, "dt": "t", "q": text},
            timeout=6,
        )
        if resp.status_code == 200:
            data = resp.json()
            if data and isinstance(data[0], list):
                joined = "".join(part[0] for part in data[0] if part and part[0])
                if joined.strip():
                    return joined.strip()
    except Exception:
        pass
    return ""


def _translate_via_google_batch(items: dict, lang_code: str) -> dict:
    """Translates missing keys using joined delimiter batches via Google Translate."""
    meta = SUPPORTED_LANGUAGES[lang_code]
    gt_code = meta.get("gt_code") or lang_code
    translated = {}

    entries = list(items.items())
    chunk_size = 25
    sep = "\n|||PGSEP|||\n"

    for i in range(0, len(entries), chunk_size):
        chunk = entries[i : i + chunk_size]
        keys = [k for k, _ in chunk]
        values = [str(v) for _, v in chunk]
        joined = sep.join(values)

        res = _translate_text_via_google(joined, gt_code)
        if not res:
            continue
        parts = [p.strip() for p in res.split("|||PGSEP|||")]
        if len(parts) == len(keys):
            for k, val in zip(keys, parts):
                if val:
                    translated[k] = val
        else:
            # Fallback individually only for mismatched chunk
            for k, orig in chunk:
                single = _translate_text_via_google(str(orig), gt_code)
                if single:
                    translated[k] = single

    return translated


def translate_batch(strings: dict, target_lang: str) -> dict:
    """
    Translates a dictionary of UI strings into target_lang with persistent disk caching.
    Returns {translations, language, source, cached_count, total_count}.
    """
    lang_code = normalize_lang(target_lang)
    if lang_code == "en" or not isinstance(strings, dict):
        return {
            "translations": strings if isinstance(strings, dict) else {},
            "language": lang_code,
            "source": "native",
            "cached_count": len(strings) if isinstance(strings, dict) else 0,
            "total_count": len(strings) if isinstance(strings, dict) else 0,
        }

    with _cache_lock:
        cache = _load_cache()
        lang_cache = cache.get(lang_code, {})

    result = {}
    missing = {}
    for k, v in strings.items():
        if not isinstance(k, str) or not isinstance(v, str):
            continue
        if k in lang_cache and lang_cache[k]:
            result[k] = lang_cache[k]
        else:
            missing[k] = v

    cached_count = len(result)
    source = "cache" if not missing else "fallback"

    if missing:
        newly_translated = _translate_via_gemini(missing, lang_code)
        if newly_translated:
            source = "gemini"

        still_missing = {k: v for k, v in missing.items() if k not in newly_translated}
        if still_missing:
            gt_translated = _translate_via_google_batch(still_missing, lang_code)
            if gt_translated:
                source = "gemini+google" if newly_translated else "google"
                newly_translated.update(gt_translated)

        if newly_translated:
            with _cache_lock:
                cache = _load_cache()
                cache.setdefault(lang_code, {}).update(newly_translated)
                _save_cache(cache)
            result.update(newly_translated)

        # Fill any untranslated entries with English source so UI never shows blank text
        for k, v in missing.items():
            if k not in result:
                result[k] = v

    return {
        "translations": result,
        "language": lang_code,
        "source": source,
        "cached_count": cached_count,
        "total_count": len(strings),
    }


def translate_text(text: str, target_lang: str) -> str:
    """Translates a single message string into target_lang (best-effort)."""
    lang_code = normalize_lang(target_lang)
    if lang_code == "en" or not text:
        return text

    res = _translate_via_gemini({"t": text}, lang_code)
    if res.get("t"):
        return res["t"]

    gt_code = SUPPORTED_LANGUAGES[lang_code].get("gt_code") or lang_code
    translated = _translate_text_via_google(text, gt_code)
    return translated or text
