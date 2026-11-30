# Bnan · بنان

**A family of five AI tutor robots that teach anyone about AI, electrical engineering, technology, law and medicine. They run on your own device with Gemini Nano when they can and use Gemini in the cloud when that is the better choice.**

Every answer shows which engine produced it (⚡ on-device or ☁️ cloud) and why. A counter in the header shows how many bytes of your text have left the device. Personal health and legal questions never do.

**[Open Bnan](https://afnanaljohani.github.io/bnan/)** · Chrome desktop · no sign-in · works offline · built with **Firebase AI Logic** for [#BuildHybridAI 2026](https://firebasehybridaihackathon.devpost.com/)

> **بنان** عائلة من خمسة روبوتات تعليمية: بروف بنان للذكاء الاصطناعي، وم. بنان لهندسة الكهرباء، وتِك بنان للتقنية والأمن السيبراني، وأ. بنان للقانون، ود. بنان للطب. كل روبوت عنده ملفات سياسات لخمس دول (السعودية، أمريكا، الصين، اليابان، روسيا)، ومكتبة ملفات محفوظة على جهازك. يشتغل على جهازك بـ Gemini Nano بخصوصية وبدون إنترنت، ويستخدم السحابة فقط لما تكون هي الخيار الأفضل، ويوضح لك دائمًا أي محرك جاوب وليش. الأسئلة الطبية والقانونية الشخصية ما تطلع من جهازك أبدًا.

*Bnan (بنان) means "fingertips" in Arabic: knowledge at your fingertips.*

---

## What it looks like

**The family.** Five animated SVG robots, each with its own field, outfit and colour. The badge under each one tells you how it runs: hybrid, or 🔒 personal questions kept on the device.

![The Bnan family](assets/squad-en.jpg)

**بالعربي.** One button switches the whole interface to Arabic, right-to-left included. Each answer comes back in the language you typed the question in, whatever the interface language.

![Arabic interface](assets/squad-ar-full.jpg)

**A robot at work.** Adv. Bnan, the legal robot. Pick which countries' policy files it should use, or press 🌍 *Compare countries*. Toggles at the top switch on Research mode, Deep dive or Data saver. The disclaimer line is part of the robot: general information, never legal advice.

![Adv. Bnan](assets/robot-legal.jpg)

**Your own files, offline.** Each robot has a 📎 library. Drop in PDFs, notebooks, `.txt`, `.md` or `.csv` files. They are chunked and indexed in your browser and stored in IndexedDB on your device. The robot answers from them with Gemini Nano, offline, and names the file it used. Here Prof. Bnan answers "What is chunking in a RAG pipeline?" from a course notebook.

![Local RAG library](assets/s5_library%201.png)

**No guessing.** When no AI engine is reachable, Bnan doesn't make things up. It retrieves the closest official sources from its policy files for the countries named in the question, with links to the official sites.

![Grounded answer with no AI engine](assets/grounded-answer.jpg)

**Learn.** A 13-lesson AI curriculum, from "What is AI, really?" to transformers, RAG, agents and responsible AI. Lessons are generated for your level, with key points that still show when you are offline.

![Curriculum](assets/learn.jpg)

---

## The hybrid router

Every request goes through `route()` in [`js/ai.js`](js/ai.js), which picks one of Firebase AI Logic's four inference modes and returns the reason shown to the learner.

```mermaid
flowchart LR
    Q[Question] --> R{route}
    R -->|personal medical / legal| D1[ONLY_ON_DEVICE]
    R -->|answer is in your files| D1
    R -->|study plan / weak spots| D1
    R -->|offline · data saver · kill-switch| D1
    R -->|concept · lesson · quiz| D2[PREFER_ON_DEVICE]
    R -->|latest news · research mode| C1[ONLY_IN_CLOUD + Google Search]
    R -->|deep dive · Arabic| C2[PREFER_IN_CLOUD]
    D1 --> N[Gemini Nano in Chrome]
    D2 --> N
    D2 -. fallback .-> G[Gemini in the cloud]
    C1 --> G
    C2 --> G
```

| Request | Engine | Mode | Why |
|---|---|---|---|
| Personal health or legal situation ("I have a fever…", "my employer didn't pay me…") to Dr. or Adv. Bnan | 📱 Gemini Nano | `ONLY_ON_DEVICE` | Health and legal details are among the most sensitive data there is |
| Question answered from **your saved files** | 📱 local RAG + Nano | `ONLY_ON_DEVICE` | Your documents stay on your device |
| Your weak spots → private study plan | 📱 Nano | `ONLY_ON_DEVICE` | Your learning history never leaves the browser |
| Explain a concept, a lesson | 📱 Nano | `PREFER_ON_DEVICE` | Instant, free, private; cloud fallback if Nano isn't available |
| Quizzes | 📱 Nano, JSON schema | `PREFER_ON_DEVICE` + `responseConstraint` | What you get wrong is personal |
| "What are the latest AI releases this month?" | ☁️ Gemini + Google Search | `ONLY_IN_CLOUD` + `googleSearch` | A small local model can't know today's news; sources are shown |
| 🔬 Research mode | ☁️ Gemini + Google Search | `ONLY_IN_CLOUD` | Official government sources and peer-reviewed research, cited |
| Deep dive | ☁️ Gemini | `PREFER_IN_CLOUD` | Longer, richer lessons on request |
| Arabic question | ☁️ Gemini | `PREFER_IN_CLOUD` | Gemini Nano doesn't support Arabic yet, so English stays local and Arabic gets full quality |
| Offline, Data saver, or Remote Config `force_on_device` | 📱 Nano | `ONLY_ON_DEVICE` | Zero network use |

### Keeping answers honest

- **Grounding rules in every prompt.** Any fact about a country's law, regulator, standard, date or number must come from the policy files, your own files or (in Research mode) the search results, with the source named in brackets, for example `[PDPL 2021]`. If the sources don't cover it, the robot says so and gives the official link.
- **The countries you name win.** Ask about Saudi Arabia, China and Russia and those three countries' files are used, plus related cards from the other robots (a data-protection question to the legal robot also gets the tech robot's cybersecurity cards).
- **No model, no guessing.** With no AI engine at all, Bnan retrieves the closest official sources instead of improvising.
- **Safety lines.** Medical and legal answers are general education with a disclaimer. Saudi emergency numbers (997 / 911) are shown on the medical robot.

---

## The five robots

| | Robot | Field | Policy files include |
|---|---|---|---|
| 🤖 | **Prof. Bnan** | Artificial intelligence | SDAIA AI Ethics Principles, NIST AI RMF, China's generative-AI measures, Japan's AI Promotion Act, Russia's AI strategy |
| ⚡ | **Eng. Bnan** | Electrical engineering | Saudi Building Code SBC 401, NEC (NFPA 70), GB standards, Japan's 50/60 Hz split and PSE mark |
| 💻 | **Tech Bnan** | Technology & cybersecurity | NCA Essential Cybersecurity Controls, NIST CSF 2.0, China's Cybersecurity and Data Security laws, Russia's 187-FZ |
| ⚖️ | **Adv. Bnan** | Law | Basic Law of Governance, Civil Transactions Law, PIPL, APPI, Russia's 152-FZ on personal data |
| 🩺 | **Dr. Bnan** | Medicine | SFDA, FDA, HIPAA, NMPA, PMD Act, Russia's 323-FZ |

Policy cards are short summaries for learning, each with a link to the official source. All five robots also have the 📎 library, Research mode and the compare button.

---

## How Firebase is used

| Product | Use |
|---|---|
| **Firebase AI Logic** | `getGenerativeModel` with `HybridParams` and all four `InferenceMode`s; streaming (`generateContentStream`); `inferenceSource` on every response drives the ⚡/☁️ badge; on-device `initialPrompts`, `expectedInputs/Outputs`, `responseConstraint`; cloud `systemInstruction`, `responseJsonSchema`, `googleSearch` grounding with the Search entry point and sources; `initializeDeviceModel()` for a one-click Nano download |
| **App Check** | Fraud Defense (reCAPTCHA Enterprise) provider, required by AI Logic; debug token on localhost |
| **Remote Config** | `cloud_model` (swap Gemini models without redeploying), `force_on_device` (pin every client to the device, for example in a school with weak bandwidth), `announcement` banner |

No other AI provider is used.

---

## Run it

1. Create a Firebase project → **AI Logic** → *Get started* → **Gemini Developer API**.
2. Add a **Web app** and paste its config into [`js/config.js`](js/config.js).
3. **App Check** → register the web app with **Fraud Defense (reCAPTCHA Enterprise)** → paste the site key into `js/config.js`. For localhost, copy the debug token printed in the console into *App Check → Manage debug tokens*.
4. (Optional) **Remote Config** → `cloud_model` (string), `force_on_device` (boolean), `announcement` (string) → Publish.
5. Serve the folder over HTTP and open it in **Chrome desktop 139+**:

```bash
git clone https://github.com/AfnanAljohani/bnan.git
cd bnan
python3 -m http.server 8000
# open http://localhost:8000
```

**Gemini Nano in Chrome.** If the header says *Nano not available*, enable `chrome://flags/#prompt-api-for-gemini-nano` and `#optimization-guide-on-device-model`, restart Chrome, then click **⬇ Download Nano** in the header (one-time download). Model status: `chrome://on-device-internals`. Without Nano, Bnan falls back to Gemini in the cloud.

There is no build step: plain ES modules plus the Firebase JS SDK v13.4 from the gstatic CDN. A service worker caches the app shell and the SDK, so Bnan opens with no internet.

```
bnan/
├── index.html          # app shell
├── styles.css          # dark, bilingual, RTL-ready UI
├── js/
│   ├── config.js       # Firebase + App Check config (public identifiers only)
│   ├── ai.js           # Firebase AI Logic hybrid layer + route()
│   ├── app.js          # UI, grounding rules, offline retrieval
│   ├── robots.js       # the five personas + SVG characters
│   ├── policies.js     # 5-country policy cards per field
│   ├── library.js      # local RAG: IndexedDB, pdf.js / ipynb parsing, chunking, BM25
│   └── curriculum.js   # 13-lesson AI curriculum
├── sw.js               # offline cache
├── assets/             # screenshots
└── LICENSE             # Apache-2.0
```

---

## Why it matters

Bnan is built for students on weak or expensive connections, schools that can't pay per-token API costs, and anyone who wants to learn without being profiled. An English concept explained on the device costs nothing and works on a plane, in a village, or in a classroom with no Wi-Fi. The cloud is used only when it is the honest choice.

## Next

- Android version with Gemini Nano through Firebase AI Logic
- Arabic on the device as soon as Nano supports it
- Teacher mode: opt-in, aggregated, anonymous class progress with Firestore
- Voice explanations for younger learners

---

Everything here was built during the #BuildHybridAI 2026 submission period. Licensed under [Apache-2.0](LICENSE).

Design & build by **Afnan Aljohani**, AI & Data Science Engineer and founder of the Bnan AI community · [LinkedIn](https://www.linkedin.com/in/afnan-fahad-aljohani-0b5a70315/) · [GitHub](https://github.com/AfnanAljohani)
