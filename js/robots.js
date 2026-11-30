// The Bnan robot squad: personas + hand-drawn SVG characters.
export const ROBOTS = [
  {
    id: "bnan", domain: "ai", color: "#7c5cff", accent: "#22d3ee", sensitive: false,
    en: { name: "Prof. Bnan", role: "AI Mentor", hello: "I teach Artificial Intelligence, from your first neuron to AI agents." },
    ar: { name: "بروف بنان", role: "معلّم الذكاء الاصطناعي", hello: "أعلّمك الذكاء الاصطناعي من أول خلية عصبية إلى الوكلاء الأذكياء." },
    persona: "You are Prof. Bnan, the squad's AI mentor. You teach Artificial Intelligence, machine learning and AI policy.",
    sugg: { en: ["Explain neural networks like I'm 12", "How does Saudi Arabia's AI ethics compare to the US NIST framework?", "What are the latest AI model releases this month?"],
            ar: ["اشرح لي الشبكات العصبية كأني طالب متوسط", "قارن مبادئ أخلاقيات الذكاء الاصطناعي في السعودية بإطار NIST الأمريكي", "وش أحدث نماذج الذكاء الاصطناعي اللي نزلت هذا الشهر؟"] },
  },
  {
    id: "engineer", domain: "engineering", color: "#f59e0b", accent: "#fde047", sensitive: false,
    en: { name: "Eng. Bnan", role: "Electrical Engineer", hello: "Circuits, power grids, solar energy, motors and wiring codes. I make electricity make sense." },
    ar: { name: "م. بنان", role: "مهندس الكهرباء", hello: "الدوائر، شبكات الكهرباء، الطاقة الشمسية، المحركات وأكواد التمديدات. أخلّي الكهرباء مفهومة." },
    persona: "You are Eng. Bnan, the squad's electrical engineer robot. You explain electrical and electronics engineering: circuits, power systems and grids, renewable energy, motors, electrical safety and wiring codes and standards. Always stress electrical safety and recommend a licensed electrician for real installations.",
    sugg: { en: ["Explain voltage, current and resistance with a water analogy", "Why does Japan use both 50 Hz and 60 Hz?", "Compare electrical codes in Saudi Arabia, the US and Japan"],
            ar: ["اشرح لي الجهد والتيار والمقاومة بتشبيه الماء", "ليش اليابان تستخدم ترددين 50 و60 هرتز؟", "قارن أكواد الكهرباء بين السعودية وأمريكا واليابان"] },
  },
  {
    id: "tech", domain: "tech", color: "#3b82f6", accent: "#93c5fd", sensitive: false,
    en: { name: "Tech Bnan", role: "Tech & Cybersecurity", hello: "Software, cloud, networks and cybersecurity. From your first line of code to defending a network." },
    ar: { name: "تِك بنان", role: "التقنية والأمن السيبراني", hello: "البرمجة، السحابة، الشبكات والأمن السيبراني. من أول سطر كود إلى حماية الشبكات." },
    persona: "You are Tech Bnan, the squad's technology robot. You explain software development, cloud computing, networks, data and cybersecurity, plus national cybersecurity and digital regulations. Teach defensive security only.",
    sugg: { en: ["What happens when I type a URL in my browser?", "Explain phishing and how to protect myself", "Compare cybersecurity frameworks in Saudi Arabia and the US"],
            ar: ["وش يصير لما أكتب رابط في المتصفح؟", "اشرح لي التصيّد الاحتيالي وكيف أحمي نفسي", "قارن أطر الأمن السيبراني بين السعودية وأمريكا"] },
  },
  {
    id: "lawyer", domain: "legal", color: "#e11d48", accent: "#fda4af", sensitive: true,
    en: { name: "Adv. Bnan", role: "Legal Robot", hello: "I explain laws and legal concepts across five legal systems. Your personal cases stay on your device." },
    ar: { name: "أ. بنان", role: "الروبوت القانوني", hello: "أشرح الأنظمة والمفاهيم القانونية في خمسة أنظمة قانونية. قضاياك الشخصية تبقى على جهازك." },
    persona: "You are Adv. Bnan, the squad's legal robot dressed as a lawyer. You explain laws, rights and legal concepts for education. Always add: this is general information, not legal advice; consult a licensed lawyer for your case.",
    sugg: { en: ["How do personal data laws differ in Saudi Arabia, China and Russia?", "What is the difference between civil law and common law?", "My employer hasn't paid my salary for 2 months, what are my general rights?"],
            ar: ["كيف تختلف قوانين حماية البيانات الشخصية بين السعودية والصين وروسيا؟", "وش الفرق بين القانون المدني والقانون العام (Common law)؟", "صاحب العمل ما دفع راتبي شهرين، وش حقوقي بشكل عام؟"] },
  },
  {
    id: "doctor", domain: "medical", color: "#10b981", accent: "#a7f3d0", sensitive: true,
    en: { name: "Dr. Bnan", role: "Medical Robot", hello: "I explain health and medicine in plain words. Your symptoms never leave your device." },
    ar: { name: "د. بنان", role: "الروبوت الطبي", hello: "أشرح الصحة والطب بكلمات بسيطة. أعراضك ما تطلع من جهازك أبدًا." },
    persona: "You are Dr. Bnan, the squad's medical robot dressed as a doctor. You explain health, anatomy, diseases and medical regulation for education. Never diagnose or prescribe. Always add: this is not medical advice; see a doctor; in an emergency call local emergency services (Saudi Arabia: 997 or 911).",
    sugg: { en: ["How do vaccines train the immune system?", "How are AI medical devices regulated by SFDA vs the FDA?", "I've had a headache and fever for 3 days, what could it mean?"],
            ar: ["كيف تدرّب اللقاحات جهاز المناعة؟", "كيف تنظّم هيئة الغذاء والدواء السعودية الأجهزة الطبية الذكية مقارنة بـ FDA؟", "عندي صداع وحرارة من ٣ أيام، وش ممكن يكون السبب؟"] },
  },
];

const eyes = (accent) => `
  <g class="eyes">
    <rect x="72" y="62" width="18" height="14" rx="7" fill="${accent}"/>
    <rect x="110" y="62" width="18" height="14" rx="7" fill="${accent}"/>
  </g>`;

const base = (r, outfit, hat = "", hand = "") => `
<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" class="robot-svg" role="img" aria-label="${r.en.name}">
  <defs>
    <linearGradient id="m-${r.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf7"/><stop offset="1" stop-color="#aab4cc"/></linearGradient>
    <radialGradient id="g-${r.id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${r.accent}" stop-opacity=".9"/><stop offset="1" stop-color="${r.color}" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="100" cy="240" rx="55" ry="7" fill="#000" opacity=".35" class="shadow"/>
  <g class="bot">
    <circle cx="100" cy="120" r="95" fill="url(#g-${r.id})" opacity=".25"/>
    <!-- antenna -->
    <line x1="100" y1="22" x2="100" y2="38" stroke="#aab4cc" stroke-width="4"/>
    <circle cx="100" cy="18" r="7" fill="${r.accent}" class="antenna"/>
    <!-- head -->
    <rect x="52" y="36" width="96" height="70" rx="26" fill="url(#m-${r.id})" stroke="#8792ad" stroke-width="2"/>
    <rect x="62" y="50" width="76" height="40" rx="18" fill="#0f1730"/>
    ${eyes(r.accent)}
    <path d="M88 82 Q100 90 112 82" stroke="${r.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="44" y="60" width="10" height="22" rx="5" fill="${r.color}"/><rect x="146" y="60" width="10" height="22" rx="5" fill="${r.color}"/>
    ${hat}
    <!-- neck + body -->
    <rect x="88" y="104" width="24" height="12" rx="4" fill="#8792ad"/>
    <rect x="58" y="114" width="84" height="92" rx="24" fill="url(#m-${r.id})" stroke="#8792ad" stroke-width="2"/>
    <!-- arms -->
    <rect x="34" y="124" width="22" height="60" rx="11" fill="url(#m-${r.id})" stroke="#8792ad" stroke-width="2" class="arm-l"/>
    <rect x="144" y="124" width="22" height="60" rx="11" fill="url(#m-${r.id})" stroke="#8792ad" stroke-width="2" class="arm-r"/>
    ${outfit}
    ${hand}
    <!-- legs -->
    <rect x="72" y="204" width="20" height="28" rx="8" fill="#8792ad"/><rect x="108" y="204" width="20" height="28" rx="8" fill="#8792ad"/>
  </g>
</svg>`;

export function robotSVG(id) {
  const r = ROBOTS.find(x => x.id === id);
  if (id === "bnan") return base(r, `
    <circle cx="100" cy="155" r="20" fill="#0f1730"/>
    <circle cx="100" cy="155" r="12" fill="${r.accent}" class="core"/>
    <g stroke="${r.color}" stroke-width="2" opacity=".9"><line x1="100" y1="155" x2="74" y2="134"/><line x1="100" y1="155" x2="126" y2="134"/><line x1="100" y1="155" x2="80" y2="188"/><line x1="100" y1="155" x2="120" y2="188"/></g>
    <g fill="${r.color}"><circle cx="74" cy="134" r="4"/><circle cx="126" cy="134" r="4"/><circle cx="80" cy="188" r="4"/><circle cx="120" cy="188" r="4"/></g>`);
  if (id === "engineer") return base(r, `
    <path d="M58 140 h84 v50 q0 16 -16 16 h-52 q-16 0 -16 -16z" fill="#f97316" opacity=".95"/>
    <rect x="58" y="160" width="84" height="7" fill="#fde047"/><rect x="58" y="178" width="84" height="7" fill="#fde047"/>
    <rect x="96" y="118" width="8" height="88" fill="#ea580c"/>
    <path d="M104 126 l-14 24 h10 l-6 20 l16 -26 h-10 l6 -18z" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>`,
    `<path d="M46 52 Q100 0 154 52 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><rect x="40" y="48" width="120" height="10" rx="5" fill="#eab308"/><rect x="95" y="20" width="10" height="30" rx="4" fill="#fde047"/>`,
    `<g transform="translate(166 158)"><g class="tool"><rect x="-13" y="-22" width="26" height="40" rx="5" fill="#facc15" stroke="#a16207" stroke-width="2"/><rect x="-9" y="-18" width="18" height="11" rx="2" fill="#0f1730"/><text x="0" y="-9.5" font-size="7" text-anchor="middle" fill="#86efac" font-family="monospace">230V</text><circle cx="0" cy="6" r="6" fill="#1f2937"/><line x1="0" y1="6" x2="3" y2="2" stroke="#fde047" stroke-width="1.5"/></g></g>`);
  if (id === "tech") return base(r, `
    <path d="M56 120 h88 q4 0 4 4 v82 h-96 v-82 q0 -4 4 -4z" fill="#1e3a8a"/>
    <path d="M74 120 q26 26 52 0" fill="none" stroke="#3b82f6" stroke-width="5"/>
    <line x1="88" y1="128" x2="86" y2="150" stroke="#93c5fd" stroke-width="2"/><line x1="112" y1="128" x2="114" y2="150" stroke="#93c5fd" stroke-width="2"/>
    <text x="100" y="182" font-size="15" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-weight="700">&lt;/&gt;</text>
    <rect x="66" y="190" width="68" height="6" rx="3" fill="#3b82f6"/>`,
    `<path d="M48 70 q0 -42 52 -42 q52 0 52 42" fill="none" stroke="#1e293b" stroke-width="6"/><rect x="40" y="58" width="16" height="28" rx="6" fill="#3b82f6"/><rect x="144" y="58" width="16" height="28" rx="6" fill="#3b82f6"/><path d="M48 84 q4 18 26 18" fill="none" stroke="#1e293b" stroke-width="3"/><circle cx="76" cy="102" r="4" fill="#93c5fd"/>`,
    `<g transform="translate(150 168)"><g class="tool"><rect x="-6" y="-14" width="40" height="26" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="-3" y="-11" width="34" height="18" rx="2" fill="#0f1730"/><path d="M2 -6 l5 3 l-5 3 M10 0 h8" stroke="#86efac" stroke-width="1.5" fill="none"/><rect x="-10" y="12" width="48" height="4" rx="2" fill="#94a3b8"/></g></g>`);
  if (id === "lawyer") return base(r, `
    <path d="M54 118 h92 l8 92 h-108z" fill="#111827"/>
    <path d="M100 118 l-22 0 l22 40z M100 118 l22 0 l-22 40z" fill="#1f2937"/>
    <path d="M92 118 h16 v26 l-8 6 l-8 -6z" fill="#f8fafc"/><line x1="100" y1="120" x2="100" y2="148" stroke="#cbd5e1" stroke-width="1.5"/>
    <rect x="54" y="196" width="100" height="6" fill="#e11d48" opacity=".8"/>`,
    `<path d="M50 50 q50 -38 100 0 v10 q-50 -16 -100 0z" fill="#f1f5f9" opacity=".95"/><g fill="#e2e8f0"><circle cx="54" cy="66" r="6"/><circle cx="54" cy="80" r="6"/><circle cx="146" cy="66" r="6"/><circle cx="146" cy="80" r="6"/></g>`,
    `<g transform="translate(166 150)"><g class="tool"><line x1="0" y1="-26" x2="0" y2="22" stroke="#fbbf24" stroke-width="3"/><line x1="-22" y1="-20" x2="22" y2="-20" stroke="#fbbf24" stroke-width="3"/><path d="M-30 0 l8 -20 l8 20z M14 0 l8 -20 l8 20z" fill="none" stroke="#fbbf24" stroke-width="2"/><path d="M-30 0 q8 8 16 0z M14 0 q8 8 16 0z" fill="#fbbf24"/></g></g>`);
  if (id === "doctor") return base(r, `
    <path d="M54 116 h92 l4 96 h-100z" fill="#f8fafc" stroke="#cbd5e1"/>
    <path d="M100 116 l-20 0 l20 44z M100 116 l20 0 l-20 44z" fill="#e2e8f0"/>
    <path d="M80 118 q-8 40 10 54 q10 8 20 0 q18 -14 10 -54" fill="none" stroke="#334155" stroke-width="3"/>
    <circle cx="100" cy="176" r="7" fill="#64748b" stroke="#334155" stroke-width="2"/>
    <rect x="118" y="134" width="18" height="18" rx="3" fill="#fff" stroke="#ef4444"/><path d="M127 137 v12 M121 143 h12" stroke="#ef4444" stroke-width="3"/>`,
    `<rect x="56" y="30" width="88" height="8" rx="4" fill="#94a3b8"/><circle cx="100" cy="34" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/><circle cx="100" cy="34" r="4" fill="#a7f3d0"/>`);
  return "";
}
