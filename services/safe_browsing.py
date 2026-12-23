"""
PhishGuard AI - Safe Browsing Recommendation Engine
Generates dynamic, practical, defensive cybersecurity advice tailored to the
actual scan result, risk level, and observed technical indicators.

Never claims that external actions (blocking accounts, contacting banks,
changing passwords) have been performed automatically.
"""

from typing import Dict, Any, List

DOWNLOAD_TOKENS = (".exe", ".zip", ".rar", ".apk", ".msi", ".dmg", ".scr", ".bat", ".ps1", "download")
CREDENTIAL_TOKENS = ("login", "signin", "sign-in", "log-in", "password", "passwd", "verify", "account", "auth", "otp", "credential")
FINANCIAL_TOKENS = ("bank", "card", "cvv", "billing", "payment", "pay", "paypal", "wallet", "crypto", "binance", "coinbase", "upi", "invoice", "refund")


def generate_safe_browsing_recommendations(
    url: str,
    classification: str,
    risk_score: int,
    features: Dict[str, Any] = None,
    typosquatting: Dict[str, Any] = None,
    redirect_intel: Dict[str, Any] = None,
    threat_intel: Dict[str, Any] = None,
    indicators: List[str] = None,
) -> Dict[str, Any]:
    """
    Produces risk-level-based and indicator-driven Safe Browsing guidance.

    Returns:
        {
            "level": "low" | "suspicious" | "high",
            "headline": str,
            "summary": str,
            "recommendations": list[dict]  # {"title": str, "detail": str, "priority": str}
        }
    """
    features = features or {}
    typosquatting = typosquatting or {}
    redirect_intel = redirect_intel or {}
    threat_intel = threat_intel or {}
    indicators = indicators or []
    url_lower = (url or "").lower()
    score = int(risk_score or 0)
    cls_lower = (classification or "").lower()

    if cls_lower == "phishing" or score >= 71:
        level = "high"
        headline = "High Risk Website"
        summary = "Strong phishing or high-risk indicators were observed. Avoid interacting with this website."
        items: List[Dict[str, str]] = [
            {"title": "Do not enter usernames or passwords", "detail": "Never submit login credentials on this website.", "priority": "high"},
            {"title": "Do not enter OTPs, card details, or banking information", "detail": "Protect one-time passcodes and financial secrets.", "priority": "high"},
            {"title": "Close the suspicious website", "detail": "Leave the tab immediately without clicking buttons or popups.", "priority": "high"},
            {"title": "Do not download files from the website", "detail": "Avoid opening or installing any files offered on this page.", "priority": "high"},
            {"title": "Change exposed passwords immediately", "detail": "If you already submitted credentials, update them on the official service website right away.", "priority": "high"},
            {"title": "Enable Multi-Factor Authentication (MFA)", "detail": "Add an extra layer of protection to affected accounts.", "priority": "medium"},
            {"title": "Monitor affected accounts", "detail": "Watch for unfamiliar logins, alerts, or transactions.", "priority": "medium"},
            {"title": "Report the suspicious website", "detail": "Report it through your browser's safe browsing tool, email provider, or official cybercrime portal.", "priority": "medium"},
        ]
    elif cls_lower == "suspicious" or score >= 31:
        level = "suspicious"
        headline = "This website shows suspicious indicators."
        summary = "Proceed with caution and independently verify the destination before trusting it."
        items = [
            {"title": "Verify the website domain carefully", "detail": "Check every character in the address bar for spelling tricks or unexpected extensions.", "priority": "high"},
            {"title": "Avoid entering passwords or financial information", "detail": "Wait until authenticity is confirmed through an independent channel.", "priority": "high"},
            {"title": "Do not download unknown files", "detail": "Avoid installing apps, documents, or executables from unverified pages.", "priority": "medium"},
            {"title": "Visit the official website directly", "detail": "Open a new tab and use your saved bookmark or type the known official address.", "priority": "medium"},
            {"title": "Do not share OTPs or authentication codes", "detail": "One-time codes should never be entered on unverified websites.", "priority": "high"},
        ]
    else:
        level = "low"
        headline = "No strong phishing indicators detected."
        summary = "The URL structure looks standard, though no automated check can guarantee 100% safety."
        items = [
            {"title": "Verify the domain before entering sensitive information", "detail": "Confirm the root domain matches the organization you expect.", "priority": "low"},
            {"title": "Keep your browser and security software updated", "detail": "Updates patch known browser vulnerabilities and phishing protections.", "priority": "low"},
            {"title": "Never share passwords or OTPs", "detail": "Only enter credentials after verifying the website address yourself.", "priority": "low"},
            {"title": "Continue to check the domain carefully", "detail": "Even legitimate websites can occasionally be compromised or spoofed.", "priority": "low"},
        ]

    # Dynamic indicator-specific additions (deduplicated by title keyword)
    existing_titles = " ".join(i["title"].lower() for i in items)

    # 1. Typosquatting detected
    if typosquatting.get("detected"):
        legit = typosquatting.get("possible_legitimate_domain") or "the official domain"
        if "official domain" not in existing_titles:
            items.insert(0, {
                "title": f"Verify the official domain ({legit})",
                "detail": f'This link resembles "{legit}" ({typosquatting.get("similarity_score", 0)}% similarity). Navigate to the genuine domain directly rather than trusting this link.',
                "priority": "high"
            })
        else:
            items.insert(0, {
                "title": f"Double-check against official domain: {legit}",
                "detail": f'Potential typosquatting detected ({typosquatting.get("attack_type") or "look-alike domain"}). Confirm you are visiting "{legit}" instead.',
                "priority": "high"
            })

    # 2. Suspicious redirect chain
    if redirect_intel and redirect_intel.get("redirect_count", 0) > 0:
        hops = redirect_intel.get("redirect_count", 0)
        items.append({
            "title": "Avoid following the redirect chain",
            "detail": f"This link redirects through {hops} hop(s), which can obscure the final landing page.",
            "priority": "medium"
        })

    # 3. Suspicious download indicator
    if any(tok in url_lower for tok in DOWNLOAD_TOKENS) or any("download" in ind.lower() for ind in indicators):
        if "download" not in existing_titles:
            items.append({
                "title": "Do not download or run files",
                "detail": "The URL contains download-related indicators. Scan any already-downloaded file with trusted security software before opening.",
                "priority": "high"
            })

    # 4. Credential-harvesting indicator
    if any(tok in url_lower for tok in CREDENTIAL_TOKENS) or features.get("suspicious_keyword_count", 0) > 0:
        if "password" not in existing_titles or level == "low":
            items.append({
                "title": "Change credentials if already submitted",
                "detail": "This URL includes authentication-related keywords. If you entered a password here, update it immediately on the official site.",
                "priority": "high"
            })

    # 5. Financial / payment targeting indicator
    if any(tok in url_lower for tok in FINANCIAL_TOKENS):
        items.append({
            "title": "Contact your financial institution via its official channel",
            "detail": "If banking, card, or payment details were entered, contact your bank or provider using the number on your card or official app.",
            "priority": "high"
        })

    # 6. Missing HTTPS
    if features.get("has_https", 1) == 0:
        items.append({
            "title": "Avoid sending private data over unencrypted HTTP",
            "detail": "This URL does not use HTTPS encryption, meaning transmitted information could be exposed in transit.",
            "priority": "medium"
        })

    # 7. Raw IP address host
    if features.get("has_ip", 0) == 1:
        items.append({
            "title": "Be cautious of raw IP-address websites",
            "detail": "Legitimate organizations rarely ask users to sign in using a bare numeric IP address.",
            "priority": "high"
        })

    # 8. Threat intelligence flag
    if threat_intel.get("status") == "available" and threat_intel.get("malicious_count", 0) > 0:
        items.append({
            "title": "Multiple security vendors flagged this URL",
            "detail": f"Threat intelligence reported {threat_intel.get('malicious_count')} malicious flag(s). Do not visit or share this link.",
            "priority": "high"
        })

    return {
        "level": level,
        "headline": headline,
        "summary": summary,
        "recommendations": items
    }


def get_default_safe_recommendations() -> Dict[str, Any]:
    """Safe fallback recommendation payload if recommendation generation ever errors."""
    return {
        "level": "suspicious",
        "headline": "Verify this website before interacting.",
        "summary": "Unable to generate tailored guidance; please follow standard safe browsing practices.",
        "recommendations": [
            {"title": "Verify the domain carefully", "detail": "Check the address bar before entering any information.", "priority": "medium"},
            {"title": "Avoid entering passwords or OTPs", "detail": "Do not share sensitive credentials on unverified websites.", "priority": "high"},
            {"title": "Do not download unknown files", "detail": "Scan unexpected downloads using trusted security software.", "priority": "medium"},
        ]
    }
