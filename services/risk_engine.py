"""
PhishGuard AI - Composite Risk Engine
Synthesizes Machine Learning probability, heuristic feature red flags,
and threat intelligence into a transparent 0-100 risk score.
"""

from typing import Dict, Any


# Weighted risk contribution ceiling for typosquatting signals.
# Intentionally capped below the 71-point phishing threshold so similarity alone
# elevates risk for review without automatically declaring every similar domain phishing.
TYPOSQUATTING_MAX_WEIGHT = 25.0


def calculate_risk_score(
    ml_result: Dict[str, Any],
    threat_intel: Dict[str, Any] = None,
    typosquatting: Dict[str, Any] = None
) -> Dict[str, Any]:
    """
    Computes transparent risk score between 0 and 100.

    Application-defined categories:
      0 - 30   : Low Risk (Legitimate)
      31 - 70  : Suspicious (Elevated Risk)
      71 - 100 : High Risk (Potential Phishing)
    """
    features = ml_result.get("features", {})
    ml_prob = ml_result.get("phishing_probability", 0.0)

    score_components = []
    
    # 1. Base ML Model Contribution (0 to 50 points)
    ml_contribution = round(ml_prob * 50.0, 1)
    score_components.append({
        "factor": "Machine Learning Prediction",
        "points": ml_contribution,
        "detail": f"Derived from Random Forest model ({round(ml_prob * 100, 1)}% probability)"
    })

    # 2. Structural & Behavioral Heuristics (0 to 35 points)
    heuristic_points = 0.0

    if features.get("has_ip", 0) == 1:
        points = 25.0
        heuristic_points += points
        score_components.append({
            "factor": "Direct IP Address Host",
            "points": points,
            "detail": "Hostname is an unverified numerical IP address"
        })

    if features.get("has_at_symbol", 0) == 1:
        points = 20.0
        heuristic_points += points
        score_components.append({
            "factor": "@ Redirection Symbol",
            "points": points,
            "detail": "Contains @ symbol commonly used in URL spoofing"
        })

    if features.get("is_shortened", 0) == 1:
        points = 15.0
        heuristic_points += points
        score_components.append({
            "factor": "URL Shortener Cloaking",
            "points": points,
            "detail": "Obfuscates destination using URL shortener service"
        })

    if features.get("has_https", 1) == 0:
        points = 10.0
        heuristic_points += points
        score_components.append({
            "factor": "Missing HTTPS Encryption",
            "points": points,
            "detail": "Communicates over unencrypted HTTP"
        })

    kw_count = features.get("suspicious_keyword_count", 0)
    if kw_count > 0:
        kw_pts = min(20.0, kw_count * 8.0)
        heuristic_points += kw_pts
        score_components.append({
            "factor": "Target / Credential Keywords",
            "points": kw_pts,
            "detail": f"Found {kw_count} sensitive security or auth keyword(s)"
        })

    subdomains = features.get("num_subdomains", 0)
    if subdomains >= 3:
        sub_pts = 10.0
        heuristic_points += sub_pts
        score_components.append({
            "factor": "Excessive Subdomains",
            "points": sub_pts,
            "detail": f"High subdomain nesting count ({subdomains})"
        })

    # 3. Typosquatting Signal Contribution (0 to TYPOSQUATTING_MAX_WEIGHT = 25 points)
    # Weighted contribution prevents false accusations while clearly surfacing look-alike risk.
    typo_points = 0.0
    if typosquatting and typosquatting.get("detected"):
        sim = int(typosquatting.get("similarity_score", 0) or 0)
        conf = (typosquatting.get("confidence") or "").lower()
        if conf == "high" or sim >= 90:
            typo_points = TYPOSQUATTING_MAX_WEIGHT  # 25.0 pts
        elif conf == "medium" or sim >= 80:
            typo_points = 18.0
        else:
            typo_points = 12.0

        score_components.append({
            "factor": "Potential Typosquatting",
            "points": typo_points,
            "detail": (
                f"{typosquatting.get('attack_type') or 'Look-alike domain'} resembling "
                f"{typosquatting.get('possible_legitimate_domain')} ({sim}% similarity)"
            )
        })

    # 4. Threat Intelligence Contribution (0 to 25 points)
    threat_points = 0.0
    if threat_intel and threat_intel.get("status") == "available":
        malicious_votes = threat_intel.get("malicious_count", 0)
        suspicious_votes = threat_intel.get("suspicious_count", 0)

        if malicious_votes > 0:
            threat_points = min(25.0, 15.0 + (malicious_votes * 3.0))
            score_components.append({
                "factor": "Threat Intelligence Flag",
                "points": threat_points,
                "detail": f"Flagged as malicious by {malicious_votes} threat intel vendor(s)"
            })
        elif suspicious_votes > 0:
            threat_points = 10.0
            score_components.append({
                "factor": "Threat Intel Suspicious Flag",
                "points": threat_points,
                "detail": f"Flagged as suspicious by {suspicious_votes} vendor(s)"
            })

    # Calculate Total Score
    total_raw_score = ml_contribution + heuristic_points + typo_points + threat_points
    
    # Clean benign bonus: if ML says ~0%, no keywords/IP, HTTPS enabled, and no typosquatting
    if (
        ml_prob < 0.05
        and kw_count == 0
        and features.get("has_ip", 0) == 0
        and features.get("has_https", 0) == 1
        and typo_points == 0.0
    ):
        total_score = min(total_raw_score, 12.0)
    else:
        total_score = min(100.0, max(0.0, total_raw_score))

    final_score = int(round(total_score))

    # Determine Risk Level and Final Classification
    if final_score >= 71:
        risk_level = "High Risk"
        classification = "Phishing"
        color_class = "danger"
    elif final_score >= 31:
        risk_level = "Suspicious"
        classification = "Suspicious"
        color_class = "warning"
    else:
        risk_level = "Low Risk"
        classification = "Legitimate"
        color_class = "success"

    confidence = round(
        (final_score if classification == "Phishing" else (100 - final_score)), 1
    )

    return {
        "risk_score": final_score,
        "risk_level": risk_level,
        "classification": classification,
        "confidence": confidence,
        "color_class": color_class,
        "score_components": score_components,
        "disclaimer": "Risk scores are computed using application-defined heuristics and ML models, not universal cybersecurity standards."
    }

