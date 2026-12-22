"""
PhishGuard AI - Main Flask Application Server
AI-Powered Phishing Website Detection and Explainable Security System.
"""

import os
import sys
import json
import urllib.request
import urllib.error
from flask import Flask, render_template, request, jsonify, redirect, url_for, session
from dotenv import load_dotenv

load_dotenv()

# Initialize Database
from database.database import (
    init_db,
    get_scan_by_id,
    get_all_scans,
    get_scan_stats
)
from services.url_analyzer import analyze_url_pipeline, validate_url
from services.email_analyzer import analyze_email_text
from services.screenshot_analyzer import analyze_screenshot
from services.qr_analyzer import analyze_qr_code
from services.genai_service import answer_chatbot_query
from services.translation_service import SUPPORTED_LANGUAGES, normalize_lang, translate_batch
from ml.train import train_phishing_model

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "phishguard_secure_token_2026")
app.config["FIREBASE_API_KEY"] = os.getenv("FIREBASE_API_KEY", "AIzaSyCg3dPyTQ0f2f98_2IhXO356CfqAy0TrVc")


def verify_firebase_id_token(id_token: str):
    """Verifies a Firebase ID token via Firebase Identity Toolkit REST API."""
    api_key = app.config["FIREBASE_API_KEY"]
    endpoint = f"https://identitytoolkit.googleapis.com/v1/accounts:lookup?key={api_key}"
    payload = json.dumps({"idToken": id_token}).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        body = json.loads(resp.read().decode("utf-8"))
        users = body.get("users") or []
        if not users:
            return None
        user = users[0]
        return {
            "uid": user.get("localId"),
            "email": user.get("email"),
            "name": user.get("displayName") or (user.get("email", "").split("@")[0]),
            "email_verified": bool(user.get("emailVerified", False))
        }

@app.context_processor
def inject_supported_languages():
    """Makes all 22 Indian Scheduled Languages + English available in every template."""
    return {"supported_languages": SUPPORTED_LANGUAGES}


@app.route("/api/languages", methods=["GET"])
def api_languages():
    """Returns English + all 22 Scheduled Languages of India."""
    return jsonify({
        "languages": [
            {"code": code, **meta} for code, meta in SUPPORTED_LANGUAGES.items()
        ],
        "count": len(SUPPORTED_LANGUAGES)
    }), 200


@app.route("/api/translate", methods=["POST"])
def api_translate():
    """Translates UI string dictionaries into any supported Indian language with disk caching."""
    data = request.get_json(force=True, silent=True) or {}
    target_lang = (data.get("language") or data.get("lang") or "").strip().lower()
    strings = data.get("strings")

    if not target_lang or target_lang not in SUPPORTED_LANGUAGES:
        return jsonify({"success": False, "error": "Unsupported language code."}), 400
    if not isinstance(strings, dict) or not strings:
        return jsonify({"success": False, "error": "Missing strings dictionary."}), 400

    res = translate_batch(strings, target_lang)
    return jsonify({"success": True, **res}), 200


# Ensure database is created on launch
init_db()

# Ensure ML model is trained if not already present
model_path = os.path.join(os.path.dirname(__file__), "models", "phishing_model.pkl")
if not os.path.exists(model_path):
    print("[*] Model not found on startup. Training Random Forest model...")
    train_phishing_model()


# -------------------------------------------------------------
# Web Page Views
# -------------------------------------------------------------

@app.route("/")
def index():
    """Homepage reproducing reference image UI."""
    return render_template("index.html", active_page="home")


@app.route("/dashboard")
def dashboard():
    """Security Analytics & Model Dashboard."""
    stats = get_scan_stats()
    return render_template("dashboard.html", active_page="dashboard", stats=stats)


@app.route("/history")
def history():
    """Scan History archive."""
    return render_template("history.html", active_page="history")


@app.route("/assistant")
def assistant():
    """AI Cybersecurity Assistant / Chatbot."""
    return render_template("chatbot.html", active_page="assistant")


@app.route("/about")
def about():
    """Educational About and Project Architecture page."""
    return render_template("about.html", active_page="about")


@app.route("/login")
def login_page():
    """Redirects to homepage with Firebase Login modal open."""
    return redirect(url_for("index", auth="login"))


@app.route("/signup")
def signup_page():
    """Redirects to homepage with Firebase Sign Up modal open."""
    return redirect(url_for("index", auth="signup"))


@app.route("/email-analyzer")
def email_analyzer():
    """Phishing Email & Social Engineering Analyzer."""
    return render_template("email_analyzer.html", active_page="email-analyzer")


@app.route("/screenshot-analyzer")
def screenshot_analyzer():
    """Website Screenshot Visual Phishing Analyzer."""
    return render_template("screenshot_analyzer.html", active_page="screenshot-analyzer")


@app.route("/qr-scanner")
def qr_scanner():
    """QR Code URL Safety Scanner."""
    return render_template("qr_scanner.html", active_page="qr-scanner")


@app.route("/result/<int:scan_id>")
def result(scan_id):
    """Detailed Security Inspection Result page."""
    scan = get_scan_by_id(scan_id)
    if not scan:
        return redirect(url_for("index"))
    return render_template("result.html", active_page="result", scan=scan)


@app.route("/report/<int:scan_id>")
def report(scan_id):
    """Printable / Exportable Security Audit Report."""
    scan = get_scan_by_id(scan_id)
    if not scan:
        return redirect(url_for("index"))
    return render_template("report.html", active_page="report", scan=scan)


# -------------------------------------------------------------
# REST API Endpoints
# -------------------------------------------------------------

@app.route("/api/analyze", methods=["POST"])
def api_analyze():
    """
    Analyzes input URL:
    Validates, extracts features, computes ML prediction & risk score,
    runs threat intelligence, generates GenAI explanation, and stores in SQLite.
    Supports optional language parameter ('en', 'te', 'hi').
    """
    try:
        data = request.get_json(force=True, silent=True) or {}
        raw_url = data.get("url", "").strip()
        language = normalize_lang(data.get("language", "en"))

        if not raw_url:
            return jsonify({"success": False, "error": "Please enter a valid website URL."}), 400

        result_payload = analyze_url_pipeline(raw_url, language=language)
        if not result_payload.get("success"):
            return jsonify(result_payload), 400

        return jsonify(result_payload), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "error": "An unexpected server error occurred during URL evaluation. Please try again."
        }), 500


@app.route("/api/analyze-email", methods=["POST"])
def api_analyze_email():
    """Analyzes email body text and headers for social engineering & phishing indicators."""
    try:
        data = request.get_json(force=True, silent=True) or {}
        email_text = data.get("email_text", "").strip()
        subject = data.get("subject", "").strip()
        sender = data.get("sender", "").strip()
        language = data.get("language", "en").strip().lower()

        if not email_text:
            return jsonify({"success": False, "error": "Please paste email content to analyze."}), 400

        result_data = analyze_email_text(email_text=email_text, subject=subject, sender=sender, language=language)
        return jsonify(result_data), 200

    except Exception as e:
        return jsonify({"success": False, "error": f"Email analysis error: {str(e)}"}), 500


@app.route("/api/analyze-screenshot", methods=["POST"])
def api_analyze_screenshot():
    """Analyzes visual screenshot via GenAI Vision or auxiliary heuristics."""
    try:
        data = request.get_json(force=True, silent=True) or {}
        image_b64 = data.get("image_base64", "")
        language = data.get("language", "en")
        associated_url = (data.get("associated_url") or "").strip()

        if not image_b64:
            # Check if multipart file was submitted
            if "image" in request.files:
                file = request.files["image"]
                import base64
                image_b64 = base64.b64encode(file.read()).decode("utf-8")
            else:
                return jsonify({"success": False, "error": "No screenshot image provided."}), 400

        result_data = analyze_screenshot(
            image_base64=image_b64,
            language=language,
            associated_url=associated_url
        )
        return jsonify(result_data), 200

    except Exception as e:
        return jsonify({"success": False, "error": f"Screenshot analysis error: {str(e)}"}), 500


@app.route("/api/analyze-qr", methods=["POST"])
def api_analyze_qr():
    """Evaluates QR code URL extraction safely."""
    try:
        data = request.get_json(force=True, silent=True) or {}
        qr_text = data.get("url", "") or data.get("qr_content", "")
        language = data.get("language", "en")

        if not qr_text:
            return jsonify({"success": False, "error": "No QR code URL/content provided."}), 400

        result_data = analyze_qr_code(qr_content=qr_text, language=language)
        return jsonify(result_data), 200

    except Exception as e:
        return jsonify({"success": False, "error": f"QR evaluation error: {str(e)}"}), 500


@app.route("/api/chat", methods=["POST"])
def api_chat():
    """Cybersecurity education assistant chatbot endpoint with multilingual support (EN, TE, HI)."""
    empty_msgs = {
        "en": "Please type a question about cybersecurity or website safety.",
        "te": "దయచేసి సైబర్ భద్రత లేదా వెబ్‌సైట్ రక్షణ గురించి ప్రశ్న టైప్ చేయండి.",
        "hi": "कृपया साइबर सुरक्षा या वेबसाइट सुरक्षा के बारे में एक प्रश्न टाइप करें।"
    }
    err_msgs = {
        "en": "I apologize, but I encountered a processing glitch. How else can I assist your cybersecurity query?",
        "te": "క్షమించండి, మీ ప్రశ్నను ప్రాసెస్ చేయడంలో సమస్య ఎదురైంది. నేను మీకు ఇంకా ఎలా సహాయపడగలను?",
        "hi": "क्षमा करें, आपके प्रश्न को प्रोसेस करने में एक त्रुटि आई। मैं आपकी और कैसे सहायता कर सकता हूँ?"
    }
    language = "en"
    try:
        data = request.get_json(force=True, silent=True) or {}
        message = data.get("message", "").strip()
        context = data.get("context", {})
        language = normalize_lang(data.get("language", "en"))

        if not message:
            return jsonify({"reply": empty_msgs.get(language, empty_msgs["en"]), "language": language}), 400

        reply = answer_chatbot_query(message, context=context, language=language)
        return jsonify({"reply": reply, "language": language}), 200

    except Exception as e:
        return jsonify({
            "reply": err_msgs.get(language, err_msgs["en"]),
            "language": language
        }), 500


@app.route("/api/history", methods=["GET"])
def api_history():
    """Returns past scans across all types (url, email, qr, screenshot) with optional filters."""
    filter_class = request.args.get("classification")
    search_query = request.args.get("search")
    scan_type = request.args.get("scan_type")
    limit = request.args.get("limit", default=100, type=int) or 100
    scans = get_all_scans(
        filter_class=filter_class,
        search_query=search_query,
        scan_type=scan_type,
        limit=min(limit, 500)
    )
    return jsonify({"scans": scans}), 200


@app.route("/api/stats", methods=["GET"])
def api_stats():
    """Returns aggregated scan metrics for live dashboard graphs."""
    stats = get_scan_stats()
    return jsonify(stats), 200


@app.route("/api/scan/<int:scan_id>", methods=["GET"])
def api_get_scan(scan_id):
    """Returns full scan detail payload in JSON."""
    scan = get_scan_by_id(scan_id)
    if not scan:
        return jsonify({"error": "Scan not found"}), 404
    return jsonify(scan), 200


# -------------------------------------------------------------
# Firebase Authentication Session Endpoints
# -------------------------------------------------------------

@app.route("/api/auth/session", methods=["POST"])
def api_auth_session():
    """Verifies a Firebase ID token and stores the authenticated user in Flask session."""
    data = request.get_json(force=True, silent=True) or {}
    id_token = (data.get("idToken") or "").strip()
    if not id_token:
        return jsonify({"success": False, "error": "Missing Firebase ID token."}), 400

    try:
        verified_user = verify_firebase_id_token(id_token)
        if not verified_user:
            return jsonify({"success": False, "error": "Invalid Firebase token."}), 401
        session["user"] = verified_user
        return jsonify({"success": True, "user": verified_user}), 200
    except urllib.error.HTTPError:
        return jsonify({"success": False, "error": "Firebase token verification failed."}), 401
    except urllib.error.URLError:
        return jsonify({"success": False, "error": "Unable to reach Firebase verification service."}), 503


@app.route("/api/auth/logout", methods=["POST"])
def api_auth_logout():
    """Clears the Flask session user."""
    session.pop("user", None)
    return jsonify({"success": True}), 200


@app.route("/api/auth/me", methods=["GET"])
def api_auth_me():
    """Returns the currently synced authenticated user, if any."""
    user = session.get("user")
    return jsonify({"authenticated": bool(user), "user": user}), 200


# -------------------------------------------------------------
# Server Entrypoint
# -------------------------------------------------------------

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    print("=" * 60)
    print("                     PhishGuard AI")
    print("   AI-Powered Phishing Website Detection & Explainable Security")
    print("=" * 60)
    print(f" * Server running locally on: http://127.0.0.1:{port}")
    print(" * Ready for URL security analysis.")
    print("=" * 60)
    app.run(host="127.0.0.1", port=port, debug=True)

