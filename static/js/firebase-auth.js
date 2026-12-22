/**
 * PhishGuard AI - Firebase Email/Password Authentication Module
 * Uses the Firebase JS Modular SDK (v10.14.1) via official CDN (no Node build required).
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAnalytics, isSupported as isAnalyticsSupported } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// Firebase Web App configuration
const firebaseConfig = {
  apiKey: "AIzaSyCg3dPyTQ0f2f98_2IhXO356CfqAy0TrVc",
  authDomain: "phising-5b2c9.firebaseapp.com",
  projectId: "phising-5b2c9",
  storageBucket: "phising-5b2c9.firebasestorage.app",
  messagingSenderId: "315273133997",
  appId: "1:315273133997:web:2bd9cc1d46426122e9eb24",
  measurementId: "G-KR0KYL76VE"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Google (Gmail) Sign-In Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

// Initialize Analytics safely (skips gracefully if blocked or unsupported)
isAnalyticsSupported()
  .then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  })
  .catch(() => {
    /* Analytics optional */
  });

// Track active auth state & UI references
let currentUser = null;
let activeTab = "login";

// -------------------------------------------------------------
// Localization Helper
// -------------------------------------------------------------
function t(key, fallback) {
  const lang = localStorage.getItem("phishguard_lang") || "en";
  if (typeof PHISHGUARD_TRANSLATIONS !== "undefined") {
    const dict = PHISHGUARD_TRANSLATIONS[lang] || PHISHGUARD_TRANSLATIONS.en;
    if (dict && dict[key]) return dict[key];
  }
  return fallback;
}

// -------------------------------------------------------------
// Friendly Firebase Error Mapper
// -------------------------------------------------------------
function mapAuthError(error) {
  const code = error?.code || "";
  switch (code) {
    case "auth/invalid-email":
      return t("auth_err_invalid_email", "Please enter a valid email address.");
    case "auth/user-disabled":
      return t("auth_err_user_disabled", "This account has been disabled.");
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return t("auth_err_invalid_cred", "Invalid email or password. Please try again.");
    case "auth/email-already-in-use":
      return t("auth_err_email_in_use", "An account with this email already exists. Try logging in.");
    case "auth/weak-password":
      return t("auth_err_weak_password", "Password is too weak. Use at least 6 characters.");
    case "auth/too-many-requests":
      return t("auth_err_too_many", "Too many attempts. Please wait a moment and try again.");
    case "auth/network-request-failed":
      return t("auth_err_network", "Network error. Please check your internet connection.");
    case "auth/operation-not-allowed":
      return t(
        "auth_err_not_enabled",
        "This sign-in method is not enabled yet. Enable Email/Password & Google in Firebase Console → Authentication → Sign-in method."
      );
    case "auth/popup-closed-by-user":
      return t("auth_err_popup_closed", "Google sign-in popup was closed before completing.");
    case "auth/popup-blocked":
      return t("auth_err_popup_blocked", "Popup blocked by browser. Redirecting to Google sign-in...");
    case "auth/unauthorized-domain":
      return t(
        "auth_err_unauth_domain",
        "This domain is not authorized. Add localhost / 127.0.0.1 in Firebase Console → Authentication → Settings → Authorized domains."
      );
    case "auth/account-exists-with-different-credential":
      return t(
        "auth_err_diff_cred",
        "An account already exists with this email using a different sign-in method."
      );
    case "auth/missing-password":
      return t("auth_err_missing_password", "Please enter your password.");
    default:
      return error?.message || t("auth_err_generic", "Authentication failed. Please try again.");
  }
}

// -------------------------------------------------------------
// Toast Notification
// -------------------------------------------------------------
function showToast(message, type = "success") {
  const container = document.getElementById("authToastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `auth-toast auth-toast-${type}`;
  const icon = type === "success" ? "✓" : type === "error" ? "!" : "ℹ";
  toast.innerHTML = `<span class="auth-toast-icon">${icon}</span><span></span>`;
  toast.querySelector("span:last-child").textContent = message;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// -------------------------------------------------------------
// Backend Flask Session Sync (best-effort)
// -------------------------------------------------------------
async function syncFlaskSession(user) {
  try {
    if (user) {
      const idToken = await user.getIdToken();
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });
    } else {
      await fetch("/api/auth/logout", { method: "POST" });
    }
  } catch {
    // Keep client-side Firebase session active even if backend sync is unreachable
  }
}

// -------------------------------------------------------------
// Alert & Button Loading Helpers
// -------------------------------------------------------------
function setAlert(id, message, type = "error") {
  const el = document.getElementById(id);
  if (!el) return;
  if (!message) {
    el.textContent = "";
    el.className = "auth-alert";
    el.hidden = true;
    return;
  }
  el.textContent = message;
  el.className = `auth-alert auth-alert-${type}`;
  el.hidden = false;
}

function clearAllAlerts() {
  setAlert("loginAlert", "");
  setAlert("signupAlert", "");
  setAlert("resetAlert", "");
}

function setButtonLoading(btnId, loading, loadingLabel) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (loading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="auth-btn-spinner"></span><span>${loadingLabel}</span>`;
  } else {
    btn.disabled = false;
    if (btn.dataset.originalText) {
      btn.innerHTML = btn.dataset.originalText;
      delete btn.dataset.originalText;
    }
  }
}

// -------------------------------------------------------------
// Modal Controls
// -------------------------------------------------------------
function switchTab(tab) {
  activeTab = tab;
  clearAllAlerts();

  const tabBar = document.getElementById("authTabs");
  const googleSection = document.getElementById("authGoogleSection");
  const tabLogin = document.getElementById("authTabLogin");
  const tabSignup = document.getElementById("authTabSignup");
  const loginPanel = document.getElementById("authLoginForm");
  const signupPanel = document.getElementById("authSignupForm");
  const resetPanel = document.getElementById("authResetForm");
  const subtitle = document.getElementById("authModalSubtitle");

  if (!loginPanel || !signupPanel || !resetPanel) return;

  loginPanel.hidden = tab !== "login";
  signupPanel.hidden = tab !== "signup";
  resetPanel.hidden = tab !== "reset";

  if (tabBar) tabBar.hidden = tab === "reset";
  if (googleSection) googleSection.hidden = tab === "reset";
  if (tabLogin) tabLogin.classList.toggle("active", tab === "login");
  if (tabSignup) tabSignup.classList.toggle("active", tab === "signup");

  if (subtitle) {
    if (tab === "login") {
      subtitle.setAttribute("data-i18n", "auth_subtitle_login");
      subtitle.textContent = t("auth_subtitle_login", "Sign in to your PhishGuard AI account");
    } else if (tab === "signup") {
      subtitle.setAttribute("data-i18n", "auth_subtitle_signup");
      subtitle.textContent = t("auth_subtitle_signup", "Create your free security account");
    } else {
      subtitle.setAttribute("data-i18n", "auth_subtitle_reset");
      subtitle.textContent = t("auth_subtitle_reset", "Receive a password reset link by email");
    }
  }

  // Focus first visible input
  const firstInput =
    tab === "login"
      ? document.getElementById("loginEmail")
      : tab === "signup"
      ? document.getElementById("signupName")
      : document.getElementById("resetEmail");
  if (firstInput) setTimeout(() => firstInput.focus(), 60);
}

function openModal(tab = "login") {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  switchTab(tab);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  clearAllAlerts();
}

// -------------------------------------------------------------
// Navbar Auth UI Rendering
// -------------------------------------------------------------
function getInitials(name, email) {
  const source = (name || "").trim();
  if (source) {
    const parts = source.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return source.slice(0, 2).toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return "PG";
}

function renderAuthUI(user) {
  const guestGroup = document.getElementById("navAuthGuest");
  const userGroup = document.getElementById("navAuthUser");
  if (!guestGroup || !userGroup) return;

  if (user) {
    guestGroup.hidden = true;
    userGroup.hidden = false;

    const displayName = user.displayName || user.email?.split("@")[0] || "User";
    const avatarEl = document.getElementById("navUserAvatar");
    const shortNameEl = document.getElementById("navUserShortName");
    const menuNameEl = document.getElementById("navMenuName");
    const menuEmailEl = document.getElementById("navMenuEmail");
    const verifyStatusEl = document.getElementById("navVerifyStatus");
    const resendBtn = document.getElementById("navResendVerifyBtn");

    if (avatarEl) {
      if (user.photoURL) {
        const img = document.createElement("img");
        img.src = user.photoURL;
        img.alt = displayName;
        img.referrerPolicy = "no-referrer";
        img.onerror = () => {
          avatarEl.textContent = getInitials(user.displayName, user.email);
        };
        avatarEl.innerHTML = "";
        avatarEl.appendChild(img);
      } else {
        avatarEl.textContent = getInitials(user.displayName, user.email);
      }
    }
    if (shortNameEl) shortNameEl.textContent = displayName.split(" ")[0];
    if (menuNameEl) menuNameEl.textContent = displayName;
    if (menuEmailEl) menuEmailEl.textContent = user.email || "";

    if (verifyStatusEl) {
      if (user.emailVerified) {
        verifyStatusEl.className = "nav-verify-pill verified";
        verifyStatusEl.textContent = t("auth_email_verified", "Email Verified");
        if (resendBtn) resendBtn.hidden = true;
      } else {
        verifyStatusEl.className = "nav-verify-pill unverified";
        verifyStatusEl.textContent = t("auth_email_unverified", "Email Not Verified");
        if (resendBtn) resendBtn.hidden = false;
      }
    }
  } else {
    guestGroup.hidden = false;
    userGroup.hidden = true;
    const dropdown = document.getElementById("navUserDropdown");
    if (dropdown) dropdown.classList.remove("open");
  }
}

// -------------------------------------------------------------
// Form Submission Handlers
// -------------------------------------------------------------
async function handleGoogleSignIn() {
  clearAllAlerts();
  const activeAlertId = activeTab === "signup" ? "signupAlert" : "loginAlert";
  setButtonLoading("authGoogleBtn", true, t("auth_google_signing_in", "Connecting to Google..."));

  try {
    const credential = await signInWithPopup(auth, googleProvider);
    await syncFlaskSession(credential.user);
    closeModal();
    const label = credential.user.displayName || credential.user.email;
    showToast(`${t("auth_toast_welcome", "Welcome back")}, ${label}!`, "success");
  } catch (err) {
    if (err?.code === "auth/cancelled-popup-request") {
      return;
    }
    if (err?.code === "auth/popup-blocked") {
      showToast(t("auth_err_popup_blocked", "Popup blocked by browser. Redirecting to Google sign-in..."), "info");
      try {
        await signInWithRedirect(auth, googleProvider);
      } catch (redirectErr) {
        setAlert(activeAlertId, mapAuthError(redirectErr), "error");
      }
      return;
    }
    setAlert(activeAlertId, mapAuthError(err), "error");
  } finally {
    setButtonLoading("authGoogleBtn", false);
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  setAlert("loginAlert", "");

  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    setAlert("loginAlert", t("auth_err_fields_required", "Please enter both email and password."));
    return;
  }

  setButtonLoading("loginSubmitBtn", true, t("auth_logging_in", "Signing in..."));
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    await syncFlaskSession(credential.user);
    e.target.reset();
    closeModal();
    const label = credential.user.displayName || credential.user.email;
    showToast(`${t("auth_toast_welcome", "Welcome back")}, ${label}!`, "success");
  } catch (err) {
    setAlert("loginAlert", mapAuthError(err), "error");
  } finally {
    setButtonLoading("loginSubmitBtn", false);
  }
}

async function handleSignupSubmit(e) {
  e.preventDefault();
  setAlert("signupAlert", "");

  const fullName = document.getElementById("signupName")?.value.trim();
  const email = document.getElementById("signupEmail")?.value.trim();
  const password = document.getElementById("signupPassword")?.value;
  const confirm = document.getElementById("signupConfirmPassword")?.value;

  if (!fullName || !email || !password || !confirm) {
    setAlert("signupAlert", t("auth_err_all_required", "Please fill in all fields."));
    return;
  }
  if (password.length < 6) {
    setAlert("signupAlert", t("auth_err_weak_password", "Password is too weak. Use at least 6 characters."));
    return;
  }
  if (password !== confirm) {
    setAlert("signupAlert", t("auth_err_password_mismatch", "Passwords do not match."));
    return;
  }

  setButtonLoading("signupSubmitBtn", true, t("auth_creating_account", "Creating account..."));
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: fullName });
    try {
      await sendEmailVerification(credential.user);
    } catch {
      // Verification email is best-effort
    }
    await syncFlaskSession(credential.user);
    renderAuthUI(credential.user);
    e.target.reset();
    closeModal();
    showToast(
      t("auth_toast_created", "Account created! Verification email sent to your inbox."),
      "success"
    );
  } catch (err) {
    setAlert("signupAlert", mapAuthError(err), "error");
  } finally {
    setButtonLoading("signupSubmitBtn", false);
  }
}

async function handleResetSubmit(e) {
  e.preventDefault();
  setAlert("resetAlert", "");

  const email = document.getElementById("resetEmail")?.value.trim();
  if (!email) {
    setAlert("resetAlert", t("auth_err_invalid_email", "Please enter a valid email address."));
    return;
  }

  setButtonLoading("resetSubmitBtn", true, t("auth_sending_reset", "Sending link..."));
  try {
    await sendPasswordResetEmail(auth, email);
    setAlert(
      "resetAlert",
      t("auth_reset_sent", "Password reset link sent! Check your email inbox (and spam folder)."),
      "success"
    );
  } catch (err) {
    setAlert("resetAlert", mapAuthError(err), "error");
  } finally {
    setButtonLoading("resetSubmitBtn", false);
  }
}

async function handleLogout() {
  try {
    await signOut(auth);
    await syncFlaskSession(null);
    showToast(t("auth_toast_logout", "You have been signed out."), "info");
  } catch (err) {
    showToast(mapAuthError(err), "error");
  }
}

async function handleResendVerification() {
  if (!auth.currentUser) return;
  try {
    await auth.currentUser.reload();
    if (auth.currentUser.emailVerified) {
      renderAuthUI(auth.currentUser);
      showToast(t("auth_email_verified", "Email Verified"), "success");
      return;
    }
    await sendEmailVerification(auth.currentUser);
    showToast(t("auth_toast_verify_sent", "Verification email sent. Please check your inbox."), "success");
  } catch (err) {
    showToast(mapAuthError(err), "error");
  }
}

// -------------------------------------------------------------
// Initialization & Event Wiring
// -------------------------------------------------------------
function initAuthUI() {
  // Navbar triggers
  document.getElementById("navLoginBtn")?.addEventListener("click", () => openModal("login"));
  document.getElementById("navSignupBtn")?.addEventListener("click", () => openModal("signup"));

  // Modal close controls
  document.getElementById("authModalClose")?.addEventListener("click", closeModal);
  document.getElementById("authModal")?.addEventListener("click", (e) => {
    if (e.target.id === "authModal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      document.getElementById("navUserDropdown")?.classList.remove("open");
    }
  });

  // Tab switching
  document.getElementById("authTabLogin")?.addEventListener("click", () => switchTab("login"));
  document.getElementById("authTabSignup")?.addEventListener("click", () => switchTab("signup"));
  document.getElementById("authForgotLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    const loginEmail = document.getElementById("loginEmail")?.value.trim();
    const resetEmail = document.getElementById("resetEmail");
    if (loginEmail && resetEmail) resetEmail.value = loginEmail;
    switchTab("reset");
  });
  document.getElementById("authBackToLogin")?.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("login");
  });

  // Form submits & Google Sign-In
  document.getElementById("authGoogleBtn")?.addEventListener("click", handleGoogleSignIn);
  document.getElementById("authLoginForm")?.addEventListener("submit", handleLoginSubmit);
  document.getElementById("authSignupForm")?.addEventListener("submit", handleSignupSubmit);
  document.getElementById("authResetForm")?.addEventListener("submit", handleResetSubmit);

  // Handle redirect result if popup fallback occurred
  getRedirectResult(auth)
    .then(async (result) => {
      if (result?.user) {
        await syncFlaskSession(result.user);
        const label = result.user.displayName || result.user.email;
        showToast(`${t("auth_toast_welcome", "Welcome back")}, ${label}!`, "success");
      }
    })
    .catch((err) => {
      if (err?.code && err.code !== "auth/cancelled-popup-request") {
        showToast(mapAuthError(err), "error");
      }
    });

  // Show/Hide Password toggles
  document.querySelectorAll(".auth-pw-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
      btn.classList.toggle("visible", isPassword);
    });
  });

  // User dropdown menu
  const userBtn = document.getElementById("navUserBtn");
  const userDropdown = document.getElementById("navUserDropdown");
  userBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    userDropdown?.classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    if (userDropdown && !e.target.closest("#navAuthUser")) {
      userDropdown.classList.remove("open");
    }
  });
  document.getElementById("navLogoutBtn")?.addEventListener("click", handleLogout);
  document.getElementById("navResendVerifyBtn")?.addEventListener("click", handleResendVerification);

  // Re-render translated dynamic labels when language changes
  window.addEventListener("phishguard_language_changed", () => {
    renderAuthUI(currentUser);
    const modal = document.getElementById("authModal");
    if (modal?.classList.contains("open")) {
      switchTab(activeTab);
    }
  });

  // Listen to Firebase Auth state changes
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    renderAuthUI(user);
    if (user) {
      await syncFlaskSession(user);
    }
    window.dispatchEvent(new CustomEvent("phishguard_auth_changed", { detail: { user } }));
  });

  // Support /login and /signup redirects (?auth=login or ?auth=signup)
  const params = new URLSearchParams(window.location.search);
  const authParam = params.get("auth");
  if (authParam === "login" || authParam === "signup") {
    openModal(authParam);
    const cleanUrl = window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);
  }
}

// Expose global API
window.PhishGuardAuth = {
  app,
  auth,
  openModal,
  closeModal,
  signInWithGoogle: handleGoogleSignIn,
  logout: handleLogout,
  resendVerification: handleResendVerification,
  getCurrentUser: () => currentUser,
  getIdToken: async () => (currentUser ? currentUser.getIdToken() : null)
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAuthUI);
} else {
  initAuthUI();
}
