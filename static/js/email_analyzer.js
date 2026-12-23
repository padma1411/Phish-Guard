/**
 * PhishGuard AI - Email Analyzer Client
 */

document.addEventListener("DOMContentLoaded", () => {
  const emailForm = document.getElementById("emailForm");
  const emailSender = document.getElementById("emailSender");
  const emailSubject = document.getElementById("emailSubject");
  const emailText = document.getElementById("emailText");
  const btnAnalyze = document.getElementById("btnAnalyzeEmail");
  const btnText = document.getElementById("btnEmailText");
  const resultArea = document.getElementById("emailResultArea");

  // Sample Buttons
  const btnSamplePhish = document.getElementById("btnSamplePhish");
  const btnSamplePrize = document.getElementById("btnSamplePrize");
  const btnSampleClean = document.getElementById("btnSampleClean");

  if (btnSamplePhish) {
    btnSamplePhish.addEventListener("click", () => {
      emailSender.value = "service-notification@paypa1-account-verify.xyz";
      emailSubject.value = "URGENT: Your PayPal Account Has Been Suspended Within 24 Hours";
      emailText.value = `Dear Customer,

We have detected unauthorized login attempts from an unknown IP address (192.168.1.15) on your PayPal account.

To safeguard your funds and prevent permanent account termination, immediate action is required. You must verify your password, PIN, and credit card details within 24 hours.

Failure to respond immediately will result in permanent legal action and irreversible closure of your account balance.

Please click the secure authorization link below to verify your identity:
http://paypal.verify-account.top/login?security_token=9284719283

Sincerely,
PayPal Security & Fraud Prevention Department`;
    });
  }

  if (btnSamplePrize) {
    btnSamplePrize.addEventListener("click", () => {
      emailSender.value = "claims-officer@international-lottery-promo.net";
      emailSubject.value = "CONGRATULATIONS: You have an unclaimed lottery payout of $2,500,000";
      emailText.value = `Attention Beneficiary,

We are pleased to inform you that your email address was selected for an unclaimed lottery prize worth $2,500,000 in our international crypto and wire transfer payout program.

To claim prize compensation funds, provide your full legal name, bank details, and SSN to our claims department.

Sign in to the official payout portal to validate credentials and withdraw your funds:
http://claim-crypto-prize.xyz/payout/transfer

Act now before the claim deadline expires!`;
    });
  }

  if (btnSampleClean) {
    btnSampleClean.addEventListener("click", () => {
      emailSender.value = "newsletter@github.com";
      emailSubject.value = "GitHub Explore: Top trending open-source projects this week";
      emailText.value = `Hi there,

Here is your weekly digest of trending repositories on GitHub.

Check out the most starred machine learning libraries and developer tools:
https://github.com/trending

You can adjust your notification preferences or read our release notes anytime:
https://github.com/features

Happy coding!
The GitHub Team`;
    });
  }

  if (emailForm) {
    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const t = window.i18nT || ((k, f) => f);
      const text = emailText.value.trim();
      if (!text) {
        alert(t("email_alert_empty", "Please paste the email content to inspect."));
        return;
      }

      btnAnalyze.disabled = true;
      btnText.textContent = t("email_analyzing", "Analyzing Email Signals...");
      resultArea.style.display = "none";

      try {
        const response = await fetch("/api/analyze-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email_text: text,
            subject: emailSubject.value.trim(),
            sender: emailSender.value.trim(),
            language: localStorage.getItem("phishguard_lang") || "en"
          })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          alert(data.error || t("email_alert_fail", "Analysis failed. Please check the email content."));
          return;
        }

        lastEmailData = data;
        renderEmailResult(data);
      } catch (err) {
        console.error("Email analysis network error:", err);
        alert(t("email_alert_net", "Network communication error. Please ensure the PhishGuard server is running."));
      } finally {
        btnAnalyze.disabled = false;
        btnText.textContent = t("btn_analyze_email", "Analyze Email Security");
      }
    });
  }

  let lastEmailData = null;

  window.addEventListener("phishguard_language_changed", () => {
    if (lastEmailData && resultArea.style.display === "block") {
      renderEmailResult(lastEmailData);
    }
  });

  function renderEmailResult(data) {
    const t = window.i18nT || ((k, f) => f);
    const tCls = window.i18nClass || (c => c);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    let badgeBg = isLight ? "rgba(5, 150, 105, 0.12)" : "rgba(16, 185, 129, 0.15)";
    let badgeColor = isLight ? "#059669" : "#34d399";
    let badgeBorder = isLight ? "rgba(5, 150, 105, 0.35)" : "rgba(16, 185, 129, 0.3)";

    if (data.classification === "Phishing") {
      badgeBg = isLight ? "rgba(220, 38, 38, 0.12)" : "rgba(239, 68, 68, 0.15)";
      badgeColor = isLight ? "#dc2626" : "#f87171";
      badgeBorder = isLight ? "rgba(220, 38, 38, 0.35)" : "rgba(239, 68, 68, 0.3)";
    } else if (data.classification === "Suspicious") {
      badgeBg = isLight ? "rgba(180, 83, 9, 0.12)" : "rgba(245, 158, 11, 0.15)";
      badgeColor = isLight ? "#b45309" : "#fbbf24";
      badgeBorder = isLight ? "rgba(180, 83, 9, 0.35)" : "rgba(245, 158, 11, 0.3)";
    }

    let flagsHtml = "";
    if (data.flags && data.flags.length > 0) {
      flagsHtml = `
        <div style="margin-top: 1.2rem;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.6rem;">${t("email_res_traps", "Detected Psychological & Tactical Traps:")}</h4>
          <div style="display: flex; flex-direction: column; gap: 0.6rem;">
            ${data.flags.map(f => `
              <div class="trap-flag-card" style="border-left: 3px solid ${f.severity === 'high' ? (isLight ? '#dc2626' : '#ef4444') : (isLight ? '#b45309' : '#f59e0b')};">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <strong style="color: var(--text-primary); font-size: 0.9rem;" data-i18n-dynamic="text">${escapeHtml(f.category)}</strong>
                  <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: ${f.severity === 'high' ? (isLight ? '#dc2626' : '#ef4444') : (isLight ? '#b45309' : '#f59e0b')};">${escapeHtml(f.severity)}</span>
                </div>
                <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;" data-i18n-dynamic="text">${escapeHtml(f.detail)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      flagsHtml = `
        <div style="margin-top: 1.2rem; padding: 0.85rem 1rem; border-radius: 8px; background: rgba(16,185,129,0.08); color: ${isLight ? '#059669' : '#34d399'}; font-size: 0.9rem; font-weight: 600;">
          ${t("email_res_no_traps", "✓ No aggressive psychological urgency or credential harvesting triggers identified.")}
        </div>
      `;
    }

    let urlsHtml = "";
    if (data.extracted_urls && data.extracted_urls.length > 0) {
      urlsHtml = `
        <div style="margin-top: 1.5rem;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.6rem;">
            ${t("email_res_urls", "Extracted Embedded URLs")} (${data.extracted_urls.length}):
          </h4>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${data.extracted_urls.map(entry => {
              const urlStr = typeof entry === "string" ? entry : (entry?.url || "");
              const urlCls = (typeof entry === "object" && entry?.classification) ? ` (${escapeHtml(tCls(entry.classification))}, ${entry.risk_score}/100)` : "";
              return `
              <div class="url-result-item">
                <span style="font-family: monospace; font-size: 0.85rem; color: var(--accent-cyan); word-break: break-all; font-weight: 600;">${escapeHtml(urlStr)}${urlCls}</span>
                <button type="button" class="btn-scan-link" data-url="${escapeHtml(urlStr)}" style="font-size: 0.78rem; padding: 0.35rem 0.75rem; border-radius: 6px; background: var(--gradient-btn); color: #fff; border: none; cursor: pointer; font-weight: 600;">
                  ${t("email_btn_scan_url", "Scan URL with AI ↗")}
                </button>
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else {
      urlsHtml = `
        <div style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.85rem;">
          ${t("email_res_no_urls", "ℹ No embedded HTTP/HTTPS hyperlinks found inside this email body.")}
        </div>
      `;
    }

    let recsHtml = "";
    if (data.recommendations && data.recommendations.length > 0) {
      recsHtml = `
        <div style="margin-top: 1.5rem;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.6rem;">${t("lbl_actionable_guidance", "Actionable Guidance:")}</h4>
          <ul style="margin: 0; padding-left: 1.2rem; color: var(--text-secondary); font-size: 0.88rem; line-height: 1.6;">
            ${data.recommendations.map(r => `<li data-i18n-dynamic="text">${escapeHtml(r)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    let actionButtons = "";
    if (data.scan_id) {
      actionButtons = `
        <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="/result/${data.scan_id}" class="glow-button" style="text-decoration: none; padding: 0.65rem 1.2rem; font-size: 0.88rem; border-radius: 6px;">
            ${t("qr_btn_view_report", "View Detailed Inspection Report ↗")}
          </a>
          <a href="/report/${data.scan_id}" class="btn-outline-report" style="text-decoration: none; padding: 0.65rem 1.2rem; font-size: 0.88rem; border-radius: 6px; border: 1px solid var(--border-color); color: var(--text-primary);">
            ${t("qr_btn_print_cert", "Print Audit Certificate 📄")}
          </a>
        </div>
      `;
    }

    resultArea.innerHTML = `
      <div class="glass-card" style="padding: 2.2rem; border-top: 4px solid ${badgeColor};">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.2rem;">
          <div>
            <span style="display: inline-block; padding: 0.35rem 0.85rem; border-radius: 20px; font-size: 0.85rem; font-weight: 700; background: ${badgeBg}; color: ${badgeColor}; border: 1px solid ${badgeBorder};">
              ${escapeHtml(tCls(data.classification))} (${escapeHtml(tCls(data.risk_level))})
            </span>
            <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin: 0.5rem 0 0.2rem;">
              ${t("lbl_risk_score", "Risk Score")}: ${data.risk_score}/100
            </h3>
          </div>
          <div style="width: 180px;">
            <div style="height: 10px; background: rgba(255,255,255,0.1); border-radius: 5px; overflow: hidden;">
              <div style="height: 100%; width: ${data.risk_score}%; background: ${data.risk_score > 60 ? '#ef4444' : (data.risk_score > 30 ? '#f59e0b' : '#10b981')}; border-radius: 5px;"></div>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-secondary); text-align: right; margin-top: 0.25rem;">${t("email_threat_prob", "Threat Probability")}: ${data.risk_score}%</div>
          </div>
        </div>

        <p style="color: var(--text-primary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1rem;" data-i18n-dynamic="text">
          ${escapeHtml(data.explanation || data.summary || "")}
        </p>

        ${flagsHtml}
        ${urlsHtml}
        ${recsHtml}
        ${actionButtons}
      </div>
    `;

    resultArea.style.display = "block";
    if (typeof window.translateDynamicDOM === "function") {
      window.translateDynamicDOM(localStorage.getItem("phishguard_lang") || "en");
    }
    resultArea.scrollIntoView({ behavior: "smooth" });

    // Attach listeners to extracted URL scan buttons
    document.querySelectorAll(".btn-scan-link").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetUrl = btn.getAttribute("data-url");
        if (targetUrl) {
          sessionStorage.setItem("pending_scan_url", targetUrl);
          window.location.href = `/?scan=${encodeURIComponent(targetUrl)}`;
        }
      });
    });
  }

  function escapeHtml(text) {
    if (!text) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});

