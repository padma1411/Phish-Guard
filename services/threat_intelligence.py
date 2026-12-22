"""
PhishGuard AI - Threat Intelligence Service
Integrates with VirusTotal API v3 when available, with graceful passive fallbacks.
Protects API keys server-side and enforces strict connection timeouts.
"""

import os
import base64
import requests
from dotenv import load_dotenv

load_dotenv()


def check_threat_intelligence(url: str) -> dict:
    """
    Check URL against VirusTotal v3 API if configured.
    Falls back gracefully if key is not configured or network error occurs.
    """
    api_key = os.getenv("VIRUSTOTAL_API_KEY", "").strip()

    if not api_key or api_key == "your_virustotal_api_key_here":
        return {
            "status": "unavailable",
            "message": "Threat intelligence unavailable (Passive heuristic analysis active).",
            "provider": "VirusTotal v3",
            "malicious_count": 0,
            "suspicious_count": 0,
            "harmless_count": 0,
            "scan_date": None,
            "reputation": "Unverified"
        }

    try:
        # VirusTotal v3 URL ID format: base64 encoded URL without padding
        url_id = base64.urlsafe_b64encode(url.encode("utf-8")).decode("utf-8").strip("=")
        endpoint = f"https://www.virustotal.com/api/v3/urls/{url_id}"
        headers = {
            "x-apikey": api_key,
            "Accept": "application/json"
        }

        response = requests.get(endpoint, headers=headers, timeout=5)

        if response.status_code == 200:
            data = response.json().get("data", {})
            attributes = data.get("attributes", {})
            stats = attributes.get("last_analysis_stats", {})
            malicious = stats.get("malicious", 0)
            suspicious = stats.get("suspicious", 0)
            harmless = stats.get("harmless", 0)
            undetected = stats.get("undetected", 0)

            status = "flagged" if (malicious > 0 or suspicious > 0) else "clean"

            return {
                "status": "available",
                "message": f"Verified with VirusTotal: {malicious} vendor(s) flagged malicious.",
                "provider": "VirusTotal v3",
                "malicious_count": malicious,
                "suspicious_count": suspicious,
                "harmless_count": harmless,
                "undetected_count": undetected,
                "total_vendors": malicious + suspicious + harmless + undetected,
                "reputation": "Malicious" if malicious > 0 else ("Suspicious" if suspicious > 0 else "Clean"),
                "scan_date": attributes.get("last_analysis_date")
            }
        elif response.status_code == 404:
            return {
                "status": "available",
                "message": "URL has not been previously observed in VirusTotal database.",
                "provider": "VirusTotal v3",
                "malicious_count": 0,
                "suspicious_count": 0,
                "harmless_count": 0,
                "reputation": "Unseen / New"
            }
        else:
            return {
                "status": "unavailable",
                "message": f"Threat intelligence query returned status {response.status_code}.",
                "provider": "VirusTotal v3",
                "malicious_count": 0,
                "suspicious_count": 0,
                "harmless_count": 0,
                "reputation": "Unavailable"
            }

    except requests.RequestException as exc:
        return {
            "status": "unavailable",
            "message": "Threat intelligence request timed out or connection failed.",
            "provider": "VirusTotal v3",
            "malicious_count": 0,
            "suspicious_count": 0,
            "harmless_count": 0,
            "reputation": "Unavailable"
        }

