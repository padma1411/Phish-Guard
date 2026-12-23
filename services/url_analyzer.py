"""
PhishGuard AI - Unified URL Analysis Pipeline Orchestrator
Coordinates URL validation, feature extraction, ML prediction, threat intelligence,
risk scoring, GenAI explainability, and database storage.
"""

import re
from urllib.parse import urlparse
from ml.feature_extractor import normalize_url, extract_features, extract_security_indicators
from ml.predict import predict_url
from services.risk_engine import calculate_risk_score
from services.threat_intelligence import check_threat_intelligence
from services.brand_analyzer import detect_brand_impersonation
from services.typosquatting_detector import detect_typosquatting
from services.safe_browsing import generate_safe_browsing_recommendations, get_default_safe_recommendations
from services.redirect_analyzer import analyze_redirect_chain
from services.genai_service import generate_security_explanation
from database.database import save_scan


def validate_url(url: str) -> tuple[bool, str]:
    """Validates whether an input URL has acceptable web syntax."""
    if not url or not isinstance(url, str):
        return False, "Please enter a valid website URL."
    
    url = url.strip()
    if len(url) < 3:
        return False, "URL is too short to be evaluated."
    
    if len(url) > 2048:
        return False, "URL exceeds maximum permitted length (2048 characters)."

    # Basic hostname validation
    clean = normalize_url(url)
    parsed = urlparse(clean)
    netloc = parsed.netloc.lower().split(":")[0]
    
    if not netloc:
        return False, "Unable to resolve website domain or hostname."
        
    from ml.feature_extractor import is_ip_address
    # Valid hostname must contain a dot or be an IP address or localhost
    if "." not in netloc and not is_ip_address(netloc) and netloc != "localhost":
        return False, "Invalid URL format. Please include a valid domain (e.g., example.com)."

    return True, clean


def analyze_url_pipeline(raw_url: str, language: str = "en", scan_type: str = "url", save_to_db: bool = True) -> dict:
    """
    Executes the end-to-end PhishGuard AI analysis workflow.
    """
    is_valid, validated_url = validate_url(raw_url)
    if not is_valid:
        return {
            "success": False,
            "error": validated_url
        }

    # 1. Feature Extraction & Indicators
    features = extract_features(validated_url)
    indicators = extract_security_indicators(validated_url, features)

    # 2. Brand Impersonation, Typosquatting & Redirect Chain (fault-isolated)
    try:
        brand_intel = detect_brand_impersonation(validated_url)
    except Exception:
        brand_intel = {"is_impersonation": False, "target_brand": None, "confidence": "None", "evidence": "", "official_domain": None}

    if brand_intel.get("is_impersonation"):
        indicators.append(
            f"Brand Impersonation: Target brand '{brand_intel.get('target_brand')}' detected in deceptive context"
        )

    try:
        typosquatting = detect_typosquatting(validated_url)
    except Exception:
        typosquatting = {
            "detected": False,
            "entered_domain": "",
            "possible_legitimate_domain": None,
            "target_brand": None,
            "similarity_score": 0,
            "attack_type": None,
            "reason": "Typosquatting analysis unavailable; normal phishing analysis continued.",
            "confidence": "None",
        }

    if typosquatting.get("detected"):
        indicators.append(
            f"Potential Typosquatting: {typosquatting.get('attack_type')} resembling "
            f"'{typosquatting.get('possible_legitimate_domain')}' ({typosquatting.get('similarity_score')}% similarity)"
        )

    try:
        redirect_intel = analyze_redirect_chain(validated_url)
    except Exception:
        redirect_intel = {"redirect_count": 0, "final_url": validated_url}

    if redirect_intel.get("redirect_count", 0) > 0:
        indicators.append(
            f"HTTP Redirects: Found {redirect_intel['redirect_count']} redirect hop(s) forwarding to '{redirect_intel.get('final_url')}'"
        )

    # 3. ML Prediction
    ml_result = predict_url(validated_url)
    ml_prob = ml_result["phishing_probability"]

    # If high confidence brand impersonation is detected, elevate ML confidence if low
    if brand_intel.get("is_impersonation") and ml_prob < 0.65:
        ml_prob = max(ml_prob, 0.72)
        ml_result["phishing_probability"] = ml_prob
        ml_result["label"] = "Phishing"
        ml_result["confidence"] = "High"

    # 4. Threat Intelligence (fault-isolated)
    try:
        threat_intel = check_threat_intelligence(validated_url)
    except Exception:
        threat_intel = {
            "status": "unavailable",
            "provider": "VirusTotal (Unavailable)",
            "reputation": "Unchecked",
            "malicious_count": 0,
            "suspicious_count": 0,
            "message": "Threat intelligence temporarily unavailable; evaluation relied on ML and lexical checks."
        }

    # 5. Composite Risk Engine (includes weighted typosquatting contribution)
    risk_assessment = calculate_risk_score(ml_result, threat_intel, typosquatting=typosquatting)
    risk_score = risk_assessment["risk_score"]
    classification = risk_assessment["classification"]

    # Adjust risk score upward only if explicit brand impersonation is flagged
    if brand_intel.get("is_impersonation") and risk_score < 75 and not typosquatting.get("detected"):
        risk_score = min(100, risk_score + 20)
        risk_assessment["risk_score"] = risk_score
        if risk_score >= 71:
            classification = "Phishing"
            risk_assessment["classification"] = "Phishing"
            risk_assessment["risk_level"] = "High Risk"
            risk_assessment["color_class"] = "danger"

    # 6. Dynamic Safe Browsing Recommendations (fault-isolated)
    try:
        safe_browsing = generate_safe_browsing_recommendations(
            url=validated_url,
            classification=classification,
            risk_score=risk_score,
            features=features,
            typosquatting=typosquatting,
            redirect_intel=redirect_intel,
            threat_intel=threat_intel,
            indicators=indicators,
        )
    except Exception:
        safe_browsing = get_default_safe_recommendations()

    # 7. Generative AI Security Explanation
    genai_result = generate_security_explanation(
        url=validated_url,
        classification=classification,
        risk_score=risk_score,
        ml_probability=ml_prob,
        features=features,
        indicators=indicators,
        threat_intel=threat_intel,
        language=language
    )

    # 8. Save in SQLite Database (when enabled)
    scan_id = None
    if save_to_db:
        scan_id = save_scan(
            url=raw_url.strip(),
            normalized_url=validated_url,
            classification=classification,
            risk_score=risk_score,
            phishing_probability=ml_prob,
            features=features,
            threat_intelligence=threat_intel,
            ai_explanation=genai_result.get("explanation", ""),
            recommendations=genai_result.get("recommendations", []),
            scan_type=scan_type,
            typosquatting_detected=bool(typosquatting.get("detected", False)),
            typosquatting_details=typosquatting,
            safe_recommendations=safe_browsing,
        )

    return {
        "success": True,
        "scan_id": scan_id,
        "scan_type": scan_type,
        "url": raw_url.strip(),
        "normalized_url": validated_url,
        "classification": classification,
        "risk_score": risk_score,
        "risk_level": risk_assessment["risk_level"],
        "confidence": risk_assessment["confidence"],
        "color_class": risk_assessment["color_class"],
        "phishing_probability": ml_prob,
        "score_components": risk_assessment["score_components"],
        "features": features,
        "indicators": indicators,
        "brand_impersonation": brand_intel,
        "typosquatting": typosquatting,
        "redirect_analysis": redirect_intel,
        "threat_intelligence": threat_intel,
        "safe_browsing": safe_browsing,
        "ai_explanation": genai_result.get("explanation", ""),
        "ai_summary": genai_result.get("summary", ""),
        "key_signals": genai_result.get("key_signals", []),
        "recommendations": genai_result.get("recommendations", []),
        "ai_provider": genai_result.get("provider", "PhishGuard AI"),
        "language": language
    }
