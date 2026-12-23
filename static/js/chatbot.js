/**
 * PhishGuard AI - Chatbot Client Controller
 * Manages conversational interactions, typing states, presets, and context awareness.
 */

let activeScanContext = null;

document.addEventListener("DOMContentLoaded", async () => {
  // Check if url_id is present in query parameters
  const params = new URLSearchParams(window.location.search);
  const urlId = params.get("url_id");

  if (urlId) {
    try {
      const res = await fetch(`/api/scan/${urlId}`);
      if (res.ok) {
        activeScanContext = await res.json();
        const t = window.i18nT || ((k, f) => f);
        const tCls = window.i18nClass || (c => c);
        appendBotMessage(
          `${t("bot_ctx_prefix", "I noticed you came from inspecting")} **${activeScanContext.url}** (${t("bot_ctx_class", "Classification")}: **${tCls(activeScanContext.classification)}**, ${t("bot_ctx_risk", "Risk Score")}: **${activeScanContext.risk_score}/100**). ${t("bot_ctx_suffix", "Feel free to ask me any questions regarding this specific evaluation!")}`
        );
      }
    } catch (err) {
      console.warn("Could not load scan context:", err);
    }
  }
});

function askPreset(question) {
  const input = document.getElementById("chatInput");
  if (input) {
    input.value = question;
    handleChatSubmit(new Event("submit"));
  }
}

function askPresetKey(key, fallback) {
  const t = window.i18nT || ((k, f) => f);
  askPreset(t(key, fallback));
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const text = input.value.trim();

  if (!text) return;

  // Clear input
  input.value = "";
  appendUserMessage(text);

  // Append typing indicator
  const typingIndicator = appendTypingIndicator();
  if (sendBtn) sendBtn.disabled = true;

  const t = window.i18nT || ((k, f) => f);
  try {
    const payload = {
      message: text,
      language: localStorage.getItem("phishguard_lang") || "en",
      context: activeScanContext ? {
        url: activeScanContext.url,
        classification: activeScanContext.classification,
        risk_score: activeScanContext.risk_score
      } : {}
    };

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    typingIndicator.remove();

    if (res.ok && data.reply) {
      appendBotMessage(data.reply);
    } else {
      appendBotMessage(t("bot_err_process", "I encountered an issue processing your question. Please try again."));
    }
  } catch (err) {
    typingIndicator.remove();
    appendBotMessage(t("bot_err_network", "Network connection glitch. Please ensure the server is active."));
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    input.focus();
  }
}

function appendUserMessage(text) {
  const container = document.getElementById("chatMessages");
  const row = document.createElement("div");
  row.className = "message-row user";
  const t = window.i18nT || ((k, f) => f);
  row.innerHTML = `
    <div class="message-avatar user" data-i18n="lbl_you">${t("lbl_you", "You")}</div>
    <div class="message-bubble">${escapeHtml(text)}</div>
  `;
  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
}

function appendBotMessage(markdownText) {
  const container = document.getElementById("chatMessages");
  const row = document.createElement("div");
  row.className = "message-row bot";

  // Simple clean markdown parser for bold, lists, and linebreaks
  let formatted = markdownText
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code style='background:rgba(255,255,255,0.1);padding:2px 4px;border-radius:4px;'>$1</code>")
    .replace(/\n\n/g, "<br><br>")
    .replace(/\n- /g, "<br>&bull; ")
    .replace(/\n\d+\. /g, "<br>&bull; ")
    .replace(/\n/g, "<br>");

  row.innerHTML = `
    <div class="message-avatar bot">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    </div>
    <div class="message-bubble" data-i18n-dynamic="html">${formatted}</div>
  `;
  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator() {
  const container = document.getElementById("chatMessages");
  const row = document.createElement("div");
  row.className = "message-row bot";
  const t = window.i18nT || ((k, f) => f);
  row.innerHTML = `
    <div class="message-avatar bot">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    </div>
    <div class="message-bubble" style="color: var(--text-muted); font-style: italic;">
      ${t("bot_thinking", "AI Assistant is thinking...")}
    </div>
  `;
  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
  return row;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[m]);
}

