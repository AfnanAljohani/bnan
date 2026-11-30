// Bnan · بنان — UI layer
import { initAI, state, route, ask, askJSON, downloadDeviceModel, InferenceSource } from "./ai.js";
import { TRACKS, allLessons } from "./curriculum.js";
import { ROBOTS, robotSVG } from "./robots.js";
import { COUNTRIES, POLICIES, knowledgeBlock } from "./policies.js";
import { addFile, listFiles, removeFile, search } from "./library.js";

// ---------- i18n ----------
const T = {
  en: {
    tagline: "Learn AI from AI — anywhere, privately, even offline.",
    squad: "Bnan Family", squadTitle: "Meet the <span>Bnan family</span>",
    squadSub: "Five expert robots teach AI, electrical engineering, technology, law and medicine. Each one is grounded in policy files from Saudi Arabia, the US, China, Japan and Russia, and runs on your device whenever it can.",
    privateBot: "Personal questions stay on device", hybridBot: "Hybrid: device + cloud", talk: "Talk to me",
    filesFrom: "Knowledge files from:", files: "Policy files", all5: "All 5 🌍", compare: "Compare countries",
    discMed: "🩺 Educational information only, not a diagnosis or medical advice. Emergency in Saudi Arabia: 997 / 911. Personal symptoms are processed on your device only.",
    discLaw: "⚖️ General legal information, not legal advice. Consult a licensed lawyer. Personal cases are processed on your device only.",
    filesHint: "Pick which countries' policy files I should use (chips above), or press **🌍 Compare countries**.",
    offlineKnow: "offline policy files",
    research: "🔬 Research mode (official + scientific sources)",
    lib: "My files", libTitle: "📎 Library: files saved on this device", libHint: "Add PDFs, notebooks (.ipynb), .txt, .md or .csv files. They're stored and searched only on this device (local RAG), so this robot can answer from them even offline.",
    addFiles: "+ Add files", libEmpty: "No files yet.", fromFiles: "From your files", remove: "Remove",
    filesFallback: "Here are the most relevant passages from your files (found on-device, offline):",
    ask: "Ask Bnan", learn: "Learn", quiz: "Quiz", progress: "My Progress",
    placeholder: "Ask {bot} anything…",
    send: "Send", level: "Level", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced",
    deep: "Deep dive (cloud)", saver: "Data saver (on-device only)",
    device: "On-device · Gemini Nano", cloud: "Cloud · Gemini",
    online: "Online", offline: "Offline", sent: "Sent to cloud",
    nanoReady: "Nano ready", nanoDownload: "Download Nano", nanoDownloading: "Downloading Nano…", nanoNo: "Nano not available → cloud",
    startLesson: "Start lesson", quizMe: "Quiz me on this", markDone: "Mark as done", done: "Done ✓", back: "← Back",
    genQuiz: "Generate quiz", checkAns: "Check answers", score: "Score",
    weak: "Weak spots (kept on this device)", completed: "Lessons completed", quizzes: "Quizzes taken", avg: "Average score",
    coach: "Get my private study plan", coachNote: "Runs 100% on your device — your learning history never leaves this browser.",
    reset: "Reset my data", emptyWeak: "No weak spots yet — take a quiz!",
    notConfigured: "Firebase isn't configured yet — edit js/config.js (see README). Offline key points still work.",
    offlineFallback: "No AI engine is reachable right now. Here are the key points for this topic (works fully offline):",
    noEngine: "No AI engine is reachable right now, so I won't guess. These are the closest official sources in my policy files (works offline):", official: "official source", verify: "Summaries for learning; always check the official text.",
    sources: "Sources", why: "Why this engine",
    welcome: "Hi, I'm **Bnan** 👋 — your personal AI tutor.\n\nAsk me anything about Artificial Intelligence. I explain simple concepts **on your device** (private, free, works offline) and only use the **cloud** when you need the latest news or a deep dive.",
    s1: "Explain neural networks like I'm 12", s2: "What's the difference between AI, ML and deep learning?", s3: "What are the latest AI model releases this month?", s4: "How does RAG reduce hallucinations?",
    topicPick: "Pick a lesson", topicFree: "…or type any AI topic",
  },
  ar: {
    tagline: "تعلّم الذكاء الاصطناعي من الذكاء الاصطناعي — في أي مكان، بخصوصية، حتى بدون إنترنت.",
    squad: "عائلة بنان", squadTitle: "تعرّف على <span>عائلة بنان</span>",
    squadSub: "خمسة روبوتات خبيرة تعلّمك الذكاء الاصطناعي وهندسة الكهرباء والتقنية والقانون والطب. كل روبوت عنده ملفات سياسات من السعودية وأمريكا والصين واليابان وروسيا، ويشتغل على جهازك متى ما قدر.",
    privateBot: "الأسئلة الشخصية تبقى على الجهاز", hybridBot: "هجين: الجهاز + السحابة", talk: "كلّمني",
    filesFrom: "ملفات المعرفة من:", files: "ملفات السياسات", all5: "الخمس كلها 🌍", compare: "قارن بين الدول",
    discMed: "🩺 معلومات تثقيفية فقط، وليست تشخيصًا أو استشارة طبية. للطوارئ في السعودية: 997 / 911. أعراضك الشخصية تُعالج على جهازك فقط.",
    discLaw: "⚖️ معلومات قانونية عامة، وليست استشارة قانونية. راجع محاميًا مرخّصًا. قضاياك الشخصية تُعالج على جهازك فقط.",
    filesHint: "اختر ملفات أي دول أستخدم (من الأزرار فوق)، أو اضغط **🌍 قارن بين الدول**.",
    offlineKnow: "ملفات السياسات بدون إنترنت",
    research: "🔬 وضع الباحث (مصادر حكومية وعلمية)",
    lib: "ملفاتي", libTitle: "📎 المكتبة: ملفات محفوظة على هذا الجهاز", libHint: "أضف ملفات PDF أو Notebook (.ipynb) أو .txt أو .md أو .csv. تُحفظ ويُبحث فيها على جهازك فقط (RAG محلي)، فيقدر الروبوت يجاوب منها حتى بدون إنترنت.",
    addFiles: "+ إضافة ملفات", libEmpty: "لا توجد ملفات بعد.", fromFiles: "من ملفاتك", remove: "حذف",
    filesFallback: "هذه أقرب المقاطع من ملفاتك (تم البحث على جهازك بدون إنترنت):",
    ask: "اسأل بنان", learn: "تعلّم", quiz: "اختبار", progress: "تقدّمي",
    placeholder: "اسأل {bot} أي شيء…",
    send: "إرسال", level: "المستوى", beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم",
    deep: "شرح معمّق (سحابة)", saver: "توفير البيانات (على الجهاز فقط)",
    device: "على الجهاز · Gemini Nano", cloud: "السحابة · Gemini",
    online: "متصل", offline: "غير متصل", sent: "أُرسل للسحابة",
    nanoReady: "Nano جاهز", nanoDownload: "تنزيل Nano", nanoDownloading: "جاري تنزيل Nano…", nanoNo: "Nano غير متاح ← السحابة",
    startLesson: "ابدأ الدرس", quizMe: "اختبرني في هذا", markDone: "تم الإنجاز", done: "مكتمل ✓", back: "→ رجوع",
    genQuiz: "أنشئ اختبارًا", checkAns: "تحقق من الإجابات", score: "النتيجة",
    weak: "نقاط الضعف (محفوظة على جهازك فقط)", completed: "دروس مكتملة", quizzes: "اختبارات", avg: "متوسط الدرجات",
    coach: "خطتي الدراسية الخاصة", coachNote: "تعمل 100% على جهازك — سجل تعلّمك لا يغادر المتصفح أبدًا.",
    reset: "مسح بياناتي", emptyWeak: "لا توجد نقاط ضعف بعد — جرّب اختبارًا!",
    notConfigured: "لم يتم إعداد Firebase بعد — عدّل js/config.js (راجع README). النقاط الأساسية تعمل بدون إنترنت.",
    offlineFallback: "لا يوجد محرك ذكاء متاح الآن. هذه النقاط الأساسية للموضوع (تعمل بدون إنترنت):",
    noEngine: "لا يوجد محرك ذكاء متاح الآن، ولن أخمّن. هذه أقرب المصادر الرسمية في ملفات السياسات (تعمل بدون إنترنت):", official: "المصدر الرسمي", verify: "ملخصات للتعلّم؛ راجع النص الرسمي دائمًا.",
    sources: "المصادر", why: "سبب اختيار المحرك",
    welcome: "أهلًا، أنا **بنان** 👋 — معلّمك الشخصي في الذكاء الاصطناعي.\n\nاسألني أي شيء عن الذكاء الاصطناعي. أشرح المفاهيم **على جهازك** (بخصوصية، مجانًا، وبدون إنترنت)، وأستخدم **السحابة** فقط إذا احتجت آخر الأخبار أو شرحًا معمّقًا.",
    s1: "اشرح لي الشبكات العصبية كأني طالب متوسط", s2: "وش الفرق بين الذكاء الاصطناعي وتعلم الآلة والتعلم العميق؟", s3: "وش أحدث نماذج الذكاء الاصطناعي اللي نزلت هذا الشهر؟", s4: "كيف يقلل RAG من الهلوسة؟",
    topicPick: "اختر درسًا", topicFree: "…أو اكتب أي موضوع",
  },
};
let lang = localStorage.getItem("bnan.lang") || (navigator.language?.startsWith("ar") ? "ar" : "en");
const t = k => T[lang][k] ?? T.en[k] ?? k;

// ---------- Local, private learner store ----------
const store = {
  get() { try { return JSON.parse(localStorage.getItem("bnan.learner")) || {}; } catch { return {}; } },
  set(v) { try { localStorage.setItem("bnan.learner", JSON.stringify(v)); } catch {} },
  update(fn) { const v = { done: [], quizzes: [], weak: {}, ...this.get() }; fn(v); this.set(v); return v; },
};
const prefs = { level: localStorage.getItem("bnan.level") || "beginner", deep: false, saver: false, research: false };

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "html") n.innerHTML = v; else n.setAttribute(k, v);
  }
  kids.flat().forEach(c => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
  return n;
};
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function md(src) {
  const lines = esc(src || "").split("\n");
  let out = "", inList = false, inCode = false;
  for (let line of lines) {
    if (line.trim().startsWith("```")) { out += inCode ? "</code></pre>" : "<pre><code>"; inCode = !inCode; continue; }
    if (inCode) { out += line + "\n"; continue; }
    line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)"]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>'); // safe links (text already escaped)
    const li = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/);
    if (li) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${li[1]}</li>`; continue; }
    if (inList) { out += "</ul>"; inList = false; }
    const bq = line.match(/^&gt;\s?(.*)/);
    if (bq) { out += `<blockquote>${bq[1]}</blockquote>`; continue; }
    const h = line.match(/^#{1,4}\s+(.*)/);
    if (h) out += `<h4>${h[1]}</h4>`; else if (line.trim()) out += `<p>${line}</p>`;
  }
  if (inList) out += "</ul>"; if (inCode) out += "</code></pre>";
  return out;
}
const levelText = () => ({ beginner: "a complete beginner (no jargon)", intermediate: "an intermediate learner who knows the basics", advanced: "an advanced learner (precise terms, math welcome)" })[prefs.level];
const langText = () => lang === "ar" ? "Arabic" : "English";
// Answer in the language the learner actually typed (Arabic or English), whatever the UI language is.
const qLang = s => /[\u0600-\u06FF]/.test(s) ? "ar" : (/[A-Za-z]/.test(s) ? "en" : lang);

function badge(source, why, ms) {
  const dev = source === InferenceSource.ON_DEVICE;
  // Routed to the device but answered in the cloud: say why instead of showing the device reason.
  if (!dev && why && /device/i.test(why) && !/cloud/i.test(why)) why = "Gemini Nano isn't downloaded here yet → PREFER_ON_DEVICE fell back to cloud Gemini";
  return el("div", { class: "meta" },
    el("span", { class: `chip ${dev ? "dev" : "cloud"}` }, dev ? "⚡ " + t("device") : "☁️ " + t("cloud")),
    ms != null ? el("span", { class: "ms" }, `${(ms / 1000).toFixed(1)}s`) : null,
    why ? el("span", { class: "why", title: t("why") }, why) : null);
}

// ---------- Status bar ----------
function renderStatus() {
  const ds = state.deviceStatus;
  const nano = $("#nano");
  nano.className = "pill " + (ds === "available" ? "ok" : ds === "downloadable" || ds === "downloading" ? "warn" : "off");
  nano.textContent = ds === "available" ? "⚡ " + t("nanoReady") : ds === "downloadable" ? "⬇ " + t("nanoDownload") : ds === "downloading" ? "⏳ " + t("nanoDownloading") : "☁️ " + t("nanoNo");
  nano.onclick = ds === "downloadable" ? async () => {
    try { await downloadDeviceModel(p => { nano.textContent = `⏳ ${Math.round(p * 100)}%`; }); } catch (e) { console.error(e); }
    renderStatus();
  } : null;
  const net = $("#net");
  net.className = "pill " + (navigator.onLine ? "ok" : "off");
  net.textContent = (navigator.onLine ? "● " + t("online") : "○ " + t("offline"));
  const kb = state.bytesToCloud;
  $("#privacy").textContent = `🔒 ${t("sent")}: ${kb < 1024 ? kb + " B" : (kb / 1024).toFixed(1) + " KB"}`;
  $("#announce").hidden = !state.announcement;
  $("#announce").textContent = state.announcement;
  $("#setup").hidden = state.configured;
  $("#setup").textContent = t("notConfigured");
}

// ---------- Squad + robot chat ----------
let robot = ROBOTS[0];
let countries = new Set(JSON.parse(localStorage.getItem("bnan.countries") || '["SA"]'));
const history = []; // on-device is single-turn → pack a short recent history into each prompt
const rname = r => r[lang].name;

function addMsg(role, html) {
  const m = el("div", { class: `msg ${role}` });
  if (role === "bot") m.append(el("div", { class: "avatar", html: robotSVG(robot.id) }));
  const col = el("div", { class: "col" }, el("div", { class: "bubble", html }));
  m.append(col);
  $("#chat").append(m); m.scrollIntoView({ behavior: "smooth", block: "end" });
  return col;
}

function renderSquad() {
  const v = $("#view"); v.innerHTML = "";
  v.append(
    el("section", { class: "hero" },
      el("h2", { class: "hero-title", html: t("squadTitle") }),
      el("p", { class: "muted" }, t("squadSub"))),
    el("div", { class: "squad" }, ROBOTS.map((r, i) => el("button", {
      class: "bot-card", style: `--c:${r.color};--a:${r.accent};--d:${i * 0.12}s`,
      onclick: () => { robot = r; history.length = 0; renderChat(); } },
      el("div", { class: "bot-stage", html: robotSVG(r.id) }),
      el("div", { class: "bot-name" }, rname(r)),
      el("div", { class: "bot-role" }, r[lang].role),
      el("div", { class: "bot-hello" }, r[lang].hello),
      r.sensitive ? el("span", { class: "chip dev" }, "🔒 " + t("privateBot")) : el("span", { class: "chip cloudish" }, "⚡ " + t("hybridBot")),
      el("span", { class: "talk" }, t("talk") + " →")))),
    el("div", { class: "flags-row" }, el("span", { class: "muted" }, t("filesFrom")), COUNTRIES.map(c => el("span", { class: "flag-pill" }, `${c.flag} ${c[lang]}`))));
}

function renderChat() {
  const v = $("#view"); v.innerHTML = "";
  v.style.setProperty("--c", robot.color); v.style.setProperty("--a", robot.accent);
  const chips = el("div", { class: "countries" }, el("span", { class: "muted small" }, "📚 " + t("files") + ":"),
    COUNTRIES.map(c => {
      const b = el("button", { class: "cchip" + (countries.has(c.id) ? " on" : ""), title: c.en, onclick: () => {
        countries.has(c.id) ? countries.delete(c.id) : countries.add(c.id);
        if (!countries.size) countries.add("SA");
        localStorage.setItem("bnan.countries", JSON.stringify([...countries]));
        chips.querySelectorAll(".cchip").forEach((x, i) => x.classList.toggle("on", countries.has(COUNTRIES[i].id)));
      } }, `${c.flag} ${c[lang]}`);
      return b;
    }),
    el("button", { class: "cchip all", onclick: () => { COUNTRIES.forEach(c => countries.add(c.id)); localStorage.setItem("bnan.countries", JSON.stringify([...countries])); chips.querySelectorAll(".cchip").forEach(x => x.classList.add("on")); } }, t("all5")));
  v.append(
    el("div", { class: "chat-head" },
      el("button", { class: "link", onclick: renderSquad }, t("back")),
      el("div", { class: "head-bot", html: robotSVG(robot.id) }),
      el("div", {}, el("h2", {}, rname(robot)), el("p", { class: "muted small" }, robot[lang].role)),
      el("div", { class: "switch" }, ROBOTS.filter(r => r.id !== robot.id).map(r =>
        el("button", { class: "mini", title: rname(r), html: robotSVG(r.id), onclick: () => { robot = r; history.length = 0; renderChat(); } })))),
    robot.sensitive ? el("div", { class: "banner warn small" }, robot.domain === "medical" ? t("discMed") : t("discLaw")) : "",
    el("div", { class: "controls" },
      el("label", {}, t("level") + " ",
        el("select", { onchange: e => { prefs.level = e.target.value; localStorage.setItem("bnan.level", prefs.level); } },
          ["beginner", "intermediate", "advanced"].map(k => { const o = el("option", { value: k }, t(k)); if (k === prefs.level) o.selected = true; return o; }))),
      toggle("research", t("research")), toggle("deep", t("deep")), toggle("saver", t("saver"))),
    chips,
    libraryPanel(),
    el("div", { id: "chat" }),
    el("div", { class: "suggest" },
      robot.sugg[lang].map(s => el("button", { class: "sugg", onclick: () => sendQuestion(s) }, s)),
      el("button", { class: "sugg compare", onclick: () => {
        const topic = $(".composer input").value.trim() || robot.sugg[lang][0];
        sendQuestion((lang === "ar" ? "قارن بين الدول المختارة في: " : "Compare the selected countries on: ") + topic, { compare: true });
      } }, "🌍 " + t("compare"))),
    el("form", { class: "composer", onsubmit: e => { e.preventDefault(); const i = e.target.q; sendQuestion(i.value); i.value = ""; } },
      el("input", { name: "q", placeholder: t("placeholder").replace("{bot}", rname(robot)), autocomplete: "off" }),
      el("button", { class: "primary", type: "submit" }, t("send"))));
  addMsg("bot", md(`**${rname(robot)}** · ${robot[lang].role}\n\n${robot[lang].hello}\n\n${t("filesHint")}`));
}


function libraryPanel() {
  const list = el("div", { class: "lib-list" });
  const status = el("span", { class: "muted small" });
  const input = el("input", { type: "file", multiple: "", accept: ".pdf,.ipynb,.txt,.md,.csv,.json,.html", hidden: "", onchange: async e => {
    for (const f of e.target.files) {
      status.textContent = `⏳ ${f.name}…`;
      try { const n = await addFile(robot.id, f, st => status.textContent = `⏳ ${f.name}: ${st}`); status.textContent = `✅ ${f.name} (${n})`; }
      catch (err) { console.error(err); status.textContent = `⚠️ ${f.name}: ${err.message}`; }
    }
    e.target.value = ""; refresh();
  } });
  async function refresh() {
    const files = await listFiles(robot.id).catch(() => []);
    count.textContent = files.length ? ` (${files.length})` : "";
    list.innerHTML = "";
    if (!files.length) list.append(el("span", { class: "muted small" }, t("libEmpty")));
    files.forEach(f => list.append(el("span", { class: "file-pill" }, `📄 ${f.file} · ${f.chunks}`,
      el("button", { class: "x", title: t("remove"), onclick: async () => { await removeFile(robot.id, f.file); refresh(); } }, "×"))));
  }
  const count = el("span");
  const body = el("div", { class: "lib-body" }, el("p", { class: "muted small" }, t("libHint")), list,
    el("div", { class: "row" }, el("button", { onclick: () => input.click() }, t("addFiles")), status), input);
  const det = el("details", { class: "library" }, el("summary", {}, t("libTitle"), count), body);
  refresh();
  return det;
}

async function sendQuestion(q, { compare = false } = {}) {
  q = q.trim(); if (!q) return;
  const userCol = addMsg("user", esc(q));
  const ql = qLang(q);
  const passages = await search(robot.id, q).catch(() => []);
  // Answers built from the learner's own files are private → generated on device only.
  const r = passages.length
    ? { model: "private", engine: "device", why: "Answer grounded in your saved files → local RAG, 100% on device" }
    : route("tutor", q, { ...prefs, lang: ql, sensitive: robot.sensitive });
  // Research mode: like a research assistant, ground answers in official government sources and peer-reviewed papers.
  const research = prefs.research && navigator.onLine && !prefs.saver && !passages.length && r.model !== "private"; // never for private/personal or file-based questions
  if (research) Object.assign(r, { model: "fresh", engine: "cloud", why: "Research mode → Gemini + Google Search over official & scientific sources" });
  const col = addMsg("bot", `<span class="typing"><i></i><i></i><i></i></span>`);
  const bubble = col.querySelector(".bubble");
  const named = mentionedCountries(q);
  const ids = named.length ? named : [...countries]; // countries named in the question win
  const related = policyHits(q, ids).filter(h => h.domain !== robot.domain);
  const recent = history.slice(-4).map(h => `${h.role}: ${h.text.slice(0, 300)}`).join("\n");
  const prompt = `Persona: ${robot.persona}
Learner level: ${levelText()}. Reply in ${ql === "ar" ? "Arabic" : "English"} (the language the learner wrote in).
Knowledge files (${robot.domain}) for: ${ids.join(", ")}
${knowledgeBlock(robot.domain, ids)}
${related.length ? "Related knowledge files from other Bnan robots:\n" + related.map(h => `  - [${h.id}] ${h.p.name} (${h.p.year}, ${h.p.body}): ${h.p.note} Source: ${h.p.url}`).join("\n") + "\n" : ""}${passages.length ? "Learner's own files (retrieved on device). Answer from these first and mention the file name you used:\n" + passages.map(p => `[${p.file}] ${p.text}`).join("\n---\n") + "\n" : ""}${research ? "RESEARCH MODE: search the web and base your answer ONLY on (1) official government sources of the selected countries (e.g. .gov.sa, .gov, .gov.cn, .go.jp, .gov.ru, regulators and ministries) and (2) peer-reviewed research or recognised scientific sources (journals, arXiv, PubMed, IEEE, WHO). Name each source inline, include years, and say clearly when sources disagree or are missing.\n" : ""}${compare ? "Task: compare these countries side by side (use a short bullet list per country, then 2-3 key differences and similarities).\n" : ""}${recent ? "Recent conversation:\n" + recent + "\n" : ""}GROUNDING RULES (strict): For any fact about a specific country's law, regulation, regulator, standard, date or number, use ONLY the knowledge files above${passages.length ? ", the learner's files" : ""}${research ? " and the web search results" : ""}, and name the source in brackets after the claim, e.g. [PDPL 2021]. If these sources do not contain the answer, say clearly that it is not in your sources and give the official link instead of guessing. Never invent laws, article numbers, dates, penalties or statistics. General concepts may be explained from general knowledge.
Learner: ${q}`;
  try {
    const res = await ask(r, prompt, txt => { bubble.innerHTML = md(txt); });
    bubble.innerHTML = md(res.text);
    col.append(badge(res.source, r.why, res.ms));
    if (passages.length) col.append(el("div", { class: "sources" }, el("b", {}, "📎 " + t("fromFiles") + ": "), [...new Set(passages.map(p => p.file))].map(f => el("span", { class: "file-pill" }, f))));
    const chunks = res.grounding?.groundingChunks?.filter(c => c.web?.uri) || [];
    if (chunks.length) col.append(el("div", { class: "sources" }, el("b", {}, t("sources") + ": "),
      chunks.slice(0, 5).map(c => el("a", { href: c.web.uri, target: "_blank", rel: "noopener" }, c.web.title || c.web.domain || "link"))));
    const sep = res.grounding?.searchEntryPoint?.renderedContent;
    if (sep) { const host = el("div", { class: "sep" }); host.attachShadow({ mode: "open" }).innerHTML = sep; col.append(host); }
    history.push({ role: "learner", text: q }, { role: rname(robot), text: res.text });
  } catch (e) {
    console.error(e);
    bubble.innerHTML = passages.length
      ? md(`${t("filesFallback")}\n\n` + passages.map(p => `**📄 ${p.file}**\n> ${p.text.slice(0, 450)}…`).join("\n\n"))
      : md(fallbackFor(q, ids));
    col.append(el("div", { class: "meta" }, el("span", { class: "chip off" }, "📴 " + t("offlineKnow"))));
  }
  renderStatus();
}

// ---------- grounded retrieval over the policy files (works with no AI engine at all) ----------
const COUNTRY_HINTS = { SA: /سعود|المملكة|saudi|ksa/i, US: /أمريك|امريك|الولايات المتحدة|america|united states|\busa?\b/i,
  CN: /الصين|صيني|china|chinese|prc/i, JP: /اليابان|ياباني|japan/i, RU: /روسيا|روسي|russia/i };
const mentionedCountries = q => COUNTRIES.map(c => c.id).filter(id => COUNTRY_HINTS[id].test(q));
// Arabic → English term bridge so Arabic questions can match the (English) policy cards.
const AR_EN = [[/بيانات/, "data"], [/شخصي/, "personal"], [/خصوص/, "privacy"], [/حماي/, "protection"], [/ذكاء/, "ai"],
  [/اصطناع/, "ai"], [/سيبران|أمن|امن/, "cybersecurity security"], [/سحاب/, "cloud"], [/دستور|أساسي|اساسي/, "constitution basic"],
  [/مدني|معاملات|عقود|عقد/, "civil contracts transactions"], [/أحوال|احوال|زواج|طلاق|حضان|ميراث/, "personal status marriage divorce custody inheritance"],
  [/أخلاق|اخلاق/, "ethics"], [/استراتيج/, "strategy"], [/كهرب/, "electrical grid"], [/جهد|فولت/, "voltage"], [/تردد|هرتز/, "hz"],
  [/دواء|أدوية|ادوية|غذاء/, "drugs food"], [/صح|طب|مستشف/, "health medical"], [/أجهزة طبية|اجهزة طبية/, "devices"],
  [/توليدي/, "generative"], [/محتوى/, "content"], [/بنية تحتية|حرج/, "critical infrastructure"], [/إنترنت|انترنت/, "internet"]];
const STOP_Q = new Set("how what why when where which who does do did is are was the a an of to in on for and or between differ difference different compare law laws rules regulation regulations about tell me explain".split(" "));
function policyHits(q, ids, k = 6) {
  const isCountry = w => Object.values(COUNTRY_HINTS).some(re => re.test(w)) || ["arabia", "states", "united", "kingdom"].includes(w);
  const qt = new Set([...q.toLowerCase().split(/[^\p{L}\p{N}]+/u), ...AR_EN.filter(([re]) => re.test(q)).flatMap(([, en]) => en.split(" "))]
    .filter(w => w.length > 1 && !STOP_Q.has(w) && !isCountry(w)));
  const hits = [];
  for (const [domain, byCountry] of Object.entries(POLICIES)) for (const id of ids) for (const p of byCountry[id] || []) {
    const words = `${p.name} ${p.body} ${p.note}`.toLowerCase().split(/[^\p{L}\p{N}]+/u);
    let score = 0; for (const w of qt) if (words.some(x => x === w || (w.length > 3 && x.startsWith(w)))) score++;
    if (score) hits.push({ id, domain, p, score: score + (domain === robot.domain ? 0.5 : 0) });
  }
  const seen = new Set();
  return hits.sort((a, b) => b.score - a.score).filter(h => !seen.has(h.p.name + h.id) && seen.add(h.p.name + h.id)).slice(0, k);
}

function fallbackFor(q, ids) {
  let hits = policyHits(q, ids);
  if (!hits.length) hits = ids.flatMap(id => (POLICIES[robot.domain]?.[id] || []).slice(0, 2).map(p => ({ id, p })));
  const byC = ids.map(id => { const h = hits.filter(x => x.id === id), top = h[0]?.score || 0;
    return [id, h.filter(x => !x.score || x.score >= top * 0.6)]; }).filter(([, h]) => h.length); // keep only the closest matches per country
  const cards = byC.map(([id, h]) => { const c = COUNTRIES.find(x => x.id === id);
    return `**${c.flag} ${c[lang]}**\n` + h.map(({ p }) => `- **${p.name}** (${p.year}, ${p.body}): ${p.note} — [${t("official")}](${p.url})`).join("\n"); }).join("\n\n");
  return `${t("noEngine")}\n\n${cards}\n\n*${t("verify")}*`;
}

function toggle(key, label) {
  const i = el("input", { type: "checkbox", onchange: e => { prefs[key] = e.target.checked; } });
  i.checked = prefs[key];
  return el("label", { class: "toggle" }, i, el("span", {}, label));
}

// ---------- Learn (curriculum) ----------
function renderLearn() {
  const v = $("#view"); v.innerHTML = "";
  const done = new Set(store.get().done || []);
  v.append(...TRACKS.map(tr => el("section", { class: "track" },
    el("h3", {}, lang === "ar" ? tr.ar : tr.en),
    el("div", { class: "grid" }, tr.lessons.map(l => el("button", { class: "card" + (done.has(l.id) ? " done" : ""), onclick: () => openLesson(l) },
      el("span", { class: "ttl" }, lang === "ar" ? l.ar : l.en),
      el("span", { class: "sub" }, done.has(l.id) ? t("done") : t("startLesson") + " →")))))));
}
async function openLesson(l) {
  const v = $("#view"); v.innerHTML = "";
  const title = lang === "ar" ? l.ar : l.en;
  const body = el("div", { class: "lesson-body", html: `<span class="typing"><i></i><i></i><i></i></span>` });
  const metaHost = el("div");
  v.append(el("button", { class: "link", onclick: renderLearn }, t("back")),
    el("h2", {}, title),
    el("ul", { class: "keys" }, l.keyPoints.map(p => el("li", {}, p))),
    body, metaHost,
    el("div", { class: "row" },
      el("button", { class: "primary", onclick: () => { store.update(s => { if (!s.done.includes(l.id)) s.done.push(l.id); }); renderLearn(); } }, t("markDone")),
      el("button", { onclick: () => renderQuiz(l) }, t("quizMe"))));
  const prompt = `Teach a short lesson titled "${l.en}" to ${levelText()}. Reply in ${langText()}.
Cover these key points: ${l.keyPoints.join("; ")}.
Structure: 1) intuition in one line, 2) explanation with bullet points, 3) a real-life analogy, 4) a tiny example, 5) one "Check yourself" question. Keep it under 350 words.`;
  const r = route("tutor", l.en, { ...prefs, lang });
  try {
    const res = await ask(r, prompt, txt => { body.innerHTML = md(txt); });
    body.innerHTML = md(res.text); metaHost.append(badge(res.source, r.why, res.ms));
  } catch (e) { console.error(e); body.innerHTML = md(t("offlineFallback") + "\n" + l.keyPoints.map(p => "- " + p).join("\n")); }
  renderStatus();
}

// ---------- Quiz ----------
function renderQuiz(preset) {
  const v = $("#view"); v.innerHTML = "";
  const sel = el("select", {}, el("option", { value: "" }, t("topicPick")), allLessons().map(l => el("option", { value: l.id }, lang === "ar" ? l.ar : l.en)));
  const free = el("input", { placeholder: t("topicFree") });
  if (preset) sel.value = preset.id;
  const out = el("div", { class: "quiz" });
  v.append(el("div", { class: "controls" }, sel, free, el("button", { class: "primary", onclick: () => makeQuiz(sel.value, free.value, out) }, t("genQuiz"))), out);
  if (preset) makeQuiz(preset.id, "", out);
}
async function makeQuiz(lessonId, freeTopic, out) {
  const l = allLessons().find(x => x.id === lessonId);
  const topic = freeTopic.trim() || l?.en || "Artificial Intelligence basics";
  out.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
  const prompt = `Create exactly 3 multiple-choice questions to test ${levelText()} on: "${topic}".${l ? " Focus on: " + l.keyPoints.join("; ") + "." : ""}
Write them in ${langText()}. Each question has 4 options; "answer" is the 0-based index of the correct option; "why" explains the correct answer in one sentence. Return JSON only.`;
  // Quizzes reveal what you don't know → private by default (device-first); cloud only as fallback when not in data-saver.
  const r = route("quiz", topic, { ...prefs, lang });
  try {
    const { json, source, ms } = await askJSON(r, prompt);
    const qs = (json.questions || []).slice(0, 3);
    out.innerHTML = "";
    const picks = qs.map(() => null);
    qs.forEach((q, qi) => out.append(el("div", { class: "q" }, el("p", { class: "qt" }, `${qi + 1}. ${q.q}`),
      el("div", { class: "opts" }, q.options.map((o, oi) => el("button", { class: "opt", onclick: e => {
        picks[qi] = oi; e.target.parentElement.querySelectorAll(".opt").forEach(b => b.classList.remove("sel")); e.target.classList.add("sel");
      } }, o))))));
    out.append(badge(source, r.why, ms), el("button", { class: "primary", onclick: () => grade(qs, picks, out, topic, lessonId) }, t("checkAns")));
  } catch (e) {
    console.error(e);
    out.innerHTML = md(t("offlineFallback") + "\n" + (l?.keyPoints || []).map(p => "- " + p).join("\n"));
  }
  renderStatus();
}
function grade(qs, picks, out, topic, lessonId) {
  let score = 0;
  out.querySelectorAll(".q").forEach((node, qi) => {
    const q = qs[qi], ok = picks[qi] === q.answer; if (ok) score++;
    node.querySelectorAll(".opt").forEach((b, oi) => { b.disabled = true; if (oi === q.answer) b.classList.add("right"); else if (oi === picks[qi]) b.classList.add("wrong"); });
    node.append(el("p", { class: "expl" }, (ok ? "✅ " : "❌ ") + q.why));
  });
  store.update(s => {
    s.quizzes.push({ topic, lessonId, score, total: qs.length, at: Date.now() });
    if (score < qs.length) s.weak[topic] = (s.weak[topic] || 0) + (qs.length - score);
    else if (s.weak[topic]) delete s.weak[topic];
  });
  out.append(el("p", { class: "score" }, `${t("score")}: ${score}/${qs.length}`));
  out.querySelector("button.primary:last-of-type")?.remove();
}

// ---------- Progress (private coach) ----------
function renderProgress() {
  const v = $("#view"); v.innerHTML = "";
  const s = { done: [], quizzes: [], weak: {}, ...store.get() };
  const avg = s.quizzes.length ? Math.round(100 * s.quizzes.reduce((a, q) => a + q.score / q.total, 0) / s.quizzes.length) : 0;
  const weak = Object.entries(s.weak).sort((a, b) => b[1] - a[1]);
  const plan = el("div", { class: "lesson-body" });
  v.append(
    el("div", { class: "stats" },
      stat(s.done.length + "/" + allLessons().length, t("completed")), stat(s.quizzes.length, t("quizzes")), stat(avg + "%", t("avg"))),
    el("h3", {}, "🔒 " + t("weak")),
    weak.length ? el("ul", { class: "keys" }, weak.map(([k, n]) => el("li", {}, `${k} — ${n}×`))) : el("p", { class: "muted" }, t("emptyWeak")),
    el("button", { class: "primary", onclick: async () => {
      plan.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
      const prompt = `You are a private study coach. Learner level: ${levelText()}. Reply in ${langText()}.
Completed lessons: ${s.done.join(", ") || "none"}. Weak topics with mistake counts: ${weak.map(([k, n]) => `${k} (${n})`).join(", ") || "none yet"}.
Write an encouraging 5-day micro study plan (15 minutes/day) that targets the weak topics first, then suggests the next lessons. Use bullet points.`;
      const r = route("private", "", { ...prefs, lang });
      try { const res = await ask(r, prompt, x => { plan.innerHTML = md(x); }); plan.innerHTML = md(res.text); plan.append(badge(res.source, r.why, res.ms)); }
      catch (e) { console.error(e); plan.innerHTML = md(t("offlineFallback") + "\n" + weak.map(([k]) => "- " + k).join("\n")); }
      renderStatus();
    } }, t("coach")),
    el("p", { class: "muted small" }, t("coachNote")),
    plan,
    el("button", { class: "link danger", onclick: () => { localStorage.removeItem("bnan.learner"); renderProgress(); } }, t("reset")));
}
const stat = (n, label) => el("div", { class: "stat" }, el("b", {}, String(n)), el("span", {}, label));

// ---------- Shell ----------
const VIEWS = { squad: renderSquad, learn: renderLearn, quiz: () => renderQuiz(), progress: renderProgress };
let current = "squad";
function renderShell() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#tagline").textContent = t("tagline");
  $("#langBtn").textContent = lang === "ar" ? "English" : "العربية";
  $("#tabs").innerHTML = "";
  for (const k of Object.keys(VIEWS))
    $("#tabs").append(el("button", { class: "tab" + (k === current ? " active" : ""), onclick: () => { current = k; renderShell(); } }, t(k)));
  VIEWS[current](); renderStatus();
}
$("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("bnan.lang", lang); renderShell(); };
addEventListener("online", renderStatus); addEventListener("offline", renderStatus);

renderShell();
initAI().then(renderStatus).catch(e => { console.error(e); renderStatus(); });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
