/**
 * PhishGuard AI - Comprehensive Client-Side Multilingual Dictionary (EN, TE, HI)
 * Enables instantaneous dynamic UI translation across the entire application.
 */

const PHISHGUARD_TRANSLATIONS = {
  en: {
    // Top Navbar
    nav_home: "Home",
    nav_dashboard: "Dashboard",
    nav_history: "History",
    nav_assistant: "AI Assistant",
    nav_about: "About",
    nav_login: "Login",
    nav_signup: "Sign Up",

    // Centered Security Ribbon
    ribbon_url_scanner: "🌐 URL Scanner",
    ribbon_email_analyzer: "📧 Email Analyzer",
    ribbon_screenshot_analyzer: "📷 Screenshot Analyzer",
    ribbon_qr_scanner: "📱 QR Scanner",

    // Homepage Hero Section
    hero_badge: "AI-Powered Cybersecurity",
    hero_title_1: "Detect Phishing Websites",
    hero_title_2: "Before It's Too Late",
    hero_desc: "PhishGuard AI uses Machine Learning and Generative AI to analyze websites, detect phishing attempts, and keep you safe online.",
    url_placeholder: "Enter website URL (e.g. https://example.com)",
    btn_analyze: "Analyze URL",
    perk_realtime: "Real-time Analysis",
    perk_genai: "AI-Powered Explanation",
    perk_report: "Detailed Risk Report",
    quick_test_label: "Quick test:",
    chip_safe: "google.com (Safe)",
    chip_ip: "IP Phishing (High Risk)",
    chip_spoof: "Spoofed Domain (Suspicious)",

    // Hero Visual Badges
    warn_phishing_detected: "Phishing Detected",
    warn_unsafe_sub: "This website may be unsafe.",
    badge_url: "URL Analysis",
    badge_ml: "ML Detection",
    badge_threat: "Threat Intelligence",
    badge_genai: "GenAI Explanation",

    // Feature Cards
    feat_smart_title: "Smart Detection",
    feat_smart_desc: "Advanced ML model analyzes URL patterns and behaviors.",
    feat_ai_title: "AI Explanation",
    feat_ai_desc: "Get clear reasons why a website is suspicious",
    feat_assist_title: "AI Assistant",
    feat_assist_desc: "Ask questions and get instant cybersecurity guidance",
    feat_track_title: "Track & Monitor",
    feat_track_desc: "View history, analytics and security reports",

    // How It Works
    hiw_tag: "HOW IT WORKS",
    hiw_heading: "Simple Steps, Safer Browsing",
    hiw_sub: "Just enter a URL and let our AI do the rest.",
    step1_title: "1. Enter URL",
    step1_desc: "Paste the website link you want to check for safety.",
    step2_title: "2. Analyze",
    step2_desc: "Our system extracts features, checks reputation and runs ML models.",
    step3_title: "3. Get Results",
    step3_desc: "Receive risk score, classification and detailed analysis.",
    step4_title: "4. Stay Safe",
    step4_desc: "Follow AI recommendations and browse with confidence.",
    btn_start_scan: "Start Scanning Now",

    // Advanced Modules Strip
    mod_tag: "Complete Defense Ecosystem",
    mod_heading: "Advanced Security Modules",
    mod_sub: "Expand your protection across multiple attack surfaces—from malicious QR stickers and deceptive emails to visual screenshots.",
    mod_qr_title: "QR Code Scanner",
    mod_qr_desc: "Neutralize physical 'quishing' attacks. Safely inspect QR codes without automated browser redirects.",
    mod_qr_btn: "Open QR Scanner →",
    mod_email_title: "Email Analyzer",
    mod_email_desc: "Detect social engineering, psychological urgency, credential lures, and extract hidden links for evaluation.",
    mod_email_btn: "Open Email Analyzer →",
    mod_screen_title: "Screenshot Analyzer",
    mod_screen_desc: "Inspect web interfaces for counterfeit login forms, rogue modals, and visual spoofing signals.",
    mod_screen_btn: "Open Screenshot Analyzer →",
    mod_assist_title: "AI Security Assistant",
    mod_assist_desc: "Ask questions, learn how to spot counterfeit portals, and get personalized incident response steps.",
    mod_assist_btn: "Chat with Assistant →",

    // Email Analyzer Page
    email_tag: "Social Engineering & Lure Detection",
    email_title: "Phishing Email Analyzer",
    email_sub: "Inspect suspicious email messages for psychological manipulation, urgency triggers, credential harvesting traps, and embedded malicious URLs.",
    email_inspect_title: "Inspect Suspicious Message",
    btn_sample_bank: "+ Urgent Bank Phish",
    btn_sample_prize: "+ Lottery Bait",
    btn_sample_clean: "+ Clean Email",
    email_sender_label: "Sender Email (Optional)",
    email_sender_ph: "e.g. security-alert@paypa1-support-notice.com",
    email_subject_label: "Subject Line (Optional)",
    email_subject_ph: "e.g. URGENT: Your Account Has Been Suspended Within 24 Hours",
    email_body_label: "Email Body Content *",
    email_body_ph: "Paste the complete suspicious email body or header text here...",
    btn_analyze_email: "Analyze Email Security",
    email_checks_title: "What PhishGuard Checks",
    email_rule_title: "Golden Security Rule",
    email_rule_desc: "Never click links inside unverified emails. If a critical account notification appears, open your browser independently and log in via your own bookmarks.",

    // QR Code Scanner Page
    qr_tag: "Quishing & Physical Threat Defense",
    qr_title: "QR Code URL Scanner",
    qr_sub: "Safely inspect QR code destinations ('quishing') without automatically opening links in your browser. PhishGuard validates the embedded target using Machine Learning and threat intelligence.",
    qr_inspect_title: "Inspect QR Target",
    btn_sample_qr_phish: "+ Spoofed Bank QR",
    btn_sample_qr_clean: "+ Clean QR",
    qr_drop_title: "Upload QR Code Image",
    qr_drop_sub: "Drop screenshot or photo of QR code to automatically read content",
    qr_clear_image: "Clear Image",
    qr_payload_label: "Extracted QR URL or Text Payload *",
    qr_payload_ph: "e.g. http://paypal.verify-account.top/login",
    qr_payload_hint: "You can type or paste a QR destination directly, or let the image reader populate it.",
    btn_analyze_qr: "Safely Scan QR Destination",
    qr_what_is_title: "What is 'Quishing'?",
    qr_what_is_desc: "QR Phishing (Quishing) occurs when malicious actors embed deceptive URLs into QR codes. Because human eyes cannot read QR matrices, users are blind to the destination domain before scanning.",
    qr_zero_nav_title: "Zero Auto-Navigation",
    qr_zero_nav_desc: "PhishGuard AI evaluates the QR target strictly in a sandboxed analysis pipeline, guaranteeing your browser will never automatically execute redirects or load untrusted third-party payloads.",

    // Screenshot Analyzer Page
    screen_tag: "Visual Threat Intelligence",
    screen_title: "Website Screenshot Analyzer",
    screen_sub: "Inspect website interface captures for visual cues of deception—such as spoofed login fields, counterfeit brand badges, and deceptive urgency warnings.",
    screen_inspect_title: "Upload Page Screenshot",
    screen_drop_title: "Click to upload or drag & drop screenshot",
    screen_drop_sub: "Supports PNG, JPEG, WEBP (Max 5MB)",
    screen_clear_image: "Remove Image",
    screen_url_label: "Associated Website URL (Optional)",
    screen_url_ph: "e.g. https://paypal-account-login.top/auth",
    btn_analyze_screen: "Analyze Screenshot Security",
    screen_why_title: "Why Visual Analysis?",
    screen_why_desc: "Attackers often build visually pixel-perfect clones of legitimate corporate portals. PhishGuard analyzes graphic layout composition, credential harvesting forms, and logo mimicry to identify spoofing traps.",

    // Dashboard Page
    dash_title: "Security Dashboard",
    dash_sub: "Real-time analytics and telemetry from actual database records.",
    dash_btn_new: "New URL Scan",
    dash_total_scans: "Total Scans",
    dash_safe_scans: "Safe / Legitimate",
    dash_suspicious_scans: "Suspicious",
    dash_phishing_scans: "Phishing Detected",
    dash_avg_risk: "Average Risk Score",
    dash_chart_dist: "Classification Distribution",
    dash_chart_top: "Top Attacked Targets & TLDs",
    dash_table_title: "Recent Scans Audit Log",

    // History Page
    hist_title: "Scan History",
    hist_sub: "Search and filter past website safety assessments.",
    hist_search_ph: "Filter by domain or URL...",
    filter_all: "All Scans",
    filter_safe: "Safe Only",
    filter_suspicious: "Suspicious",
    filter_phishing: "Phishing Detected",

    // Chatbot Page
    bot_title: "AI Assistant",
    bot_sub: "Interactive educational guidance on phishing vectors, safe browsing, and scan analysis.",
    bot_input_ph: "Ask a question about cybersecurity, URLs, or safe browsing...",

    // About Page
    about_badge: "About The Project",
    about_title: "AI-Based Phishing Website Detection and Classification",
    about_sub: "PhishGuard AI bridges the gap between opaque machine learning classifications and user comprehension by pairing Random Forest URL detection with Generative AI security explanations.",

    // Result Page
    res_back_btn: "Scan Another URL",
    res_report_btn: "Security Report",
    res_ask_ai_btn: "Ask AI Assistant",
    res_assessment_tag: "Automated Security Assessment",
    res_ai_reasoning_title: "AI Explainable Security Reasoning",
    res_safety_actions_title: "Recommended Safety Actions:",
    res_feature_metrics_title: "Extracted Feature Metrics",
    res_threat_intel_title: "Threat Intelligence",
    res_ml_specs_title: "ML Classification Specs",

    // Loading & Footer
    scan_loading_title: "Analyzing website...",
    scan_loading_sub: "Extracting URL security features & running ML models",
    footer_brand_text: "PhishGuard AI - Smarter Detection Safer Internet",
    footer_powered: "Powered by AI • Built for a Safer Tomorrow",

    // Firebase Authentication Modal & Menu
    auth_subtitle_login: "Sign in to your PhishGuard AI account",
    auth_subtitle_signup: "Create your free security account",
    auth_subtitle_reset: "Receive a password reset link by email",
    auth_name_label: "Full Name",
    auth_name_ph: "Enter your full name",
    auth_email_label: "Email Address",
    auth_email_ph: "you@example.com",
    auth_password_label: "Password",
    auth_password_ph: "Enter your password",
    auth_new_pw_ph: "At least 6 characters",
    auth_confirm_pw_label: "Confirm Password",
    auth_confirm_pw_ph: "Re-enter your password",
    auth_forgot_pw: "Forgot password?",
    auth_btn_signin: "Sign In",
    auth_btn_create: "Create Account",
    auth_btn_send_reset: "Send Reset Link",
    auth_back_to_login: "← Back to Login",
    auth_google_btn: "Continue with Google (Gmail)",
    auth_or_divider: "OR",
    auth_google_signing_in: "Connecting to Google...",
    auth_err_popup_closed: "Google sign-in popup was closed before completing.",
    auth_err_popup_blocked: "Popup blocked by browser. Redirecting to Google sign-in...",
    auth_err_unauth_domain: "This domain is not authorized. Add localhost / 127.0.0.1 in Firebase Console → Authentication → Settings → Authorized domains.",
    auth_err_diff_cred: "An account already exists with this email using a different sign-in method.",
    auth_secured_by: "Secured by Firebase Authentication",
    auth_logout: "Log Out",
    auth_email_verified: "Email Verified",
    auth_email_unverified: "Email Not Verified",
    auth_resend_verify: "Resend",
    auth_logging_in: "Signing in...",
    auth_creating_account: "Creating account...",
    auth_sending_reset: "Sending link...",
    auth_toast_welcome: "Welcome back",
    auth_toast_created: "Account created! Verification email sent to your inbox.",
    auth_toast_logout: "You have been signed out.",
    auth_toast_verify_sent: "Verification email sent. Please check your inbox.",
    auth_reset_sent: "Password reset link sent! Check your email inbox (and spam folder).",
    auth_err_fields_required: "Please enter both email and password.",
    auth_err_all_required: "Please fill in all fields.",
    auth_err_password_mismatch: "Passwords do not match.",
    auth_err_invalid_email: "Please enter a valid email address.",
    auth_err_user_disabled: "This account has been disabled.",
    auth_err_invalid_cred: "Invalid email or password. Please try again.",
    auth_err_email_in_use: "An account with this email already exists. Try logging in.",
    auth_err_weak_password: "Password is too weak. Use at least 6 characters.",
    auth_err_too_many: "Too many attempts. Please wait a moment and try again.",
    auth_err_network: "Network error. Please check your internet connection.",
    auth_err_not_enabled: "This sign-in method is not enabled yet. Enable Email/Password & Google in Firebase Console → Authentication → Sign-in method.",
    auth_err_missing_password: "Please enter your password.",
    auth_err_generic: "Authentication failed. Please try again."
  },

  te: {
    // Top Navbar
    nav_home: "హోమ్",
    nav_dashboard: "డ్యాష్‌బోర్డ్",
    nav_history: "చరిత్ర",
    nav_assistant: "AI అసిస్టెంట్",
    nav_about: "గురించి",
    nav_login: "లాగిన్",
    nav_signup: "సైన్ అప్",

    // Centered Security Ribbon
    ribbon_url_scanner: "🌐 URL స్కానర్",
    ribbon_email_analyzer: "📧 ఈమెయిల్ ఎనలైజర్",
    ribbon_screenshot_analyzer: "📷 స్క్రీన్‌షాట్ ఎనలైజర్",
    ribbon_qr_scanner: "📱 QR స్కానర్",

    // Homepage Hero Section
    hero_badge: "AI ఆధారిత సైబర్ సెక్యూరిటీ",
    hero_title_1: "ఫిషింగ్ వెబ్‌సైట్‌లను గుర్తించండి",
    hero_title_2: "చాలా ఆలస్యం కాకముందే",
    hero_desc: "ఫిష్‌గార్డ్ AI మెషిన్ లెర్నింగ్ మరియు జనరేటివ్ AI ఉపయోగించి వెబ్‌సైట్‌లను విశ్లేషించి, ఫిషింగ్ ప్రయత్నాలను గుర్తించి మిమ్మల్ని సురక్షితంగా ఉంచుతుంది.",
    url_placeholder: "వెబ్‌సైట్ URL నమోదు చేయండి (ఉదా. https://example.com)",
    btn_analyze: "URL విశ్లేషించండి",
    perk_realtime: "రియల్-టైమ్ విశ్లేషణ",
    perk_genai: "AI ఆధారిత వివరణ",
    perk_report: "వివరమైన రిస్క్ నివేదిక",
    quick_test_label: "శీఘ్ర పరీక్ష:",
    chip_safe: "google.com (సురక్షితం)",
    chip_ip: "IP ఫిషింగ్ (హై రిస్క్)",
    chip_spoof: "నకిలీ డొమైన్ (అనుమానాస్పదం)",

    // Hero Visual Badges
    warn_phishing_detected: "ఫిషింగ్ గుర్తించబడింది",
    warn_unsafe_sub: "ఈ వెబ్‌సైట్ అసురక్షితంగా ఉండవచ్చు.",
    badge_url: "URL విశ్లేషణ",
    badge_ml: "ML డిటెక్షన్",
    badge_threat: "త్రెట్ ఇంటెలిజెన్స్",
    badge_genai: "GenAI వివరణ",

    // Feature Cards
    feat_smart_title: "స్మార్ట్ డిటెక్షన్",
    feat_smart_desc: "అధునాతన ML మోడల్ URL పద్ధతులు మరియు ప్రవర్తనలను విశ్లేషిస్తుంది.",
    feat_ai_title: "AI వివరణ",
    feat_ai_desc: "వెబ్‌సైట్ ఎందుకు అనుమానాస్పదంగా ఉందో స్పష్టమైన కారణాలను పొందండి",
    feat_assist_title: "AI అసిస్టెంట్",
    feat_assist_desc: "ప్రశ్నలు అడగండి మరియు తక్షణ సైబర్ భద్రతా మార్గదర్శకత్వం పొందండి",
    feat_track_title: "ట్రాక్ & మానిటర్",
    feat_track_desc: "స్కాన్ చరిత్ర, విశ్లేషణలు మరియు భద్రతా నివేదికలను చూడండి",

    // How It Works
    hiw_tag: "ఇది ఎలా పనిచేస్తుంది",
    hiw_heading: "సరళమైన దశలు, సురక్షితమైన బ్రౌజింగ్",
    hiw_sub: "కేవలం ఒక URL నమోదు చేయండి, మిగిలిన పనిని మా AI చూసుకుంటుంది.",
    step1_title: "1. URL నమోదు చేయండి",
    step1_desc: "మీరు భద్రతను తనిఖీ చేయాలనుకుంటున్న వెబ్‌సైట్ లింక్‌ను పేస్ట్ చేయండి.",
    step2_title: "2. విశ్లేషించండి",
    step2_desc: "మా సిస్టమ్ ఫీచర్లను సేకరించి, విశ్వసనీయతను తనిఖీ చేసి ML మోడళ్లను నడుపుతుంది.",
    step3_title: "3. ఫలితాలు పొందండి",
    step3_desc: "రిస్క్ స్కోర్, వర్గీకరణ మరియు వివరణాత్మక భద్రతా విశ్లేషణను అందుకోండి.",
    step4_title: "4. సురక్షితంగా ఉండండి",
    step4_desc: "AI సిఫార్సులను అనుసరించండి మరియు నమ్మకంగా ఇంటర్నెట్ బ్రౌజ్ చేయండి.",
    btn_start_scan: "ఇప్పుడే స్కానింగ్ ప్రారంభించండి",

    // Advanced Modules Strip
    mod_tag: "సంపూర్ణ రక్షణ వ్యవస్థ",
    mod_heading: "అధునాతన భద్రతా మాడ్యూల్స్",
    mod_sub: "హానికరమైన QR స్టిక్కర్లు, మోసపూరిత ఈమెయిల్‌ల నుండి విజువల్ స్క్రీన్‌షాట్‌ల వరకు బహుళ ఉపరితలాలలో రక్షణను విస్తరించండి.",
    mod_qr_title: "QR కోడ్ స్కానర్",
    mod_qr_desc: "ఫిజికల్ 'క్విషింగ్' దాడులను తిప్పికొట్టండి. ఆటోమేటిక్ బ్రౌజర్ రీడైరెక్ట్‌లు లేకుండా QR కోడ్‌లను సురక్షితంగా తనిఖీ చేయండి.",
    mod_qr_btn: "QR స్కానర్ తెరవండి →",
    mod_email_title: "ఈమెయిల్ ఎనలైజర్",
    mod_email_desc: "సోషల్ ఇంజనీరింగ్, మానసిక ఒత్తిడి, ఆధారాల ఎరలను గుర్తించండి మరియు దాచిన లింక్‌లను విశ్లేషించండి.",
    mod_email_btn: "ఈమెయిల్ ఎనలైజర్ తెరవండి →",
    mod_screen_title: "స్క్రీన్‌షాట్ ఎనలైజర్",
    mod_screen_desc: "నకిలీ లాగిన్ ఫారమ్‌లు మరియు మోసపూరిత సంకేతాల కోసం వెబ్ ఇంటర్‌ఫేస్‌లను తనిఖీ చేయండి.",
    mod_screen_btn: "స్క్రీన్‌షాట్ ఎనలైజర్ తెరవండి →",
    mod_assist_title: "AI సెక్యూరిటీ అసిస్టెంట్",
    mod_assist_desc: "ప్రశ్నలు అడగండి, నకిలీ పోర్టల్‌లను గుర్తించడం నేర్చుకోండి మరియు వ్యక్తిగతీకరించిన పరిష్కారాలు పొందండి.",
    mod_assist_btn: "అసిస్టెంట్‌తో చాట్ చేయండి →",

    // Email Analyzer Page
    email_tag: "సోషల్ ఇంజనీరింగ్ & ప్రలోభాల గుర్తింపు",
    email_title: "ఫిషింగ్ ఈమెయిల్ ఎనలైజర్",
    email_sub: "మానసిక తారుమారు, ఆవశ్యకత హెచ్చరికలు, ఆధారాల సేకరణ ఉచ్చులు మరియు పొందుపరిచిన హానికరమైన URLల కోసం అనుమానాస్పద ఈమెయిల్ సందేశాలను తనిఖీ చేయండి.",
    email_inspect_title: "అనుమానాస్పద సందేశాన్ని తనిఖీ చేయండి",
    btn_sample_bank: "+ అత్యవసర బ్యాంక్ ఫిషింగ్",
    btn_sample_prize: "+ లాటరీ ఎర",
    btn_sample_clean: "+ సురక్షిత ఈమెయిల్",
    email_sender_label: "పంపినవారి ఈమెయిల్ (ఐచ్ఛికం)",
    email_sender_ph: "ఉదా. security-alert@paypa1-support-notice.com",
    email_subject_label: "సబ్జెక్ట్ లైన్ (ఐచ్ఛికం)",
    email_subject_ph: "ఉదా. అత్యవసరం: మీ ఖాతా 24 గంటల్లో నిలిపివేయబడింది",
    email_body_label: "ఈమెయిల్ బాడీ కంటెంట్ *",
    email_body_ph: "పూర్తి అనుమానాస్పద ఈమెయిల్ లేదా హెడర్ వచనాన్ని ఇక్కడ అతికించండి...",
    btn_analyze_email: "ఈమెయిల్ భద్రతను విశ్లేషించండి",
    email_checks_title: "ఫిష్‌గార్డ్ ఏమి తనిఖీ చేస్తుంది",
    email_rule_title: "బంగారు భద్రతా నియమం",
    email_rule_desc: "ధృవీకరించని ఈమెయిల్‌లలోని లింక్‌లను ఎప్పుడూ క్లిక్ చేయవద్దు. మీ స్వంత బ్రౌజర్‌లో నేరుగా తెరవండి.",

    // QR Code Scanner Page
    qr_tag: "క్విషింగ్ & భౌతిక ముప్పు రక్షణ",
    qr_title: "QR కోడ్ URL స్కానర్",
    qr_sub: "మీ బ్రౌజర్‌లో లింక్‌లను ఆటోమేటిక్‌గా తెరవకుండా QR కోడ్ గమ్యస్థానాలను ('క్విషింగ్') సురక్షితంగా తనిఖీ చేయండి. మెషిన్ లెర్నింగ్ ఉపయోగించి ఫిష్‌గార్డ్ పరిశీలిస్తుంది.",
    qr_inspect_title: "QR లక్ష్యాన్ని తనిఖీ చేయండి",
    btn_sample_qr_phish: "+ నకిలీ బ్యాంక్ QR",
    btn_sample_qr_clean: "+ సురక్షిత QR",
    qr_drop_title: "QR కోడ్ చిత్రాన్ని అప్‌లోడ్ చేయండి",
    qr_drop_sub: "కంటెంట్‌ను స్వయంచాలకంగా చదవడానికి QR కోడ్ చిత్రాన్ని వేయండి",
    qr_clear_image: "చిత్రాన్ని తొలగించండి",
    qr_payload_label: "సేకరించిన QR URL లేదా టెక్స్ట్ పేలోడ్ *",
    qr_payload_ph: "ఉదా. http://paypal.verify-account.top/login",
    qr_payload_hint: "మీరు QR గమ్యస్థానాన్ని నేరుగా టైప్ చేయవచ్చు లేదా చిత్రం నుండి చదవవచ్చు.",
    btn_analyze_qr: "QR గమ్యస్థానాన్ని సురక్షితంగా స్కాన్ చేయండి",
    qr_what_is_title: "'క్విషింగ్' అంటే ఏమిటి?",
    qr_what_is_desc: "దాడిదారులు మోసపూరిత URLలను QR కోడ్‌లలో పొందుపరిచినప్పుడు QR ఫిషింగ్ (క్విషింగ్) జరుగుతుంది. మానవ కళ్ళు QR మాతృకలను చదవలేనందున ముందే గమ్యస్థానాన్ని చూడలేము.",
    qr_zero_nav_title: "సున్నా ఆటో-నావిగేషన్",
    qr_zero_nav_desc: "ఫిష్‌గార్డ్ AI బ్రౌజర్‌ను ఎప్పటికీ ఆటోమేటిక్‌గా హానికరమైన సైట్‌లకు మళ్లించకుండా సురక్షిత వాతావరణంలో మాత్రమే మూల్యాంకనం చేస్తుంది.",

    // Screenshot Analyzer Page
    screen_tag: "విజువల్ ముప్పు ఇంటెలిజెన్స్",
    screen_title: "వెబ్‌సైట్ స్క్రీన్‌షాట్ ఎనలైజర్",
    screen_sub: "నకిలీ లాగిన్ ఫీల్డ్‌లు, మోసపూరిత బ్రాండ్ చిహ్నాలు మరియు తప్పుడు హెచ్చరికల వంటి దృశ్య సంకేతాల కోసం వెబ్‌సైట్ ఇంటర్‌ఫేస్ స్క్రీన్‌షాట్‌లను తనిఖీ చేయండి.",
    screen_inspect_title: "పేజీ స్క్రీన్‌షాట్‌ను అప్‌లోడ్ చేయండి",
    screen_drop_title: "అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి లేదా స్క్రీన్‌షాట్‌ను లాగి వేయండి",
    screen_drop_sub: "PNG, JPEG, WEBP మద్దతు ఇస్తుంది (గరిష్టంగా 5MB)",
    screen_clear_image: "చిత్రాన్ని తీసివేయండి",
    screen_url_label: "సంబంధిత వెబ్‌సైట్ URL (ఐచ్ఛికం)",
    screen_url_ph: "ఉదా. https://paypal-account-login.top/auth",
    btn_analyze_screen: "స్క్రీన్‌షాట్ భద్రతను విశ్లేషించండి",
    screen_why_title: "విజువల్ విశ్లేషణ ఎందుకు ముఖ్యం?",
    screen_why_desc: "దాడిదారులు అధికారిక పోర్టల్‌ల రూపంలోనే అచ్చం కనిపించే నకిలీ పేజీలను సృష్టిస్తారు. ఫిష్‌గార్డ్ దృశ్య అమరిక మరియు లాగిన్ రూపాలను తనిఖీ చేసి మోసాన్ని బయటపెడుతుంది.",

    // Dashboard Page
    dash_title: "సెక్యూరిటీ డ్యాష్‌బోర్డ్",
    dash_sub: "డేటాబేస్ రికార్డుల నుండి రియల్-టైమ్ అనలిటిక్స్ మరియు టెలిమెట్రీ.",
    dash_btn_new: "కొత్త URL స్కాన్",
    dash_total_scans: "మొత్తం స్కాన్‌లు",
    dash_safe_scans: "సురక్షితమైనవి / చట్టబద్ధమైనవి",
    dash_suspicious_scans: "అనుమానాస్పదమైనవి",
    dash_phishing_scans: "ఫిషింగ్ గుర్తించబడింది",
    dash_avg_risk: "సగటు రిస్క్ స్కోరు",
    dash_chart_dist: "వర్గీకరణ పంపిణీ",
    dash_chart_top: "ఎక్కువగా లక్ష్యంగా చేసుకున్న డొమైన్‌లు",
    dash_table_title: "ఇటీవలి స్కాన్‌ల ఆడిట్ లాగ్",

    // History Page
    hist_title: "స్కాన్ చరిత్ర",
    hist_sub: "గత వెబ్‌సైట్ భద్రతా అంచనాలను శోధించండి మరియు ఫిల్టర్ చేయండి.",
    hist_search_ph: "డొమైన్ లేదా URL ద్వారా ఫిల్టర్ చేయండి...",
    filter_all: "అన్ని స్కాన్‌లు",
    filter_safe: "సురక్షితమైనవి మాత్రమే",
    filter_suspicious: "అనుమానాస్పద",
    filter_phishing: "ఫిషింగ్ గుర్తించబడింది",

    // Chatbot Page
    bot_title: "AI అసిస్టెంట్",
    bot_sub: "ఫిషింగ్ పద్ధతులు, సురక్షిత బ్రౌజింగ్ మరియు స్కాన్ విశ్లేషణపై ఇంటరాక్టివ్ మార్గదర్శకత్వం.",
    bot_input_ph: "సైబర్ భద్రత, URLలు లేదా సురక్షిత బ్రౌజింగ్ గురించి ప్రశ్న అడగండి...",

    // About Page
    about_badge: "ప్రాజెక్ట్ గురించి",
    about_title: "AI ఆధారిత ఫిషింగ్ వెబ్‌సైట్ గుర్తింపు మరియు వర్గీకరణ",
    about_sub: "ఫిష్‌గార్డ్ AI రాండమ్ ఫారెస్ట్ మోడల్ మరియు జనరేటివ్ AI భద్రతా వివరణలను కలిపి మెరుగైన అవగాహనను అందిస్తుంది.",

    // Result Page
    res_back_btn: "మరో URL స్కాన్ చేయండి",
    res_report_btn: "భద్రతా నివేదిక",
    res_ask_ai_btn: "AI అసిస్టెంట్‌ని అడగండి",
    res_assessment_tag: "స్వయంచాలక భద్రతా అంచనా",
    res_ai_reasoning_title: "AI వివరణాత్మక భద్రతా విశ్లేషణ",
    res_safety_actions_title: "సిఫార్సు చేయబడిన భద్రతా చర్యలు:",
    res_feature_metrics_title: "సేకరించిన ఫీచర్ కొలమానాలు",
    res_threat_intel_title: "త్రెట్ ఇంటెలిజెన్స్",
    res_ml_specs_title: "ML వర్గీకరణ వివరాలు",

    // Loading & Footer
    scan_loading_title: "వెబ్‌సైట్‌ను విశ్లేషిస్తోంది...",
    scan_loading_sub: "URL భద్రతా ఫీచర్లను సేకరిస్తోంది & ML మోడళ్లను నడుపుతోంది",
    footer_brand_text: "PhishGuard AI - తెలివైన గుర్తింపు సురక్షితమైన ఇంటర్నెట్",
    footer_powered: "AI శక్తితో • సురక్షిత భవిష్యత్తు కోసం నిర్మించబడింది",

    // Firebase Authentication Modal & Menu
    auth_subtitle_login: "మీ PhishGuard AI ఖాతాలోకి సైన్ ఇన్ చేయండి",
    auth_subtitle_signup: "మీ ఉచిత భద్రతా ఖాతాను సృష్టించండి",
    auth_subtitle_reset: "ఈమెయిల్ ద్వారా పాస్‌వర్డ్ రీసెట్ లింక్ పొందండి",
    auth_name_label: "పూర్తి పేరు",
    auth_name_ph: "మీ పూర్తి పేరు నమోదు చేయండి",
    auth_email_label: "ఈమెయిల్ చిరునామా",
    auth_email_ph: "you@example.com",
    auth_password_label: "పాస్‌వర్డ్",
    auth_password_ph: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    auth_new_pw_ph: "కనీసం 6 అక్షరాలు",
    auth_confirm_pw_label: "పాస్‌వర్డ్ నిర్ధారించండి",
    auth_confirm_pw_ph: "పాస్‌వర్డ్‌ను మళ్లీ నమోదు చేయండి",
    auth_forgot_pw: "పాస్‌వర్డ్ మర్చిపోయారా?",
    auth_btn_signin: "సైన్ ఇన్",
    auth_btn_create: "ఖాతా సృష్టించండి",
    auth_btn_send_reset: "రీసెట్ లింక్ పంపండి",
    auth_back_to_login: "← లాగిన్‌కు తిరిగి వెళ్ళండి",
    auth_google_btn: "Google (Gmail) తో కొనసాగండి",
    auth_or_divider: "లేదా",
    auth_google_signing_in: "Google తో కనెక్ట్ అవుతోంది...",
    auth_err_popup_closed: "Google సైన్-ఇన్ పూర్తికాకముందే పాప్-అప్ మూసివేయబడింది.",
    auth_err_popup_blocked: "బ్రౌజర్ పాప్-అప్‌ను బ్లాక్ చేసింది. Google సైన్-ఇన్‌కు రీడైరెక్ట్ అవుతోంది...",
    auth_err_unauth_domain: "ఈ డొమైన్ అనుమతించబడలేదు. Firebase Console → Authentication → Settings → Authorized domains లో localhost / 127.0.0.1 జోడించండి.",
    auth_err_diff_cred: "ఈ ఈమెయిల్‌తో వేరే సైన్-ఇన్ పద్ధతి ద్వారా ఇప్పటికే ఖాతా ఉంది.",
    auth_secured_by: "Firebase Authentication ద్వారా సురక్షితం",
    auth_logout: "లాగ్ అవుట్",
    auth_email_verified: "ఈమెయిల్ ధృవీకరించబడింది",
    auth_email_unverified: "ఈమెయిల్ ధృవీకరించబడలేదు",
    auth_resend_verify: "మళ్లీ పంపండి",
    auth_logging_in: "సైన్ ఇన్ అవుతోంది...",
    auth_creating_account: "ఖాతా సృష్టించబడుతోంది...",
    auth_sending_reset: "లింక్ పంపబడుతోంది...",
    auth_toast_welcome: "తిరిగి స్వాగతం",
    auth_toast_created: "ఖాతా సృష్టించబడింది! ధృవీకరణ ఈమెయిల్ మీ ఇన్‌బాక్స్‌కు పంపబడింది.",
    auth_toast_logout: "మీరు సైన్ అవుట్ అయ్యారు.",
    auth_toast_verify_sent: "ధృవీకరణ ఈమెయిల్ పంపబడింది. మీ ఇన్‌బాక్స్‌ను తనిఖీ చేయండి.",
    auth_reset_sent: "పాస్‌వర్డ్ రీసెట్ లింక్ పంపబడింది! మీ ఈమెయిల్ ఇన్‌బాక్స్ తనిఖీ చేయండి.",
    auth_err_fields_required: "దయచేసి ఈమెయిల్ మరియు పాస్‌వర్డ్ రెండింటినీ నమోదు చేయండి.",
    auth_err_all_required: "దయచేసి అన్ని వివరాలను పూరించండి.",
    auth_err_password_mismatch: "పాస్‌వర్డ్‌లు సరిపోలడం లేదు.",
    auth_err_invalid_email: "దయచేసి సరైన ఈమెయిల్ చిరునామాను నమోదు చేయండి.",
    auth_err_user_disabled: "ఈ ఖాతా నిలిపివేయబడింది.",
    auth_err_invalid_cred: "తప్పు ఈమెయిల్ లేదా పాస్‌వర్డ్. దయచేసి మళ్లీ ప్రయత్నించండి.",
    auth_err_email_in_use: "ఈ ఈమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. లాగిన్ ప్రయత్నించండి.",
    auth_err_weak_password: "పాస్‌వర్డ్ బలహీనంగా ఉంది. కనీసం 6 అక్షరాలను ఉపయోగించండి.",
    auth_err_too_many: "చాలా ప్రయత్నాలు జరిగాయి. కొంత సమయం తర్వాత ప్రయత్నించండి.",
    auth_err_network: "నెట్‌వర్క్ లోపం. మీ ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేయండి.",
    auth_err_not_enabled: "Firebase Consoleలో Email/Password మరియు Google సైన్-ఇన్ ఇంకా ప్రారంభించబడలేదు.",
    auth_err_missing_password: "దయచేసి మీ పాస్‌వర్డ్‌ను నమోదు చేయండి.",
    auth_err_generic: "ప్రమాణీకరణ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి."
  },

  hi: {
    // Top Navbar
    nav_home: "होम",
    nav_dashboard: "डैशबोर्ड",
    nav_history: "इतिहास",
    nav_assistant: "AI सहायक",
    nav_about: "के बारे में",
    nav_login: "लॉग इन",
    nav_signup: "साइन अप",

    // Centered Security Ribbon
    ribbon_url_scanner: "🌐 URL स्कैनर",
    ribbon_email_analyzer: "📧 ईमेल विश्लेषक",
    ribbon_screenshot_analyzer: "📷 स्क्रीनशॉट विश्लेषक",
    ribbon_qr_scanner: "📱 QR स्कैनर",

    // Homepage Hero Section
    hero_badge: "AI-संचालित साइबर सुरक्षा",
    hero_title_1: "फ़िशिंग वेबसाइटों का पता लगाएं",
    hero_title_2: "इससे पहले कि बहुत देर हो जाए",
    hero_desc: "फ़िशगार्ड AI वेबसाइटों का विश्लेषण करने, फ़िशिंग प्रयासों का पता लगाने और आपको ऑनलाइन सुरक्षित रखने के लिए मशीन लर्निंग और जनरेटिव AI का उपयोग करता है।",
    url_placeholder: "वेबसाइट URL दर्ज करें (उदा. https://example.com)",
    btn_analyze: "URL का विश्लेषण करें",
    perk_realtime: "रीयल-टाइम विश्लेषण",
    perk_genai: "AI-संचालित व्याख्या",
    perk_report: "विस्तृत जोखिम रिपोर्ट",
    quick_test_label: "त्वरित परीक्षण:",
    chip_safe: "google.com (सुरक्षित)",
    chip_ip: "IP फ़िशिंग (उच्च जोखिम)",
    chip_spoof: "स्पूफ़ेड डोमेन (संदिग्ध)",

    // Hero Visual Badges
    warn_phishing_detected: "फ़िशिंग का पता चला",
    warn_unsafe_sub: "यह वेबसाइट असुरक्षित हो सकती है।",
    badge_url: "URL विश्लेषण",
    badge_ml: "ML पहचान",
    badge_threat: "थ्रेट इंटेलिजेंस",
    badge_genai: "GenAI व्याख्या",

    // Feature Cards
    feat_smart_title: "स्मार्ट डिटेक्शन",
    feat_smart_desc: "उन्नत ML मॉडल URL पैटर्न और व्यवहार का विश्लेषण करता है।",
    feat_ai_title: "AI व्याख्या",
    feat_ai_desc: "स्पष्ट कारण प्राप्त करें कि वेबसाइट संदिग्ध क्यों है",
    feat_assist_title: "AI सहायक",
    feat_assist_desc: "प्रश्न पूछें और तत्काल साइबर सुरक्षा मार्गदर्शन प्राप्त करें",
    feat_track_title: "ट्रैक और मॉनिटर",
    feat_track_desc: "इतिहास, विश्लेषण और सुरक्षा रिपोर्ट देखें",

    // How It Works
    hiw_tag: "यह कैसे काम करता है",
    hiw_heading: "सरल कदम, सुरक्षित ब्राउज़िंग",
    hiw_sub: "बस एक URL दर्ज करें और हमारे AI को बाकी काम करने दें।",
    step1_title: "1. URL दर्ज करें",
    step1_desc: "सुरक्षा जांच के लिए वेबसाइट लिंक पेस्ट करें।",
    step2_title: "2. विश्लेषण करें",
    step2_desc: "हमारा सिस्टम विशेषताएं निकालता है, प्रतिष्ठा जांचता है और ML मॉडल चलाता है।",
    step3_title: "3. परिणाम प्राप्त करें",
    step3_desc: "जोखिम स्कोर, वर्गीकरण और विस्तृत विश्लेषण प्राप्त करें।",
    step4_title: "4. सुरक्षित रहें",
    step4_desc: "AI सिफारिशों का पालन करें और विश्वास के साथ ब्राउज़ करें।",
    btn_start_scan: "अब स्कैनिंग शुरू करें",

    // Advanced Modules Strip
    mod_tag: "पूर्ण सुरक्षा पारिस्थितिकी तंत्र",
    mod_heading: "उन्नत सुरक्षा मॉड्यूल",
    mod_sub: "दुर्भावनापूर्ण QR स्टिकर और भ्रामक ईमेल से लेकर विजुअल स्क्रीनशॉट तक कई सतहों पर सुरक्षा का विस्तार करें।",
    mod_qr_title: "QR कोड स्कैनर",
    mod_qr_desc: "शारीरिक 'क्विशिंग' हमलों को बेअसर करें। स्वचालित रीडायरेक्ट के बिना QR कोड का सुरक्षित निरीक्षण करें।",
    mod_qr_btn: "QR स्कैनर खोलें →",
    mod_email_title: "ईमेल विश्लेषक",
    mod_email_desc: "सोशल इंजीनियरिंग, मनोवैज्ञानिक दबाव, क्रेडेंशियल जाल और छिपे हुए लिंक की पहचान करें।",
    mod_email_btn: "ईमेल विश्लेषक खोलें →",
    mod_screen_title: "स्क्रीनशॉट विश्लेषक",
    mod_screen_desc: "नकली लॉगिन फ़ॉर्म और भ्रामक संकेतों के लिए वेब इंटरफेस की जांच करें।",
    mod_screen_btn: "स्क्रीनशॉट विश्लेषक खोलें →",
    mod_assist_title: "AI सुरक्षा सहायक",
    mod_assist_desc: "प्रश्न पूछें, नकली पोर्टल पहचानना सीखें और व्यक्तिगत प्रतिक्रिया कदम प्राप्त करें।",
    mod_assist_btn: "सहायक से चैट करें →",

    // Email Analyzer Page
    email_tag: "सोशल इंजीनियरिंग और प्रलोभन पहचान",
    email_title: "फ़िशिंग ईमेल विश्लेषक",
    email_sub: "मनोवैज्ञानिक हेरफेर, तात्कालिकता ट्रिगर, क्रेडेंशियल जाल और एम्बेडेड दुर्भावनापूर्ण URL के लिए संदिग्ध ईमेल संदेशों का निरीक्षण करें।",
    email_inspect_title: "संदिग्ध संदेश का निरीक्षण करें",
    btn_sample_bank: "+ तत्काल बैंक फ़िशिंग",
    btn_sample_prize: "+ लॉटरी चारा",
    btn_sample_clean: "+ स्वच्छ ईमेल",
    email_sender_label: "प्रेषक ईमेल (वैकल्पिक)",
    email_sender_ph: "उदा. security-alert@paypa1-support-notice.com",
    email_subject_label: "विषय पंक्ति (वैकल्पिक)",
    email_subject_ph: "उदा. तत्काल: आपका खाता 24 घंटे के भीतर निलंबित कर दिया गया है",
    email_body_label: "ईमेल मुख्य भाग सामग्री *",
    email_body_ph: "यहां पूरा संदिग्ध ईमेल मुख्य भाग या हेडर टेक्स्ट पेस्ट करें...",
    btn_analyze_email: "ईमेल सुरक्षा का विश्लेषण करें",
    email_checks_title: "फ़िशगार्ड क्या जांचता है",
    email_rule_title: "स्वर्णिम सुरक्षा नियम",
    email_rule_desc: "सत्यापित न किए गए ईमेल में लिंक पर कभी क्लिक न करें। सीधे अपने बुकमार्क से ब्राउज़र में खोलें।",

    // QR Code Scanner Page
    qr_tag: "क्विशिंग और भौतिक खतरा रक्षा",
    qr_title: "QR कोड URL स्कैनर",
    qr_sub: "अपने ब्राउज़र में लिंक को स्वचालित रूप से खोले बिना QR कोड गंतव्य ('क्विशिंग') का सुरक्षित रूप से निरीक्षण करें।",
    qr_inspect_title: "QR लक्ष्य का निरीक्षण करें",
    btn_sample_qr_phish: "+ नकली बैंक QR",
    btn_sample_qr_clean: "+ स्वच्छ QR",
    qr_drop_title: "QR कोड छवि अपलोड करें",
    qr_drop_sub: "सामग्री को स्वचालित रूप से पढ़ने के लिए QR कोड छवि डालें",
    qr_clear_image: "छवि हटाएं",
    qr_payload_label: "निकाला गया QR URL या टेक्स्ट पेलोड *",
    qr_payload_ph: "उदा. http://paypal.verify-account.top/login",
    qr_payload_hint: "आप सीधे QR गंतव्य टाइप कर सकते हैं, या छवि से पढ़ सकते हैं।",
    btn_analyze_qr: "QR गंतव्य को सुरक्षित रूप से स्कैन करें",
    qr_what_is_title: "'क्विशिंग' क्या है?",
    qr_what_is_desc: "QR फ़िशिंग (क्विशिंग) तब होती है जब हमलावर QR कोड में भ्रामक URL डालते हैं। मानव आँखें QR मैट्रिक्स नहीं पढ़ सकतीं, इसलिए उपयोगकर्ता अंधे होते हैं।",
    qr_zero_nav_title: "शून्य ऑटो-नेविगेशन",
    qr_zero_nav_desc: "फ़िशगार्ड AI सुरक्षित वातावरण में मूल्यांकन करता है, जिससे आपका ब्राउज़र कभी भी दुर्भावनापूर्ण साइटों पर स्वचालित रूप से नहीं जाता।",

    // Screenshot Analyzer Page
    screen_tag: "दृश्य खतरा इंटेलिजेंस",
    screen_title: "वेबसाइट स्क्रीनशॉट विश्लेषक",
    screen_sub: "नकली लॉगिन फ़ील्ड, नकली ब्रांड बैज और भ्रामक चेतावनियों जैसे धोखे के दृश्य संकेतों के लिए वेबसाइट इंटरफ़ेस स्क्रीनशॉट का निरीक्षण करें।",
    screen_inspect_title: "पेज स्क्रीनशॉट अपलोड करें",
    screen_drop_title: "अपलोड करने के लिए क्लिक करें या स्क्रीनशॉट खींचें और छोड़ें",
    screen_drop_sub: "PNG, JPEG, WEBP का समर्थन करता है (अधिकतम 5MB)",
    screen_clear_image: "छवि हटाएं",
    screen_url_label: "संबंधित वेबसाइट URL (वैकल्पिक)",
    screen_url_ph: "उदा. https://paypal-account-login.top/auth",
    btn_analyze_screen: "स्क्रीनशॉट सुरक्षा का विश्लेषण करें",
    screen_why_title: "दृश्य विश्लेषण क्यों महत्वपूर्ण है?",
    screen_why_desc: "हमलावर अक्सर वैध पोर्टलों के सटीक क्लोन बनाते हैं। फ़िशगार्ड धोखे की पहचान करने के लिए ग्राफिक लेआउट और लॉगिन फ़ॉर्म का विश्लेषण करता है।",

    // Dashboard Page
    dash_title: "सुरक्षा डैशबोर्ड",
    dash_sub: "वास्तविक डेटाबेस रिकॉर्ड से रीयल-टाइम एनालिटिक्स और टेलीमेट्री।",
    dash_btn_new: "नया URL स्कैन",
    dash_total_scans: "कुल स्कैन",
    dash_safe_scans: "सुरक्षित / वैध",
    dash_suspicious_scans: "संदिग्ध",
    dash_phishing_scans: "फ़िशिंग का पता चला",
    dash_avg_risk: "औसत जोखिम स्कोर",
    dash_chart_dist: "वर्गीकरण वितरण",
    dash_chart_top: "शीर्ष लक्षित डोमेन",
    dash_table_title: "हालिया स्कैन ऑडिट लॉग",

    // History Page
    hist_title: "स्कैन इतिहास",
    hist_sub: "पिछले वेबसाइट सुरक्षा आकलनों को खोजें और फ़िल्टर करें।",
    hist_search_ph: "डोमेन या URL द्वारा फ़िल्टर करें...",
    filter_all: "सभी स्कैन",
    filter_safe: "केवल सुरक्षित",
    filter_suspicious: "संदिग्ध",
    filter_phishing: "फ़िशिंग का पता चला",

    // Chatbot Page
    bot_title: "AI सहायक",
    bot_sub: "फ़िशिंग वैक्टर, सुरक्षित ब्राउज़िंग और स्कैन विश्लेषण पर इंटरैक्टिव मार्गदर्शन।",
    bot_input_ph: "साइबर सुरक्षा, URL या सुरक्षित ब्राउज़िंग के बारे में एक प्रश्न पूछें...",

    // About Page
    about_badge: "परियोजना के बारे में",
    about_title: "AI-आधारित फ़िशिंग वेबसाइट पहचान और वर्गीकरण",
    about_sub: "फ़िशगार्ड AI रैंडम फ़ॉरेस्ट मॉडल और जनरेटिव AI सुरक्षा व्याख्याओं को मिलाकर स्पष्ट समझ प्रदान करता है।",

    // Result Page
    res_back_btn: "दूसरा URL स्कैन करें",
    res_report_btn: "सुरक्षा रिपोर्ट",
    res_ask_ai_btn: "AI सहायक से पूछें",
    res_assessment_tag: "स्वचालित सुरक्षा मूल्यांकन",
    res_ai_reasoning_title: "AI व्याख्यात्मक सुरक्षा तर्क",
    res_safety_actions_title: "अनुशंसित सुरक्षा क्रियाएं:",
    res_feature_metrics_title: "निकाले गए फ़ीचर मेट्रिक्स",
    res_threat_intel_title: "थ्रेट इंटेलिजेंस",
    res_ml_specs_title: "ML वर्गीकरण विवरण",

    // Loading & Footer
    scan_loading_title: "वेबसाइट का विश्लेषण किया जा रहा है...",
    scan_loading_sub: "URL सुरक्षा सुविधाओं को निकाल रहा है और ML मॉडल चला रहा है",
    footer_brand_text: "PhishGuard AI - बेहतर पहचान सुरक्षित इंटरनेट",
    footer_powered: "AI द्वारा संचालित • सुरक्षित कल के लिए निर्मित",

    // Firebase Authentication Modal & Menu
    auth_subtitle_login: "अपने PhishGuard AI खाते में साइन इन करें",
    auth_subtitle_signup: "अपना निःशुल्क सुरक्षा खाता बनाएं",
    auth_subtitle_reset: "ईमेल द्वारा पासवर्ड रीसेट लिंक प्राप्त करें",
    auth_name_label: "पूरा नाम",
    auth_name_ph: "अपना पूरा नाम दर्ज करें",
    auth_email_label: "ईमेल पता",
    auth_email_ph: "you@example.com",
    auth_password_label: "पासवर्ड",
    auth_password_ph: "अपना पासवर्ड दर्ज करें",
    auth_new_pw_ph: "कम से कम 6 अक्षर",
    auth_confirm_pw_label: "पासवर्ड की पुष्टि करें",
    auth_confirm_pw_ph: "पासवर्ड पुनः दर्ज करें",
    auth_forgot_pw: "पासवर्ड भूल गए?",
    auth_btn_signin: "साइन इन करें",
    auth_btn_create: "खाता बनाएं",
    auth_btn_send_reset: "रीसेट लिंक भेजें",
    auth_back_to_login: "← लॉग इन पर वापस जाएं",
    auth_google_btn: "Google (Gmail) के साथ जारी रखें",
    auth_or_divider: "या",
    auth_google_signing_in: "Google से कनेक्ट हो रहा है...",
    auth_err_popup_closed: "Google साइन-इन पूरा होने से पहले पॉपअप बंद हो गया।",
    auth_err_popup_blocked: "ब्राउज़र ने पॉपअप ब्लॉक किया। Google साइन-इन पर रीडायरेक्ट किया जा रहा है...",
    auth_err_unauth_domain: "यह डोमेन अधिकृत नहीं है। Firebase Console → Authentication → Settings → Authorized domains में localhost / 127.0.0.1 जोड़ें।",
    auth_err_diff_cred: "इस ईमेल के साथ पहले से किसी अन्य साइन-इन विधि का उपयोग करके खाता मौजूद है।",
    auth_secured_by: "Firebase Authentication द्वारा सुरक्षित",
    auth_logout: "लॉग आउट",
    auth_email_verified: "ईमेल सत्यापित",
    auth_email_unverified: "ईमेल असत्यापित",
    auth_resend_verify: "फिर भेजें",
    auth_logging_in: "साइन इन हो रहा है...",
    auth_creating_account: "खाता बनाया जा रहा है...",
    auth_sending_reset: "लिंक भेजा जा रहा है...",
    auth_toast_welcome: "वापसी पर स्वागत है",
    auth_toast_created: "खाता बन गया! सत्यापन ईमेल आपके इनबॉक्स में भेजा गया है।",
    auth_toast_logout: "आप साइन आउट हो चुके हैं।",
    auth_toast_verify_sent: "सत्यापन ईमेल भेज दिया गया है। कृपया अपना इनबॉक्स देखें।",
    auth_reset_sent: "पासवर्ड रीसेट लिंक भेज दिया गया है! अपना ईमेल इनबॉक्स जांचें।",
    auth_err_fields_required: "कृपया ईमेल और पासवर्ड दोनों दर्ज करें।",
    auth_err_all_required: "कृपया सभी फ़ील्ड भरें।",
    auth_err_password_mismatch: "पासवर्ड मेल नहीं खाते।",
    auth_err_invalid_email: "कृपया एक मान्य ईमेल पता दर्ज करें।",
    auth_err_user_disabled: "यह खाता अक्षम कर दिया गया है।",
    auth_err_invalid_cred: "अमान्य ईमेल या पासवर्ड। कृपया पुनः प्रयास करें।",
    auth_err_email_in_use: "इस ईमेल से पहले से एक खाता मौजूद है। लॉग इन करने का प्रयास करें।",
    auth_err_weak_password: "पासवर्ड बहुत कमजोर है। कम से कम 6 अक्षरों का उपयोग करें।",
    auth_err_too_many: "बहुत अधिक प्रयास किए गए। कृपया कुछ देर बाद पुनः प्रयास करें।",
    auth_err_network: "नेटवर्क त्रुटि। कृपया अपना इंटरनेट कनेक्शन जांचें।",
    auth_err_not_enabled: "Firebase Console में Email/Password और Google साइन-इन अभी सक्षम नहीं है।",
    auth_err_missing_password: "कृपया अपना पासवर्ड दर्ज करें।",
    auth_err_generic: "प्रमाणीकरण विफल रहा। कृपया पुनः प्रयास करें।"
  }
};

// Complete Website Translation Extension (Every word on every page & dynamic JS)
const PHISHGUARD_TRANSLATIONS_EXTRA = {
  en: {
    // Common Classifications & Labels
    cls_legitimate: "Legitimate",
    cls_suspicious: "Suspicious",
    cls_phishing: "Phishing",
    risk_low: "Low Risk",
    risk_elevated: "Elevated Risk",
    risk_high: "High Risk",
    lbl_of_total: "% of total",
    lbl_inspect: "Inspect",
    lbl_inspect_arrow: "Inspect →",
    lbl_report: "Report",
    lbl_database: "Database",
    lbl_live_agg: "Live Aggregation",
    lbl_severity_break: "Severity Breakdown",
    lbl_actionable_guidance: "Actionable Guidance:",
    lbl_risk_score: "Risk Score",
    lbl_provider: "Provider",
    lbl_reputation: "Reputation",
    lbl_you: "You",
    title_lang_select: "UI & AI Explanation Language",
    title_toggle_theme: "Toggle Theme",
    title_send_msg: "Send Message",
    nav_account_menu: "Account menu",
    aria_close: "Close",
    aria_show_pw: "Show password",
    aria_hide_pw: "Hide password",

    // Loading Overlay Steps (main.js)
    scan_step_1: "Normalizing and parsing URL syntax...",
    scan_step_2: "Extracting 20+ lexical & structural security features...",
    scan_step_3: "Executing Random Forest ML inference...",
    scan_step_4: "Querying threat intelligence databases...",
    scan_step_5: "Evaluating brand impersonation & redirect hops...",
    scan_step_6: "Synthesizing composite risk scoring engine...",
    scan_step_7: "Generating AI security explanations & recommendations...",
    alert_enter_url: "Please enter a website URL to analyze.",
    alert_analysis_failed: "Analysis failed. Please check the URL and try again.",
    alert_server_unreachable: "Unable to reach PhishGuard AI server. Please verify your connection.",

    // Dashboard Page
    dash_urls_evaluated: "URLs evaluated to date",
    dash_no_scans_chart: "No scans yet. Run your first scan to see live charts.",
    dash_no_scans_table: "No scans yet. Enter a website URL on the home page to begin detection.",
    dash_view_all: "View All History →",
    dash_th_url: "Website Target URL",
    dash_th_class: "Classification",
    dash_th_risk: "Risk Score",
    dash_th_time: "Timestamp",
    dash_th_action: "Action",
    dash_chart_risk_low: "Low Risk (0-30)",
    dash_chart_risk_mid: "Suspicious (31-70)",
    dash_chart_risk_high: "High Risk (71-100)",
    dash_chart_urls_label: "Inspected URLs",
    dash_chart_top: "Risk Category Distribution",
    dash_table_title: "Recent Website Inspections",

    // History Page
    hist_loading: "Loading scan history...",
    hist_empty: "No website scans found matching your search criteria.",
    hist_error: "Error loading history from database.",
    hist_th_id: "ID",
    hist_th_type: "Type",
    hist_type_all: "All Types",
    hist_type_url: "🌐 URL Scan",
    hist_type_email: "📧 Email",
    hist_type_qr: "📱 QR Scan",
    hist_type_screenshot: "📷 Screenshot",
    hist_th_url: "Target URL",
    hist_th_class: "Classification",
    hist_th_risk: "Risk Score",
    hist_th_time: "Date & Time",
    hist_th_actions: "Actions",

    // Chatbot Page
    bot_welcome_html: "Hello! I am your <strong>PhishGuard AI Cybersecurity Assistant</strong>. I can help explain URL attack vectors, teach you how to identify spoofed portals, or discuss your recent website scans. Feel free to click any suggestion below or ask any security question!",
    bot_chip_1: "What is phishing?",
    bot_chip_2: "Why can a URL be suspicious?",
    bot_chip_3: "What is HTTPS?",
    bot_chip_4: "How to spot fake logins?",
    bot_chip_5: "Clicked suspicious link?",
    bot_chip_6: "What is a shortened URL?",
    bot_preset_1: "What is phishing?",
    bot_preset_2: "Why can a URL be suspicious?",
    bot_preset_3: "What is HTTPS?",
    bot_preset_4: "How do I identify a fake login page?",
    bot_preset_5: "What should I do after clicking a suspicious link?",
    bot_preset_6: "What is a shortened URL?",
    bot_thinking: "AI Assistant is thinking...",
    bot_err_process: "I encountered an issue processing your question. Please try again.",
    bot_err_network: "Network connection glitch. Please ensure the server is active.",
    bot_ctx_prefix: "I noticed you came from inspecting",
    bot_ctx_class: "Classification",
    bot_ctx_risk: "Risk Score",
    bot_ctx_suffix: "Feel free to ask me any questions regarding this specific evaluation!",

    // About Page
    about_s1_title: "What is Phishing & Why It Matters",
    about_s1_p1: "Phishing remains the single most pervasive vector for initial cyber breaches worldwide. Attackers deploy deceptive websites mimicking banks, healthcare portals, tech providers, and cloud storage to harvest credentials, session cookies, and payment secrets.",
    about_s1_p2: "Traditional signature-based blocklists struggle to keep pace with modern automated phishing kits that generate short-lived, polymorphic domains within minutes. PhishGuard AI uses passive feature engineering combined with trained Machine Learning to classify threats instantly based on inherent lexical and structural traits.",
    about_s2_title: "System Architecture & Methodology",
    about_s2_intro: "The PhishGuard AI architecture operates in a five-stage defense-in-depth pipeline:",
    about_st1_title: "1. Safe URL Extraction",
    about_st1_desc: "22 lexical, structural, and behavioral features are parsed passively without opening malicious sockets.",
    about_st2_title: "2. Random Forest Model",
    about_st2_desc: "An ensemble of decision trees computes the mathematical phishing probability score based on learned training patterns.",
    about_st3_title: "3. Threat Intelligence",
    about_st3_desc: "Corroborates findings with VirusTotal v3 API vendor telemetry whenever configured.",
    about_st4_title: "4. Explainable GenAI",
    about_st4_desc: "Translates raw statistical vectors into clear human explanations and actionable next steps.",
    about_s3_title: "Core Technology Stack",
    about_stack_fe: "Frontend Layer",
    about_fe_1: "• Semantic HTML5 & CSS3",
    about_fe_2: "• Vanilla JavaScript (ES6+)",
    about_fe_3: "• Chart.js Telemetry",
    about_fe_4: "• Responsive Grid Layout",
    about_stack_be: "Backend Layer",
    about_be_1: "• Python 3.x & Flask",
    about_be_2: "• SQLite Embedded DB",
    about_be_3: "• RESTful JSON Endpoints",
    about_be_4: "• python-dotenv Security",
    about_stack_ml: "Machine Learning",
    about_ml_1: "• Random Forest Ensemble",
    about_ml_2: "• Gini Impurity Tree Splits",
    about_ml_3: "• Feature Importance Engine",
    about_ml_4: "• Joblib Model Persistence",
    about_stack_ai: "AI & Threat Intel",
    about_ai_1: "• Google Gemini Flash API",
    about_ai_2: "• VirusTotal v3 REST API",
    about_ai_3: "• Deterministic Fallback AI",
    about_ai_4: "• Ethical Prompt Guardrails",
    about_s4_title: "Project Limitations & Ethical Notice",
    about_s4_p1: "<strong>Passive Analysis:</strong> PhishGuard AI analyzes the lexical and structural properties of URLs without executing server-side or downloading remote executables. It is designed to minimize risk to the evaluating system.",
    about_s4_p2: "<strong>Probabilistic Safety:</strong> No machine learning or heuristic classifier can guarantee 100% detection accuracy. Attackers continuously innovate evasive techniques such as delayed activation and compromised benign subdomains.",
    about_s4_p3: "<strong>Ethical Design:</strong> PhishGuard AI never captures credentials, session tokens, or payment details. It is designed strictly for cybersecurity education, proactive defensive inspection, and academic research.",

    // Email Analyzer Page
    email_check_1: "<strong>Urgency &amp; Intimidation:</strong> Artificial countdowns (\"24 hours\", \"immediate response required\").",
    email_check_2: "<strong>Credential Bait:</strong> Solicitations to verify password, PIN, OTP, or identity documents.",
    email_check_3: "<strong>Brand Impersonation:</strong> Deceptive sender headers claiming to be PayPal, Microsoft, or Banks.",
    email_check_4: "<strong>URL Extraction:</strong> Automatically isolates all embedded links for direct verification.",
    email_analyzing: "Analyzing Email Signals...",
    email_alert_empty: "Please paste the email content to inspect.",
    email_alert_fail: "Analysis failed. Please check the email content.",
    email_alert_net: "Network communication error. Please ensure the PhishGuard server is running.",
    email_res_traps: "Detected Psychological & Tactical Traps:",
    email_res_no_traps: "✓ No aggressive psychological urgency or credential harvesting triggers identified.",
    email_res_urls: "Extracted Embedded URLs",
    email_res_no_urls: "ℹ No embedded HTTP/HTTPS hyperlinks found inside this email body.",
    email_btn_scan_url: "Scan URL with AI ↗",
    email_threat_prob: "Threat Probability",

    // Screenshot Analyzer Page
    screen_note_html: "<strong style=\"color: var(--accent-cyan);\">Note:</strong> Screenshot inspection acts as an auxiliary computer vision layer. Final threat determinations always combine URL lexical heuristics and threat intelligence.",
    screen_sig_1: "<strong>Spoofed Logos:</strong> Pixelated, stretched, or outdated corporate emblems placed on non-official hosts.",
    screen_sig_2: "<strong>Urgent Security Modals:</strong> Fake popups claiming \"System infected with 5 viruses - call support immediately\".",
    screen_sig_3: "<strong>Isolated Credit Card Forms:</strong> Pages requiring CVV and full card numbers without standard merchant checkout flows.",
    screen_why_title: "Visual Phishing Signatures",
    screen_genai_title: "GenAI Vision Integration",
    screen_why_desc: "PhishGuard utilizes Gemini 1.5 Flash Vision capabilities (or deterministic visual heuristic modules) to safely analyze layout geometry without executing untrusted client-side JavaScript.",
    btn_analyze_screen: "Analyze Screenshot",
    screen_analyzing: "Inspecting Visual Signals...",
    screen_alert_type: "Please upload a valid image file (PNG, JPG, WEBP).",
    screen_alert_size: "File size exceeds 5MB limit. Please upload a smaller screenshot.",
    screen_alert_empty: "Please upload a screenshot image before analyzing.",
    screen_alert_fail: "Screenshot analysis failed.",
    screen_alert_net: "Network error connecting to PhishGuard server.",
    screen_res_clues: "Observed Visual Clues:",
    screen_res_score: "Visual Risk Score",
    screen_default_provider: "PhishGuard Vision Engine",

    // QR Scanner Page
    qr_what_is_desc: "<strong>QR Phishing (Quishing)</strong> occurs when malicious actors embed deceptive URLs into QR codes. Because human eyes cannot read QR matrices, users are blind to the destination domain before scanning.",
    qr_bullet_1: "Attackers paste counterfeit QR stickers over parking meters & payment kiosks.",
    qr_bullet_2: "Phishing emails embed QR codes to bypass corporate email security filters.",
    qr_scanning: "Scanning QR Destination...",
    qr_alert_type: "Please upload a valid image containing a QR code.",
    qr_alert_empty: "Please enter or scan a QR code destination.",
    qr_alert_fail: "QR evaluation failed. Please check the destination format.",
    qr_alert_net: "Network error connecting to PhishGuard server.",
    qr_toast_decoded: "QR Code decoded successfully:",
    qr_toast_manual: "QR code image previewed. If auto-decode cannot resolve it, type the destination URL manually.",
    qr_brand_alert: "⚠️ Brand Impersonation Alert:",
    qr_brand_target: "This QR code targets",
    qr_brand_via: "via an illegitimate domain.",
    qr_btn_view_report: "View Detailed Inspection Report ↗",
    qr_btn_print_cert: "Print Audit Certificate 📄",
    qr_embedded_target: "Embedded Target:",
    qr_evaluated: "Evaluated",
    qr_complete: "Security analysis complete.",

    // Result Page
    res_denom: "/ 100 RISK",
    res_verdict_high: "⚠ High Risk Detected",
    res_verdict_susp: "⚠ Suspicious Website",
    res_verdict_safe: "✓ Low Risk (Legitimate)",
    res_pill_class: "Classification:",
    res_pill_prob: "ML Probability:",
    res_pill_scanned: "Scanned:",
    res_ai_badge: "Explainable Security AI",
    res_th_metric: "Security Metric",
    res_th_value: "Observed Value",
    res_th_implication: "Risk Implication",
    res_m_https: "HTTPS Protocol",
    res_m_https_ok: "Enabled",
    res_m_https_bad: "Missing (HTTP)",
    res_m_https_imp_ok: "Encrypted channel",
    res_m_https_imp_bad: "Data sent in plaintext",
    res_m_host: "Host Address Type",
    res_m_host_ip: "Raw IP Address",
    res_m_host_dns: "DNS Hostname",
    res_m_host_imp_ip: "Evades DNS reputation",
    res_m_host_imp_dns: "Registered domain",
    res_m_short: "URL Shortening",
    res_m_short_yes: "Shortened Link",
    res_m_short_no: "Direct Link",
    res_m_short_imp_yes: "Masks landing page",
    res_m_short_imp_no: "Direct transparent target",
    res_m_kw: "Sensitive Keywords",
    res_m_kw_unit: "keyword(s)",
    res_m_kw_imp: "Credential harvesting indicators",
    res_m_sub: "Subdomain Nesting",
    res_m_sub_unit: "subdomain(s)",
    res_m_sub_imp: "Domain impersonation depth",
    res_m_len: "URL Character Length",
    res_m_len_unit: "chars",
    res_m_len_imp: "Lexical complexity score",
    res_ml_classifier: "Classifier:",
    res_ml_rf: "Random Forest (Ensemble)",
    res_ml_conf: "Phishing Confidence:",
    res_ml_dim: "Feature Dimension:",
    res_ml_dim_val: "22 Lexical/Structural Attributes",

    // Report Page
    rep_back: "← Back to Inspection View",
    rep_title: "Cybersecurity Audit Report",
    rep_ref_label: "Report Reference ID:",
    rep_generated_label: "Generated:",
    rep_print_btn: "Print / Download PDF",
    rep_eval_target: "Evaluated Target",
    rep_prob_label: "ML Phishing Probability",
    rep_enc_label: "Protocol Encryption",
    rep_enc_tls: "TLS / HTTPS",
    rep_enc_http: "Insecure HTTP",
    rep_host_label: "Host Type",
    rep_host_ip: "Raw IP Host",
    rep_host_dns: "DNS Domain",
    rep_ti_label: "Threat Intel Status",
    rep_ai_heading: "AI Security Evaluation & Explanation",
    rep_rec_heading: "Actionable Cybersecurity Recommendations",
    rep_disclaimer: "This security report was generated automatically by PhishGuard AI via passive URL structural analysis and machine learning heuristics. It is intended for informational and educational cybersecurity purposes and should be corroborated with organizational IT policies."
  },

  te: {
    // Common Classifications & Labels
    cls_legitimate: "సురక్షితం",
    cls_suspicious: "అనుమానాస్పదం",
    cls_phishing: "ఫిషింగ్",
    risk_low: "తక్కువ ప్రమాదం",
    risk_elevated: "మధ్యస్థ ప్రమాదం",
    risk_high: "అధిక ప్రమాదం",
    lbl_of_total: "% మొత్తంలో",
    lbl_inspect: "పరిశీలించు",
    lbl_inspect_arrow: "పరిశీలించు →",
    lbl_report: "నివేదిక",
    lbl_database: "డేటాబేస్",
    lbl_live_agg: "లైవ్ గణాంకాలు",
    lbl_severity_break: "తీవ్రత వివరణ",
    lbl_actionable_guidance: "అనుసరించాల్సిన సూచనలు:",
    lbl_risk_score: "ప్రమాద స్కోర్",
    lbl_provider: "ప్రొవైడర్",
    lbl_reputation: "పేరు / ఖ్యాతి",
    lbl_you: "మీరు",
    title_lang_select: "UI & AI వివరణ భాష",
    title_toggle_theme: "థీమ్ మార్చండి",
    title_send_msg: "సందేశం పంపండి",
    nav_account_menu: "ఖాతా మెనూ",
    aria_close: "మూసివేయి",
    aria_show_pw: "పాస్‌వర్డ్ చూపించు",
    aria_hide_pw: "పాస్‌వర్డ్ దాచు",

    // Loading Overlay Steps (main.js)
    scan_step_1: "URL సింటాక్స్‌ను సరిచేసి విశ్లేషిస్తోంది...",
    scan_step_2: "20+ భద్రతా ఫీచర్లను సేకరిస్తోంది...",
    scan_step_3: "రాండమ్ ఫారెస్ట్ ML మోడల్‌ను నడుపుతోంది...",
    scan_step_4: "త్రెట్ ఇంటెలిజెన్స్ డేటాబేస్‌లను తనిఖీ చేస్తోంది...",
    scan_step_5: "బ్రాండ్ నకిలీ & రీడైరెక్ట్‌లను అంచనా వేస్తోంది...",
    scan_step_6: "సమగ్ర ప్రమాద స్కోర్‌ను లెక్కిస్తోంది...",
    scan_step_7: "AI భద్రతా వివరణలు & సూచనలను రూపొందిస్తోంది...",
    alert_enter_url: "దయచేసి విశ్లేషించడానికి వెబ్‌సైట్ URL నమోదు చేయండి.",
    alert_analysis_failed: "విశ్లేషణ విఫలమైంది. దయచేసి URL తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
    alert_server_unreachable: "PhishGuard AI సర్వర్‌కు కనెక్ట్ కాలేదు. దయచేసి మీ కనెక్షన్ తనిఖీ చేయండి.",

    // Dashboard Page
    dash_urls_evaluated: "ఇప్పటివరకు తనిఖీ చేసిన URLలు",
    dash_no_scans_chart: "ఇంకా స్కాన్లు లేవు. లైవ్ చార్ట్‌లను చూడటానికి మొదటి స్కాన్ చేయండి.",
    dash_no_scans_table: "ఇంకా స్కాన్లు లేవు. గుర్తింపు ప్రారంభించడానికి హోమ్ పేజీలో URL నమోదు చేయండి.",
    dash_view_all: "మొత్తం చరిత్ర చూడండి →",
    dash_th_url: "వెబ్‌సైట్ టార్గెట్ URL",
    dash_th_class: "వర్గీకరణ",
    dash_th_risk: "ప్రమాద స్కోర్",
    dash_th_time: "సమయం",
    dash_th_action: "చర్య",
    dash_chart_risk_low: "తక్కువ ప్రమాదం (0-30)",
    dash_chart_risk_mid: "అనుమానాస్పదం (31-70)",
    dash_chart_risk_high: "అధిక ప్రమాదం (71-100)",
    dash_chart_urls_label: "తనిఖీ చేసిన URLలు",
    dash_chart_top: "ప్రమాద వర్గాల పంపిణీ",
    dash_table_title: "ఇటీవలి వెబ్‌సైట్ తనిఖీలు",

    // History Page
    hist_loading: "స్కాన్ చరిత్ర లోడ్ అవుతోంది...",
    hist_empty: "మీ శోధనకు సరిపోయే వెబ్‌సైట్ స్కాన్లు ఏవీ కనుగొనబడలేదు.",
    hist_error: "డేటాబేస్ నుండి చరిత్రను లోడ్ చేయడంలో లోపం.",
    hist_th_id: "ID",
    hist_th_type: "రకం",
    hist_type_all: "అన్ని రకాలు",
    hist_type_url: "🌐 URL స్కాన్",
    hist_type_email: "📧 ఈమెయిల్",
    hist_type_qr: "📱 QR స్కాన్",
    hist_type_screenshot: "📷 స్క్రీన్‌షాట్",
    hist_th_url: "టార్గెట్ URL",
    hist_th_class: "వర్గీకరణ",
    hist_th_risk: "ప్రమాద స్కోర్",
    hist_th_time: "తేదీ & సమయం",
    hist_th_actions: "చర్యలు",

    // Chatbot Page
    bot_welcome_html: "నమస్కారం! నేను మీ <strong>PhishGuard AI సైబర్ సెక్యూరిటీ అసిస్టెంట్</strong>. URL దాడుల పద్ధతులను వివరించడానికి, నకిలీ వెబ్‌సైట్‌లను గుర్తించడంలో సహాయపడటానికి మరియు మీ ఇటీవలి స్కాన్ల గురించి చర్చించడానికి నేను ఇక్కడ ఉన్నాను. క్రింది సూచనలపై క్లిక్ చేయండి లేదా ఏదైనా భద్రతా ప్రశ్న అడగండి!",
    bot_chip_1: "ఫిషింగ్ అంటే ఏమిటి?",
    bot_chip_2: "URL అనుమానాస్పదంగా ఎందుకు ఉంటుంది?",
    bot_chip_3: "HTTPS అంటే ఏమిటి?",
    bot_chip_4: "నకిలీ లాగిన్ పేజీలను గుర్తించడం ఎలా?",
    bot_chip_5: "అనుమానాస్పద లింక్ క్లిక్ చేస్తే?",
    bot_chip_6: "షార్ట్ URL అంటే ఏమిటి?",
    bot_preset_1: "ఫిషింగ్ అంటే ఏమిటి?",
    bot_preset_2: "URL అనుమానాస్పదంగా ఎందుకు ఉంటుంది?",
    bot_preset_3: "HTTPS అంటే ఏమిటి?",
    bot_preset_4: "నకిలీ లాగిన్ పేజీని నేను ఎలా గుర్తించాలి?",
    bot_preset_5: "అనుమానాస్పద లింక్ క్లిక్ చేసిన తర్వాత నేను ఏమి చేయాలి?",
    bot_preset_6: "షార్ట్ URL అంటే ఏమిటి?",
    bot_thinking: "AI అసిస్టెంట్ ఆలోచిస్తోంది...",
    bot_err_process: "మీ ప్రశ్నను ప్రాసెస్ చేయడంలో సమస్య ఎదురైంది. దయచేసి మళ్లీ ప్రయత్నించండి.",
    bot_err_network: "నెట్‌వర్క్ కనెక్షన్ సమస్య. దయచేసి సర్వర్ నడుస్తోందని నిర్ధారించుకోండి.",
    bot_ctx_prefix: "మీరు ఈ లింక్ తనిఖీ నుండి వచ్చారని గమనించాను:",
    bot_ctx_class: "వర్గీకరణ",
    bot_ctx_risk: "ప్రమాద స్కోర్",
    bot_ctx_suffix: "ఈ విశ్లేషణ గురించి ఏవైనా ప్రశ్నలు ఉంటే అడగండి!",

    // About Page
    about_s1_title: "ఫిషింగ్ అంటే ఏమిటి & ఇది ఎందుకు ముఖ్యం",
    about_s1_p1: "ప్రపంచవ్యాప్తంగా సైబర్ దాడులకు ఫిషింగ్ ప్రధాన మార్గంగా ఉంది. లాగిన్ వివరాలు, సెషన్ కుకీలు మరియు చెల్లింపు రహస్యాలను దొంగిలించడానికి దాడులు చేసేవారు బ్యాంకులు, ఆరోగ్య పోర్టళ్లు, టెక్ సంస్థలు మరియు క్లౌడ్ స్టోరేజ్ లాగా కనిపించే నకిలీ వెబ్‌సైట్‌లను రూపొందిస్తారు.",
    about_s1_p2: "సాంప్రదాయ బ్లాక్‌లిస్ట్‌లు నిమిషాల్లో కొత్త డొమైన్‌లను సృష్టించే ఆధునిక ఫిషింగ్ కిట్‌లను ఆపలేవు. PhishGuard AI శిక్షణ పొందిన మెషిన్ లెర్నింగ్ మరియు ఫీచర్ ఇంజినీరింగ్ ఉపయోగించి URLల ఆకృతి ఆధారంగా వెంటనే ప్రమాదాలను గుర్తిస్తుంది.",
    about_s2_title: "సిస్టమ్ ఆర్కిటెక్చర్ & పద్ధతి",
    about_s2_intro: "PhishGuard AI ఆర్కిటెక్చర్ నాలుగు దశల భద్రతా పైప్‌లైన్‌లో పనిచేస్తుంది:",
    about_st1_title: "1. సురక్షిత URL విశ్లేషణ",
    about_st1_desc: "హానికరమైన వెబ్‌సైట్‌ను తెరవకుండానే 22 లెక్సికల్, నిర్మాణాత్మక మరియు ప్రవర్తనా ఫీచర్లను సేకరిస్తుంది.",
    about_st2_title: "2. రాండమ్ ఫారెస్ట్ మోడల్",
    about_st2_desc: "డిసిషన్ ట్రీల సమూహం శిక్షణ పొందిన నమూనాల ఆధారంగా ఫిషింగ్ సంభావ్యత స్కోర్‌ను గణిస్తుంది.",
    about_st3_title: "3. త్రెట్ ఇంటెలిజెన్స్",
    about_st3_desc: "అందుబాటులో ఉన్నప్పుడు VirusTotal v3 API సమాచారంతో ఫలితాలను ధృవీకరిస్తుంది.",
    about_st4_title: "4. వివరణాత్మక GenAI",
    about_st4_desc: "సాంకేతిక ఫలితాలను సాధారణ మనుషులకు అర్థమయ్యే స్పష్టమైన వివరణలు మరియు భద్రతా చర్యలుగా మారుస్తుంది.",
    about_s3_title: "ప్రధాన టెక్నాలజీ స్టాక్",
    about_stack_fe: "ఫ్రంట్‌ఎండ్ లేయర్",
    about_fe_1: "• సిమాంటిక్ HTML5 & CSS3",
    about_fe_2: "• వనిల్లా జావాస్క్రిప్ట్ (ES6+)",
    about_fe_3: "• Chart.js టెలిమెట్రీ",
    about_fe_4: "• రెస్పాన్సివ్ గ్రిడ్ లేఅవుట్",
    about_stack_be: "బ్యాక్‌ఎండ్ లేయర్",
    about_be_1: "• పైథాన్ 3.x & Flask",
    about_be_2: "• SQLite ఎంబెడెడ్ డేటాబేస్",
    about_be_3: "• RESTful JSON ఎండ్‌పాయింట్లు",
    about_be_4: "• python-dotenv భద్రత",
    about_stack_ml: "మెషిన్ లెర్నింగ్",
    about_ml_1: "• రాండమ్ ఫారెస్ట్ ఎన్‌సెంబుల్",
    about_ml_2: "• గినీ ఇంప్యూరిటీ ట్రీ స్ప్లిట్స్",
    about_ml_3: "• ఫీచర్ ఇంపార్టెన్స్ ఇంజిన్",
    about_ml_4: "• Joblib మోడల్ సేవింగ్",
    about_stack_ai: "AI & త్రెట్ ఇంటెల్",
    about_ai_1: "• గూగుల్ జెమిని ఫ్లాష్ API",
    about_ai_2: "• VirusTotal v3 REST API",
    about_ai_3: "• డిటర్మినిస్టిక్ ఫాల్‌బ్యాక్ AI",
    about_ai_4: "• సురక్షిత ప్రాంప్ట్ గార్డ్‌రెయిల్స్",
    about_s4_title: "ప్రాజెక్ట్ పరిమితులు & నైతిక గమనిక",
    about_s4_p1: "<strong>నిష్క్రియ విశ్లేషణ:</strong> PhishGuard AI ఏ రిమోట్ కోడ్‌ను అమలు చేయకుండానే URLల లక్షణాలను మాత్రమే విశ్లేషిస్తుంది. ఇది సిస్టమ్ ప్రమాదాన్ని తగ్గించడానికి రూపొందించబడింది.",
    about_s4_p2: "<strong>సంభావ్యత ఆధారిత భద్రత:</strong> ఏ మెషిన్ లెర్నింగ్ మోడల్ కూడా 100% ఖచ్చితత్వానికి హామీ ఇవ్వలేదు. హ్యాకర్లు నిరంతరం కొత్త పద్ధతులను కనిపెడుతూ ఉంటారు.",
    about_s4_p3: "<strong>నైతిక రూపకల్పన:</strong> PhishGuard AI ఎప్పుడూ పాస్‌వర్డ్‌లు, సెషన్ టోకెన్లు లేదా చెల్లింపు వివరాలను సేకరించదు. ఇది కేవలం సైబర్ భద్రతా విద్య మరియు రక్షణ కోసం మాత్రమే రూపొందించబడింది.",

    // Email Analyzer Page
    email_check_1: "<strong>తొందరపాటు &amp; బెదిరింపులు:</strong> కృత్రిమ గడువులు (\"24 గంటల్లో\", \"తక్షణ స్పందన అవసరం\").",
    email_check_2: "<strong>లాగిన్ ఎరలు:</strong> పాస్‌వర్డ్, PIN, OTP లేదా గుర్తింపు పత్రాలను అడగడం.",
    email_check_3: "<strong>బ్రాండ్ నకిలీ:</strong> PayPal, Microsoft లేదా బ్యాంకుల పేరుతో వచ్చే నకిలీ పంపేవారి చిరునామాలు.",
    email_check_4: "<strong>URL వెలికితీత:</strong> దాగి ఉన్న అన్ని లింక్‌లను వేరు చేసి తనిఖీ చేస్తుంది.",
    email_analyzing: "ఈమెయిల్ సంకేతాలను విశ్లేషిస్తోంది...",
    email_alert_empty: "దయచేసి పరిశీలించడానికి ఈమెయిల్ సమాచారాన్ని పేస్ట్ చేయండి.",
    email_alert_fail: "విశ్లేషణ విఫలమైంది. దయచేసి ఈమెయిల్ కంటెంట్‌ను తనిఖీ చేయండి.",
    email_alert_net: "నెట్‌వర్క్ లోపం. దయచేసి PhishGuard సర్వర్ నడుస్తోందని నిర్ధారించుకోండి.",
    email_res_traps: "గుర్తించిన మానసిక & వ్యూహాత్మక ఉచ్చులు:",
    email_res_no_traps: "✓ తొందరపాటు లేదా లాగిన్ దొంగతనం సంకేతాలు ఏవీ కనుగొనబడలేదు.",
    email_res_urls: "వెలికితీసిన URLలు",
    email_res_no_urls: "ℹ ఈ ఈమెయిల్‌లో HTTP/HTTPS లింక్‌లు ఏవీ కనుగొనబడలేదు.",
    email_btn_scan_url: "AI తో URL స్కాన్ చేయండి ↗",
    email_threat_prob: "ప్రమాద సంభావ్యత",

    // Screenshot Analyzer Page
    screen_note_html: "<strong style=\"color: var(--accent-cyan);\">గమనిక:</strong> స్క్రీన్‌షాట్ తనిఖీ సహాయక కంప్యూటర్ విజన్ లేయర్‌గా పనిచేస్తుంది. తుది నిర్ణయం ఎప్పుడూ URL విశ్లేషణ మరియు త్రెట్ ఇంటెలిజెన్స్ ఆధారంగా ఉంటుంది.",
    screen_sig_1: "<strong>నకిలీ లోగోలు:</strong> అధికారికం కాని సైట్లలో మసకబారిన లేదా పాత సంస్థల చిహ్నాలు.",
    screen_sig_2: "<strong>భద్రతా పాప్-అప్ హెచ్చరికలు:</strong> \"సిస్టమ్‌లో వైరస్‌లు ఉన్నాయి - వెంటనే కాల్ చేయండి\" వంటి నకిలీ సందేశాలు.",
    screen_sig_3: "<strong>అనుమానాస్పద కార్డ్ ఫారాలు:</strong> సాధారణ చెక్‌అవుట్ లేకుండా CVV మరియు పూర్తి కార్డ్ నంబర్లు అడిగే పేజీలు.",
    screen_why_title: "దృశ్య ఫిషింగ్ సంకేతాలు",
    screen_genai_title: "GenAI విజన్ ఇంటిగ్రేషన్",
    screen_why_desc: "PhishGuard అవిశ్వసనీయ జావాస్క్రిప్ట్‌ను నడపకుండానే పేజీ లేఅవుట్‌ను సురక్షితంగా విశ్లేషించడానికి Gemini విజన్ సామర్థ్యాలను (లేదా దృశ్య హ్యూరిస్టిక్స్‌ను) ఉపయోగిస్తుంది.",
    btn_analyze_screen: "స్క్రీన్‌షాట్ విశ్లేషించండి",
    screen_analyzing: "దృశ్య సంకేతాలను పరిశీలిస్తోంది...",
    screen_alert_type: "దయచేసి సరైన చిత్ర ఫైల్‌ను (PNG, JPG, WEBP) అప్‌లోడ్ చేయండి.",
    screen_alert_size: "ఫైల్ పరిమాణం 5MB పరిమితిని మించింది. చిన్న స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి.",
    screen_alert_empty: "దయచేసి విశ్లేషించే ముందు స్క్రీన్‌షాట్ చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    screen_alert_fail: "స్క్రీన్‌షాట్ విశ్లేషణ విఫలమైంది.",
    screen_alert_net: "PhishGuard సర్వర్‌కు కనెక్ట్ చేయడంలో నెట్‌వర్క్ లోపం.",
    screen_res_clues: "గమనించిన దృశ్య ఆధారాలు:",
    screen_res_score: "దృశ్య ప్రమాద స్కోర్",
    screen_default_provider: "PhishGuard విజన్ ఇంజిన్",

    // QR Scanner Page
    qr_what_is_desc: "<strong>QR ఫిషింగ్ (క్విషింగ్)</strong> అంటే హ్యాకర్లు హానికరమైన URLలను QR కోడ్‌లలో దాచడం. మనుషులు QR కోడ్‌ను కళ్లతో చదవలేరు కాబట్టి స్కాన్ చేసే ముందు అసలు డొమైన్ తెలియదు.",
    qr_bullet_1: "దాడులు చేసేవారు పార్కింగ్ మీటర్లు & చెల్లింపు కియోస్క్‌లపై నకిలీ QR స్టిక్కర్లు అంటిస్తారు.",
    qr_bullet_2: "ఈమెయిల్ భద్రతా ఫిల్టర్లను దాటడానికి ఫిషింగ్ మెయిల్స్‌లో QR కోడ్‌లను పెడతారు.",
    qr_scanning: "QR గమ్యాన్ని స్కాన్ చేస్తోంది...",
    qr_alert_type: "దయచేసి QR కోడ్ ఉన్న సరైన చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    qr_alert_empty: "దయచేసి QR కోడ్ గమ్యాన్ని నమోదు చేయండి లేదా స్కాన్ చేయండి.",
    qr_alert_fail: "QR మూల్యాంకనం విఫలమైంది. దయచేసి ఫార్మాట్ తనిఖీ చేయండి.",
    qr_alert_net: "PhishGuard సర్వర్‌కు కనెక్ట్ చేయడంలో నెట్‌వర్క్ లోపం.",
    qr_toast_decoded: "QR కోడ్ విజయవంతంగా చదవబడింది:",
    qr_toast_manual: "QR చిత్రం చూపబడింది. ఆటో-డీకోడ్ విఫలమైతే URLను మాన్యువల్‌గా నమోదు చేయండి.",
    qr_brand_alert: "⚠️ బ్రాండ్ నకిలీ హెచ్చరిక:",
    qr_brand_target: "ఈ QR కోడ్ లక్ష్యం:",
    qr_brand_via: "అధికారికం కాని డొమైన్ ద్వారా.",
    qr_btn_view_report: "వివరణాత్మక తనిఖీ నివేదిక చూడండి ↗",
    qr_btn_print_cert: "ఆడిట్ సర్టిఫికేట్ ప్రింట్ చేయండి 📄",
    qr_embedded_target: "దాగి ఉన్న లింక్:",
    qr_evaluated: "మూల్యాంకనం చేయబడింది",
    qr_complete: "భద్రతా విశ్లేషణ పూర్తయింది.",

    // Result Page
    res_denom: "/ 100 ప్రమాదం",
    res_verdict_high: "⚠ అధిక ప్రమాదం గుర్తించబడింది",
    res_verdict_susp: "⚠ అనుమానాస్పద వెబ్‌సైట్",
    res_verdict_safe: "✓ తక్కువ ప్రమాదం (సురక్షితం)",
    res_pill_class: "వర్గీకరణ:",
    res_pill_prob: "ML సంభావ్యత:",
    res_pill_scanned: "స్కాన్ చేసిన సమయం:",
    res_ai_badge: "వివరణాత్మక భద్రతా AI",
    res_th_metric: "భద్రతా కొలమానం",
    res_th_value: "గమనించిన విలువ",
    res_th_implication: "ప్రమాద ప్రభావం",
    res_m_https: "HTTPS ప్రోటోకాల్",
    res_m_https_ok: "ఆన్‌లో ఉంది",
    res_m_https_bad: "లేదు (HTTP)",
    res_m_https_imp_ok: "ఎన్‌క్రిప్టెడ్ కనెక్షన్",
    res_m_https_imp_bad: "డేటా రక్షణ లేకుండా పంపబడుతుంది",
    res_m_host: "హోస్ట్ చిరునామా రకం",
    res_m_host_ip: "రా IP చిరునామా",
    res_m_host_dns: "DNS హోస్ట్‌నేమ్",
    res_m_host_imp_ip: "DNS పేరు తనిఖీని తప్పించుకుంటుంది",
    res_m_host_imp_dns: "నమోదైన డొమైన్",
    res_m_short: "URL షార్టెనింగ్",
    res_m_short_yes: "కుదించిన లింక్",
    res_m_short_no: "నేరుగా ఉన్న లింక్",
    res_m_short_imp_yes: "అసలు పేజీని దాచిపెడుతుంది",
    res_m_short_imp_no: "స్పష్టమైన నేరుగా ఉండే లింక్",
    res_m_kw: "సున్నితమైన పదాలు",
    res_m_kw_unit: "పదం(లు)",
    res_m_kw_imp: "లాగిన్ దొంగతనం సూచనలు",
    res_m_sub: "సబ్‌డొమైన్ లోతు",
    res_m_sub_unit: "సబ్‌డొమైన్(లు)",
    res_m_sub_imp: "డొమైన్ నకిలీ స్థాయి",
    res_m_len: "URL అక్షరాల పొడవు",
    res_m_len_unit: "అక్షరాలు",
    res_m_len_imp: "లెక్సికల్ సంక్లిష్టత స్కోర్",
    res_ml_classifier: "వర్గీకరణ మోడల్:",
    res_ml_rf: "రాండమ్ ఫారెస్ట్ (ఎన్‌సెంబుల్)",
    res_ml_conf: "ఫిషింగ్ నమ్మకం:",
    res_ml_dim: "ఫీచర్ కొలతలు:",
    res_ml_dim_val: "22 లెక్సికల్/నిర్మాణాత్మక లక్షణాలు",

    // Report Page
    rep_back: "← తనిఖీ వీక్షణకు తిరిగి వెళ్ళండి",
    rep_title: "సైబర్ సెక్యూరిటీ ఆడిట్ నివేదిక",
    rep_ref_label: "నివేదిక రిఫరెన్స్ ID:",
    rep_generated_label: "రూపొందించిన సమయం:",
    rep_print_btn: "ప్రింట్ / PDF డౌన్‌లోడ్",
    rep_eval_target: "మూల్యాంకనం చేసిన టార్గెట్",
    rep_prob_label: "ML ఫిషింగ్ సంభావ్యత",
    rep_enc_label: "ప్రోటోకాల్ ఎన్‌క్రిప్షన్",
    rep_enc_tls: "TLS / HTTPS",
    rep_enc_http: "అసురక్షిత HTTP",
    rep_host_label: "హోస్ట్ రకం",
    rep_host_ip: "రా IP హోస్ట్",
    rep_host_dns: "DNS డొమైన్",
    rep_ti_label: "త్రెట్ ఇంటెల్ స్థితి",
    rep_ai_heading: "AI భద్రతా మూల్యాంకనం & వివరణ",
    rep_rec_heading: "ఆచరించాల్సిన సైబర్ భద్రతా సూచనలు",
    rep_disclaimer: "ఈ భద్రతా నివేదిక PhishGuard AI ద్వారా నిష్క్రియ URL నిర్మాణ విశ్లేషణ మరియు మెషిన్ లెర్నింగ్ ఆధారంగా స్వయంచాలకంగా రూపొందించబడింది. ఇది సమాచార మరియు విద్యా ప్రయోజనాల కోసం మాత్రమే."
  },

  hi: {
    // Common Classifications & Labels
    cls_legitimate: "सुरक्षित",
    cls_suspicious: "संदिग्ध",
    cls_phishing: "फ़िशिंग",
    risk_low: "कम जोखिम",
    risk_elevated: "मध्यम जोखिम",
    risk_high: "उच्च जोखिम",
    lbl_of_total: "% कुल का",
    lbl_inspect: "जांचें",
    lbl_inspect_arrow: "जांचें →",
    lbl_report: "रिपोर्ट",
    lbl_database: "डेटाबेस",
    lbl_live_agg: "लाइव आँकड़े",
    lbl_severity_break: "गंभीरता विवरण",
    lbl_actionable_guidance: "आवश्यक मार्गदर्शन:",
    lbl_risk_score: "जोखिम स्कोर",
    lbl_provider: "प्रदाता",
    lbl_reputation: "प्रतिष्ठा",
    lbl_you: "आप",
    title_lang_select: "UI और AI व्याख्या भाषा",
    title_toggle_theme: "थीम बदलें",
    title_send_msg: "संदेश भेजें",
    nav_account_menu: "खाता मेनू",
    aria_close: "बंद करें",
    aria_show_pw: "पासवर्ड दिखाएं",
    aria_hide_pw: "पासवर्ड छिपाएं",

    // Loading Overlay Steps (main.js)
    scan_step_1: "URL सिंटैक्स को सामान्य और पार्स किया जा रहा है...",
    scan_step_2: "20+ सुरक्षा फ़ीचर निकाले जा रहे हैं...",
    scan_step_3: "रैंडम फ़ॉरेस्ट ML अनुमान चलाया जा रहा है...",
    scan_step_4: "थ्रेट इंटेलिजेंस डेटाबेस की जांच हो रही है...",
    scan_step_5: "ब्रांड नकल और रीडायरेक्ट का मूल्यांकन...",
    scan_step_6: "समग्र जोखिम स्कोर तैयार किया जा रहा है...",
    scan_step_7: "AI सुरक्षा व्याख्या और सिफारिशें तैयार की जा रही हैं...",
    alert_enter_url: "कृपया विश्लेषण करने के लिए वेबसाइट URL दर्ज करें।",
    alert_analysis_failed: "विश्लेषण विफल रहा। कृपया URL जांचें और पुनः प्रयास करें।",
    alert_server_unreachable: "PhishGuard AI सर्वर से संपर्क नहीं हो सका। कृपया अपना कनेक्शन जांचें।",

    // Dashboard Page
    dash_urls_evaluated: "अब तक जांचे गए URL",
    dash_no_scans_chart: "अभी तक कोई स्कैन नहीं। लाइव चार्ट देखने के लिए पहला स्कैन करें।",
    dash_no_scans_table: "अभी तक कोई स्कैन नहीं। पहचान शुरू करने के लिए होम पेज पर URL दर्ज करें।",
    dash_view_all: "पूरा इतिहास देखें →",
    dash_th_url: "वेबसाइट टारगेट URL",
    dash_th_class: "वर्गीकरण",
    dash_th_risk: "जोखिम स्कोर",
    dash_th_time: "समय",
    dash_th_action: "कार्रवाई",
    dash_chart_risk_low: "कम जोखिम (0-30)",
    dash_chart_risk_mid: "संदिग्ध (31-70)",
    dash_chart_risk_high: "उच्च जोखिम (71-100)",
    dash_chart_urls_label: "जांचे गए URL",
    dash_chart_top: "जोखिम श्रेणी वितरण",
    dash_table_title: "हाल ही की वेबसाइट जांच",

    // History Page
    hist_loading: "स्कैन इतिहास लोड हो रहा है...",
    hist_empty: "आपकी खोज से मेल खाने वाला कोई वेबसाइट स्कैन नहीं मिला।",
    hist_error: "डेटाबेस से इतिहास लोड करने में त्रुटि।",
    hist_th_id: "ID",
    hist_th_type: "प्रकार",
    hist_type_all: "सभी प्रकार",
    hist_type_url: "🌐 URL स्कैन",
    hist_type_email: "📧 ईमेल",
    hist_type_qr: "📱 QR स्कैन",
    hist_type_screenshot: "📷 स्क्रीनशॉट",
    hist_th_url: "टारगेट URL",
    hist_th_class: "वर्गीकरण",
    hist_th_risk: "जोखिम स्कोर",
    hist_th_time: "दिनांक और समय",
    hist_th_actions: "कार्रवाई",

    // Chatbot Page
    bot_welcome_html: "नमस्ते! मैं आपका <strong>PhishGuard AI साइबर सुरक्षा सहायक</strong> हूँ। मैं URL हमलों के तरीकों को समझाने, नकली वेबसाइटों की पहचान सिखाने और आपके हाल के स्कैन पर चर्चा करने में मदद कर सकता हूँ। नीचे किसी भी सुझाव पर क्लिक करें या कोई भी सुरक्षा प्रश्न पूछें!",
    bot_chip_1: "फ़िशिंग क्या है?",
    bot_chip_2: "URL संदिग्ध क्यों हो सकता है?",
    bot_chip_3: "HTTPS क्या है?",
    bot_chip_4: "नकली लॉगिन कैसे पहचानें?",
    bot_chip_5: "संदिग्ध लिंक पर क्लिक किया?",
    bot_chip_6: "शॉर्ट URL क्या है?",
    bot_preset_1: "फ़िशिंग क्या है?",
    bot_preset_2: "URL संदिग्ध क्यों हो सकता है?",
    bot_preset_3: "HTTPS क्या है?",
    bot_preset_4: "मैं नकली लॉगिन पेज की पहचान कैसे करूं?",
    bot_preset_5: "संदिग्ध लिंक पर क्लिक करने के बाद मुझे क्या करना चाहिए?",
    bot_preset_6: "शॉर्ट URL क्या है?",
    bot_thinking: "AI सहायक सोच रहा है...",
    bot_err_process: "आपके प्रश्न को प्रोसेस करने में समस्या आई। कृपया पुनः प्रयास करें।",
    bot_err_network: "नेटवर्क कनेक्शन समस्या। कृपया सुनिश्चित करें कि सर्वर सक्रिय है।",
    bot_ctx_prefix: "मैंने देखा कि आप इस URL की जांच से आए हैं:",
    bot_ctx_class: "वर्गीकरण",
    bot_ctx_risk: "जोखिम स्कोर",
    bot_ctx_suffix: "इस विशेष मूल्यांकन के बारे में कोई भी प्रश्न पूछने में संकोच न करें!",

    // About Page
    about_s1_title: "फ़िशिंग क्या है और यह क्यों मायने रखती है",
    about_s1_p1: "दुनिया भर में साइबर हमलों के लिए फ़िशिंग सबसे आम तरीका है। हमलावर बैंकों, स्वास्थ्य पोर्टलों, टेक कंपनियों और क्लाउड स्टोरेज की नकल करने वाली भ्रामक वेबसाइटें बनाते हैं ताकि पासवर्ड, सेशन कुकीज़ और भुगतान विवरण चुरा सकें।",
    about_s1_p2: "पारंपरिक ब्लॉकलिस्ट आधुनिक स्वचालित फ़िशिंग किट से मुकाबला नहीं कर पातीं जो मिनटों में नए डोमेन बनाती हैं। PhishGuard AI प्रशिक्षित मशीन लर्निंग और फ़ीचर इंजीनियरिंग की मदद से URL की संरचना देखकर तुरंत खतरों को पहचानता है।",
    about_s2_title: "सिस्टम आर्किटेक्चर और कार्यप्रणाली",
    about_s2_intro: "PhishGuard AI आर्किटेक्चर चार चरणों वाली सुरक्षा पाइपलाइन में काम करता है:",
    about_st1_title: "1. सुरक्षित URL निष्कर्षण",
    about_st1_desc: "खतरनाक वेबसाइट खोले बिना 22 लेक्सिकल, संरचनात्मक और व्यवहार संबंधी फ़ीचर सुरक्षित रूप से निकाले जाते हैं।",
    about_st2_title: "2. रैंडम फ़ॉरेस्ट मॉडल",
    about_st2_desc: "डिसीजन ट्री का समूह सीखे गए पैटर्न के आधार पर फ़िशिंग संभाव्यता स्कोर की गणना करता है।",
    about_st3_title: "3. थ्रेट इंटेलिजेंस",
    about_st3_desc: "कॉन्फ़िगर होने पर VirusTotal v3 API डेटा के साथ परिणामों की पुष्टि करता है।",
    about_st4_title: "4. व्याख्यात्मक GenAI",
    about_st4_desc: "तकनीकी स्कोर को सरल मानवीय व्याख्या और अगले सुरक्षित कदमों में बदलता है।",
    about_s3_title: "मुख्य तकनीक स्टैक",
    about_stack_fe: "फ्रंटएंड लेयर",
    about_fe_1: "• सिमैंटिक HTML5 & CSS3",
    about_fe_2: "• वनीला जावास्क्रिप्ट (ES6+)",
    about_fe_3: "• Chart.js टेलीमेट्री",
    about_fe_4: "• रिस्पॉन्सिव ग्रिड लेआउट",
    about_stack_be: "बैकएंड लेयर",
    about_be_1: "• पायथन 3.x & Flask",
    about_be_2: "• SQLite एंबेडेड डेटाबेस",
    about_be_3: "• RESTful JSON एंडपॉइंट्स",
    about_be_4: "• python-dotenv सुरक्षा",
    about_stack_ml: "मशीन लर्निंग",
    about_ml_1: "• रैंडम फ़ॉरेस्ट एन्सेम्बल",
    about_ml_2: "• गिनी इम्प्योरिटी ट्री स्प्लिट्स",
    about_ml_3: "• फ़ीचर इम्पॉर्टेंस इंजन",
    about_ml_4: "• Joblib मॉडल सेविंग",
    about_stack_ai: "AI और थ्रेट इंटेल",
    about_ai_1: "• Google Gemini Flash API",
    about_ai_2: "• VirusTotal v3 REST API",
    about_ai_3: "• डिटरमिनिस्टिक फ़ॉलबैक AI",
    about_ai_4: "• नैतिक प्रॉम्प्ट गार्डरेल्स",
    about_s4_title: "परियोजना की सीमाएं और नैतिक सूचना",
    about_s4_p1: "<strong>निष्क्रिय विश्लेषण:</strong> PhishGuard AI किसी भी रिमोट कोड को चलाए बिना केवल URL के गुणों का विश्लेषण करता है। इसे मूल्यांकन प्रणाली के जोखिम को कम करने के लिए डिज़ाइन किया गया है।",
    about_s4_p2: "<strong>संभाव्यता-आधारित सुरक्षा:</strong> कोई भी मशीन लर्निंग मॉडल 100% सटीकता की गारंटी नहीं दे सकता। हमलावर लगातार बचने के नए तरीके खोजते रहते हैं।",
    about_s4_p3: "<strong>नैतिक डिज़ाइन:</strong> PhishGuard AI कभी भी पासवर्ड, सेशन टोकन या भुगतान विवरण नहीं लेता। यह केवल साइबर सुरक्षा शिक्षा और बचाव के लिए बनाया गया है।",

    // Email Analyzer Page
    email_check_1: "<strong>तात्कालिकता और धमकी:</strong> कृत्रिम समय सीमा (\"24 घंटे\", \"तुरंत कार्रवाई आवश्यक\")।",
    email_check_2: "<strong>क्रेडेंशियल लालच:</strong> पासवर्ड, PIN, OTP या पहचान दस्तावेज़ सत्यापित करने के लिए कहना।",
    email_check_3: "<strong>ब्रांड की नकल:</strong> PayPal, Microsoft या बैंकों का दावा करने वाले नकली प्रेषक।",
    email_check_4: "<strong>URL निष्कर्षण:</strong> सत्यापन के लिए सभी छुपे हुए लिंक स्वतः अलग करता है।",
    email_analyzing: "ईमेल संकेतों का विश्लेषण हो रहा है...",
    email_alert_empty: "कृपया जांचने के लिए ईमेल सामग्री पेस्ट करें।",
    email_alert_fail: "विश्लेषण विफल रहा। कृपया ईमेल सामग्री की जांच करें।",
    email_alert_net: "नेटवर्क त्रुटि। कृपया सुनिश्चित करें कि PhishGuard सर्वर चल रहा है।",
    email_res_traps: "पहचाने गए मनोवैज्ञानिक और रणनीतिक जाल:",
    email_res_no_traps: "✓ कोई आक्रामक तात्कालिकता या क्रेडेंशियल चोरी के संकेत नहीं मिले।",
    email_res_urls: "निकाले गए URL",
    email_res_no_urls: "ℹ इस ईमेल में कोई HTTP/HTTPS लिंक नहीं मिला।",
    email_btn_scan_url: "AI से URL स्कैन करें ↗",
    email_threat_prob: "खतरे की संभावना",

    // Screenshot Analyzer Page
    screen_note_html: "<strong style=\"color: var(--accent-cyan);\">नोट:</strong> स्क्रीनशॉट निरीक्षण एक सहायक कंप्यूटर विज़न परत है। अंतिम निर्णय हमेशा URL विश्लेषण और थ्रेट इंटेलिजेंस को मिलाकर लिया जाता है।",
    screen_sig_1: "<strong>नकली लोगो:</strong> अनधिकृत साइटों पर धुंधले, खिंचे हुए या पुराने कॉर्पोरेट प्रतीक।",
    screen_sig_2: "<strong>नकली सुरक्षा पॉपअप:</strong> \"सिस्टम में 5 वायरस हैं - तुरंत कॉल करें\" जैसी फर्जी चेतावनियाँ।",
    screen_sig_3: "<strong>अलग क्रेडिट कार्ड फॉर्म:</strong> मानक चेकआउट के बिना CVV और पूरा कार्ड नंबर मांगने वाले पेज।",
    screen_why_title: "दृश्य फ़िशिंग संकेत",
    screen_genai_title: "GenAI विज़न एकीकरण",
    screen_why_desc: "PhishGuard अविश्वसनीय जावास्क्रिप्ट चलाए बिना लेआउट का सुरक्षित विश्लेषण करने के लिए Gemini विज़न (या दृश्य ह्यूरिस्टिक्स) का उपयोग करता है।",
    btn_analyze_screen: "स्क्रीनशॉट विश्लेषित करें",
    screen_analyzing: "दृश्य संकेतों की जांच हो रही है...",
    screen_alert_type: "कृपया एक मान्य छवि फ़ाइल (PNG, JPG, WEBP) अपलोड करें।",
    screen_alert_size: "फ़ाइल का आकार 5MB सीमा से अधिक है। कृपया छोटा स्क्रीनशॉट अपलोड करें।",
    screen_alert_empty: "कृपया विश्लेषण से पहले एक स्क्रीनशॉट छवि अपलोड करें।",
    screen_alert_fail: "स्क्रीनशॉट विश्लेषण विफल रहा।",
    screen_alert_net: "PhishGuard सर्वर से कनेक्ट करने में नेटवर्क त्रुटि।",
    screen_res_clues: "देखे गए दृश्य संकेत:",
    screen_res_score: "दृश्य जोखिम स्कोर",
    screen_default_provider: "PhishGuard विज़न इंजन",

    // QR Scanner Page
    qr_what_is_desc: "<strong>QR फ़िशिंग (क्विशिंग)</strong> तब होती है जब हमलावर QR कोड में नकली URL छिपा देते हैं। मनुष्य QR कोड को आंखों से नहीं पढ़ सकते, इसलिए स्कैन से पहले वेबसाइट का पता नहीं चलता।",
    qr_bullet_1: "हमलावर पार्किंग मीटर और भुगतान कियोस्क पर नकली QR स्टिकर चिपका देते हैं।",
    qr_bullet_2: "कॉर्पोरेट ईमेल सुरक्षा फ़िल्टर से बचने के लिए ईमेल में QR कोड भेजे जाते हैं।",
    qr_scanning: "QR गंतव्य स्कैन हो रहा है...",
    qr_alert_type: "कृपया QR कोड वाली एक मान्य छवि अपलोड करें।",
    qr_alert_empty: "कृपया QR कोड गंतव्य दर्ज करें या स्कैन करें।",
    qr_alert_fail: "QR मूल्यांकन विफल रहा। कृपया गंतव्य प्रारूप जांचें।",
    qr_alert_net: "PhishGuard सर्वर से कनेक्ट करने में नेटवर्क त्रुटि।",
    qr_toast_decoded: "QR कोड सफलतापूर्वक डिकोड किया गया:",
    qr_toast_manual: "QR छवि का पूर्वावलोकन दिखाया गया। ऑटो-डिकोड न होने पर URL मैन्युअल रूप से दर्ज करें।",
    qr_brand_alert: "⚠️ ब्रांड नकल चेतावनी:",
    qr_brand_target: "यह QR कोड इस ब्रांड को लक्षित करता है:",
    qr_brand_via: "एक अनधिकृत डोमेन के माध्यम से।",
    qr_btn_view_report: "विस्तृत निरीक्षण रिपोर्ट देखें ↗",
    qr_btn_print_cert: "ऑडिट प्रमाणपत्र प्रिंट करें 📄",
    qr_embedded_target: "अंतर्निहित लक्ष्य:",
    qr_evaluated: "मूल्यांकित",
    qr_complete: "सुरक्षा विश्लेषण पूरा हुआ।",

    // Result Page
    res_denom: "/ 100 जोखिम",
    res_verdict_high: "⚠ उच्च जोखिम का पता चला",
    res_verdict_susp: "⚠ संदिग्ध वेबसाइट",
    res_verdict_safe: "✓ कम जोखिम (सुरक्षित)",
    res_pill_class: "वर्गीकरण:",
    res_pill_prob: "ML संभाव्यता:",
    res_pill_scanned: "स्कैन समय:",
    res_ai_badge: "व्याख्यात्मक सुरक्षा AI",
    res_th_metric: "सुरक्षा मापदंड",
    res_th_value: "देखा गया मान",
    res_th_implication: "जोखिम प्रभाव",
    res_m_https: "HTTPS प्रोटोकॉल",
    res_m_https_ok: "सक्रिय",
    res_m_https_bad: "अनुपस्थित (HTTP)",
    res_m_https_imp_ok: "एन्क्रिप्टेड चैनल",
    res_m_https_imp_bad: "डेटा बिना एन्क्रिप्शन के भेजा जाता है",
    res_m_host: "होस्ट पता प्रकार",
    res_m_host_ip: "रॉ IP पता",
    res_m_host_dns: "DNS होस्टनेम",
    res_m_host_imp_ip: "DNS प्रतिष्ठा से बचता है",
    res_m_host_imp_dns: "पंजीकृत डोमेन",
    res_m_short: "URL शॉर्टनिंग",
    res_m_short_yes: "छोटा किया गया लिंक",
    res_m_short_no: "सीधा लिंक",
    res_m_short_imp_yes: "असली पेज छिपाता है",
    res_m_short_imp_no: "स्पष्ट सीधा लक्ष्य",
    res_m_kw: "संवेदनशील शब्द",
    res_m_kw_unit: "शब्द",
    res_m_kw_imp: "क्रेडेंशियल चोरी के संकेत",
    res_m_sub: "सबडोमेन स्तर",
    res_m_sub_unit: "सबडोमेन",
    res_m_sub_imp: "डोमेन नकल की गहराई",
    res_m_len: "URL अक्षर लंबाई",
    res_m_len_unit: "अक्षर",
    res_m_len_imp: "लेक्सिकल जटिलता स्कोर",
    res_ml_classifier: "वर्गीकरण मॉडल:",
    res_ml_rf: "रैंडम फ़ॉरेस्ट (एन्सेम्बल)",
    res_ml_conf: "फ़िशिंग विश्वास:",
    res_ml_dim: "फ़ीचर आयाम:",
    res_ml_dim_val: "22 लेक्सिकल/संरचनात्मक गुण",

    // Report Page
    rep_back: "← निरीक्षण दृश्य पर वापस जाएं",
    rep_title: "साइबर सुरक्षा ऑडिट रिपोर्ट",
    rep_ref_label: "रिपोर्ट संदर्भ ID:",
    rep_generated_label: "जनरेट समय:",
    rep_print_btn: "प्रिंट / PDF डाउनलोड",
    rep_eval_target: "मूल्यांकित लक्ष्य",
    rep_prob_label: "ML फ़िशिंग संभाव्यता",
    rep_enc_label: "प्रोटोकॉल एन्क्रिप्शन",
    rep_enc_tls: "TLS / HTTPS",
    rep_enc_http: "असुरक्षित HTTP",
    rep_host_label: "होस्ट प्रकार",
    rep_host_ip: "रॉ IP होस्ट",
    rep_host_dns: "DNS डोमेन",
    rep_ti_label: "थ्रेट इंटेल स्थिति",
    rep_ai_heading: "AI सुरक्षा मूल्यांकन और व्याख्या",
    rep_rec_heading: "आवश्यक साइबर सुरक्षा सिफारिशें",
    rep_disclaimer: "यह सुरक्षा रिपोर्ट PhishGuard AI द्वारा निष्क्रिय URL संरचना विश्लेषण और मशीन लर्निंग के माध्यम से स्वतः तैयार की गई है। यह केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।"
  }
};

// Merge extension keys into main dictionary
["en", "te", "hi"].forEach(code => {
  if (PHISHGUARD_TRANSLATIONS[code] && PHISHGUARD_TRANSLATIONS_EXTRA[code]) {
    Object.assign(PHISHGUARD_TRANSLATIONS[code], PHISHGUARD_TRANSLATIONS_EXTRA[code]);
  }
});

/**
 * Global translation lookup helper for dynamic JS rendering.
 */
function i18nT(key, fallback = "") {
  const lang = localStorage.getItem("phishguard_lang") || "en";
  const dict = PHISHGUARD_TRANSLATIONS[lang] || PHISHGUARD_TRANSLATIONS.en;
  if (dict && dict[key] !== undefined) return dict[key];
  if (PHISHGUARD_TRANSLATIONS.en && PHISHGUARD_TRANSLATIONS.en[key] !== undefined) {
    return PHISHGUARD_TRANSLATIONS.en[key];
  }
  return fallback || key;
}
window.i18nT = i18nT;

/**
 * Translates classification strings (Legitimate / Suspicious / Phishing) dynamically.
 */
function i18nClass(label) {
  const low = String(label || "").toLowerCase();
  if (low === "legitimate" || low === "safe") return i18nT("cls_legitimate", "Legitimate");
  if (low === "suspicious") return i18nT("cls_suspicious", "Suspicious");
  if (low === "phishing") return i18nT("cls_phishing", "Phishing");
  if (low === "low risk") return i18nT("risk_low", "Low Risk");
  if (low === "elevated risk" || low === "medium risk") return i18nT("risk_elevated", "Elevated Risk");
  if (low === "high risk") return i18nT("risk_high", "High Risk");
  return label;
}
window.i18nClass = i18nClass;

/**
 * All 22 Scheduled Languages of India + English (with RTL direction flags).
 */
const PHISHGUARD_LANGUAGES = {
  en:  { name: "English",           native: "English",   rtl: false },
  hi:  { name: "Hindi",             native: "हिन्दी",     rtl: false },
  te:  { name: "Telugu",            native: "తెలుగు",    rtl: false },
  ta:  { name: "Tamil",             native: "தமிழ்",     rtl: false },
  bn:  { name: "Bengali",           native: "বাংলা",     rtl: false },
  mr:  { name: "Marathi",           native: "मराठी",     rtl: false },
  gu:  { name: "Gujarati",          native: "ગુજરાતી",    rtl: false },
  kn:  { name: "Kannada",           native: "ಕನ್ನಡ",     rtl: false },
  ml:  { name: "Malayalam",         native: "മലയാളം",    rtl: false },
  pa:  { name: "Punjabi",           native: "ਪੰਜਾਬੀ",     rtl: false },
  or:  { name: "Odia",              native: "ଓଡ଼ିଆ",      rtl: false },
  as:  { name: "Assamese",          native: "অসমীয়া",    rtl: false },
  ur:  { name: "Urdu",              native: "اردو",      rtl: true  },
  sa:  { name: "Sanskrit",          native: "संस्कृतम्",  rtl: false },
  ne:  { name: "Nepali",            native: "नेपाली",     rtl: false },
  kok: { name: "Konkani",           native: "कोंकणी",     rtl: false },
  mai: { name: "Maithili",          native: "मैथिली",     rtl: false },
  doi: { name: "Dogri",             native: "डोगरी",     rtl: false },
  brx: { name: "Bodo",              native: "बर'",       rtl: false },
  ks:  { name: "Kashmiri",          native: "کٲشُر",     rtl: true  },
  mni: { name: "Manipuri (Meitei)", native: "মৈতৈলোন্",   rtl: false },
  sat: { name: "Santali",           native: "ᱥᱟᱱᱛᱟᱲᱤ",   rtl: false },
  sd:  { name: "Sindhi",            native: "سنڌي",      rtl: true  }
};
window.PHISHGUARD_LANGUAGES = PHISHGUARD_LANGUAGES;

const _i18nInflight = {};
let _i18nBadgeTimer = null;

function _setI18nLoading(show, langCode, messageOverride = null) {
  const badge = document.getElementById("i18nLoadingBadge");
  const textEl = document.getElementById("i18nLoadingText");
  if (!badge) return;
  if (_i18nBadgeTimer) {
    clearTimeout(_i18nBadgeTimer);
    _i18nBadgeTimer = null;
  }
  if (show) {
    const meta = PHISHGUARD_LANGUAGES[langCode];
    const spinner = badge.querySelector(".auth-btn-spinner");
    if (spinner) spinner.style.display = messageOverride ? "none" : "inline-block";
    if (textEl) {
      textEl.textContent = messageOverride
        ? messageOverride
        : meta
          ? `Translating to ${meta.native} (${meta.name})...`
          : "Translating website...";
    }
    badge.hidden = false;
    if (messageOverride) {
      _i18nBadgeTimer = setTimeout(() => { badge.hidden = true; }, 3500);
    }
  } else {
    badge.hidden = true;
  }
}

/**
 * Translates dynamic server-rendered or live-analyzed content blocks marked with
 * [data-i18n-dynamic="text"|"html"] whenever the active language changes.
 */
async function translateDynamicDOM(targetLang) {
  const els = Array.from(document.querySelectorAll("[data-i18n-dynamic]"));
  if (!els.length) return;

  // Snapshot original content once so switching languages repeatedly never drifts
  const payload = {};
  const mapEls = [];
  els.forEach((el, idx) => {
    const mode = el.getAttribute("data-i18n-dynamic") === "html" ? "html" : "text";
    if (el.dataset.i18nOrig === undefined) {
      el.dataset.i18nOrig = mode === "html" ? el.innerHTML : el.textContent;
      el.dataset.i18nOrigLang = el.getAttribute("data-i18n-orig-lang") || "en";
    }
    const orig = (el.dataset.i18nOrig || "").trim();
    if (!orig) return;
    // Skip if already translated (or currently translating) into targetLang
    if (el.dataset.i18nAppliedLang === targetLang) return;
    const key = `dyn_${idx}`;
    payload[key] = orig;
    mapEls.push({ key, el, mode, orig, origLang: el.dataset.i18nOrigLang });
  });

  if (!mapEls.length) return;

  // Restore original directly when switching back to its source language
  if (targetLang === "en") {
    mapEls.forEach(({ el, mode, orig }) => {
      if (mode === "html") el.innerHTML = orig;
      else el.textContent = orig;
      el.dataset.i18nAppliedLang = "en";
    });
    return;
  }

  mapEls.forEach(({ el }) => { el.dataset.i18nAppliedLang = targetLang; });
  try {
    const resp = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: targetLang,
        strings: payload
      })
    });
    if (!resp.ok) {
      mapEls.forEach(({ el }) => { delete el.dataset.i18nAppliedLang; });
      return;
    }
    const data = await resp.json();
    const currentSelected = localStorage.getItem("phishguard_lang") || "en";
    if (currentSelected !== targetLang) return;
    if (data && data.success && data.translations && data.translated_count > 0 && data.source !== "fallback") {
      mapEls.forEach(({ key, el, mode }) => {
        const val = data.translations[key];
        if (val) {
          if (mode === "html") el.innerHTML = val;
          else el.textContent = val;
        }
      });
    } else {
      mapEls.forEach(({ el }) => { delete el.dataset.i18nAppliedLang; });
    }
  } catch {
    mapEls.forEach(({ el }) => { delete el.dataset.i18nAppliedLang; });
  }
}
window.translateDynamicDOM = translateDynamicDOM;

function _applyDictToDOM(targetLang, translations) {
  const meta = PHISHGUARD_LANGUAGES[targetLang] || PHISHGUARD_LANGUAGES.en;
  document.documentElement.lang = targetLang;
  document.documentElement.dir = meta.rtl ? "rtl" : "ltr";

  // 1. Text content replacement for data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[key] !== undefined) {
      el.textContent = translations[key];
    }
  });

  // 2. Trusted HTML replacement for data-i18n-html
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (translations[key] !== undefined) {
      el.innerHTML = translations[key];
    }
  });

  // 3. Placeholder attribute replacement for data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[key] !== undefined) {
      el.setAttribute("placeholder", translations[key]);
    }
  });

  // 4. Title / tooltip replacement for data-i18n-title
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (translations[key] !== undefined) {
      el.setAttribute("title", translations[key]);
    }
  });

  // 5. Keep select dropdown in sync across views
  const langSelect = document.getElementById("langSelect");
  if (langSelect && langSelect.value !== targetLang) {
    langSelect.value = targetLang;
  }

  // 6. Dispatch event so dynamic pages (charts, tables, analyzer results, auth UI) re-render
  window.dispatchEvent(new CustomEvent("phishguard_language_changed", { detail: { language: targetLang } }));

  // 7. Translate dynamic prose blocks (result AI explanation, recommendations, threat intel, etc.)
  if (typeof fetch === "function") {
    translateDynamicDOM(targetLang);
  }
}

async function _fetchRemoteTranslations(targetLang) {
  if (_i18nInflight[targetLang]) return _i18nInflight[targetLang];

  _setI18nLoading(true, targetLang);
  const promise = (async () => {
    try {
      const resp = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: targetLang,
          strings: PHISHGUARD_TRANSLATIONS.en
        })
      });
      if (!resp.ok) {
        _setI18nLoading(true, targetLang, "Translation unavailable offline — showing English.");
        return null;
      }
      const data = await resp.json();
      const succeeded = data && data.success && data.translations && data.source !== "fallback" && (data.translated_count || 0) > 0;
      if (succeeded) {
        PHISHGUARD_TRANSLATIONS[targetLang] = data.translations;
        try {
          localStorage.setItem(`phishguard_i18n_cache_${targetLang}`, JSON.stringify(data.translations));
        } catch {
          /* Ignore storage quota errors */
        }
        _setI18nLoading(false);
        return data.translations;
      }
      const meta = PHISHGUARD_LANGUAGES[targetLang];
      _setI18nLoading(true, targetLang, `Online translation needed for ${meta ? meta.name : targetLang} (check internet/API).`);
      return null;
    } catch {
      _setI18nLoading(true, targetLang, "Unable to reach translation service.");
      return null;
    } finally {
      delete _i18nInflight[targetLang];
    }
  })();

  _i18nInflight[targetLang] = promise;
  return promise;
}

/**
 * Applies dynamic translations to all DOM elements marked with data-i18n* attributes.
 * Supports pre-bundled EN/TE/HI instantly + all other 20 Indian Scheduled Languages via cached /api/translate.
 */
function applyTranslations(lang) {
  const targetLang = (lang && PHISHGUARD_LANGUAGES[lang]) ? lang : "en";

  // 1. Pre-bundled in memory (EN, TE, HI, or genuinely translated this session)
  if (PHISHGUARD_TRANSLATIONS[targetLang]) {
    _applyDictToDOM(targetLang, PHISHGUARD_TRANSLATIONS[targetLang]);
    return;
  }

  // 2. Check localStorage cache for instant repeat loads
  try {
    const cachedRaw = localStorage.getItem(`phishguard_i18n_cache_${targetLang}`);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw);
      if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 50) {
        PHISHGUARD_TRANSLATIONS[targetLang] = parsed;
        _applyDictToDOM(targetLang, parsed);
        return;
      }
    }
  } catch {
    /* Ignore invalid cache */
  }

  // 3. Apply English immediately as placeholder while fetching target Indian language
  _applyDictToDOM(targetLang, PHISHGUARD_TRANSLATIONS.en);

  // 4. Fetch & cache full translation from backend
  _fetchRemoteTranslations(targetLang).then(dict => {
    const currentSelected = localStorage.getItem("phishguard_lang") || "en";
    if (dict && currentSelected === targetLang) {
      _applyDictToDOM(targetLang, dict);
    }
  });
}
