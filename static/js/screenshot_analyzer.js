/**
 * PhishGuard AI - Screenshot Analyzer Client
 */

document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
  const dropZonePrompt = document.getElementById("dropZonePrompt");
  const previewContainer = document.getElementById("previewContainer");
  const imagePreview = document.getElementById("imagePreview");
  const btnRemoveImage = document.getElementById("btnRemoveImage");
  const associatedUrl = document.getElementById("associatedUrl");
  const btnAnalyze = document.getElementById("btnAnalyzeScreenshot");
  const btnText = document.getElementById("btnScreenshotText");
  const resultArea = document.getElementById("screenshotResultArea");

  let currentBase64 = null;

  // Handle click on dropZone
  if (dropZone && fileInput) {
    dropZone.addEventListener("click", (e) => {
      if (e.target !== btnRemoveImage && !btnRemoveImage.contains(e.target)) {
        fileInput.click();
      }
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        processFile(e.target.files[0]);
      }
    });

    // Drag & Drop events
    ["dragenter", "dragover"].forEach(evtName => {
      dropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = "var(--accent-cyan)";
        dropZone.style.background = "rgba(59, 130, 246, 0.1)";
      });
    });

    ["dragleave", "drop"].forEach(evtName => {
      dropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = "var(--border-color)";
        dropZone.style.background = "rgba(0,0,0,0.15)";
      });
    });

    dropZone.addEventListener("drop", (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        processFile(e.dataTransfer.files[0]);
      }
    });
  }

  function processFile(file) {
    const t = window.i18nT || ((k, f) => f);
    if (!file.type.startsWith("image/")) {
      alert(t("screen_alert_type", "Please upload a valid image file (PNG, JPG, WEBP)."));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(t("screen_alert_size", "File size exceeds 5MB limit. Please upload a smaller screenshot."));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      imagePreview.src = dataUrl;
      dropZonePrompt.style.display = "none";
      previewContainer.style.display = "block";

      // Extract raw base64 data
      currentBase64 = dataUrl.split(",")[1];
    };
    reader.readAsDataURL(file);
  }

  if (btnRemoveImage) {
    btnRemoveImage.addEventListener("click", (e) => {
      e.stopPropagation();
      currentBase64 = null;
      fileInput.value = "";
      imagePreview.src = "";
      previewContainer.style.display = "none";
      dropZonePrompt.style.display = "block";
      resultArea.style.display = "none";
    });
  }

  let lastScreenData = null;

  window.addEventListener("phishguard_language_changed", () => {
    if (lastScreenData && resultArea.style.display === "block") {
      renderScreenshotResult(lastScreenData);
    }
  });

  if (btnAnalyze) {
    btnAnalyze.addEventListener("click", async () => {
      const t = window.i18nT || ((k, f) => f);
      if (!currentBase64) {
        alert(t("screen_alert_empty", "Please upload a screenshot image before analyzing."));
        return;
      }

      btnAnalyze.disabled = true;
      btnText.textContent = t("screen_analyzing", "Inspecting Visual Signals...");
      resultArea.style.display = "none";

      try {
        const response = await fetch("/api/analyze-screenshot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_base64: currentBase64,
            associated_url: associatedUrl ? associatedUrl.value.trim() : "",
            language: localStorage.getItem("phishguard_lang") || "en"
          })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          alert(data.error || t("screen_alert_fail", "Screenshot analysis failed."));
          return;
        }

        lastScreenData = data;
        renderScreenshotResult(data);
      } catch (err) {
        console.error("Screenshot analysis network error:", err);
        alert(t("screen_alert_net", "Network error connecting to PhishGuard server."));
      } finally {
        btnAnalyze.disabled = false;
        btnText.textContent = t("btn_analyze_screen", "Analyze Screenshot");
      }
    });
  }

  function renderScreenshotResult(data) {
    const t = window.i18nT || ((k, f) => f);
    const tCls = window.i18nClass || (c => c);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    let badgeBg = isLight ? "rgba(5, 150, 105, 0.12)" : "rgba(16, 185, 129, 0.15)";
    let badgeColor = isLight ? "#059669" : "#34d399";
    let badgeBorder = isLight ? "rgba(5, 150, 105, 0.35)" : "rgba(16, 185, 129, 0.3)";

    const riskScore = data.risk_score || 0;
    const riskLevel = data.risk_level || "Low Risk";

    if (riskScore >= 70 || riskLevel === "High Risk") {
      badgeBg = isLight ? "rgba(220, 38, 38, 0.12)" : "rgba(239, 68, 68, 0.15)";
      badgeColor = isLight ? "#dc2626" : "#f87171";
      badgeBorder = isLight ? "rgba(220, 38, 38, 0.35)" : "rgba(239, 68, 68, 0.3)";
    } else if (riskScore >= 35 || riskLevel === "Suspicious") {
      badgeBg = isLight ? "rgba(180, 83, 9, 0.12)" : "rgba(245, 158, 11, 0.15)";
      badgeColor = isLight ? "#b45309" : "#fbbf24";
      badgeBorder = isLight ? "rgba(180, 83, 9, 0.35)" : "rgba(245, 158, 11, 0.3)";
    }

    let indicatorsHtml = "";
    if (data.visual_indicators && data.visual_indicators.length > 0) {
      indicatorsHtml = `
        <div style="margin-top: 1.2rem;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.6rem;">${t("screen_res_clues", "Observed Visual Clues:")}</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            ${data.visual_indicators.map(ind => `
              <span style="display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.75rem; border-radius: 6px; font-size: 0.8rem; background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.25); color: var(--accent-cyan);">
                👁️ <span data-i18n-dynamic="text">${escapeHtml(ind)}</span>
              </span>
            `).join("")}
          </div>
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
              ${escapeHtml(tCls(riskLevel))}
            </span>
            <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin: 0.5rem 0 0.2rem;">
              ${t("screen_res_score", "Visual Risk Score")}: ${riskScore}/100
            </h3>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-secondary);">
            ${t("lbl_provider", "Provider")}: <strong style="color: var(--accent-cyan);">${escapeHtml(data.provider || t("screen_default_provider", "PhishGuard Vision Engine"))}</strong>
          </div>
        </div>

        <p style="color: var(--text-primary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1rem;" data-i18n-dynamic="text">
          ${escapeHtml(data.explanation || "")}
        </p>

        ${indicatorsHtml}
        ${recsHtml}
        ${actionButtons}
      </div>
    `;

    resultArea.style.display = "block";
    if (typeof window.translateDynamicDOM === "function") {
      window.translateDynamicDOM(localStorage.getItem("phishguard_lang") || "en");
    }
    resultArea.scrollIntoView({ behavior: "smooth" });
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

