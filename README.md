# PhishGuard AI: AI-Powered Phishing Website Detection and Explainable Security System

[![Python Version](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![Framework](https://img.shields.io/badge/Framework-Flask%203.x-green.svg)](https://flask.palletsprojects.com/)
[![Machine Learning](https://img.shields.io/badge/ML-Random%20Forest-orange.svg)](https://scikit-learn.org/)
[![Database](https://img.shields.io/badge/Database-SQLite3-lightgrey.svg)](https://www.sqlite.org/)
[![Generative AI](https://img.shields.io/badge/GenAI-Google%20Gemini-purple.svg)](https://ai.google.dev/)

**PhishGuard AI** is a complete, production-grade cybersecurity platform that bridges the gap between opaque machine learning classifications and user comprehension. By combining passive URL feature extraction, an ensemble Random Forest classifier, multi-vendor threat intelligence, and Generative AI reasoning, PhishGuard AI detects deceptive websites in real-time and provides clear, actionable explanations.

---

## Key Features

- **Pixel-Perfect SaaS UI**: Built with a modern dark cyber theme (`#070b19`), blue-purple gradients, glassmorphic cards, glowing illustrations, and high-contrast typography.
- **Dedicated Centered Security Ribbon**: Clean sub-ribbon directly beneath the top navbar featuring centered quick-access status pills (`🌐 URL Scanner`, `📧 Email Analyzer`, `📷 Screenshot Analyzer`, `📱 QR Scanner`).
- **Dynamic Multilingual UI Engine**: Instantaneous client-side translation across all pages into **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)** without page reloads, synchronized with backend Generative AI explanations.
- **High-Contrast Dark & Light Mode**: Accessible dual-mode theme with persistent localStorage state, ensuring 100% legibility of all badges, titles, chips, and data tables.
- **22+ URL Security Features**: Safely extracts lexical, structural, and behavioral indicators without visiting or executing arbitrary targets.
- **Trained Machine Learning Model**: Uses a high-performance Random Forest ensemble classifier evaluated with genuine metrics (Accuracy, Precision, Recall, F1 Score).
- **Brand Impersonation & Typosquatting Engine**: Detects leetspeak substitutions (e.g. `paypa1`, `micros0ft`), subdomain camouflage, and edit-distance typosquatting targeting protected brands (PayPal, Apple, Google, Microsoft, Banks).
- **Safe HTTP Redirect Tracing**: Evaluates redirect hops passively via HTTP HEAD requests (max 3 hops, timeout bounds) to expose masked destinations and URL shorteners without executing code.
- **QR Code URL Scanner ("Quishing" Defense)**: Safely decodes and analyzes QR codes without automated browser redirects.
- **Phishing Email Analyzer**: Evaluates email text for psychological urgency manipulation, credential harvesting traps, coercive threats, and extracts embedded links for sandboxed inspection.
- **Website Screenshot Analyzer**: Auxiliary visual inspection identifying counterfeit login forms and urgency banners using GenAI Vision or deterministic heuristics.
- **Multilingual Explainable AI**: Generates comprehensive security breakdowns and guidance in **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.
- **Composite 0–100 Risk Engine**: Synthesizes ML probabilities, brand spoofing signals, and multi-vendor threat telemetry into transparent risk scores.
- **Interactive Security Dashboard**: Real-time analytics, Chart.js donut and bar visualizations, and live telemetry from the SQLite database.
- **AI Cybersecurity Assistant**: An interactive educational chatbot that answers questions about phishing vectors, HTTPS, fake logins, and contextually inspects previously scanned URLs.
- **Printable Audit Reports**: Clean security audit summaries with one-click print-to-PDF capability.

---

## System Architecture

```
USER / ANALYST
  │
  ├──► [1] URL Scanner (Home)
  ├──► [2] QR Code Scanner (/qr-scanner)
  ├──► [3] Phishing Email Analyzer (/email-analyzer)
  └──► [4] Screenshot Analyzer (/screenshot-analyzer)
  │
  ▼
Frontend (HTML5 + CSS3 + Vanilla JavaScript + Chart.js)
  │
  ▼  REST APIs (/api/analyze, /api/analyze-email, /api/analyze-qr, /api/analyze-screenshot)
Flask Backend (app.py)
  ├── 1. URL Validation & Normalization
  ├── 2. Safe Feature Extraction (ml/feature_extractor.py - 22 Features)
  ├── 3. Brand Impersonation & Typosquatting (services/brand_analyzer.py)
  ├── 4. HTTP Redirect Hop Tracing (services/redirect_analyzer.py)
  ├── 5. Machine Learning Inference (ml/predict.py - Random Forest)
  ├── 6. Threat Intelligence (services/threat_intelligence.py - VirusTotal v3)
  ├── 7. Composite Risk Engine (services/risk_engine.py - 0 to 100 Score)
  └── 8. Multilingual GenAI Reasoning (services/genai_service.py - EN / TE / HI)
  │
  ▼
SQLite Database (database/phishguard.db)
  │
  ▼
Interactive Views: Results, Telemetry Dashboard, Scan Archive, Audit Report
```

---

## Project Folder Structure

```
PhishGuard-AI/
├── app.py                      # Flask Application server & API controller
├── requirements.txt            # Python dependencies
├── .env.example                # Configuration template
├── .env                        # Local environment secrets (in .gitignore)
├── .gitignore                  # Git exclusions
├── README.md                   # Project documentation & manual
├── dataset/
│   ├── phishing_dataset.csv    # Balanced benchmark samples
│   └── generate_dataset.py     # Dataset generator script
├── models/
│   ├── phishing_model.pkl      # Serialized Random Forest classifier
│   └── model_metrics.json      # Actual recorded evaluation metrics
├── ml/
│   ├── __init__.py
│   ├── feature_extractor.py    # 22 URL lexical & structural security features
│   ├── random_forest.py        # Pure-NumPy vectorized Random Forest engine
│   ├── train.py                # Dataset trainer & evaluation pipeline
│   └── predict.py              # ML classifier loader & inference engine
├── services/
│   ├── __init__.py
│   ├── risk_engine.py          # Composite 0-100 risk score calculator
│   ├── brand_analyzer.py       # Typosquatting & brand impersonation engine
│   ├── redirect_analyzer.py    # Passive HTTP HEAD redirect tracing engine
│   ├── email_analyzer.py       # Email social engineering & URL extractor
│   ├── screenshot_analyzer.py  # Computer vision / screenshot threat analyzer
│   ├── qr_analyzer.py          # QR code safety engine
│   ├── threat_intelligence.py  # VirusTotal API integration with passive fallbacks
│   ├── genai_service.py        # Multilingual Gemini explainable security & chatbot
│   └── url_analyzer.py         # End-to-end pipeline orchestrator
├── database/
│   ├── __init__.py
│   ├── database.py             # SQLite database layer & metrics queries
│   └── seed_db.py              # Sample records database seeder
├── templates/
│   ├── base.html               # Master layout with navbar, language selector & footer
│   ├── index.html              # Homepage matching reference image & module cards
│   ├── dashboard.html          # Scan analytics & Chart.js visualizations
│   ├── email_analyzer.html     # Phishing email inspection interface
│   ├── screenshot_analyzer.html# Website screenshot visual analyzer
│   ├── qr_scanner.html         # QR code URL safety scanner
│   ├── result.html             # Detailed scan inspection & animated risk gauge
│   ├── history.html            # Searchable & filterable scan archive
│   ├── chatbot.html            # Interactive AI cybersecurity assistant
│   ├── about.html              # Project architecture & educational guide
│   └── report.html             # Printable security audit report
├── static/
│   ├── css/
│   │   ├── style.css           # Master stylesheet (dark theme, glassmorphism)
│   │   ├── dashboard.css       # Analytics grid & chart styling
│   │   └── result.css          # Inspection gauges & verdict pills
│   ├── js/
│   │   ├── main.js             # Scanner logic, multilingual dispatch, theme toggle
│   │   ├── email_analyzer.js   # Email analyzer interactions & triggers renderer
│   │   ├── screenshot_analyzer.js # Drag-and-drop & visual analysis handler
│   │   ├── qr_scanner.js       # Client-side Canvas QR reader & analyzer
│   │   └── chatbot.js          # Chatbot controller & context awareness
│   └── images/
│       └── hero_cyber_visual.jpg # 3D cyber laptop hero visualization
└── tests/
    └── test_endpoints.py       # 14-suite automated verification suite
```

---

## Quick Start (Windows Setup)

### 1. Prerequisites
- Python 3.10 through 3.15 installed.
- VS Code (recommended).

### 2. Environment Setup
Open PowerShell or Command Prompt in the project folder:

```powershell
# Create a virtual environment
python -m venv venv

# Activate the virtual environment
venv\Scripts\activate

# Install required dependencies
pip install -r requirements.txt
```

### 3. Environment Variables Setup
Copy `.env.example` to `.env`:

```powershell
copy .env.example .env
```

*(Optional)* Open `.env` in VS Code and add your Google Gemini API key or VirusTotal API key. If left blank, PhishGuard AI automatically operates with its deterministic explainable AI engine and passive threat checks without crashing.

### 4. Train the ML Model
Generate the dataset and train the Random Forest model:

```powershell
python ml/train.py
```

### 5. Start the Web Server
Launch the Flask application:

```powershell
python app.py
```

Console Output:
```
============================================================
                     PhishGuard AI
   AI-Powered Phishing Website Detection & Explainable Security
============================================================
 * Server running locally on: http://127.0.0.1:5000
 * Ready for URL security analysis.
============================================================
```

Open your browser and navigate to **`http://127.0.0.1:5000`**.

---

## Automated Verification & Testing

To run the complete automated test suite verifying all 14 views and REST endpoints:

```powershell
python tests/test_endpoints.py
```

Expected output:
```
============================================================
      PhishGuard AI - Automated Verification Suite
============================================================
[*] Testing Web Page Routes:
  [PASS] Home Page -> 200 OK
  [PASS] Dashboard Page -> 200 OK
  [PASS] History Page -> 200 OK
  [PASS] AI Assistant Page -> 200 OK
  [PASS] About Page -> 200 OK

[*] Testing URL Validation & Edge Cases:
  [PASS] Empty URL correctly rejected (400 Bad Request)
  [PASS] Invalid URL correctly rejected (400 Bad Request)

[*] Testing Benign URL Scan (/api/analyze):
  [PASS] Benign Scan ID: 25 (Classification: Legitimate, Risk Score: 0/100)

[*] Testing Malicious / Phishing URL Scan (/api/analyze):
  [PASS] Phish Scan ID: 26 (Classification: Phishing, Risk Score: 100/100)

[*] Testing Result & Report Dynamic Pages:
  [PASS] /result/25 -> 200 OK
  [PASS] /report/26 -> 200 OK

[*] Testing Dashboard Stats API (/api/stats):
  [PASS] Total Scans in DB: 26 (Legitimate: 15, Suspicious: 5, Phishing: 6)

[*] Testing History API (/api/history):
  [PASS] Retrieved 26 scans from history.

[*] Testing AI Assistant Chat Endpoint (/api/chat):
  [PASS] AI Assistant Reply Received

[*] Testing Extended Module Page Views:
  [PASS] Email Analyzer Page -> 200 OK
  [PASS] Screenshot Analyzer Page -> 200 OK
  [PASS] QR Scanner Page -> 200 OK

[*] Testing Multilingual GenAI Explanations (/api/analyze):
  [PASS] Telugu explanation returned successfully.
  [PASS] Hindi explanation returned successfully.

[*] Testing Brand Impersonation Detection:
  [PASS] Brand Impersonation detected: Paypal

[*] Testing Email Analyzer API (/api/analyze-email):
  [PASS] Email Analyzer flagged triggers, extracted URL.

[*] Testing Screenshot Analyzer API (/api/analyze-screenshot):
  [PASS] Screenshot Analyzer returned: Suspicious

[*] Testing QR Code Analyzer API (/api/analyze-qr):
  [PASS] QR Evaluation executed: Phishing

============================================================
 [✓] ALL 14 TEST SUITES COMPLETED SUCCESSFULLY!
============================================================
```

---

## REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Homepage with hero section & URL scanner |
| `GET` | `/dashboard` | Security analytics & Chart.js visualizations |
| `GET` | `/email-analyzer` | Phishing Email & Social Engineering Analyzer |
| `GET` | `/screenshot-analyzer` | Website Screenshot Visual Phishing Analyzer |
| `GET` | `/qr-scanner` | QR Code URL Safety Scanner |
| `GET` | `/history` | Searchable & filterable scan history archive |
| `GET` | `/assistant` | AI Cybersecurity Assistant chatbot |
| `GET` | `/about` | Technical methodology & project documentation |
| `GET` | `/result/<id>` | Full inspection details & animated risk score meter |
| `GET` | `/report/<id>` | Printable security audit certificate |
| `POST` | `/api/analyze` | Evaluates URL with ML, risk engine, brand & redirects, and GenAI (supports `language: "en" \| "te" \| "hi"`) |
| `POST` | `/api/analyze-email` | Analyzes email text for urgency, credential lures, and extracts links |
| `POST` | `/api/analyze-screenshot` | Analyzes page screenshots for counterfeit visual elements |
| `POST` | `/api/analyze-qr` | Safely evaluates QR code target URLs without auto-navigation |
| `POST` | `/api/chat` | Educational cybersecurity assistant chatbot |
| `GET` | `/api/stats` | Aggregated scan telemetry for live charts |
| `GET` | `/api/history` | Returns scan records with optional search/filter |
| `GET` | `/api/scan/<id>` | JSON details of an individual scan |

---

## Ethical Disclosure & Limitations

- **Passive Analysis**: PhishGuard AI analyzes the lexical and structural properties of URLs without executing server-side or downloading remote payloads.
- **Probabilistic Accuracy**: While ML models achieve high benchmark accuracy, zero-day campaigns using compromised legitimate infrastructure require continuous model retraining and multi-factor verification.
- **Zero Credential Capture**: The system is strictly educational and defensive. It never prompts for or stores passwords, OTPs, or financial secrets.

---

## License & Academic Credits

Developed as a Final-Year Engineering Capstone Project:
**PhishGuard AI: AI-Powered Phishing Website Detection and Explainable Security System**.
Built with Python, Flask, Machine Learning, and Generative AI.

"# phish-guard" 
