"""
PhishGuard AI - Generative AI Explainability & Assistant Service
Connects to Google Gemini API (or provides a deterministic explainable reasoning engine)
to translate technical features and ML outputs into educational security explanations.
"""

import os
import json
import requests
from dotenv import load_dotenv
from services.translation_service import SUPPORTED_LANGUAGES, normalize_lang, translate_text, translate_batch

load_dotenv()


def generate_local_explainable_analysis(
    url: str,
    classification: str,
    risk_score: int,
    ml_probability: float,
    features: dict,
    indicators: list,
    threat_intel: dict,
    language: str = "en"
) -> dict:
    """
    Deterministic explainable security reasoning engine with Multilingual support (EN, TE, HI).
    """
    key_signals = []
    if features.get("has_ip", 0) == 1:
        key_signals.append("Direct IP address hosting without DNS domain resolution")
    if features.get("has_https", 1) == 0:
        key_signals.append("Lack of HTTPS transport layer security encryption (HTTP only)")
    if features.get("is_shortened", 0) == 1:
        key_signals.append("Use of a URL shortening gateway which masks the true target")
    if features.get("has_at_symbol", 0) == 1:
        key_signals.append("Embedded '@' character typically used to spoof genuine hostnames")
    if features.get("suspicious_keyword_count", 0) > 0:
        key_signals.append(f"Contains {features.get('suspicious_keyword_count')} security/auth related tokens in URL string")
    if features.get("num_subdomains", 0) >= 3:
        key_signals.append(f"Excessive subdomain nesting ({features.get('num_subdomains')} levels)")
    if features.get("url_length", 0) > 75:
        key_signals.append(f"Unusually long URL structure ({features.get('url_length')} characters)")

    # 1. Telugu (తెలుగు) Translations
    if language == "te":
        if classification == "Phishing":
            summary = (
                f"ఆటోమేటెడ్ సెక్యూరిటీ అంచనా ప్రకారం **{url}** **హై రిస్క్ (High Risk)** ఫిషింగ్ వెబ్‌సైట్‌గా గుర్తించబడింది. "
                f"దీని రిస్క్ స్కోర్ **{risk_score}/100**, మరియు మెషిన్ లెర్నింగ్ ఫిషింగ్ సంభావ్యత **{round(ml_probability * 100, 1)}%**."
            )
            explanation = (
                f"### భద్రతా విశ్లేషణ నివేదిక\n\n"
                f"{summary}\n\n"
                f"#### గుర్తించబడిన ముఖ్య ప్రమాద కారకాలు:\n"
                + "\n".join([f"- **{sig}**" for sig in (key_signals or ["URL నిర్మాణం అసాధారణంగా ఉంది"])]) +
                f"\n\n#### త్రెట్ ఇంటెలిజెన్స్ స్థితి:\n"
                f"- {threat_intel.get('message', 'నిష్క్రియాత్మక తనిఖీ పూర్తయింది.')}\n\n"
                f"*ముఖ్య గమనిక: బ్యాంకులు లేదా అధీకృత సంస్థలు ఎల్లప్పుడూ ఇటువంటి అనుమానాస్పద లింక్‌ల ద్వారా పాస్‌వర్డ్‌లు అడగవు.*"
            )
            recommendations = [
                "ఈ వెబ్‌సైట్‌లో పాస్‌వర్డ్‌లు, పిన్‌లు, ఓటీపీలు (OTP) నమోదు చేయవద్దు.",
                "ఈ లింక్ ద్వారా ఏ ఫైల్‌ను డౌన్‌లోడ్ చేయవద్దు.",
                "మీరు ఇప్పటికే సమాచారాన్ని నమోదు చేసి ఉంటే, వెంటనే అధికారిక వెబ్‌సైట్‌కు వెళ్లి పాస్‌వర్డ్ మార్చండి.",
                "ఈ మెసేజ్ లేదా ఈమెయిల్‌ను ఫిషింగ్ లేదా స్పామ్‌గా రిపోర్ట్ చేయండి."
            ]
        elif classification == "Suspicious":
            summary = (
                f"ఆటోమేటెడ్ అసెస్‌మెంట్ ప్రకారం **{url}** **అనుమానాస్పదంగా (Suspicious)** గుర్తించబడింది (రిస్క్ స్కోర్: **{risk_score}/100**)."
            )
            explanation = (
                f"### భద్రతా విశ్లేషణ నివేదిక\n\n"
                f"{summary}\n\n"
                f"డొమైన్ పేరును జాగ్రత్తగా అక్షరాల వారీగా తనిఖీ చేయండి. అనధికారిక లాగిన్ పేజీల పట్ల అప్రమత్తంగా ఉండండి."
            )
            recommendations = [
                "సున్నితమైన లాగిన్ లేదా చెల్లింపు వివరాలను నమోదు చేయవద్దు.",
                "డొమైన్ స్పెల్లింగ్‌ను ఖచ్చితంగా సరిచూసుకోండి.",
                "అధికారిక వెబ్‌సైట్ ద్వారా మాత్రమే యాక్సెస్ చేయండి."
            ]
        else:
            summary = (
                f"**{url}** తక్కువ ప్రమాదం గల **సురక్షితమైన (Legitimate)** వెబ్‌సైట్‌గా గుర్తించబడింది (రిస్క్ స్కోర్: **{risk_score}/100**)."
            )
            explanation = (
                f"### భద్రతా విశ్లేషణ నివేదిక\n\n"
                f"{summary}\n\n"
                f"ఇది సాధారణ వెబ్ ప్రమాణాలకు అనుగుణంగా ఉంది మరియు సరైన HTTPS ఎన్‌క్రిప్షన్‌ను కలిగి ఉంది."
            )
            recommendations = [
                "వెబ్‌సైట్ సురక్షితంగా ఉన్నట్లు కనిపిస్తోంది.",
                "బ్రౌజర్‌లోని ప్యాడ్‌లాక్ (తాళం చిహ్నం) సరైనదేనా అని ఎల్లప్పుడూ ధృవీకరించుకోండి.",
                "డిజిటల్ చెల్లింపుల సమయంలో అప్రమత్తంగా ఉండండి."
            ]

    # 2. Hindi (हिन्दी) Translations
    elif language == "hi":
        if classification == "Phishing":
            summary = (
                f"स्वचालित सुरक्षा मूल्यांकन के अनुसार **{url}** को **उच्च जोखिम (High Risk)** फ़िशिंग वेबसाइट के रूप में पहचाना गया है। "
                f"इसका रिस्क स्कोर **{risk_score}/100** और एमएल फ़िशिंग संभावना **{round(ml_probability * 100, 1)}%** है।"
            )
            explanation = (
                f"### सुरक्षा मूल्यांकन विवरण\n\n"
                f"{summary}\n\n"
                f"#### पाए गए प्रमुख जोखिम संकेत:\n"
                + "\n".join([f"- **{sig}**" for sig in (key_signals or ["असामान्य URL संरचना"])]) +
                f"\n\n#### थ्रेट इंटेलिजेंस स्थिति:\n"
                f"- {threat_intel.get('message', 'निष्क्रिय सुरक्षा जांच पूरी हुई।')}\n\n"
                f"*महत्वपूर्ण: प्रामाणिक संगठन कभी भी संदिग्ध लिंक के माध्यम से क्रेडेंशियल नहीं मांगते हैं।*"
            )
            recommendations = [
                "इस वेबसाइट पर कोई भी पासवर्ड, पिन या ओटीपी (OTP) दर्ज न करें।",
                "इस लिंक से कोई भी फ़ाइल डाउनलोड या रन न करें।",
                "यदि आपने विवरण दर्ज कर दिया है, तो तुरंत आधिकारिक पोर्टल पर जाकर अपना पासवर्ड बदलें।",
                "इस संदेश या ईमेल को फ़िशिंग के रूप में रिपोर्ट करें।"
            ]
        elif classification == "Suspicious":
            summary = (
                f"स्वचालित सुरक्षा मूल्यांकन ने **{url}** को **संदिग्ध (Suspicious)** के रूप में वर्गीकृत किया है (जोखिम स्कोर: **{risk_score}/100**)।"
            )
            explanation = (
                f"### सुरक्षा मूल्यांकन विवरण\n\n"
                f"{summary}\n\n"
                f"डोमेन नाम की वर्तनी (Spelling) को ध्यान से सत्यापित करें और अनधिकृत पृष्ठों से सावधान रहें।"
            )
            recommendations = [
                "संवेदनशील प्रमाणीकरण या वित्तीय विवरण दर्ज करने से बचें।",
                "डोमेन स्पेलिंग की जांच करें कि कोई मिलता-जुलता नकली नाम तो नहीं है।",
                "आधिकारिक साइट को सीधे ब्राउज़र बुकमार्क से खोलें।"
            ]
        else:
            summary = (
                f"**{url}** को **वैध एवं सुरक्षित (Legitimate)** वेबसाइट के रूप में वर्गीकृत किया गया है (जोखिम स्कोर: **{risk_score}/100**)।"
            )
            explanation = (
                f"### सुरक्षा मूल्यांकन विवरण\n\n"
                f"{summary}\n\n"
                f"URL संरचना वैध मानकों का पालन करती है और इसमें मानक HTTPS सुरक्षा सक्षम है।"
            )
            recommendations = [
                "यह वेबसाइट संरचनात्मक रूप से सुरक्षित प्रतीत होती है।",
                "सुनिश्चित करें कि ब्राउज़र में पैडलॉक (ताला) आइकन सक्रिय रहे।",
                "हमेशा सतर्क रहकर ब्राउज़ करें।"
            ]

    # 3. Default English (and auto-translate for other 20 Indian Scheduled Languages)
    else:
        if classification == "Phishing":
            summary = (
                f"The automated assessment flagged **{url}** as a **High Risk** website "
                f"with a risk score of **{risk_score}/100** and a machine learning phishing probability "
                f"of **{round(ml_probability * 100, 1)}%**. The URL exhibits multiple structural anomalies "
                f"commonly associated with credential harvesting and brand impersonation attacks."
            )
            explanation = (
                f"### Security Assessment Breakdown\n\n"
                f"{summary}\n\n"
                f"#### Key Risk Drivers Observed:\n"
                + "\n".join([f"- **{sig}**" for sig in (key_signals or ["Structural entropy and lexical irregularity"])]) +
                f"\n\n#### Threat Intelligence Verdict:\n"
                f"- {threat_intel.get('message', 'Passive threat checks completed.')}\n\n"
                f"*Important: This evaluation is based on passive lexical and structural heuristics. "
                f"Legitimate organizations never ask for credentials via unverified or obfuscated links.*"
            )
            recommendations = [
                "Do NOT enter any passwords, PINs, OTPs, or personal identity details on this website.",
                "Do not download or execute any files provided by this link.",
                "If you received this via email or SMS, report the sender as phishing/spam.",
                "If you already entered account credentials, immediately navigate to the authentic service website and change your password."
            ]

        elif classification == "Suspicious":
            summary = (
                f"The automated assessment flagged **{url}** as **Suspicious** "
                f"with an elevated risk score of **{risk_score}/100**. While not confirmed as an active malicious "
                f"campaign, several observable patterns warrant caution before interacting."
            )
            explanation = (
                f"### Security Assessment Breakdown\n\n"
                f"{summary}\n\n"
                f"#### Notable Factors:\n"
                + "\n".join([f"- **{sig}**" for sig in (key_signals or ["Unusual path or parameter structure"])]) +
                f"\n\n#### Guidance:\n"
                f"- Verify the exact domain name letter-by-letter to protect against typosquatting.\n"
                f"- Look for official verification badges or contact the company through their known telephone or official app."
            )
            recommendations = [
                "Avoid submitting sensitive authentication or payment details.",
                "Double-check domain spelling for transposed letters or spoofed top-level domains.",
                "Verify the link destination by manually navigating to the organization's official homepage."
            ]

        else:
            summary = (
                f"The automated assessment classified **{url}** as **Legitimate / Low Risk** "
                f"with a risk score of **{risk_score}/100** (Phishing probability: {round(ml_probability * 100, 1)}%). "
                f"The structural pattern matches normal, benign web conventions."
            )
            explanation = (
                f"### Security Assessment Breakdown\n\n"
                f"{summary}\n\n"
                f"#### Observed Health Indicators:\n"
                f"- Valid standard domain naming convention.\n"
                f"- Active HTTPS security protocol.\n"
                f"- No obfuscated IP addresses, '@' redirects, or deceptive credential-stealing parameters detected.\n\n"
                f"*Note: Even low-risk websites can be temporarily compromised. Always practice vigilant browsing hygiene.*"
            )
            recommendations = [
                "Site appears benign according to URL structural analysis.",
                "Ensure the browser padlock icon remains valid throughout your session.",
                "Always verify URLs before entering critical financial information."
            ]

    # Auto-translate local explanation & recommendations for other Indian Scheduled Languages
    if language not in ("en", "te", "hi"):
        payload = {"summary": summary, "explanation": explanation}
        for idx, rec in enumerate(recommendations):
            payload[f"rec_{idx}"] = rec
        for idx, sig in enumerate(key_signals):
            payload[f"sig_{idx}"] = sig
        tr = translate_batch(payload, language, use_cache=False)
        tmap = tr.get("translations") or {}
        if tr.get("translated_count", 0) > 0:
            summary = tmap.get("summary", summary)
            explanation = tmap.get("explanation", explanation)
            recommendations = [tmap.get(f"rec_{i}", r) for i, r in enumerate(recommendations)]
            key_signals = [tmap.get(f"sig_{i}", s) for i, s in enumerate(key_signals)]

    return {
        "summary": summary,
        "explanation": explanation,
        "key_signals": key_signals if key_signals else ["Standard URL structure"],
        "recommendations": recommendations,
        "language": language,
        "provider": "PhishGuard Explainable AI Engine"
    }


def generate_security_explanation(
    url: str,
    classification: str,
    risk_score: int,
    ml_probability: float,
    features: dict,
    indicators: list,
    threat_intel: dict,
    language: str = "en"
) -> dict:
    """
    Generates explainable cybersecurity analysis with language support (English, Telugu, Hindi).
    """
    api_key = os.getenv("GENAI_API_KEY", "").strip()

    # Fallback to local deterministic engine if no API key
    if not api_key or api_key == "your_gemini_api_key_here":
        return generate_local_explainable_analysis(
            url, classification, risk_score, ml_probability, features, indicators, threat_intel, language=language
        )

    language = normalize_lang(language)
    meta = SUPPORTED_LANGUAGES[language]
    lang_instructions = {
        "te": "Respond in Telugu (తెలుగు). Keep URLs, technical feature names, and numerical values in English.",
        "hi": "Respond in Hindi (हिन्दी). Keep URLs, technical feature names, and numerical values in English.",
        "en": "Respond in clear, professional English."
    }.get(
        language,
        f"Respond strictly in {meta['name']} ({meta['native']}). Keep URLs, brand names, technical feature names, and numerical values clear."
    )

    # Prompt construction adhering to safe ethical cybersecurity rules
    prompt = f"""You are a cybersecurity education assistant for PhishGuard AI.
Analyze the automated security assessment below.

TARGET URL: {url}
ML CLASSIFICATION: {classification}
ML PROBABILITY: {ml_probability}
RISK SCORE (0-100): {risk_score}
LANGUAGE: {lang_instructions}
OBSERVED FEATURES:
- Length: {features.get('url_length')}
- Has HTTPS: {features.get('has_https')}
- Host is IP: {features.get('has_ip')}
- URL Shortened: {features.get('is_shortened')}
- Suspicious Keywords Count: {features.get('suspicious_keyword_count')}
- Subdomains Count: {features.get('num_subdomains')}
THREAT INTELLIGENCE STATUS: {threat_intel.get('message', 'None')}

Please provide your response in valid JSON format with the following keys:
- "summary": A 2-sentence user-friendly overview in the requested language.
- "explanation": Detailed explanation in Markdown explaining why this risk level was assigned and which observed characteristics contributed to it.
- "key_signals": An array of strings listing the top observed warning or safety factors.
- "recommendations": An array of 3 to 4 concrete action steps the user should take right now.

Constraints:
- Clearly distinguish observed signals from assumptions.
- Do not claim absolute certainty.
- Do not ask for or collect passwords, OTPs, or financial secrets.
- Do not invent security findings.
"""

    try:
        endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
        payload = {
            "contents": [{
                "parts": [{"text": prompt}]
            }],
            "generationConfig": {
                "temperature": 0.3,
                "maxOutputTokens": 1000
            }
        }

        response = requests.post(
            endpoint,
            headers={"Content-Type": "application/json"},
            json=payload,
            timeout=8
        )

        if response.status_code == 200:
            result_data = response.json()
            raw_text = result_data["candidates"][0]["content"]["parts"][0]["text"].strip()
            
            # Extract JSON block if enclosed in markdown code fences
            if "```json" in raw_text:
                raw_text = raw_text.split("```json")[1].split("```")[0].strip()
            elif "```" in raw_text:
                raw_text = raw_text.split("```")[1].split("```")[0].strip()

            parsed = json.loads(raw_text)
            parsed["provider"] = "Google Gemini 1.5 Flash (GenAI API)"
            parsed["language"] = language
            return parsed
        else:
            # API returned error status, fallback cleanly
            local_res = generate_local_explainable_analysis(
                url, classification, risk_score, ml_probability, features, indicators, threat_intel, language=language
            )
            local_res["provider"] = f"PhishGuard Explainable Engine (Gemini API returned status {response.status_code})"
            return local_res

    except Exception:
        local_res = generate_local_explainable_analysis(
            url, classification, risk_score, ml_probability, features, indicators, threat_intel, language=language
        )
        local_res["provider"] = "PhishGuard Explainable Engine (Fallback)"
        return local_res


def answer_chatbot_query(message: str, context: dict = None, language: str = "en") -> str:
    """
    Answers user cybersecurity queries for the AI Cybersecurity Assistant.
    Provides helpful, educational, safe cybersecurity answers in EN, TE, or HI.
    """
    api_key = os.getenv("GENAI_API_KEY", "").strip()
    language = normalize_lang(language)
    meta = SUPPORTED_LANGUAGES[language]
    native_lang = language if language in ("en", "te", "hi") else "en"

    msg_lower = message.lower().strip()

    # Multilingual FAQ knowledge base (matched by EN / TE / HI triggers)
    faq_entries = [
        {
            "triggers": ["what is phishing", "ఫిషింగ్ అంటే", "फ़िशिंग क्या है", "phishing"],
            "en": (
                "**Phishing** is a form of social engineering where attackers impersonate trustworthy entities "
                "(such as banks, tech providers, or government agencies) via deceptive websites, emails, or messages. "
                "Their goal is typically to trick victims into revealing sensitive credentials, credit card details, "
                "or two-factor authentication codes."
            ),
            "te": (
                "**ఫిషింగ్ (Phishing)** అనేది ఒక రకమైన సైబర్ మోసం. ఇందులో దాడులు చేసేవారు బ్యాంకులు, టెక్ కంపెనీలు "
                "లేదా ప్రభుత్వ సంస్థల పేరుతో నకిలీ వెబ్‌సైట్‌లు, ఈమెయిల్‌లు లేదా మెసేజ్‌లను పంపుతారు. మీ పాస్‌వర్డ్‌లు, "
                "బ్యాంక్/కార్డ్ వివరాలు లేదా OTPలను దొంగిలించడమే వీరి ప్రధాన లక్ష్యం."
            ),
            "hi": (
                "**फ़िशिंग (Phishing)** एक प्रकार की सोशल इंजीनियरिंग है जिसमें हमलावर विश्वसनीय संस्थाओं "
                "(जैसे बैंक, टेक कंपनियाँ या सरकारी एजेंसियाँ) की नकल करके नकली वेबसाइट, ईमेल या संदेश भेजते हैं। "
                "उनका उद्देश्य आपके पासवर्ड, क्रेडिट कार्ड विवरण या OTP चुराना होता है।"
            ),
        },
        {
            "triggers": ["why can a url be suspicious", "url suspicious", "అనుమానాస్పదంగా ఎందుకు", "संदिग्ध क्यों"],
            "en": (
                "A URL can be suspicious due to several telltale patterns:\n"
                "1. **Raw IP addresses** used instead of a registered domain (e.g. `http://192.168.1.5/login`).\n"
                "2. **Excessive subdomains** masquerading as known brands (e.g. `paypal.verify.account-security.top`).\n"
                "3. **Typosquatting** with slight misspellings (e.g. `gooogle.com` or `paypa1.com`).\n"
                "4. **Missing HTTPS encryption** on sensitive login or payment forms.\n"
                "5. **Obfuscated short links** that hide the real landing page."
            ),
            "te": (
                "ఒక URL ఈ క్రింది కారణాల వల్ల అనుమానాస్పదంగా కనిపించవచ్చు:\n"
                "1. నమోదైన డొమైన్‌కు బదులుగా **రా IP చిరునామా** ఉండటం (ఉదా. `http://192.168.1.5/login`).\n"
                "2. ప్రముఖ బ్రాండ్ల పేరుతో **అదనపు సబ్‌డొమైన్‌లు** ఉండటం (ఉదా. `paypal.verify.account-security.top`).\n"
                "3. **స్పెల్లింగ్ మార్పులు (Typosquatting)** (ఉదా. `gooogle.com` లేదా `paypa1.com`).\n"
                "4. లాగిన్ లేదా చెల్లింపు పేజీలలో **HTTPS ఎన్‌క్రిప్షన్ లేకపోవడం**.\n"
                "5. అసలు వెబ్‌సైట్‌ను దాచే **షార్ట్ లింక్‌లు** ఉపయోగించడం."
            ),
            "hi": (
                "एक URL निम्न कारणों से संदिग्ध हो सकता है:\n"
                "1. पंजीकृत डोमेन की जगह **रॉ IP पता** होना (जैसे `http://192.168.1.5/login`)।\n"
                "2. प्रसिद्ध ब्रांड की नकल करने वाले **अधिक सबडोमेन** (जैसे `paypal.verify.account-security.top`)।\n"
                "3. **स्पेलिंग की गलती (Typosquatting)** (जैसे `gooogle.com` या `paypa1.com`)।\n"
                "4. लॉगिन या भुगतान पेजों पर **HTTPS एन्क्रिप्शन न होना**।\n"
                "5. असली पेज को छिपाने वाले **शॉर्ट लिंक** का उपयोग।"
            ),
        },
        {
            "triggers": ["what is https", "https అంటే", "https क्या है"],
            "en": (
                "**HTTPS (HyperText Transfer Protocol Secure)** encrypts the communication channel between your web browser "
                "and the website's server using TLS/SSL. It prevents adversaries on the same network (e.g. public Wi-Fi) from "
                "eavesdropping or tampering with your data.\n\n"
                "*Important:* HTTPS ensures *encryption in transit*, but it does not guarantee a website is legitimate—many "
                "modern phishing sites acquire free SSL certificates."
            ),
            "te": (
                "**HTTPS (HyperText Transfer Protocol Secure)** TLS/SSL ద్వారా మీ బ్రౌజర్ మరియు వెబ్‌సైట్ సర్వర్ మధ్య "
                "సమాచారాన్ని ఎన్‌క్రిప్ట్ చేస్తుంది. ఇది పబ్లిక్ Wi-Fi వంటి నెట్‌వర్క్‌లలో మీ డేటాను ఇతరులు చూడకుండా రక్షిస్తుంది.\n\n"
                "*ముఖ్య గమనిక:* HTTPS డేటా రక్షణను మాత్రమే ఇస్తుంది—ఒక వెబ్‌సైట్ 100% నిజమైనదని హామీ ఇవ్వదు. "
                "చాలా ఆధునిక ఫిషింగ్ సైట్లు కూడా ఉచిత SSL సర్టిఫికెట్‌లను ఉపయోగిస్తాయి."
            ),
            "hi": (
                "**HTTPS (HyperText Transfer Protocol Secure)** TLS/SSL का उपयोग करके आपके ब्राउज़र और वेबसाइट सर्वर "
                "के बीच डेटा को एन्क्रिप्ट करता है। यह पब्लिक Wi-Fi जैसे नेटवर्क पर हमलावरों को आपका डेटा देखने या बदलने से रोकता है।\n\n"
                "*महत्वपूर्ण:* HTTPS केवल *डेटा सुरक्षा* सुनिश्चित करता है, यह गारंटी नहीं देता कि वेबसाइट असली है—कई फ़िशिंग साइटें भी "
                "मुफ्त SSL प्रमाणपत्र प्राप्त कर लेती हैं।"
            ),
        },
        {
            "triggers": ["clicked a suspicious link", "after clicking", "అనుమానాస్పద లింక్ క్లిక్", "संदिग्ध लिंक पर क्लिक"],
            "en": (
                "If you clicked a suspicious link:\n"
                "1. **Do NOT enter any data:** Immediately close the browser tab.\n"
                "2. **If you entered a password:** Change your password immediately on the genuine service website, and terminate all active sessions.\n"
                "3. **Enable Multi-Factor Authentication (MFA):** Use an authenticator app rather than SMS if possible.\n"
                "4. **Run an Antivirus Scan:** Ensure no malicious payloads or extensions were downloaded.\n"
                "5. **Monitor Your Accounts:** Watch for unauthorized login alerts or unfamiliar financial transactions."
            ),
            "te": (
                "మీరు అనుమానాస్పద లింక్ క్లిక్ చేసి ఉంటే ఈ చర్యలు తీసుకోండి:\n"
                "1. **ఏ వివరాలూ నమోదు చేయవద్దు:** వెంటనే ఆ బ్రౌజర్ ట్యాబ్‌ను మూసివేయండి.\n"
                "2. **పాస్‌వర్డ్ నమోదు చేసి ఉంటే:** వెంటనే అసలు వెబ్‌సైట్‌కు వెళ్లి పాస్‌వర్డ్ మార్చండి మరియు అన్ని యాక్టివ్ సెషన్‌లను లాగ్ అవుట్ చేయండి.\n"
                "3. **MFA / 2FA ప్రారంభించండి:** సాధ్యమైనంతవరకు అథెంటికేటర్ యాప్‌ను ఉపయోగించండి.\n"
                "4. **యాంటీవైరస్ స్కాన్ చేయండి:** ఏదైనా హానికరమైన ఫైల్ డౌన్‌లోడ్ అయిందో తనిఖీ చేయండి.\n"
                "5. **ఖాతాలను గమనించండి:** అనధికార లాగిన్ లేదా బ్యాంక్ లావాదేవీలపై అప్రమత్తంగా ఉండండి."
            ),
            "hi": (
                "यदि आपने किसी संदिग्ध लिंक पर क्लिक कर दिया है:\n"
                "1. **कोई भी डेटा दर्ज न करें:** तुरंत ब्राउज़र टैब बंद करें।\n"
                "2. **यदि आपने पासवर्ड दर्ज कर दिया है:** तुरंत असली वेबसाइट पर जाकर पासवर्ड बदलें और सभी सक्रिय सत्र बंद करें।\n"
                "3. **MFA / 2FA चालू करें:** SMS की बजाय ऑथेंटिकेटर ऐप का उपयोग करें।\n"
                "4. **एंटीवायरस स्कैन चलाएं:** जांचें कि कोई खतरनाक फ़ाइल डाउनलोड तो नहीं हुई।\n"
                "5. **अपने खातों पर नज़र रखें:** अनधिकृत लॉगिन या अज्ञात लेनदेन की जांच करें।"
            ),
        },
        {
            "triggers": ["fake login page", "identify a fake login", "నకిలీ లాగిన్ పేజీ", "नकली लॉगिन पेज"],
            "en": (
                "To spot a fake login page:\n"
                "- **Inspect the address bar:** Check the root domain carefully before typing credentials.\n"
                "- **Check for urgency:** Phishing sites frequently threaten account suspension or financial penalties.\n"
                "- **Password Manager Test:** A password manager will NOT auto-fill your credentials if the domain does not match exactly.\n"
                "- **Check SSL Certificate:** Click the padlock to confirm who the certificate was issued to."
            ),
            "te": (
                "నకిలీ లాగిన్ పేజీని గుర్తించడానికి చిట్కాలు:\n"
                "- **అడ్రస్ బార్ తనిఖీ చేయండి:** వివరాలు టైప్ చేసే ముందు అసలు డొమైన్ పేరును అక్షరాల వారీగా చూడండి.\n"
                "- **తొందరపాటు గమనించండి:** ఫిషింగ్ సైట్లు తరచుగా ఖాతా మూసివేస్తామని భయపెడతాయి.\n"
                "- **పాస్‌వర్డ్ మేనేజర్ పరీక్ష:** డొమైన్ సరిపోలకపోతే పాస్‌వర్డ్ మేనేజర్ ఆటో-ఫిల్ చేయదు.\n"
                "- **SSL సర్టిఫికెట్ చూడండి:** ప్యాడ్‌లాక్ చిహ్నంపై క్లిక్ చేసి సర్టిఫికెట్ ఎవరి పేరు మీద ఉందో తనిఖీ చేయండి."
            ),
            "hi": (
                "नकली लॉगिन पेज पहचानने के तरीके:\n"
                "- **एड्रेस बार जांचें:** लॉगिन विवरण दर्ज करने से पहले मुख्य डोमेन को ध्यान से पढ़ें।\n"
                "- **जल्दबाज़ी पर ध्यान दें:** फ़िशिंग साइटें अक्सर खाता बंद करने की धमकी देती हैं।\n"
                "- **पासवर्ड मैनेजर टेस्ट:** यदि डोमेन बिल्कुल समान नहीं है तो पासवर्ड मैनेजर ऑटो-फ़िल नहीं करेगा।\n"
                "- **SSL प्रमाणपत्र देखें:** पैडलॉक पर क्लिक करके देखें कि प्रमाणपत्र किसे जारी किया गया है।"
            ),
        },
        {
            "triggers": ["shortened url", "షార్ట్ url", "शॉर्ट url"],
            "en": (
                "A **shortened URL** is a link redirector (such as `bit.ly` or `tinyurl.com`) that forwards users to another URL. "
                "While convenient for social media, attackers use them to obscure malicious destinations. You can use link expansion "
                "tools or PhishGuard AI to inspect where the link truly leads before visiting."
            ),
            "te": (
                "**షార్ట్ URL (Shortened URL)** అంటే `bit.ly` లేదా `tinyurl.com` వంటి పొడవైన లింక్‌లను చిన్నగా మార్చే సేవ. "
                "అసలు హానికరమైన వెబ్‌సైట్‌ను దాచడానికి హ్యాకర్లు వీటిని ఉపయోగిస్తారు. లింక్ తెరిచే ముందు "
                "PhishGuard AI ద్వారా అది ఎక్కడికి దారితీస్తుందో సురక్షితంగా తనిఖీ చేయండి."
            ),
            "hi": (
                "**शॉर्ट URL (Shortened URL)** एक लिंक रीडायरेक्टर (जैसे `bit.ly` या `tinyurl.com`) है जो उपयोगकर्ता को किसी अन्य URL पर भेजता है। "
                "हमलावर असली खतरनाक वेबसाइट को छिपाने के लिए इनका उपयोग करते हैं। लिंक खोलने से पहले "
                "PhishGuard AI से जांच लें कि लिंक वास्तव में कहाँ ले जाता है।"
            ),
        },
    ]

    # Exact-intent match first (skip overly broad single-word "phishing" until other FAQs checked)
    def _localize_reply(text_en: str) -> str:
        if language == "en":
            return text_en
        return translate_text(text_en, language)

    for entry in faq_entries[1:]:
        if any(trig in msg_lower for trig in entry["triggers"]):
            return entry[language] if language in entry else _localize_reply(entry["en"])
    if any(trig in msg_lower for trig in faq_entries[0]["triggers"]):
        return faq_entries[0][language] if language in faq_entries[0] else _localize_reply(faq_entries[0]["en"])

    # Contextual check if the user is asking about the currently scanned URL
    if context and context.get("url"):
        ctx_url = context.get("url")
        ctx_class = context.get("classification", "Unknown")
        ctx_risk = context.get("risk_score", 0)
        class_map = {
            "te": {"Legitimate": "సురక్షితం", "Suspicious": "అనుమానాస్పదం", "Phishing": "ఫిషింగ్"},
            "hi": {"Legitimate": "सुरक्षित", "Suspicious": "संदिग्ध", "Phishing": "फ़िशिंग"},
        }
        disp_class = class_map.get(language, {}).get(ctx_class, ctx_class)

        ctx_terms = [
            "this url", "this site", "scanned url", "is it safe", "result",
            "ఈ url", "ఈ సైట్", "సురక్షితమా", "ఫలితం",
            "यह url", "यह साइट", "सुरक्षित है", "परिणाम"
        ]
        if any(term in msg_lower for term in ctx_terms):
            if language == "te":
                return (
                    f"**{ctx_url}** పై మా ఆటోమేటెడ్ స్కాన్ ఆధారంగా:\n"
                    f"- **వర్గీకరణ:** {disp_class}\n"
                    f"- **ప్రమాద స్కోర్:** {ctx_risk}/100\n\n"
                    f"ఈ లింక్ ఊహించకుండా వచ్చి ఉంటే లేదా పాస్‌వర్డ్/OTP అడిగితే, లింక్ క్లిక్ చేయకుండా "
                    f"మీ బ్రౌజర్ బుక్‌మార్క్ ద్వారా నేరుగా అధికారిక వెబ్‌సైట్‌ను తెరవండి."
                )
            elif language == "hi":
                return (
                    f"**{ctx_url}** के हमारे स्वचालित स्कैन के आधार पर:\n"
                    f"- **वर्गीकरण:** {disp_class}\n"
                    f"- **जोखिम स्कोर:** {ctx_risk}/100\n\n"
                    f"यदि यह लिंक अप्रत्याशित रूप से आया है या पासवर्ड/OTP मांगता है, तो इस पर क्लिक करने के बजाय "
                    f"अपने ब्राउज़र बुकमार्क से सीधे आधिकारिक वेबसाइट खोलें।"
                )
            en_ctx = (
                f"Based on our automated scan of **{ctx_url}**:\n"
                f"- **Classification:** {ctx_class}\n"
                f"- **Risk Score:** {ctx_risk}/100\n\n"
                f"If you suspect this link was sent unexpectedly or requests sensitive credentials, we advise "
                f"navigating to the genuine service directly through your browser bookmarks rather than clicking links."
            )
            return en_ctx if language == "en" else _localize_reply(en_ctx)

    # Use Gemini API if configured (strictly requesting the chosen language)
    if api_key and api_key != "your_gemini_api_key_here":
        lang_instruction = (
            "Respond in clear, professional English."
            if language == "en"
            else f"Respond strictly in {meta['name']} ({meta['native']}). Keep URLs, brand names, and acronyms like HTTPS, URL, OTP clear."
        )
        try:
            endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
            prompt = (
                "You are PhishGuard AI's Cybersecurity Assistant. Answer the following user question clearly, "
                "professionally, and educationally. Do not ask for user credentials or payment information.\n"
                f"LANGUAGE REQUIREMENT: {lang_instruction}\n\n"
                f"User Question: {message}"
            )
            payload = {
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"temperature": 0.4, "maxOutputTokens": 600}
            }
            res = requests.post(endpoint, json=payload, headers={"Content-Type": "application/json"}, timeout=6)
            if res.status_code == 200:
                data = res.json()
                return data["candidates"][0]["content"]["parts"][0]["text"].strip()
        except Exception:
            pass

    # Generic educational fallback response (multilingual)
    fallbacks = {
        "te": (
            "మీ PhishGuard AI భద్రతా సహాయకుడిగా నేను ఈ సూచనలు ఇస్తున్నాను: "
            "ఎల్లప్పుడూ అసలు డొమైన్ పేరును తనిఖీ చేయండి, TLS/HTTPS సర్టిఫికెట్‌లను ధృవీకరించండి, "
            "OTPలు ఎవరికీ చెప్పకండి మరియు అనుమానాస్పద లింక్‌లను తెరిచే ముందు PhishGuard URL స్కానర్ ద్వారా పరీక్షించండి."
        ),
        "hi": (
            "आपके PhishGuard AI सुरक्षा सहायक के रूप में मेरी सलाह है: "
            "हमेशा मुख्य डोमेन की जांच करें, TLS/HTTPS प्रमाणपत्र सत्यापित करें, "
            "किसी के साथ OTP साझा न करें और संदिग्ध लिंक खोलने से पहले PhishGuard URL स्कैनर से उनकी जांच करें।"
        ),
        "en": (
            "As your PhishGuard AI security assistant, I recommend practicing defense-in-depth: "
            "always inspect the root domain, verify TLS certificates, never share one-time passcodes, "
            "and use PhishGuard's URL scanner to evaluate suspicious links before interacting with them."
        ),
    }
    if language in fallbacks:
        return fallbacks[language]
    return _localize_reply(fallbacks["en"])

