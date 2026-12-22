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

    # 2. Brand Impersonation & Redirect Chain
    brand_intel = detect_brand_impersonation(validated_url)
    if brand_intel.get("is_impersonation"):
        indicators.append(
            f"Brand Impersonation: Target brand '{brand_intel.get('target_brand')}' detected in deceptive context"
        )

    redirect_intel = analyze_redirect_chain(validated_url)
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

    # 4. Threat Intelligence
    threat_intel = check_threat_intelligence(validated_url)

    # 5. Composite Risk Engine
    risk_assessment = calculate_risk_score(ml_result, threat_intel)
    risk_score = risk_assessment["risk_score"]
    classification = risk_assessment["classification"]

    # Adjust risk score upward if brand impersonation is flagged
    if brand_intel.get("is_impersonation") and risk_score < 75:
        risk_score = min(100, risk_score + 25)
        risk_assessment["risk_score"] = risk_score
        if risk_score >= 70:
            classification = "Phishing"
            risk_assessment["classification"] = "Phishing"
            risk_assessment["risk_level"] = "High Risk"
            risk_assessment["color_class"] = "danger"

    # 6. Generative AI Security Explanation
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

    # 7. Save in SQLite Database (when enabled)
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
            scan_type=scan_type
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
        "redirect_analysis": redirect_intel,
        "threat_intelligence": threat_intel,
        "ai_explanation": genai_result.get("explanation", ""),
        "ai_summary": genai_result.get("summary", ""),
        "key_signals": genai_result.get("key_signals", []),
        "recommendations": genai_result.get("recommendations", []),
        "ai_provider": genai_result.get("provider", "PhishGuard AI"),
        "language": language
    }
