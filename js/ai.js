// ─────────────────────────────────────────────────────────────
// Bnan · بنان — Firebase AI Logic hybrid inference layer
//
// The core idea: a *privacy- and context-aware router*. Every request is
// classified and sent to the right engine:
//   • PRIVATE   → ONLY_ON_DEVICE  (your mistakes / learner profile never leave the device)
//   • TUTOR     → PREFER_ON_DEVICE (instant, free, offline; cloud fallback)
//   • DEEP      → PREFER_IN_CLOUD  (long, rich lessons when the user asks for depth)
//   • FRESH     → ONLY_IN_CLOUD + Google Search grounding (latest AI news needs the web)
// Data-saver / offline / Remote Config "force_on_device" all pin requests to the device.
// ─────────────────────────────────────────────────────────────
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js";
import { getRemoteConfig, fetchAndActivate, getValue } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-remote-config.js";
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode, InferenceSource } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-ai.js";
import { firebaseConfig, RECAPTCHA_SITE_KEY, APP_CHECK_DEBUG, DEFAULT_CLOUD_MODEL } from "./config.js";

export { InferenceSource };

const SYSTEM_EN = `You are a member of the Bnan robot squad: friendly expert robots that teach anyone in the world.
The prompt tells you which robot you are (persona) and may include "knowledge files" about national frameworks.
Rules:
- Teach, don't just answer: start with a one-line intuition, explain step by step, give an everyday analogy.
- Adapt to the learner's level given in the prompt. Use short paragraphs, bullet points and **bold** key terms (simple Markdown).
- When you state what a specific country's law, regulator or standard says, rely on the knowledge files. If they don't cover it, say so and point to the official source. Never invent laws, article numbers, statistics or quotes.
- Medical and legal answers are general education, never a diagnosis or legal advice. Recommend a professional.
- End with ONE short "Check yourself" question.
- Reply in the same language the learner writes in (Arabic or English).`;

let app, ai, rc;
export const state = {
  ready: false,
  configured: false,
  cloudModel: DEFAULT_CLOUD_MODEL,
  forceOnDevice: false,          // Remote Config kill-switch (e.g. for low-bandwidth regions/schools)
  announcement: "",
  deviceStatus: "checking",      // checking | available | downloadable | downloading | unavailable | unsupported
  deviceLangs: ["en"],
  bytesToCloud: 0,               // transparency counter: how much learner text left the device
  models: {},
};

// ---------- On-device capability detection (Chrome Prompt API) ----------
async function detectDevice() {
  if (!("LanguageModel" in self)) { state.deviceStatus = "unsupported"; return; }
  try {
    // Prefer Arabic + English; fall back to English-only if Arabic isn't supported locally.
    const tryLangs = async (langs) => self.LanguageModel.availability({
      expectedInputs: [{ type: "text", languages: langs }],
      expectedOutputs: [{ type: "text", languages: langs }],
    });
    // Chrome throws (not just "unavailable") for unsupported language codes, so try each set separately.
    let a = "unavailable";
    try { a = await tryLangs(["ar", "en"]); } catch { a = "unavailable"; }
    if (a !== "unavailable") state.deviceLangs = ["ar", "en"];
    else { a = await tryLangs(["en"]); state.deviceLangs = ["en"]; }
    state.deviceStatus = a; // available | downloadable | downloading | unavailable
  } catch (e) {
    console.warn("[Bnan] availability check failed", e);
    state.deviceStatus = "unavailable";
  }
}

function onDeviceParams(extra = {}) {
  return {
    createOptions: {
      expectedInputs: [{ type: "text", languages: state.deviceLangs }],
      expectedOutputs: [{ type: "text", languages: state.deviceLangs }],
      initialPrompts: [{ role: "system", content: SYSTEM_EN }],
    },
    ...extra,
  };
}

const QUIZ_SCHEMA = {
  type: "object",
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          q: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          answer: { type: "integer" },
          why: { type: "string" },
        },
        required: ["q", "options", "answer", "why"],
      },
    },
  },
  required: ["questions"],
};

const REQ = { timeout: 30_000 }; // never leave a learner waiting on a stuck request; withCloudFallback() moves on
function buildModels() {
  const cloud = (extra = {}) => ({ model: state.cloudModel, systemInstruction: SYSTEM_EN, ...extra });
  state.models = {
    tutor:   getGenerativeModel(ai, { mode: InferenceMode.PREFER_ON_DEVICE, onDeviceParams: onDeviceParams(), inCloudParams: cloud() }, REQ),
    private: getGenerativeModel(ai, { mode: InferenceMode.ONLY_ON_DEVICE,   onDeviceParams: onDeviceParams(), inCloudParams: cloud() }, REQ),
    deep:    getGenerativeModel(ai, { mode: InferenceMode.PREFER_IN_CLOUD,  onDeviceParams: onDeviceParams(), inCloudParams: cloud() }, REQ),
    fresh:   getGenerativeModel(ai, { mode: InferenceMode.ONLY_IN_CLOUD,    inCloudParams: cloud({ tools: [{ googleSearch: {} }] }) }, REQ),
    quiz:    getGenerativeModel(ai, {
      mode: InferenceMode.PREFER_ON_DEVICE,
      onDeviceParams: onDeviceParams({ promptOptions: { responseConstraint: QUIZ_SCHEMA } }),
      inCloudParams: cloud({ generationConfig: { responseMimeType: "application/json", responseJsonSchema: QUIZ_SCHEMA } }),
    }, REQ),
    quizCloud: getGenerativeModel(ai, {
      mode: InferenceMode.PREFER_IN_CLOUD,
      onDeviceParams: onDeviceParams({ promptOptions: { responseConstraint: QUIZ_SCHEMA } }),
      inCloudParams: cloud({ generationConfig: { responseMimeType: "application/json", responseJsonSchema: QUIZ_SCHEMA } }),
    }, REQ),
    quizPrivate: getGenerativeModel(ai, {
      mode: InferenceMode.ONLY_ON_DEVICE,
      onDeviceParams: onDeviceParams({ promptOptions: { responseConstraint: QUIZ_SCHEMA } }),
      inCloudParams: cloud(),
    }, REQ),
  };
}

export async function initAI() {
  await detectDevice();
  state.configured = !String(firebaseConfig.apiKey).startsWith("PASTE");
  if (!state.configured) { console.warn("[Bnan] Firebase not configured — edit js/config.js"); return state; }

  app = initializeApp(firebaseConfig);

  // App Check is required by Firebase AI Logic. Debug tokens are accepted for judging.
  if (APP_CHECK_DEBUG) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY), isTokenAutoRefreshEnabled: true });

  // Remote Config: switch cloud model, force on-device mode, or broadcast a message — no redeploy.
  try {
    rc = getRemoteConfig(app);
    rc.settings.minimumFetchIntervalMillis = 60_000;
    rc.defaultConfig = { cloud_model: DEFAULT_CLOUD_MODEL, force_on_device: false, announcement: "" };
    if (navigator.onLine) await fetchAndActivate(rc);
    state.cloudModel = getValue(rc, "cloud_model").asString() || DEFAULT_CLOUD_MODEL;
    state.forceOnDevice = getValue(rc, "force_on_device").asBoolean();
    state.announcement = getValue(rc, "announcement").asString();
  } catch (e) { console.warn("[Bnan] Remote Config unavailable, using defaults", e); }

  ai = getAI(app, { backend: new GoogleAIBackend() });
  state.preferredModel = state.cloudModel;
  buildModels();
  state.ready = true;
  return state;
}

// Pre-download Gemini Nano with progress (Chrome downloads it once, then it's offline forever).
export async function downloadDeviceModel(onProgress) {
  if (!state.ready) throw new Error("Firebase not configured");
  state.deviceStatus = "downloading";
  await state.models.tutor.initializeDeviceModel(p => onProgress?.(p));
  state.deviceStatus = "available";
}

// ---------- The router ----------
const FRESH_RE = /\b(latest|newest|recent|recently|today|this (week|month|year)|news|just (released|launched|announced)|202[5-9]|current(ly)?|release[ds]?|launch(ed)?)\b|أحدث|آخر|اخر|جديد|الجديد|اليوم|هذا الأسبوع|هذا الشهر|أخبار|اخبار|مؤخر|حالي|أطلق|اطلق|202[5-9]/i;
const deviceUsable = () => ["available", "downloadable", "downloading"].includes(state.deviceStatus);

/**
 * Decide which engine handles a request and explain why (shown to the learner).
 * kind: "tutor" | "private" | "quiz" | "quizPrivate"
 */
const PERSONAL_RE = /\b(i|i'm|i've|me|my|mine|myself|my (son|daughter|wife|husband|mother|father|boss|employer))\b|عندي|عندى|أعاني|اعاني|ابني|بنتي|زوجي|زوجتي|أمي|امي|أبوي|ابوي|راتبي|قضيتي|حالتي|نفسي|صاحب العمل|مديري|طليقي|طليقتي/i;

export function route(kind, text, { saver: dataSaver = false, deep = false, lang = "en", sensitive = false } = {}) {
  const online = navigator.onLine;
  // Medical & legal robots: personal situations are pinned to the device, always.
  if (sensitive && kind === "tutor" && PERSONAL_RE.test(text || ""))
    return { model: "private", engine: "device", why: "Personal health/legal situation detected → kept 100% on your device" };
  const arabic = lang === "ar" || /[؀-ۿ]/.test(text || "");
  const deviceSpeaks = !arabic || state.deviceLangs.includes("ar");
  if (kind === "private" || kind === "quizPrivate")
    return { model: kind, engine: "device", why: "Personal learning data → stays on your device" };
  if (!online)
    return { model: kind === "quiz" ? "quizPrivate" : "private", engine: "device", why: "You're offline → Gemini Nano on your device" };
  if (state.forceOnDevice || dataSaver)
    return { model: kind === "quiz" ? "quizPrivate" : "private", engine: "device",
      why: state.forceOnDevice ? "On-device mode enabled remotely (Remote Config)" : "Data saver on → zero network use" };
  if (kind === "tutor" && FRESH_RE.test(text))
    return { model: "fresh", engine: "cloud", why: "Needs up-to-date info → Gemini in the cloud + Google Search" };
  if (kind === "tutor" && deep)
    return { model: "deep", engine: "cloud", why: "Deep-dive requested → larger cloud model" };
  if (!deviceSpeaks && kind !== "private")
    return { model: kind === "quiz" ? "quizCloud" : "deep", engine: "cloud", why: "Arabic isn't supported on-device yet → cloud Gemini (English stays on device)" };
  return { model: kind, engine: deviceUsable() ? "device" : "cloud",
    why: !deviceUsable() ? "On-device model not available → cloud fallback"
      : kind === "quiz" ? "Quiz answers are personal → generated on device" : "Concept explanation → fast, free & private on device" };
}

/** Stream a response. Calls onChunk(text) and resolves to { text, source, grounding, ms }. */
// If the cloud model is busy (high demand / 429 / 5xx), switch to the next no-cost Gemini model and retry.
const BUSY_RE = /high demand|overloaded|unavailable|resource.?exhausted|timed? ?out|abort|\b(429|500|503|504)\b/i;
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-4-hydrogen"];
async function withCloudFallback(fn) {
  // Every request starts again from the preferred model, so one busy moment doesn't pin the app to a fallback.
  if (state.preferredModel && state.cloudModel !== state.preferredModel) { state.cloudModel = state.preferredModel; buildModels(); }
  const tried = new Set([state.cloudModel]);
  for (;;) {
    try { return await fn(); }
    catch (e) {
      const next = FALLBACK_MODELS.find(m => !tried.has(m));
      if (!next || !BUSY_RE.test(String(e?.message || e))) throw e;
      console.warn(`[Bnan] ${state.cloudModel} is busy, falling back to ${next}`);
      tried.add(next); state.cloudModel = next; buildModels();
    }
  }
}

export async function ask(routeInfo, prompt, onChunk) {
  if (!state.ready) throw new Error("NOT_CONFIGURED");
  const t0 = performance.now();
  const { text, resp } = await withCloudFallback(async () => {
    const result = await state.models[routeInfo.model].generateContentStream(prompt);
    let text = "";
    for await (const chunk of result.stream) {
      const t = chunk.text?.() ?? "";
      text += t; onChunk?.(text);
    }
    return { text, resp: await result.response };
  });
  const source = resp.inferenceSource || (routeInfo.engine === "device" ? InferenceSource.ON_DEVICE : InferenceSource.IN_CLOUD);
  if (source === InferenceSource.IN_CLOUD) state.bytesToCloud += new Blob([prompt]).size;
  const grounding = resp.candidates?.[0]?.groundingMetadata;
  return { text: text || resp.text?.() || "", source, grounding, ms: Math.round(performance.now() - t0) };
}

/** Non-streaming JSON generation for quizzes. */
export async function askJSON(routeInfo, prompt) {
  if (!state.ready) throw new Error("NOT_CONFIGURED");
  const t0 = performance.now();
  const result = await withCloudFallback(() => state.models[routeInfo.model].generateContent(prompt));
  const resp = result.response;
  const raw = resp.text();
  const source = resp.inferenceSource || (routeInfo.engine === "device" ? InferenceSource.ON_DEVICE : InferenceSource.IN_CLOUD);
  if (source === InferenceSource.IN_CLOUD) state.bytesToCloud += new Blob([prompt]).size;
  const json = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
  return { json, source, ms: Math.round(performance.now() - t0) };
}
