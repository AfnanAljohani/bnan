// ─────────────────────────────────────────────────────────────
// Bnan · بنان — Firebase configuration
// 1) Firebase console → Project settings → Your apps → Web app → copy config here.
// 2) App Check → register this web app with Fraud Defense (reCAPTCHA Enterprise) → paste the SITE key below.
// These values are public client identifiers (not secrets). Never put server keys here.
// ─────────────────────────────────────────────────────────────
export const firebaseConfig = {
  apiKey: "AIzaSyAUXeZCtIHkR6VloIxP9wyBjl5UW_KTOh8",
  authDomain: "bnan-6f976.firebaseapp.com",
  projectId: "bnan-6f976",
  storageBucket: "bnan-6f976.firebasestorage.app",
  messagingSenderId: "544714835987",
  appId: "1:544714835987:web:229784e5ea1281d8e8d7e6",
};

// reCAPTCHA (Fraud Defense / Enterprise) site key registered in Firebase App Check.
export const RECAPTCHA_SITE_KEY = "6Le5kjouAAAAACKop70bcTi5Rekk60VZ9N-aqrYR";

// For local testing: set to true, open the app, copy the debug token printed in the
// browser console, and add it in Firebase console → App Check → Manage debug tokens.
export const APP_CHECK_DEBUG = location.hostname === "localhost" || location.hostname === "127.0.0.1";

// Default cloud model (can be overridden remotely with Remote Config key "cloud_model").
export const DEFAULT_CLOUD_MODEL = "gemini-3.5-flash-lite";
