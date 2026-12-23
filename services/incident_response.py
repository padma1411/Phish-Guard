"""
PhishGuard AI - Guided Phishing Incident Response Service
Provides safe, rule-based step-by-step defensive guidance for users who may have
already interacted with a suspected phishing website.

Reuses existing GenAI (Gemini) configuration when available without ever
requesting passwords, OTPs, API keys, card numbers, or other secrets.
"""

import os
from typing import Dict, Any, List, Union
import requests
from dotenv import load_dotenv
from services.translation_service import SUPPORTED_LANGUAGES, normalize_lang

load_dotenv()

SEVERITY_RANK = {"low": 1, "medium": 2, "high": 3, "critical": 4}

INCIDENT_PLAYBOOKS: Dict[str, Dict[str, Any]] = {
    "opened": {
        "label": "Only opened the website",
        "headline": "Low-to-Moderate Precautionary Check",
        "severity": "low",
        "summary": "Merely opening a page usually poses lower exposure than entering credentials, but avoid further interaction and stay alert.",
        "actions": [
            "Close the suspicious website.",
            "Do not interact with it further.",
            "Avoid downloading files.",
            "Run a security scan if you downloaded anything.",
            "Continue monitoring your accounts if you provided any information.",
        ],
        "checklist": [
            "Closed the suspicious website tab",
            "Verified no files were downloaded",
            "Checked account activity if unsure",
            "Reported suspicious website",
        ],
    },
    "credential": {
        "label": "Entered username / password",
        "headline": "Possible Credential Exposure",
        "severity": "high",
        "summary": "If a username or password was entered on a suspected phishing page, treat that account as potentially exposed and act promptly.",
        "actions": [
            "Change the affected password immediately.",
            "Change the password anywhere else it was reused.",
            "Enable Multi-Factor Authentication.",
            "Review recent account activity.",
            "Sign out of unknown sessions.",
            "Be alert for follow-up phishing messages.",
        ],
        "checklist": [
            "Changed password",
            "Updated reused passwords elsewhere",
            "Enabled MFA",
            "Checked account activity",
            "Signed out of unknown sessions",
            "Reported suspicious website",
        ],
    },
    "financial": {
        "label": "Entered banking / card information",
        "headline": "Possible Financial Information Exposure",
        "severity": "critical",
        "summary": "If banking, card, or payment details were entered, contact your financial institution directly using its official channel (such as the number printed on your card or inside the official app).",
        "actions": [
            "Contact your bank/card provider through its official contact method.",
            "Monitor recent transactions.",
            "Consider blocking/freezing affected cards according to the bank's guidance.",
            "Watch for suspicious transactions.",
            "Do not respond to further messages from the suspicious website.",
        ],
        "checklist": [
            "Contacted bank/provider through official channel",
            "Reviewed recent transactions",
            "Blocked/froze affected card if advised",
            "Reported suspicious website",
        ],
    },
    "otp": {
        "label": "Entered an OTP / authentication code",
        "headline": "Authentication Code Exposure",
        "severity": "critical",
        "summary": "An exposed OTP can be used for immediate account sign-in or transaction verification. Act quickly to re-secure the affected account.",
        "actions": [
            "Secure the affected account immediately.",
            "Change the password if applicable.",
            "Review active sessions.",
            "Enable or reset MFA where appropriate.",
            "Contact the official service provider if account takeover is suspected.",
        ],
        "checklist": [
            "Changed password",
            "Enabled or reset MFA",
            "Reviewed active sessions",
            "Contacted official service provider if needed",
            "Reported suspicious website",
        ],
    },
    "download": {
        "label": "Downloaded a file",
        "headline": "Possible Malware Exposure",
        "severity": "high",
        "summary": "Files downloaded from suspicious websites may contain malicious software. Do not open or execute the file.",
        "actions": [
            "Do not open the downloaded file.",
            "Run a trusted security scan.",
            "Remove/quarantine the suspicious file according to security software guidance.",
            "Update your operating system and security software.",
            "If the file was executed and suspicious behavior occurred, seek professional technical/security assistance.",
        ],
        "checklist": [
            "Avoided opening the downloaded file",
            "Scanned downloaded files",
            "Removed or quarantined suspicious file",
            "Updated OS and security software",
            "Reported suspicious website",
        ],
    },
    "unsure": {
        "label": "Not sure what happened",
        "headline": "General Precautionary Response",
        "severity": "medium",
        "summary": "When uncertain about what information was shared, follow a thorough defensive checklist to protect your accounts and devices.",
        "actions": [
            "Close the suspicious website.",
            "Do not enter additional information.",
            "Change passwords if credentials may have been exposed.",
            "Enable MFA.",
            "Monitor accounts.",
            "Scan downloaded files/devices.",
            "Contact the relevant official organization if financial or account information may have been exposed.",
        ],
        "checklist": [
            "Closed the suspicious website",
            "Changed password if possibly exposed",
            "Enabled MFA",
            "Checked account activity",
            "Scanned downloaded files",
            "Contacted bank/provider if needed",
            "Reported suspicious website",
        ],
    },
}

VALID_INCIDENT_TYPES = tuple(INCIDENT_PLAYBOOKS.keys())


def _generate_gemini_incident_note(
    incident_types: List[str],
    severity: str,
    scan_context: Dict[str, Any] = None,
    language: str = "en",
) -> tuple[str, str]:
    """
    Uses the existing GENAI_API_KEY configuration to add a concise defensive
    explanation grounded strictly in supplied evidence. Falls back gracefully.
    """
    api_key = os.getenv("GENAI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        return "", "Rule-Based Incident Response Engine"

    scan_context = scan_context or {}
    lang_code = normalize_lang(language)
    meta = SUPPORTED_LANGUAGES[lang_code]
    lang_note = (
        "Respond in clear English."
        if lang_code == "en"
        else f"Respond strictly in {meta['name']} ({meta['native']})."
    )

    typo = scan_context.get("typosquatting") or {}
    ti = scan_context.get("threat_intelligence") or {}
    structured_summary = {
        "incident_types": incident_types,
        "severity": severity,
        "scan_classification": scan_context.get("classification", "Not linked to a scan"),
        "risk_score": scan_context.get("risk_score", "Unknown"),
        "typosquatting_detected": bool(typo.get("detected", False)),
        "possible_legitimate_domain": typo.get("possible_legitimate_domain"),
        "threat_intel_reputation": ti.get("reputation", "Unknown"),
        "indicators": (scan_context.get("indicators") or [])[:6],
    }

    prompt = (
        "You are a cybersecurity education assistant. Provide safe defensive guidance based only on the supplied evidence. "
        "Do not claim certainty beyond the evidence. Never request passwords, OTPs, API keys, card numbers, or other secrets. "
        "Do not claim that you contacted banks, blocked accounts, or changed passwords. "
        f"Give a concise 2-4 sentence explanation of the situation and why acting carefully matters.\n"
        f"LANGUAGE: {lang_note}\n\n"
        f"EVIDENCE:\n{structured_summary}"
    )

    for model_name in ("gemini-2.0-flash", "gemini-1.5-flash"):
        try:
            endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
            resp = requests.post(
                endpoint,
                headers={"Content-Type": "application/json"},
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"temperature": 0.25, "maxOutputTokens": 260},
                },
                timeout=6,
            )
            if resp.status_code in (401, 403):
                break
            if resp.status_code == 200:
                text = resp.json()["candidates"][0]["content"]["parts"][0]["text"].strip()
                if text:
                    return text, f"Google Gemini ({model_name})"
        except Exception:
            break

    return "", "Rule-Based Incident Response Engine"


def build_incident_response(
    incident_types: Union[str, List[str]],
    scan_context: Dict[str, Any] = None,
    language: str = "en",
) -> Dict[str, Any]:
    """
    Combines rule-based playbooks for one or more user-selected incident types.
    """
    if isinstance(incident_types, str):
        selected = [incident_types.strip().lower()]
    elif isinstance(incident_types, list):
        selected = [str(x).strip().lower() for x in incident_types if str(x).strip()]
    else:
        selected = []

    # Deduplicate and keep only valid keys while preserving order
    seen = set()
    valid_selected = []
    for item in selected:
        if item in INCIDENT_PLAYBOOKS and item not in seen:
            seen.add(item)
            valid_selected.append(item)

    if not valid_selected:
        return {
            "success": False,
            "error": "Please select at least one valid incident option."
        }

    # Pick highest severity among selected incident types
    max_sev = "low"
    primary_type = valid_selected[0]
    for t in valid_selected:
        sev = INCIDENT_PLAYBOOKS[t]["severity"]
        if SEVERITY_RANK.get(sev, 1) > SEVERITY_RANK.get(max_sev, 1):
            max_sev = sev
            primary_type = t

    # Merge deduplicated actions, checklists, and labels
    actions: List[str] = []
    checklist: List[str] = []
    labels: List[str] = []
    headlines: List[str] = []
    action_seen = set()
    check_seen = set()

    for t in valid_selected:
        pb = INCIDENT_PLAYBOOKS[t]
        labels.append(pb["label"])
        headlines.append(pb["headline"])
        for act in pb["actions"]:
            if act.lower() not in action_seen:
                action_seen.add(act.lower())
                actions.append(act)
        for chk in pb["checklist"]:
            if chk.lower() not in check_seen:
                check_seen.add(chk.lower())
                checklist.append(chk)

    headline = (
        INCIDENT_PLAYBOOKS[primary_type]["headline"]
        if len(valid_selected) == 1
        else f"Combined Response: {INCIDENT_PLAYBOOKS[primary_type]['headline']} (+{len(valid_selected) - 1} more)"
    )
    summary = " ".join(INCIDENT_PLAYBOOKS[t]["summary"] for t in valid_selected)

    ai_explanation, ai_provider = _generate_gemini_incident_note(
        incident_types=valid_selected,
        severity=max_sev,
        scan_context=scan_context,
        language=language,
    )
    if not ai_explanation:
        ai_explanation = summary

    return {
        "success": True,
        "incident_type": primary_type,
        "incident_types": valid_selected,
        "selected_labels": labels,
        "headline": headline,
        "severity": max_sev,
        "summary": summary,
        "actions": actions,
        "checklist": checklist,
        "ai_explanation": ai_explanation,
        "ai_provider": ai_provider,
        "disclaimer": (
            "PhishGuard AI provides guided defensive steps only. It does not contact banks, "
            "block accounts, change passwords, or perform any external actions on your behalf. "
            "Never share passwords, OTPs, card numbers, or API keys."
        ),
    }
