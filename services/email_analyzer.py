"""
PhishGuard AI - Phishing Email & Social Engineering Analysis Service
Analyzes suspicious email text for urgency manipulation, credential harvesting,
financial bait, threatening language, and extracts embedded URLs for security scanning.
"""

import re
from typing import Dict, Any, List
from services.url_analyzer import analyze_url_pipeline
from services.genai_service import generate_security_explanation
from services.translation_service import normalize_lang, translate_batch
from database.database import save_scan

# Social Engineering & Phishing Vector Lexicons
URGENCY_TRIGGERS = [
    "immediately", "within 24 hours", "urgent action required", "account suspended",
    "security alert", "unauthorized access detected", "immediate response",
    "limited time", "act now", "final warning", "failure to respond"
]

CREDENTIAL_HARVESTING_TRIGGERS = [
    "verify your password", "enter your pin", "confirm your account",
    "update your billing", "verify identity", "sign in to continue",
    "reset your password", "validate credentials", "confirm your ssn",
    "otp", "one-time password", "security questions"
]

THREATENING_TRIGGERS = [
    "legal action", "law enforcement", "arrest warrant", "account will be deleted",
    "terminated permanently", "fined", "penalty", "reported to authorities",
    "court order", "subpoena"
]

FINANCIAL_BAIT_TRIGGERS = [
    "lottery", "unclaimed funds", "wire transfer", "crypto payout", "bitcoin deposit",
    "refund approved", "invoice attached", "inheritance", "million dollars",
    "compensation fund", "claim prize", "tax refund"
]

IMPERSONATION_SIGNALS = [
    "security department", "helpdesk", "fraud prevention", "customer support team",
    "administrator", "it support", "paypal service", "bank security team",
    "microsoft account team", "apple support"
]

URL_REGEX = re.compile(
    r'(?:https?://|www\.)[^\s<>"\'{}|\\^`]+',
    re.IGNORECASE
)


def extract_urls_from_text(text: str) -> List[str]:
    """Extracts all HTTP/HTTPS links from raw text."""
    matches = URL_REGEX.findall(text)
    # Deduplicate while preserving order
    seen = set()
    cleaned = []
    for u in matches:
        u_clean = u.rstrip(".,;!?:)]")
        if u_clean not in seen:
            seen.add(u_clean)
            cleaned.append(u_clean)
    return cleaned


def analyze_email_text(
    email_text: str,
    subject: str = "",
    sender: str = "",
    language: str = "en"
) -> Dict[str, Any]:
    """
    Evaluates email content for social engineering and phishing indicators.
    """
    if not email_text or len(email_text.strip()) < 10:
        return {
            "success": False,
            "error": "Please provide sufficient email content to analyze (at least 10 characters)."
        }

    combined_text = f"{subject} {sender} {email_text}".lower()

    detected_flags = []
    points = 0

    # 1. Urgency Analysis
    urgency_matches = [trig for trig in URGENCY_TRIGGERS if trig in combined_text]
    if urgency_matches:
        pts = min(25, len(urgency_matches) * 10)
        points += pts
        detected_flags.append({
            "category": "Artificial Urgency",
            "severity": "high" if len(urgency_matches) >= 2 else "medium",
            "detail": f"Contains time-pressured language: {', '.join(urgency_matches[:3])}"
        })

    # 2. Credential Harvesting
    cred_matches = [trig for trig in CREDENTIAL_HARVESTING_TRIGGERS if trig in combined_text]
    if cred_matches:
        pts = min(35, len(cred_matches) * 15)
        points += pts
        detected_flags.append({
            "category": "Credential Harvesting Bait",
            "severity": "high",
            "detail": f"Directly solicits authentication or sensitive data: {', '.join(cred_matches[:3])}"
        })

    # 3. Threatening Language
    threat_matches = [trig for trig in THREATENING_TRIGGERS if trig in combined_text]
    if threat_matches:
        pts = min(20, len(threat_matches) * 10)
        points += pts
        detected_flags.append({
            "category": "Coercive / Threatening Language",
            "severity": "high",
            "detail": f"Attempts intimidation: {', '.join(threat_matches[:3])}"
        })

    # 4. Financial Bait
    bait_matches = [trig for trig in FINANCIAL_BAIT_TRIGGERS if trig in combined_text]
    if bait_matches:
        pts = min(20, len(bait_matches) * 10)
        points += pts
        detected_flags.append({
            "category": "Financial Lure / Unsolicited Offer",
            "severity": "medium",
            "detail": f"Contains unrequested financial incentives: {', '.join(bait_matches[:3])}"
        })

    # 5. Authority Impersonation
    imp_matches = [trig for trig in IMPERSONATION_SIGNALS if trig in combined_text]
    if imp_matches:
        pts = 10
        points += pts
        detected_flags.append({
            "category": "Authority / Brand Impersonation",
            "severity": "medium",
            "detail": f"Claims representation of official entities: {', '.join(imp_matches[:2])}"
        })

    # 6. Extract and Evaluate Embedded URLs
    extracted_urls = extract_urls_from_text(email_text)
    url_evaluations = []
    any_phishing_link = False

    for url in extracted_urls[:4]:  # Limit to 4 links for speed
        try:
            url_res = analyze_url_pipeline(url, language=language, save_to_db=False)
            if url_res.get("success"):
                url_evaluations.append({
                    "url": url,
                    "classification": url_res["classification"],
                    "risk_score": url_res["risk_score"]
                })
                if url_res["classification"] == "Phishing":
                    any_phishing_link = True
                    points += 35
                elif url_res["classification"] == "Suspicious":
                    points += 15
        except Exception:
            continue

    if any_phishing_link:
        detected_flags.append({
            "category": "Dangerous Embedded URL",
            "severity": "critical",
            "detail": "Email body contains one or more verified malicious phishing links."
        })

    # Compute Final Email Risk Score
    final_score = min(100, max(0, points))

    if final_score >= 70:
        risk_level = "High Risk"
        classification = "Likely Phishing"
        color_class = "danger"
    elif final_score >= 35:
        risk_level = "Suspicious"
        classification = "Suspicious Email"
        color_class = "warning"
    else:
        risk_level = "Low Risk"
        classification = "Low Risk / Clean"
        color_class = "success"

    # Generate Actionable Guidance
    recommendations = []
    if final_score >= 35:
        recommendations = [
            "Do NOT click any links, open attachments, or reply to this message.",
            "Verify the sender's authentic domain name in the raw email headers.",
            "If this claims to be from your bank or provider, navigate directly to their official portal using a trusted bookmark.",
            "Mark this message as spam/phishing in your email client to protect other users."
        ]
    else:
        recommendations = [
            "No prominent social engineering red flags detected in this excerpt.",
            "Always inspect URLs before typing passwords, even in familiar messages.",
            "Ensure Multi-Factor Authentication is enabled on your accounts."
        ]

    # Build concise target label for History table
    clean_subject = (subject or "").strip()
    clean_sender = (sender or "").strip()
    if clean_subject and clean_sender:
        target_label = f"{clean_subject} ({clean_sender})"
    elif clean_subject:
        target_label = clean_subject
    elif clean_sender:
        target_label = f"Email from {clean_sender}"
    else:
        snippet = " ".join(email_text.strip().split())
        target_label = snippet[:70] + ("..." if len(snippet) > 70 else "")

    db_classification = (
        "Phishing" if final_score >= 70 else ("Suspicious" if final_score >= 35 else "Legitimate")
    )
    summary_text = (
        f"Email evaluation concluded {risk_level} ({final_score}/100) with {len(detected_flags)} "
        f"social engineering signal(s) identified."
    )
    explanation_lines = [summary_text]
    if detected_flags:
        explanation_lines.append("")
        explanation_lines.append("Detected Indicators:")
        for fl in detected_flags:
            explanation_lines.append(f"- {fl['category']}: {fl['detail']}")
    if url_evaluations:
        explanation_lines.append("")
        explanation_lines.append("Extracted URLs:")
        for ue in url_evaluations:
            explanation_lines.append(f"- {ue['url']} ({ue['classification']}, Risk: {ue['risk_score']}/100)")

    scan_id = save_scan(
        url=target_label,
        normalized_url=target_label,
        classification=db_classification,
        risk_score=final_score,
        phishing_probability=round(final_score / 100.0, 3),
        features={
            "scan_type": "email",
            "sender": clean_sender,
            "subject": clean_subject,
            "flags_count": len(detected_flags),
            "urls_count": len(url_evaluations),
            "flags": detected_flags,
            "extracted_urls": url_evaluations,
        },
        threat_intelligence={
            "provider": "PhishGuard Email Analyzer",
            "reputation": risk_level,
            "malicious_count": 1 if any_phishing_link else 0,
            "message": summary_text,
        },
        ai_explanation="\n".join(explanation_lines),
        recommendations=recommendations,
        scan_type="email"
    )

    language = normalize_lang(language)
    if language != "en":
        tr_payload = {"summary": summary_text}
        for i, fl in enumerate(detected_flags):
            tr_payload[f"fc_{i}"] = fl["category"]
            tr_payload[f"fd_{i}"] = fl["detail"]
        for i, rec in enumerate(recommendations):
            tr_payload[f"rec_{i}"] = rec
        tr = translate_batch(tr_payload, language, use_cache=False)
        tmap = tr.get("translations") or {}
        if tr.get("translated_count", 0) > 0:
            summary_text = tmap.get("summary", summary_text)
            detected_flags = [
                {
                    **fl,
                    "category": tmap.get(f"fc_{i}", fl["category"]),
                    "detail": tmap.get(f"fd_{i}", fl["detail"]),
                }
                for i, fl in enumerate(detected_flags)
            ]
            recommendations = [tmap.get(f"rec_{i}", r) for i, r in enumerate(recommendations)]

    return {
        "success": True,
        "scan_id": scan_id,
        "scan_type": "email",
        "risk_score": final_score,
        "risk_level": risk_level,
        "classification": classification,
        "db_classification": db_classification,
        "color_class": color_class,
        "detected_flags": detected_flags,
        "flags": detected_flags,
        "flags_count": len(detected_flags),
        "extracted_urls": url_evaluations,
        "urls_count": len(url_evaluations),
        "recommendations": recommendations,
        "summary": summary_text,
        "language": language
    }
