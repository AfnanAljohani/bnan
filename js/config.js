// ─────────────────────────────────────────────────────────────
// Bnan · بنان — Firebase configuration
// 1) Firebase console → Project settings → Your apps → Web app → copy config here.
// 2) App Check → register this web app with reCAPTCHA v3 → paste the SITE key below.
// These values are public client identifiers (not secrets). Never put server keys here.
// ─────────────────────────────────────────────────────────────
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
};

// reCAPTCHA v3 site key registered in Firebase App Check.
export const RECAPTCHA_SITE_KEY = "PASTE_RECAPTCHA_V3_SITE_KEY";

// For local testing: set to true, open the app, copy the debug token printed in the
// browser console, and add it in Firebase console → App Check → Manage debug tokens.
export const APP_CHECK_DEBUG = location.hostname === "localhost" || location.hostname === "127.0.0.1";

// Default cloud model (can be overridden remotely with Remote Config key "cloud_model").
export const DEFAULT_CLOUD_MODEL = "gemini-3.6-flash";
