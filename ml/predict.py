"""
PhishGuard AI - ML Prediction Engine
Loads the trained Random Forest classifier and generates classification
and phishing probability for input URLs.
"""

import os
import sys
import joblib
import numpy as np

# Ensure project root in sys.path
project_root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
if project_root not in sys.path:
    sys.path.insert(0, project_root)

from ml.feature_extractor import extract_features, extract_security_indicators, FEATURE_COLUMNS
from ml.random_forest import RandomForestClassifier, DecisionTreeClassifier, DecisionNode

MODEL_PATH = os.path.join(project_root, "models", "phishing_model.pkl")

# Cached model instance
_model = None


def load_model():
    """Load or retrieve the cached trained Random Forest model."""
    global _model
    if _model is not None:
        return _model

    if os.path.exists(MODEL_PATH):
        try:
            _model = joblib.load(MODEL_PATH)
            return _model
        except Exception as e:
            print(f"[!] Error loading model from {MODEL_PATH}: {e}")
            return None
    else:
        print(f"[!] Model file not found at {MODEL_PATH}")
        return None


def predict_url(url: str) -> dict:
    """
    Extracts features and evaluates URL using Random Forest classifier.
    Returns structured prediction:
    {
        "classification": "Legitimate" | "Suspicious" | "Phishing",
        "phishing_probability": float (0.0 - 1.0),
        "confidence": float (percentage),
        "features": dict,
        "security_indicators": list
    }
    """
    features = extract_features(url)
    indicators = extract_security_indicators(url, features)
    model = load_model()

    if model is None:
        # Fallback heuristic calculation if model file is not present
        kw_count = features.get("suspicious_keyword_count", 0)
        has_ip = features.get("has_ip", 0)
        is_short = features.get("is_shortened", 0)
        no_https = 1 if features.get("has_https", 1) == 0 else 0
        
        prob = min(0.95, (kw_count * 0.25) + (has_ip * 0.40) + (is_short * 0.20) + (no_https * 0.15))
    else:
        feature_vector = np.array([[features[col] for col in FEATURE_COLUMNS]], dtype=float)
        probabilities = model.predict_proba(feature_vector)[0]
        # Class 1 is phishing probability
        prob = float(probabilities[1])

    prob = round(float(prob), 4)

    # Classification thresholding
    if prob >= 0.70:
        classification = "Phishing"
        confidence = round(prob * 100, 1)
    elif prob >= 0.35:
        classification = "Suspicious"
        confidence = round(max(prob, 1.0 - prob) * 100, 1)
    else:
        classification = "Legitimate"
        confidence = round((1.0 - prob) * 100, 1)

    return {
        "classification": classification,
        "phishing_probability": prob,
        "confidence": confidence,
        "features": features,
        "security_indicators": indicators
    }


if __name__ == "__main__":
    test_urls = [
        "https://www.google.com",
        "https://github.com/explore",
        "http://192.168.1.10/paypal-update/login.php",
        "http://secure-appleid-verify-portal.top/account/confirm"
    ]
    print("Testing ML Predictions:")
    for u in test_urls:
        res = predict_url(u)
        print(f"URL: {u}")
        print(f"  -> Class: {res['classification']} | Probability: {res['phishing_probability']} | Confidence: {res['confidence']}%")

