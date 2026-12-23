/**
 * PhishGuard AI - QR Code Scanner Client
 */

document.addEventListener("DOMContentLoaded", () => {
  const qrDropZone = document.getElementById("qrDropZone");
  const qrFileInput = document.getElementById("qrFileInput");
  const qrDropPrompt = document.getElementById("qrDropPrompt");
  const qrPreviewContainer = document.getElementById("qrPreviewContainer");
  const qrImagePreview = document.getElementById("qrImagePreview");
  const btnRemoveQrImage = document.getElementById("btnRemoveQrImage");
  const qrPayloadInput = document.getElementById("qrPayloadInput");
  const qrForm = document.getElementById("qrForm");
  const btnAnalyzeQr = document.getElementById("btnAnalyzeQr");
  const btnQrText = document.getElementById("btnQrText");
  const qrResultArea = document.getElementById("qrResultArea");

  // Sample Buttons
  const btnSampleQrPhish = document.getElementById("btnSampleQrPhish");
  const btnSampleQrClean = document.getElementById("btnSampleQrClean");

  if (btnSampleQrPhish) {
    btnSampleQrPhish.addEventListener("click", () => {
      qrPayloadInput.value = "http://paypal.verify-account.top/login";
    });
  }

  if (btnSampleQrClean) {
    btnSampleQrClean.addEventListener("click", () => {
      qrPayloadInput.value = "https://github.com/trending";
    });
  }

  // Click on dropzone triggers file picker
  if (qrDropZone && qrFileInput) {
    qrDropZone.addEventListener("click", (e) => {
      if (e.target !== btnRemoveQrImage && !btnRemoveQrImage.contains(e.target)) {
        qrFileInput.click();
      }
    });

    qrFileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleQrFile(e.target.files[0]);
      }
    });

    // Drag & Drop
    ["dragenter", "dragover"].forEach(evtName => {
      qrDropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        qrDropZone.style.borderColor = "#a78bfa";
        qrDropZone.style.background = "rgba(139, 92, 246, 0.1)";
      });
    });

    ["dragleave", "drop"].forEach(evtName => {
      qrDropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        qrDropZone.style.borderColor = "var(--border-color)";
        qrDropZone.style.background = "rgba(0,0,0,0.15)";
      });
    });

    qrDropZone.addEventListener("drop", (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleQrFile(e.dataTransfer.files[0]);
      }
    });
  }

  function handleQrFile(file) {
    const t = window.i18nT || ((k, f) => f);
    if (!file.type.startsWith("image/")) {
      alert(t("qr_alert_type", "Please upload a valid image containing a QR code."));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      qrImagePreview.src = dataUrl;
      qrDropPrompt.style.display = "none";
      qrPreviewContainer.style.display = "block";

      // Attempt client-side QR decode with jsQR
      decodeQrFromImage(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function decodeQrFromImage(dataUrl) {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, img.width, img.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      if (typeof jsQR !== "undefined") {
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert"
        });

        const t = window.i18nT || ((k, f) => f);
        if (code && code.data) {
          qrPayloadInput.value = code.data;
          showToast(`${t("qr_toast_decoded", "QR Code decoded successfully:")} ${code.data.substring(0, 35)}...`);
        } else {
          // Retry with inverted attempt
          const codeInverted = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: "onlyInvert"
          });
          if (codeInverted && codeInverted.data) {
            qrPayloadInput.value = codeInverted.data;
            showToast(`${t("qr_toast_decoded", "QR Code decoded successfully:")} ${codeInverted.data.substring(0, 35)}...`);
          } else {
            showToast(t("qr_toast_manual", "QR code image previewed. If auto-decode cannot resolve it, type the destination URL manually."));
          }
        }
      }
    };
    img.src = dataUrl;
  }

  if (btnRemoveQrImage) {
    btnRemoveQrImage.addEventListener("click", (e) => {
      e.stopPropagation();
      qrFileInput.value = "";
      qrImagePreview.src = "";
      qrPreviewContainer.style.display = "none";
      qrDropPrompt.style.display = "block";
    });
  }

  let lastQrData = null;

  window.addEventListener("phishguard_language_changed", () => {
    if (lastQrData && qrResultArea.style.display === "block") {
      renderQrResult(lastQrData);
    }
  });

  if (qrForm) {
    qrForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = window.i18nT || ((k, f) => f);

      const payload = qrPayloadInput.value.trim();
      if (!payload) {
        alert(t("qr_alert_empty", "Please enter or scan a QR code destination."));
        return;
      }

      btnAnalyzeQr.disabled = true;
      btnQrText.textContent = t("qr_scanning", "Scanning QR Destination...");
      qrResultArea.style.display = "none";

      try {
        const response = await fetch("/api/analyze-qr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: payload,
            language: localStorage.getItem("phishguard_lang") || "en"
          })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          alert(data.error || t("qr_alert_fail", "QR evaluation failed. Please check the destination format."));
          return;
        }

        lastQrData = data;
        renderQrResult(data);
      } catch (err) {
        console.error("QR analysis network error:", err);
        alert(t("qr_alert_net", "Network error connecting to PhishGuard server."));
      } finally {
        btnAnalyzeQr.disabled = false;
        btnQrText.textContent = t("btn_analyze_qr", "Safely Scan QR Destination");
      }
    });
  }

  function renderQrResult(data) {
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

    let brandWarningHtml = "";
    if (data.brand_impersonation && data.brand_impersonation.is_impersonation) {
      brandWarningHtml = `
        <div style="margin-top: 1rem; padding: 0.85rem 1rem; border-radius: 8px; background: rgba(239, 68, 68, 0.1); border-left: 3px solid ${isLight ? '#dc2626' : '#ef4444'};">
          <strong style="color: ${isLight ? '#dc2626' : '#f87171'};">${t("qr_brand_alert", "⚠️ Brand Impersonation Alert:")}</strong>
          <div style="color: var(--text-primary); font-size: 0.88rem; margin-top: 0.25rem;">
            ${t("qr_brand_target", "This QR code targets")} <strong>${escapeHtml(data.brand_impersonation.target_brand)}</strong> ${t("qr_brand_via", "via an illegitimate domain.")}
            ${escapeHtml(data.brand_impersonation.evidence)}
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

    qrResultArea.innerHTML = `
      <div class="glass-card" style="padding: 2.2rem; border-top: 4px solid ${badgeColor};">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.2rem;">
          <div>
            <span style="display: inline-block; padding: 0.35rem 0.85rem; border-radius: 20px; font-size: 0.85rem; font-weight: 700; background: ${badgeBg}; color: ${badgeColor}; border: 1px solid ${badgeBorder};">
              ${escapeHtml(tCls(data.classification))} (${escapeHtml(tCls(data.risk_level || t("qr_evaluated", "Evaluated")))})
            </span>
            <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin: 0.5rem 0 0.2rem;">
              ${t("lbl_risk_score", "Risk Score")}: ${data.risk_score}/100
            </h3>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-secondary);">
            ${t("qr_embedded_target", "Embedded Target:")} <strong style="color: var(--accent-cyan); font-family: monospace;">${escapeHtml(data.normalized_url || data.qr_content)}</strong>
          </div>
        </div>

        ${brandWarningHtml}

        <p style="color: var(--text-primary); font-size: 0.95rem; line-height: 1.6; margin-top: 1rem; margin-bottom: 1rem;" data-i18n-dynamic="text">
          ${escapeHtml(data.ai_explanation || data.summary || t("qr_complete", "Security analysis complete."))}
        </p>

        ${recsHtml}
        ${actionButtons}
      </div>
    `;

    qrResultArea.style.display = "block";
    if (typeof window.translateDynamicDOM === "function") {
      window.translateDynamicDOM(localStorage.getItem("phishguard_lang") || "en");
    }
    qrResultArea.scrollIntoView({ behavior: "smooth" });
  }

  function showToast(msg) {
    const toast = document.createElement("div");
    toast.textContent = msg;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#0f172a";
    toast.style.color = "#38bdf8";
    toast.style.padding = "10px 16px";
    toast.style.borderRadius = "8px";
    toast.style.border = "1px solid #38bdf8";
    toast.style.fontSize = "0.85rem";
    toast.style.zIndex = "99999";
    toast.style.boxShadow = "0 8px 24px rgba(0,0,0,0.5)";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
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

