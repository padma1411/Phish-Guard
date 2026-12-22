/**
 * PhishGuard AI - Master Client-Side JavaScript
 * Manages URL analysis pipeline, theme toggle, mobile navigation, and scanner states.
 */

// Theme Management
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("phishguard_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("phishguard_theme", next);
    });
  }

  // Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
  // Check if URL has ?scan=... param on page load
  const urlParams = new URLSearchParams(window.location.search);
  const scanParam = urlParams.get("scan");
  if (scanParam) {
    const urlInput = document.getElementById("urlInput");
    if (urlInput) {
      urlInput.value = scanParam;
      setTimeout(() => {
        handleScanSubmit(new Event("submit"));
      }, 300);
    }
  }

  // Language selector state & dynamic UI translation
  const langSelect = document.getElementById("langSelect");
  const savedLang = localStorage.getItem("phishguard_lang") || "en";
  if (typeof applyTranslations === "function") {
    applyTranslations(savedLang);
  }
  if (langSelect) {
    langSelect.value = savedLang;
    langSelect.addEventListener("change", () => {
      const selected = langSelect.value;
      localStorage.setItem("phishguard_lang", selected);
      if (typeof applyTranslations === "function") {
        applyTranslations(selected);
      }
    });
  }
});

// Smooth focus to URL scanner input
function focusScannerInput() {
  const input = document.getElementById("urlInput");
  if (input) {
    input.focus();
    input.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// 1-Click Demo URL Scanner
function fillAndAnalyze(url) {
  const input = document.getElementById("urlInput");
  if (input) {
    input.value = url;
    const form = document.getElementById("urlScanForm");
    if (form) {
      handleScanSubmit(new Event("submit"));
    }
  }
}

// URL Scanner Submission Handler
async function handleScanSubmit(event) {
  event.preventDefault();
  const urlInput = document.getElementById("urlInput");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const overlay = document.getElementById("scanOverlay");
  const scanStepText = document.getElementById("scanStepText");
  const langSelect = document.getElementById("langSelect");

  const t = window.i18nT || ((k, f) => f);
  if (!urlInput || !urlInput.value.trim()) {
    alert(t("alert_enter_url", "Please enter a website URL to analyze."));
    return;
  }

  const targetUrl = urlInput.value.trim();
  const selectedLang = langSelect ? langSelect.value : (localStorage.getItem("phishguard_lang") || "en");

  // Show loading overlay
  if (overlay) overlay.classList.add("active");
  if (analyzeBtn) analyzeBtn.disabled = true;

  // Progressive status indicators
  const steps = [
    t("scan_step_1", "Normalizing and parsing URL syntax..."),
    t("scan_step_2", "Extracting 20+ lexical & structural security features..."),
    t("scan_step_3", "Executing Random Forest ML inference..."),
    t("scan_step_4", "Querying threat intelligence databases..."),
    t("scan_step_5", "Evaluating brand impersonation & redirect hops..."),
    t("scan_step_6", "Synthesizing composite risk scoring engine..."),
    t("scan_step_7", "Generating AI security explanations & recommendations...")
  ];
  if (scanStepText) scanStepText.innerText = steps[0];

  let stepIndex = 0;
  const interval = setInterval(() => {
    stepIndex++;
    if (stepIndex < steps.length && scanStepText) {
      scanStepText.innerText = steps[stepIndex];
    }
  }, 400);

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ 
        url: targetUrl,
        language: selectedLang
      })
    });

    clearInterval(interval);
    const data = await response.json();

    if (response.ok && data.success && data.scan_id) {
      // Redirect to detailed result page
      window.location.href = `/result/${data.scan_id}`;
    } else {
      if (overlay) overlay.classList.remove("active");
      if (analyzeBtn) analyzeBtn.disabled = false;
      alert(data.error || t("alert_analysis_failed", "Analysis failed. Please check the URL and try again."));
    }
  } catch (error) {
    clearInterval(interval);
    if (overlay) overlay.classList.remove("active");
    if (analyzeBtn) analyzeBtn.disabled = false;
    alert(t("alert_server_unreachable", "Unable to reach PhishGuard AI server. Please verify your connection."));
  }
}


