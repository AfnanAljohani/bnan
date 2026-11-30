# Devpost submission kit: Bnan · بنان

## Project name
Bnan · بنان: Learn AI from AI, anywhere

## Elevator pitch (Devpost "tagline", ≤200 chars)
5 AI robots (AI, electrical, tech, law, medicine) grounded in 5 nations' policies. Gemini Nano on-device for private, free, offline learning; cloud only when needed.

## Platform
Web (Chrome)

## Built with (tags)
firebase-ai-logic, gemini-nano, gemini, chrome-prompt-api, firebase-app-check, firebase-remote-config, javascript, html, css, pwa, service-worker, google-search-grounding

## About the project (paste into "Project Story")

### Inspiration
I run Bnan AI, a community that helps people in Saudi Arabia learn artificial intelligence. Many learners asked me the same thing: *"Is there a tutor I can use without paying for every question, without needing perfect internet, and without my mistakes being stored on someone's server?"* AI literacy shouldn't depend on your bandwidth or your budget. So I built a tutor that runs on the learner's own device.

### What it does
Bnan is a **robot squad**: 🤖 Prof. Bnan (AI), ⚡ Eng. Bnan (electrical engineering, in a hard hat), 💻 Tech Bnan (technology & cybersecurity), ⚖️ Adv. Bnan (law, in a lawyer's robe) and 🩺 Dr. Bnan (medicine, in a doctor's coat). Each robot is grounded in policy files from Saudi Arabia, the US, China, Japan and Russia, and can compare the five countries side by side. **Personal medical and legal questions are detected and pinned to Gemini Nano on the device (`ONLY_ON_DEVICE`)**, so your symptoms and legal situation never leave your browser.

Each robot also has an **on-device knowledge library (local RAG)**: drop in PDFs or notebooks, which are chunked and indexed with BM25 in IndexedDB, and Gemini Nano answers from them **offline**, citing the file. A **🔬 Research mode** grounds answers in official government sources and peer-reviewed research through Gemini with Google Search.

The AI robot also has a full learning product:
- **Ask Bnan:** a tutor that adapts to beginner, intermediate or advanced learners. It explains with an intuition, steps, an analogy and a "check yourself" question.
- **Learn:** a 13-lesson curriculum, from "What is AI?" to transformers, RAG, agents and responsible AI.
- **Quiz:** structured multiple-choice quizzes with instant grading and explanations.
- **My Progress:** weak spots and scores stored only on the device, plus an on-device coach that writes a personal 5-day study plan.

What sets it apart is a **privacy- and context-aware hybrid router**. Each request goes to the engine that fits it, and the learner sees which one answered and why:
- Concept explanations and lessons → **Gemini Nano on-device** (`PREFER_ON_DEVICE`): instant, free, private.
- Your weak spots and study plan → **on-device only** (`ONLY_ON_DEVICE`): your learning history never leaves the browser.
- "What's new in AI this month?" → **Gemini in the cloud with Google Search grounding** (`ONLY_IN_CLOUD`), with sources. A small local model can't know today's news, and Bnan says so instead of guessing.
- Deep-dive mode and Arabic requests (Nano doesn't support Arabic yet) → cloud (`PREFER_IN_CLOUD`).
- Offline, Data-saver, or a **Remote Config kill-switch** → everything pinned on-device.

A live **"🔒 Sent to cloud: N bytes"** counter shows exactly how much text has left the device.

### How I built it
- **Firebase AI Logic** web SDK (v13.4) with `HybridParams`: four inference modes, streaming, and `inferenceSource` on every response to drive the UI badges.
- On-device: Chrome Prompt API through AI Logic, with `initialPrompts` for the tutor persona, `expectedInputs/Outputs` language detection, `responseConstraint` (JSON schema) for quizzes, and `initializeDeviceModel()` for a one-click Nano download with progress.
- Cloud: Gemini with `systemInstruction`, `responseJsonSchema`, and the `googleSearch` tool with the Search entry point rendered as required.
- **App Check** (Fraud Defense / reCAPTCHA Enterprise), required for AI Logic.
- **Remote Config:** switch the cloud model, force on-device mode for low-bandwidth deployments, and broadcast announcements without redeploying.
- A service worker caches the app shell and SDK, so Bnan opens with no internet.
- Plain ES modules, no build step, hosted on GitHub Pages.

### Challenges
- **Language support:** Gemini Nano in Chrome currently supports en/es/ja/de/fr, not Arabic, and Chrome throws on unsupported language codes. I added language detection and language-aware routing, so English runs locally and Arabic gets full quality from the cloud. The app is open about this trade-off.
- **Single-turn on-device inference:** I pack a short window of recent conversation into each prompt to keep the tutor feeling conversational.
- **Structured output on a small model:** JSON-schema constraints on both engines, plus defensive parsing.

### Accomplishments
- Hybrid inference used as a **product decision on every request** (privacy, freshness, language, connectivity), not just as a fallback.
- A tutor that keeps working with Wi-Fi off.
- Learner analytics that are useful and still never leave the device.

### What I learned
Small on-device models are excellent at explaining stable concepts, and that covers most of what a learner asks. Cloud models earn their cost when you need fresh facts, depth or a broader set of languages. Showing users *why* an engine was chosen builds trust.

### What's next
- Android version with Gemini Nano via Firebase AI Logic, for mobile-first learners.
- Arabic on-device as soon as Nano supports it.
- Teacher mode: a class dashboard with opt-in, aggregated, anonymous progress via Firestore.
- Voice explanations for younger learners.

## Testing instructions (paste into Devpost)
1. Open the live demo in **Chrome desktop 139+**: https://afnanaljohani.github.io/bnan/
2. If the header says *Nano not available*, enable `chrome://flags/#prompt-api-for-gemini-nano` and `#optimization-guide-on-device-model`, restart Chrome, then click **⬇ Download Nano**. Without Nano the app still works through cloud fallback.
3. Try: "Explain neural networks like I'm 12" (⚡ on-device badge) → "What are the latest AI model releases this month?" (☁️ cloud + sources) → turn on **Data saver** or go offline and ask again (stays on-device) → take a quiz → **My Progress → Get my private study plan** (on-device only).
4. App Check uses Fraud Defense (reCAPTCHA Enterprise); no login needed.

---

# 🎥 Video script (≤ 3:00, English): record screen + voice

**0:00–0:20 | Hook**
"2.6 billion people are offline, and AI tutors cost money for every question and send your mistakes to a server. Meet **Bnan**: an AI tutor that teaches anyone about AI, running on your own device with Gemini Nano, built with Firebase AI Logic."

**0:15–0:20 | Squad**
Show the Robot Squad home page with the five animated robots. "Meet the Bnan family: Prof., Eng., Tech, Adv. and Dr. Bnan, each grounded in policies from Saudi Arabia, the US, China, Japan and Russia."

**Privacy moment (put it right after the on-device tutor):** open **Dr. Bnan** and ask *"I've had a headache and fever for 3 days, what could it mean?"*. Show the badge: "Personal health situation detected → kept 100% on your device." Then press **🌍 Compare countries** in **Adv. Bnan** with all 5 flags on.

**Local RAG moment:** open Prof. Bnan → 📎 Library → add a PDF → turn Wi-Fi off → ask a question about it. The answer cites the file, with the ⚡ On-device badge.

**0:20–0:55 | On-device tutor**
Ask: *"Explain neural networks like I'm 12."* Point at the **⚡ On-device · Gemini Nano** badge and the reason text. "That answer was generated locally: instant, free and private. Look at the header: **Sent to cloud: 0 bytes**."

**0:55–1:25 | Smart routing to the cloud**
Ask: *"What are the latest AI model releases this month?"* Show the **☁️ Cloud** badge and the sources. "A small local model can't know today's news, so Bnan's router sends this to Gemini in the cloud with Google Search grounding, and it tells you why."

**1:25–1:50 | Offline**
Turn off Wi-Fi (show the "Offline" pill). Ask another concept question. "No internet, and Bnan still teaches. It's a PWA with Gemini Nano on the device."

**1:50–2:25 | Learn + Quiz + Private coach**
Open a lesson → **Quiz me** → answer, show grading. Open **My Progress** → **Get my private study plan**. "Your weak spots are personal, so this request is pinned to **ONLY_ON_DEVICE**. Your learning history never leaves this browser."

**2:25–2:45 | Under the hood**
Show `js/ai.js` with the `route()` function and the four InferenceModes. Mention App Check, Remote Config (`force_on_device` kill-switch, `cloud_model`), and Arabic language-aware routing (switch the UI to العربية).

**2:45–3:00 | Close**
"Bnan: AI literacy for everyone, regardless of bandwidth, budget or privacy. Built with Firebase AI Logic hybrid inference."
