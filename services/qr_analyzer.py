"""
PhishGuard AI - QR Code URL Extraction & Security Analysis Engine
Safely extracts embedded URLs from QR codes without automatic navigation,
passing targets into the core ML and GenAI detection pipeline.
"""

from typing import Dict, Any
from services.url_analyzer import analyze_url_pipeline, validate_url
from services.translation_service import normalize_lang, translate_batch
from database.database import save_scan


def analyze_qr_code(qr_content: str = "", language: str = "en") -> Dict[str, Any]:
    """
    Evaluates extracted QR code data.
    Always saves QR scans to history with scan_type='qr'.
    If the QR code contains a URL, routes it through the complete PhishGuard AI detection workflow.
    """
    if not qr_content or not qr_content.strip():
        return {
            "success": False,
            "error": "No QR code content detected. Please upload a clear image containing a QR code."
        }

    qr_text = qr_content.strip()

    # Validate whether QR content is a URL
    is_valid, validated_url = validate_url(qr_text)

    if not is_valid:
        summary = "The scanned QR code contains raw text rather than a web URL destination."
        recommendations = [
            "Review the plain text above carefully before taking any external actions.",
            "Do not copy or execute command strings found in unfamiliar QR codes."
        ]
        label = qr_text[:100] + ("..." if len(qr_text) > 100 else "")
        scan_id = save_scan(
            url=label,
            normalized_url=label,
            classification="Legitimate",
            risk_score=0,
            phishing_probability=0.0,
            features={"scan_type": "qr", "is_url": False, "qr_content": qr_text},
            threat_intelligence={
                "provider": "PhishGuard QR Scanner",
                "reputation": "Informational",
                "malicious_count": 0,
                "message": summary,
            },
            ai_explanation=f"{summary}\n\nDecoded Content: {qr_text}",
            recommendations=recommendations,
            scan_type="qr"
        )
        language = normalize_lang(language)
        if language != "en":
            tr_payload = {"summary": summary}
            for i, rec in enumerate(recommendations):
                tr_payload[f"rec_{i}"] = rec
            tr = translate_batch(tr_payload, language, use_cache=False)
            tmap = tr.get("translations") or {}
            if tr.get("translated_count", 0) > 0:
                summary = tmap.get("summary", summary)
                recommendations = [tmap.get(f"rec_{i}", r) for i, r in enumerate(recommendations)]

        return {
            "success": True,
            "scan_id": scan_id,
            "scan_type": "qr",
            "is_url": False,
            "qr_content": qr_text,
            "classification": "Non-URL QR Code",
            "risk_score": 0,
            "risk_level": "Informational",
            "summary": summary,
            "recommendations": recommendations,
            "language": language
        }

    # Execute full PhishGuard AI analysis on the extracted URL and store directly as scan_type='qr'
    scan_result = analyze_url_pipeline(validated_url, language=language, scan_type="qr")

    if not scan_result.get("success"):
        return {
            "success": False,
            "error": scan_result.get("error", "Failed to evaluate extracted QR URL.")
        }

    scan_result["is_url"] = True
    scan_result["qr_content"] = validated_url
    scan_result["scan_type"] = "qr"
    scan_result["disclaimer"] = "Do not automatically visit QR code destinations without verifying link authenticity."
    return scan_result

