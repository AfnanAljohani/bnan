# Bnan · بنان — Learn AI from AI, anywhere

**A squad of expert AI robots that teach anyone the world's knowledge: AI, electrical engineering, technology, law and medicine.** Each robot is grounded in policy files from five leading tech nations (🇸🇦 Saudi Arabia, 🇺🇸 US, 🇨🇳 China, 🇯🇵 Japan, 🇷🇺 Russia). They run on-device with Gemini Nano when they can (private, free, offline) and use Gemini in the cloud when that helps. Built with **Firebase AI Logic**.

| 🤖 Prof. Bnan | ⚡ Eng. Bnan | 💻 Tech Bnan | ⚖️ Adv. Bnan | 🩺 Dr. Bnan |
|---|---|---|---|---|
| AI mentor | Electrical engineer (hard hat + multimeter) | Tech & cybersecurity (headset + laptop) | Legal robot (lawyer's robe + scales) | Medical robot (doctor's coat + stethoscope) |

> *Bnan* (بنان) means "fingertips" in Arabic: knowledge at your fingertips.

🔗 **Live demo:** https://afnanaljohani.github.io/bnan/  ·  🎥 **Video:** _add YouTube link_  ·  #BuildHybridAI 2026 (Web)

---

## The problem

AI literacy is becoming as basic as reading, but the best AI tutors today:

- **need a stable internet connection.** About 2.6 billion people are still offline, and many students rely on capped mobile data.
- **cost money for every question,** because every token goes to a paid cloud API.
- **send your learning data to a server:** your questions, your mistakes, what you don't know.

So the students who most need to learn AI are the ones these tools serve worst.

## The solution

Bnan is a full learning product (tutor chat, a structured curriculum, adaptive quizzes and a private study coach). Its core is a **privacy- and context-aware hybrid router**. Each request goes to the engine that suits it best, and the app shows the learner *which engine answered and why*.

| Request | Engine | Firebase AI Logic mode | Why |
|---|---|---|---|
| Question answered from **your saved files** | 📱 local RAG + Gemini Nano | `ONLY_ON_DEVICE` | Your documents stay on your device |
| **🔬 Research mode** | ☁️ Gemini + Google Search | `ONLY_IN_CLOUD` + `googleSearch` | Official and peer-reviewed sources with citations |
| **Personal medical or legal situation** ("I have a fever…", "my employer didn't pay me…") asked to Dr. Bnan or Adv. Bnan | 📱 on-device only | `ONLY_ON_DEVICE` | Health and legal details are among the most sensitive data there is, so they **never leave the device** |
| Explain a concept / lesson (English) | 📱 Gemini Nano on-device | `PREFER_ON_DEVICE` | Instant, free, private; cloud fallback if Nano isn't available |
| Your weak spots → personal study plan | 📱 on-device only | `ONLY_ON_DEVICE` | Your learning history **never leaves the browser** |
| Quizzes | 📱 on-device first, JSON-constrained | `PREFER_ON_DEVICE` + `responseConstraint` | What you get wrong is personal |
| "What are the latest AI releases this month?" | ☁️ Gemini + **Google Search grounding** | `ONLY_IN_CLOUD` + `googleSearch` tool | A small local model can't know today's news, so we're honest about it and show sources |
| "Deep dive" toggle | ☁️ Gemini | `PREFER_IN_CLOUD` | Longer, richer lessons on request |
| Arabic request (Nano doesn't support Arabic yet) | ☁️ Gemini | `PREFER_IN_CLOUD` | Language-aware routing: English stays local, Arabic gets full quality |
| Offline / **Data saver** / remote kill-switch | 📱 on-device only | `ONLY_ON_DEVICE` | Zero network use |

A live **"🔒 Sent to cloud: N bytes"** counter in the header shows exactly how much learner text has left the device.

## Features

- **📎 On-device knowledge library (local RAG):** each robot has its own library. Drop in PDFs, notebooks (.ipynb), .txt, .md or .csv files. They're parsed (pdf.js), chunked and indexed with **BM25 in the browser**, and stored in **IndexedDB on the device**. The top passages are fed to Gemini Nano (`ONLY_ON_DEVICE`), so a robot answers from *your* files with no internet, and the files never leave the device. With no model at all, the retrieved passages themselves are shown.
- **🔬 Research mode:** like a research assistant. Cloud Gemini with Google Search grounding, told to rely only on official government sources of the selected countries and on peer-reviewed or recognised scientific sources, with inline citations and a sources list. It is never used for personal or file-based questions.

- **Robot Squad:** five animated SVG robot characters, each with a persona, theme and domain. Switch robots mid-conversation.
- **5-nation policy files:** each robot's answers are grounded in short knowledge cards (laws, frameworks, regulators and standards) for Saudi Arabia, the US, China, Japan and Russia. Toggle countries or press **🌍 Compare countries** for a side-by-side comparison. When no model is available at all, the cards are shown directly.
- **Safety by design:** medical and legal disclaimers, Saudi emergency numbers (997 / 911), no diagnosis or legal advice, and an instruction never to invent laws or article numbers.

- **Ask Bnan:** a Socratic tutor that adapts to *Beginner / Intermediate / Advanced*. It explains with an intuition, steps, an everyday analogy, and a "check yourself" question. Responses stream in.
- **Learn:** a 13-lesson AI curriculum (Foundations → Deep Learning → Generative AI → Responsible AI) with lessons generated for your level.
- **Quiz:** structured-output MCQs (JSON schema on-device via the Prompt API's `responseConstraint`, and `responseJsonSchema` in the cloud), graded instantly with explanations.
- **My Progress (private):** completed lessons, scores and weak spots, stored only in `localStorage`. An on-device coach writes a 5-day micro study plan from them.
- **Works offline:** a service worker caches the app shell and the Firebase SDK. With Gemini Nano downloaded, the whole tutor runs with no internet. Even with no model at all, curated key points are shown.
- **Bilingual UI** (English / العربية) with full RTL support.
- **One-click Nano download** with a progress bar (`initializeDeviceModel`).

## How Firebase is used

| Product | Use |
|---|---|
| **Firebase AI Logic** (`firebase/ai`) | `getGenerativeModel` with `HybridParams` and four inference modes; streaming (`generateContentStream`); `inferenceSource` on every response to show where it ran; on-device `initialPrompts`, `expectedInputs/Outputs`, `responseConstraint`; cloud `systemInstruction`, `responseJsonSchema`, `googleSearch` grounding with Search entry point and sources |
| **App Check** | reCAPTCHA v3 provider (required by AI Logic); debug tokens for local testing |
| **Remote Config** | `cloud_model` (swap Gemini models without redeploying), `force_on_device` (e.g. a school with very limited bandwidth can pin every client to on-device), `announcement` banner |

All AI code lives in [`js/ai.js`](js/ai.js); the router is the `route()` function.

## Run it

1. Create a Firebase project → **AI Logic** → *Get started* → **Gemini Developer API**.
2. Add a **Web app** and paste its config into [`js/config.js`](js/config.js).
3. **App Check** → register the web app with **reCAPTCHA v3** → paste the site key into `js/config.js`. For localhost, open the console, copy the printed debug token and add it under *App Check → Manage debug tokens*.
4. (Optional) **Remote Config** → add `cloud_model` (string), `force_on_device` (boolean), `announcement` (string) → Publish.
5. Serve the folder over HTTP (for example `npx serve .` or GitHub Pages) and open it in **Chrome desktop 139+**.

### Enabling Gemini Nano in Chrome (desktop)

If the header shows *Nano not available*, open `chrome://flags`, enable **Prompt API for Gemini Nano** and **Enables optimization guide on device**, then restart Chrome. Click **⬇ Download Nano** in Bnan's header (about 4 GB disk, one-time). You can check the model status at `chrome://on-device-internals`.

No build step is needed: plain ES modules plus the Firebase JS SDK v13.4 from the gstatic CDN.

## Project structure

```
index.html            app shell
styles.css            UI (dark, bilingual, RTL-ready)
js/config.js          Firebase + App Check config (public identifiers only)
js/ai.js              Firebase AI Logic hybrid layer + router
js/app.js             UI: tutor, curriculum, quizzes, private progress
js/curriculum.js      13-lesson AI curriculum
js/robots.js          robot squad personas + SVG characters
js/policies.js        5-country policy knowledge files per domain
js/library.js         on-device RAG: IndexedDB store, pdf.js/ipynb parsing, chunking, BM25 search
sw.js                 offline cache (app shell + SDK)
```

## Impact

Bnan is built for students in places with weak or expensive connectivity, schools that can't pay per-token API costs, and anyone who wants to learn AI without being profiled. Every English concept explanation served on-device costs **$0** and works on a plane, in a village, or in a classroom with no Wi-Fi. The cloud is used only when it is the honest choice.

## Built during the hackathon

Everything in this repository (the hybrid router, UI, curriculum, quiz engine, offline support and Firebase integration) was built during the #BuildHybridAI 2026 submission period.

## Author

**Afnan Aljohani** is an AI & Data Science engineer from Saudi Arabia and the founder of the Bnan AI community.
[LinkedIn](https://www.linkedin.com/in/afnan-fahad-aljohani-0b5a70315/) · [GitHub](https://github.com/AfnanAljohani)

## License

[Apache-2.0](LICENSE)
