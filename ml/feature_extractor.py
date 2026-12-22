"""
PhishGuard AI - Feature Extraction Engine
Safely extracts lexical, structural, and behavioral features from URLs
without making active dangerous connections.
"""

import re
from urllib.parse import urlparse, parse_qs
import ipaddress
import tldextract

# Known URL shorteners often leveraged in phishing campaigns
SHORTENING_SERVICES = {
    "bit.ly", "tinyurl.com", "goo.gl", "ow.ly", "is.gd", "buff.ly",
    "adf.ly", "bit.do", "mcaf.ee", "su.pr", "t.co", "cutt.ly", "tiny.cc",
    "shorturl.at", "rb.gy", "rebrand.ly", "s.id", "bl.ink"
}

# Suspicious keywords frequently observed in phishing URLs
SUSPICIOUS_KEYWORDS = [
    "login", "verify", "verification", "account", "update", "banking",
    "secure", "security", "ebay", "paypal", "signin", "sign-in", "password",
    "credential", "confirm", "wallet", "crypto", "auth", "support",
    "webscr", "cmd", "billing", "service", "appleid", "netflix", "recover"
]

FEATURE_COLUMNS = [
    "url_length",
    "num_dots",
    "num_hyphens",
    "num_underscores",
    "num_slashes",
    "num_questionmarks",
    "num_equals",
    "num_at",
    "num_ampersands",
    "num_percent",
    "num_digits",
    "digit_ratio",
    "num_subdirectories",
    "num_subdomains",
    "has_https",
    "has_ip",
    "has_at_symbol",
    "is_shortened",
    "suspicious_keyword_count",
    "domain_length",
    "path_length",
    "query_length"
]


def normalize_url(url: str) -> str:
    """Normalize input URL and ensure valid scheme."""
    if not url:
        return ""
    url = url.strip()
    if not re.match(r"^[a-zA-Z]+://", url):
        # Default to https if no scheme provided
        url = "https://" + url
    return url


def is_ip_address(hostname: str) -> bool:
    """Check if the hostname is an IPv4 or IPv6 address."""
    if not hostname:
        return False
    # Strip port if present
    host = hostname.split(":")[0].strip("[]")
    try:
        ipaddress.ip_address(host)
        return True
    except ValueError:
        return False


def extract_features(url: str) -> dict:
    """
    Extract numerical feature dictionary for ML model input.
    Returns a dict with keys matching FEATURE_COLUMNS.
    """
    clean_url = normalize_url(url)
    parsed = urlparse(clean_url)
    
    # Extract domain info using tldextract
    extracted_domain = tldextract.extract(clean_url)
    domain_full = f"{extracted_domain.domain}.{extracted_domain.suffix}" if extracted_domain.suffix else extracted_domain.domain
    subdomain = extracted_domain.subdomain
    hostname = parsed.netloc.lower()

    # Calculate basic character counts
    url_length = len(clean_url)
    num_dots = clean_url.count(".")
    num_hyphens = clean_url.count("-")
    num_underscores = clean_url.count("_")
    num_slashes = clean_url.count("/")
    num_questionmarks = clean_url.count("?")
    num_equals = clean_url.count("=")
    num_at = clean_url.count("@")
    num_ampersands = clean_url.count("&")
    num_percent = clean_url.count("%")

    # Digits and ratios
    num_digits = sum(1 for c in clean_url if c.isdigit())
    digit_ratio = round(num_digits / max(url_length, 1), 4)

    # Subdirectories and path depth
    path = parsed.path
    path_segments = [seg for seg in path.split("/") if seg]
    num_subdirectories = len(path_segments)

    # Subdomains
    subdomain_parts = [part for part in subdomain.split(".") if part]
    num_subdomains = len(subdomain_parts)

    # HTTPS check
    has_https = 1 if parsed.scheme.lower() == "https" else 0

    # IP address check
    has_ip = 1 if is_ip_address(hostname) else 0

    # @ symbol presence (used in phishing to spoof URLs)
    has_at_symbol = 1 if "@" in clean_url else 0

    # Shortening service detection
    is_shortened = 1 if (domain_full.lower() in SHORTENING_SERVICES or hostname in SHORTENING_SERVICES) else 0

    # Suspicious keywords
    url_lower = clean_url.lower()
    suspicious_keyword_count = sum(1 for kw in SUSPICIOUS_KEYWORDS if kw in url_lower)

    # Component lengths
    domain_length = len(hostname)
    path_length = len(path)
    query_length = len(parsed.query)

    features = {
        "url_length": url_length,
        "num_dots": num_dots,
        "num_hyphens": num_hyphens,
        "num_underscores": num_underscores,
        "num_slashes": num_slashes,
        "num_questionmarks": num_questionmarks,
        "num_equals": num_equals,
        "num_at": num_at,
        "num_ampersands": num_ampersands,
        "num_percent": num_percent,
        "num_digits": num_digits,
        "digit_ratio": digit_ratio,
        "num_subdirectories": num_subdirectories,
        "num_subdomains": num_subdomains,
        "has_https": has_https,
        "has_ip": has_ip,
        "has_at_symbol": has_at_symbol,
        "is_shortened": is_shortened,
        "suspicious_keyword_count": suspicious_keyword_count,
        "domain_length": domain_length,
        "path_length": path_length,
        "query_length": query_length
    }

    return features


def extract_security_indicators(url: str, features: dict) -> list:
    """
    Produce structured, human-readable security indicators
    showing both safe and suspicious signals detected in the URL.
    """
    indicators = []

    # HTTPS check
    if features.get("has_https") == 1:
        indicators.append({
            "name": "HTTPS Encryption",
            "status": "safe",
            "description": "Uses standard TLS/SSL encryption protocol."
        })
    else:
        indicators.append({
            "name": "Insecure Protocol (HTTP)",
            "status": "danger",
            "description": "Unencrypted communication; data can be intercepted in transit."
        })

    # IP Host check
    if features.get("has_ip") == 1:
        indicators.append({
            "name": "Direct IP Address Host",
            "status": "danger",
            "description": "Host uses a raw numerical IP instead of a registered domain name."
        })
    else:
        indicators.append({
            "name": "Standard Domain Host",
            "status": "safe",
            "description": "Uses registered DNS domain resolution."
        })

    # @ Symbol check
    if features.get("has_at_symbol") == 1:
        indicators.append({
            "name": "@ Symbol Redirection",
            "status": "danger",
            "description": "Contains an '@' symbol which can conceal the true destination server."
        })

    # URL Shortener check
    if features.get("is_shortened") == 1:
        indicators.append({
            "name": "URL Shortener Cloaking",
            "status": "warning",
            "description": "Domain matches known link shortening services that mask final targets."
        })

    # Subdomain depth
    subdomains = features.get("num_subdomains", 0)
    if subdomains >= 3:
        indicators.append({
            "name": "Excessive Subdomains",
            "status": "warning",
            "description": f"URL contains {subdomains} subdomains, a common phishing spoofing tactic."
        })
    else:
        indicators.append({
            "name": "Normal Domain Hierarchy",
            "status": "safe",
            "description": "Domain structure complies with standard web conventions."
        })

    # Suspicious keywords
    kw_count = features.get("suspicious_keyword_count", 0)
    if kw_count >= 2:
        indicators.append({
            "name": "Multiple Credential/Auth Keywords",
            "status": "danger",
            "description": f"Found {kw_count} authentication/security keywords in the URL path."
        })
    elif kw_count == 1:
        indicators.append({
            "name": "Single Sensitive Keyword",
            "status": "warning",
            "description": "Contains a sensitive keyword (e.g. login, verify, secure)."
        })
    else:
        indicators.append({
            "name": "No Deceptive Keywords",
            "status": "safe",
            "description": "No typical credential-harvesting tokens detected in URL string."
        })

    # URL Length
    url_len = features.get("url_length", 0)
    if url_len > 75:
        indicators.append({
            "name": "Abnormal URL Length",
            "status": "warning",
            "description": f"Length of {url_len} characters exceeds typical benign URL lengths."
        })
    else:
        indicators.append({
            "name": "Standard URL Length",
            "status": "safe",
            "description": f"URL length ({url_len} chars) is within normal distribution."
        })

    return indicators

