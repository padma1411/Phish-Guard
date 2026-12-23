"""
PhishGuard AI - Comprehensive Automated Test Suite
Tests all page views and REST API endpoints using Flask test client.
"""

import os
import sys
import json

# Ensure project root in sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import app
from database.database import init_db

def run_all_tests():
    print("=" * 60)
    print("      PhishGuard AI - Automated Verification Suite")
    print("=" * 60)

    client = app.test_client()

    # 1. Test Page Routes
    pages = [
        ("/", "Home Page"),
        ("/dashboard", "Dashboard Page"),
        ("/history", "History Page"),
        ("/assistant", "AI Assistant Page"),
        ("/about", "About Page")
    ]

    print("[*] Testing Web Page Routes:")
    for path, name in pages:
        res = client.get(path)
        assert res.status_code == 200, f"Failed loading {name} ({path}): status {res.status_code}"
        print(f"  [PASS] {name} -> 200 OK")

    # 2. Test URL Validation & Empty URL
    print("\n[*] Testing URL Validation & Edge Cases:")
    res_empty = client.post("/api/analyze", json={"url": ""})
    assert res_empty.status_code == 400, "Empty URL did not return 400"
    print("  [PASS] Empty URL correctly rejected (400 Bad Request)")

    res_invalid = client.post("/api/analyze", json={"url": "abc"})
    assert res_invalid.status_code == 400, "Invalid URL did not return 400"
    print("  [PASS] Invalid URL correctly rejected (400 Bad Request)")

    # 3. Test URL Analysis (Benign URL)
    print("\n[*] Testing Benign URL Scan (/api/analyze):")
    res_benign = client.post("/api/analyze", json={"url": "https://www.google.com"})
    assert res_benign.status_code == 200, f"Benign URL scan failed: {res_benign.status_code}"
    data_benign = json.loads(res_benign.data)
    assert data_benign["success"] is True
    assert "scan_id" in data_benign
    benign_scan_id = data_benign["scan_id"]
    print(f"  [PASS] Benign Scan ID: {benign_scan_id}")
    print(f"         Classification: {data_benign['classification']}")
    print(f"         Risk Score:     {data_benign['risk_score']}/100")
    print(f"         Probability:    {data_benign['phishing_probability']}")

    # 4. Test URL Analysis (Suspicious / Phishing URL)
    print("\n[*] Testing Malicious / Phishing URL Scan (/api/analyze):")
    res_phish = client.post("/api/analyze", json={"url": "http://192.168.1.10/paypal-update/login.php?client_id=9872"})
    assert res_phish.status_code == 200, f"Phishing URL scan failed: {res_phish.status_code}"
    data_phish = json.loads(res_phish.data)
    assert data_phish["success"] is True
    phish_scan_id = data_phish["scan_id"]
    print(f"  [PASS] Phish Scan ID:  {phish_scan_id}")
    print(f"         Classification: {data_phish['classification']}")
    print(f"         Risk Score:     {data_phish['risk_score']}/100")
    print(f"         Probability:    {data_phish['phishing_probability']}")

    # 5. Test Result Page & Report Page
    print("\n[*] Testing Result & Report Dynamic Pages:")
    res_result = client.get(f"/result/{benign_scan_id}")
    assert res_result.status_code == 200, f"Result page failed: {res_result.status_code}"
    print(f"  [PASS] /result/{benign_scan_id} -> 200 OK")

    res_report = client.get(f"/report/{phish_scan_id}")
    assert res_report.status_code == 200, f"Report page failed: {res_report.status_code}"
    print(f"  [PASS] /report/{phish_scan_id} -> 200 OK")

    # 6. Test Stats API
    print("\n[*] Testing Dashboard Stats API (/api/stats):")
    res_stats = client.get("/api/stats")
    assert res_stats.status_code == 200
    stats = json.loads(res_stats.data)
    print(f"  [PASS] Total Scans in DB: {stats['total_scans']}")
    print(f"         Legitimate:        {stats['legitimate_count']}")
    print(f"         Suspicious:        {stats['suspicious_count']}")
    print(f"         Phishing:          {stats['phishing_count']}")
    print(f"         Avg Risk Score:    {stats['avg_risk_score']}")

    # 7. Test History API
    print("\n[*] Testing History API (/api/history):")
    res_hist = client.get("/api/history")
    assert res_hist.status_code == 200
    history = json.loads(res_hist.data)
    print(f"  [PASS] Retrieved {len(history['scans'])} scans from history.")

    # 8. Test Chatbot Endpoint (English, Telugu, Hindi)
    print("\n[*] Testing AI Assistant Chat Endpoint (/api/chat):")
    res_chat = client.post("/api/chat", json={"message": "What is phishing?", "language": "en"})
    assert res_chat.status_code == 200
    chat_reply = json.loads(res_chat.data)
    assert chat_reply.get("language") == "en"
    print("  [PASS] EN AI Assistant Reply Received:")
    print(f"         \"{chat_reply['reply'][:85]}...\"")

    res_chat_te = client.post("/api/chat", json={"message": "ఫిషింగ్ అంటే ఏమిటి?", "language": "te"})
    assert res_chat_te.status_code == 200
    chat_te = json.loads(res_chat_te.data)
    assert chat_te.get("language") == "te"
    assert any("\u0c00" <= ch <= "\u0c7f" for ch in chat_te["reply"]), "Expected Telugu text in reply"
    print("  [PASS] TE AI Assistant Reply Received (Telugu script verified)")

    res_chat_hi = client.post("/api/chat", json={"message": "फ़िशिंग क्या है?", "language": "hi"})
    assert res_chat_hi.status_code == 200
    chat_hi = json.loads(res_chat_hi.data)
    assert chat_hi.get("language") == "hi"
    assert any("\u0900" <= ch <= "\u097f" for ch in chat_hi["reply"]), "Expected Hindi text in reply"
    print("  [PASS] HI AI Assistant Reply Received (Hindi script verified)")

    # Also test cross-language prompt (English question while Telugu is selected)
    res_chat_cross = client.post("/api/chat", json={"message": "What is HTTPS?", "language": "te"})
    assert res_chat_cross.status_code == 200
    chat_cross = json.loads(res_chat_cross.data)
    assert any("\u0c00" <= ch <= "\u0c7f" for ch in chat_cross["reply"]), "Expected Telugu reply for EN question with lang=te"
    print("  [PASS] Cross-language AI Assistant Reply Verified (EN question + lang=te -> Telugu)")

    # 9. Test New Page Routes
    print("\n[*] Testing Extended Module Page Views:")
    ext_pages = [
        ("/email-analyzer", "Email Analyzer Page"),
        ("/screenshot-analyzer", "Screenshot Analyzer Page"),
        ("/qr-scanner", "QR Scanner Page")
    ]
    for path, name in ext_pages:
        res = client.get(path)
        assert res.status_code == 200, f"Failed loading {name} ({path}): status {res.status_code}"
        print(f"  [PASS] {name} -> 200 OK")

    # 10. Test Multilingual AI Explanations (Telugu & Hindi)
    print("\n[*] Testing Multilingual GenAI Explanations (/api/analyze):")
    res_te = client.post("/api/analyze", json={"url": "https://google.com", "language": "te"})
    assert res_te.status_code == 200
    data_te = json.loads(res_te.data)
    assert data_te["language"] == "te"
    print("  [PASS] Telugu explanation returned successfully.")

    res_hi = client.post("/api/analyze", json={"url": "https://google.com", "language": "hi"})
    assert res_hi.status_code == 200
    data_hi = json.loads(res_hi.data)
    assert data_hi["language"] == "hi"
    print("  [PASS] Hindi explanation returned successfully.")

    # 11. Test Brand Impersonation Detection
    print("\n[*] Testing Brand Impersonation Detection:")
    res_brand = client.post("/api/analyze", json={"url": "http://paypal.verify-account.top/login"})
    assert res_brand.status_code == 200
    data_brand = json.loads(res_brand.data)
    assert "brand_impersonation" in data_brand
    assert data_brand["brand_impersonation"]["is_impersonation"] is True
    print(f"  [PASS] Brand Impersonation detected: {data_brand['brand_impersonation']['target_brand']}")

    # 12. Test Email Analyzer API
    print("\n[*] Testing Email Analyzer API (/api/analyze-email):")
    sample_email = (
        "URGENT: Your bank account has been suspended within 24 hours. "
        "Immediate action required! Verify your password and PIN at http://bank-verify.xyz/login"
    )
    res_email = client.post("/api/analyze-email", json={"email_text": sample_email, "subject": "Account Alert"})
    assert res_email.status_code == 200
    data_email = json.loads(res_email.data)
    assert data_email["success"] is True
    assert data_email.get("scan_id") is not None
    assert data_email.get("scan_type") == "email"
    assert len(data_email["flags"]) > 0
    assert len(data_email["extracted_urls"]) == 1
    print(f"  [PASS] Email Analyzer saved scan #{data_email['scan_id']}, flagged {len(data_email['flags'])} triggers, extracted {len(data_email['extracted_urls'])} URL.")

    # 13. Test Screenshot Analyzer API
    print("\n[*] Testing Screenshot Analyzer API (/api/analyze-screenshot):")
    # Minimal 1x1 transparent PNG in base64
    dummy_b64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
    res_screen = client.post("/api/analyze-screenshot", json={"image_base64": dummy_b64, "associated_url": "https://example-login.test"})
    assert res_screen.status_code == 200
    data_screen = json.loads(res_screen.data)
    assert data_screen["success"] is True
    assert data_screen.get("scan_id") is not None
    assert data_screen.get("scan_type") == "screenshot"
    print(f"  [PASS] Screenshot Analyzer saved scan #{data_screen['scan_id']}: {data_screen.get('risk_level')}")

    # 14. Test QR Code URL Evaluation API (URL + Non-URL)
    print("\n[*] Testing QR Code Analyzer API (/api/analyze-qr):")
    res_qr = client.post("/api/analyze-qr", json={"url": "http://paypal.verify-account.top/login"})
    assert res_qr.status_code == 200
    data_qr = json.loads(res_qr.data)
    assert data_qr["success"] is True
    assert data_qr["is_url"] is True
    assert data_qr.get("scan_id") is not None
    assert data_qr.get("scan_type") == "qr"
    print(f"  [PASS] QR URL scan saved #{data_qr['scan_id']}: {data_qr.get('classification')}")

    res_qr_txt = client.post("/api/analyze-qr", json={"url": "WIFI:T:WPA;S:Guest;P:123456;;"})
    assert res_qr_txt.status_code == 200
    data_qr_txt = json.loads(res_qr_txt.data)
    assert data_qr_txt["success"] is True and data_qr_txt["is_url"] is False
    assert data_qr_txt.get("scan_id") is not None and data_qr_txt.get("scan_type") == "qr"
    print(f"  [PASS] QR non-URL scan saved #{data_qr_txt['scan_id']} (type=qr)")

    # Verify History filtering by scan_type returns ALL scan types
    for st, expected_id in [("email", data_email["scan_id"]), ("screenshot", data_screen["scan_id"]), ("qr", data_qr["scan_id"])]:
        rh = client.get(f"/api/history?scan_type={st}")
        assert rh.status_code == 200
        rows = json.loads(rh.data)["scans"]
        assert any(r["id"] == expected_id and r["scan_type"] == st for r in rows), f"{st} scan #{expected_id} missing from /api/history?scan_type={st}"
        rr = client.get(f"/result/{expected_id}")
        assert rr.status_code == 200, f"/result/{expected_id} failed for {st}"
        rp = client.get(f"/report/{expected_id}")
        assert rp.status_code == 200, f"/report/{expected_id} failed for {st}"
    print("  [PASS] All scan types (url, email, qr, screenshot) stored, filterable in /api/history, and viewable on /result & /report!")

    # 15. Test Firebase Authentication Integration & Endpoints
    print("\n[*] Testing Firebase Auth Routes & Modal Rendering:")
    res_login = client.get("/login")
    assert res_login.status_code == 302 and "auth=login" in res_login.headers.get("Location", "")
    print("  [PASS] /login redirects to /?auth=login")

    res_signup = client.get("/signup")
    assert res_signup.status_code == 302 and "auth=signup" in res_signup.headers.get("Location", "")
    print("  [PASS] /signup redirects to /?auth=signup")

    res_home = client.get("/")
    html = res_home.data.decode("utf-8")
    assert 'id="authModal"' in html and 'firebase-auth.js' in html
    assert 'id="authGoogleBtn"' in html and 'id="authGoogleSection"' in html
    assert 'id="authLoginForm"' in html and 'id="authSignupForm"' in html and 'id="authResetForm"' in html
    print("  [PASS] Auth Modal, Google (Gmail) Sign-In button, and firebase-auth.js rendered on /")

    res_me = client.get("/api/auth/me")
    assert res_me.status_code == 200
    assert json.loads(res_me.data)["authenticated"] is False
    print("  [PASS] /api/auth/me returns unauthenticated by default")

    res_sess_empty = client.post("/api/auth/session", json={})
    assert res_sess_empty.status_code == 400
    print("  [PASS] /api/auth/session rejects missing token (400 Bad Request)")

    res_logout = client.post("/api/auth/logout")
    assert res_logout.status_code == 200
    print("  [PASS] /api/auth/logout -> 200 OK")

    # 16. Test All 22 Indian Scheduled Languages + English Support
    print("\n[*] Testing All Indian Languages Registry & Translation API:")
    res_langs = client.get("/api/languages")
    assert res_langs.status_code == 200
    langs_data = json.loads(res_langs.data)
    assert langs_data["count"] == 23, f"Expected 23 languages, got {langs_data['count']}"
    codes = {item["code"] for item in langs_data["languages"]}
    expected_codes = {
        "en", "hi", "te", "ta", "bn", "mr", "gu", "kn", "ml", "pa", "or",
        "as", "ur", "sa", "ne", "kok", "mai", "doi", "brx", "ks", "mni", "sat", "sd"
    }
    assert expected_codes.issubset(codes), f"Missing languages: {expected_codes - codes}"
    rtl_codes = {item["code"] for item in langs_data["languages"] if item.get("rtl")}
    assert {"ur", "ks", "sd"}.issubset(rtl_codes), "Expected RTL flag for ur, ks, sd"
    print("  [PASS] /api/languages returned all 23 languages (EN + 22 Scheduled Indian Languages, RTL verified)")

    # Verify all 23 language <option> tags appear in navbar dropdown
    for code in expected_codes:
        assert f'value="{code}"' in html, f"Language option '{code}' missing from dropdown on /"
    print("  [PASS] All 23 language options rendered in navbar dropdown")

    # Verify /api/translate validation & English passthrough
    assert client.post("/api/translate", json={"language": "zz", "strings": {"a": "Hi"}}).status_code == 400
    assert client.post("/api/translate", json={"language": "ta", "strings": {}}).status_code == 400
    res_tr_en = client.post("/api/translate", json={"language": "en", "strings": {"nav_home": "Home"}})
    assert res_tr_en.status_code == 200
    tr_en_data = json.loads(res_tr_en.data)
    assert tr_en_data["translations"]["nav_home"] == "Home" and tr_en_data["source"] == "native"
    print("  [PASS] /api/translate validation & EN passthrough verified")

    # Verify /api/chat and /api/analyze accept arbitrary Indian language codes without error
    res_chat_ta = client.post("/api/chat", json={"message": "What is phishing?", "language": "ta"})
    assert res_chat_ta.status_code == 200 and json.loads(res_chat_ta.data)["language"] == "ta"
    res_scan_bn = client.post("/api/analyze", json={"url": "https://google.com", "language": "bn"})
    assert res_scan_bn.status_code == 200 and json.loads(res_scan_bn.data)["language"] == "bn"
    print("  [PASS] /api/chat (ta) & /api/analyze (bn) accept all Indian language codes cleanly")

    print("\n" + "=" * 60)
    print(" [✓] ALL 16 TEST SUITES COMPLETED SUCCESSFULLY!")
    print("=" * 60)

if __name__ == "__main__":
    run_all_tests()
