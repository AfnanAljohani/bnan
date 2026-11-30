// Knowledge files: well-known national frameworks, laws, standards and regulators
// for the five countries, per domain. These short cards ground the robots' answers.
// They are summaries for learning, so always verify details at the official source.
export const COUNTRIES = [
  { id: "SA", flag: "🇸🇦", en: "Saudi Arabia", ar: "السعودية" },
  { id: "US", flag: "🇺🇸", en: "United States", ar: "أمريكا" },
  { id: "CN", flag: "🇨🇳", en: "China", ar: "الصين" },
  { id: "JP", flag: "🇯🇵", en: "Japan", ar: "اليابان" },
  { id: "RU", flag: "🇷🇺", en: "Russia", ar: "روسيا" },
];

export const POLICIES = {
  ai: {
    SA: [
      { name: "National Strategy for Data & AI (NSDAI)", year: 2020, body: "SDAIA", note: "National plan to make Saudi Arabia a global leader in data and AI as part of Vision 2030.", url: "https://sdaia.gov.sa" },
      { name: "AI Ethics Principles", year: 2023, body: "SDAIA", note: "Principles for responsible AI: fairness, privacy & security, humanity, social & environmental benefit, reliability & safety, transparency & explainability, accountability.", url: "https://sdaia.gov.sa" },
      { name: "Personal Data Protection Law (PDPL)", year: 2021, body: "SDAIA", note: "Governs collection and processing of personal data; enforced from September 2023.", url: "https://sdaia.gov.sa" },
    ],
    US: [
      { name: "NIST AI Risk Management Framework (AI RMF 1.0)", year: 2023, body: "NIST", note: "Voluntary framework built around four functions: Govern, Map, Measure, Manage.", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { name: "America's AI Action Plan", year: 2025, body: "White House", note: "Federal plan focused on accelerating AI innovation, building AI infrastructure and international AI leadership.", url: "https://www.whitehouse.gov" },
    ],
    CN: [
      { name: "Interim Measures for the Management of Generative AI Services", year: 2023, body: "CAC and other ministries", note: "Rules for public-facing generative AI services: content requirements, training-data legality, security assessments.", url: "https://www.cac.gov.cn" },
      { name: "Measures for Labeling AI-Generated Content", year: 2025, body: "CAC", note: "Requires explicit and implicit labels on AI-generated text, images, audio and video.", url: "https://www.cac.gov.cn" },
    ],
    JP: [
      { name: "AI Promotion Act", year: 2025, body: "Government of Japan", note: "Japan's first AI-specific law; innovation-first approach that creates a national AI strategy headquarters.", url: "https://www.cao.go.jp" },
      { name: "AI Guidelines for Business", year: 2024, body: "METI & MIC", note: "Non-binding guidance for AI developers, providers and users based on 'agile governance'.", url: "https://www.meti.go.jp" },
    ],
    RU: [
      { name: "National Strategy for AI Development to 2030", year: 2019, body: "Presidential Decree No. 490 (updated 2024)", note: "Sets national goals for AI research, talent, data infrastructure and adoption.", url: "http://pravo.gov.ru" },
      { name: "AI Code of Ethics", year: 2021, body: "AI Alliance Russia", note: "Voluntary ethical code signed by major Russian tech companies.", url: "https://ethics.a-ai.ru" },
    ],
  },
  engineering: {
    SA: [
      { name: "Saudi Building Code – Electrical Requirements (SBC 401)", year: 2018, body: "Saudi Building Code National Committee", note: "Mandatory electrical installation requirements for buildings in the Kingdom.", url: "https://sbc.gov.sa" },
      { name: "National grid: 60 Hz, moving to 230/400 V", year: "—", body: "Saudi Electricity Company / regulator", note: "Saudi Arabia runs its grid at 60 Hz and adopted 230/400 V as the national low-voltage standard.", url: "https://www.se.com.sa" },
      { name: "Engineering practice & SCE accreditation", year: 2021, body: "Saudi Council of Engineers", note: "Engineers must be professionally accredited by the SCE to practise.", url: "https://www.saudieng.sa" },
    ],
    US: [
      { name: "National Electrical Code (NEC, NFPA 70)", year: 1897, body: "NFPA (adopted by states)", note: "The benchmark for safe electrical wiring in the US, updated every 3 years.", url: "https://www.nfpa.org" },
      { name: "Grid: 120/240 V split-phase, 60 Hz", year: "—", body: "Utilities / FERC / NERC", note: "Homes get 120 V and 240 V split-phase at 60 Hz; NERC sets grid reliability standards.", url: "https://www.nerc.com" },
      { name: "IEEE standards", year: 1963, body: "IEEE", note: "Global standards body for electrical and electronics engineering (e.g. IEEE 802 networking).", url: "https://standards.ieee.org" },
    ],
    CN: [
      { name: "GB electrical standards (e.g. GB 50054)", year: 1990, body: "SAMR / SAC", note: "Mandatory national standards for low-voltage distribution design and products.", url: "https://www.sac.gov.cn" },
      { name: "Grid: 220/380 V, 50 Hz; UHV transmission", year: 2009, body: "State Grid Corporation of China", note: "China operates the world's largest ultra-high-voltage (UHV) transmission network.", url: "https://www.sgcc.com.cn" },
    ],
    JP: [
      { name: "Electrical Appliances and Materials Safety Act (PSE mark)", year: 1961, body: "METI", note: "Electrical products sold in Japan must carry the PSE mark.", url: "https://www.meti.go.jp" },
      { name: "Grid: 100 V, 50 Hz (east) / 60 Hz (west)", year: 1895, body: "Utilities / OCCTO", note: "A historic split: eastern Japan uses 50 Hz and western Japan 60 Hz, linked by frequency-converter stations.", url: "https://www.occto.or.jp" },
    ],
    RU: [
      { name: "PUE: Rules for Electrical Installations", year: "7th ed.", body: "Ministry of Energy", note: "Core rulebook for designing and building electrical installations.", url: "https://minenergo.gov.ru" },
      { name: "GOST standards; grid 230/400 V, 50 Hz", year: "—", body: "Rosstandart", note: "National technical standards; Russia's grid operates at 50 Hz.", url: "https://www.rst.gov.ru" },
    ],
  },
  tech: {
    SA: [
      { name: "Essential Cybersecurity Controls (ECC)", year: 2018, body: "National Cybersecurity Authority (NCA)", note: "Minimum cybersecurity controls for government and critical national organisations.", url: "https://nca.gov.sa" },
      { name: "Cloud Computing Regulatory Framework", year: 2018, body: "Communications, Space & Technology Commission (CST)", note: "Rules for cloud service providers and customers in the Kingdom.", url: "https://www.cst.gov.sa" },
      { name: "Personal Data Protection Law (PDPL)", year: 2021, body: "SDAIA", note: "Governs processing of personal data; enforced from September 2023.", url: "https://sdaia.gov.sa" },
    ],
    US: [
      { name: "NIST Cybersecurity Framework 2.0", year: 2024, body: "NIST", note: "Six functions: Govern, Identify, Protect, Detect, Respond, Recover.", url: "https://www.nist.gov/cyberframework" },
      { name: "CISA", year: 2018, body: "Cybersecurity and Infrastructure Security Agency", note: "Federal agency defending critical infrastructure; publishes the Known Exploited Vulnerabilities catalog.", url: "https://www.cisa.gov" },
    ],
    CN: [
      { name: "Cybersecurity Law", year: 2017, body: "NPC / CAC", note: "Network security obligations, critical information infrastructure and data localisation.", url: "https://www.cac.gov.cn" },
      { name: "Data Security Law", year: 2021, body: "NPC", note: "Classifies data by importance and regulates data handling and export.", url: "http://www.npc.gov.cn" },
    ],
    JP: [
      { name: "Basic Act on Cybersecurity", year: 2014, body: "NISC", note: "Framework for national cybersecurity strategy and coordination.", url: "https://www.nisc.go.jp" },
      { name: "Digital Agency", year: 2021, body: "Government of Japan", note: "Leads the digital transformation of government services.", url: "https://www.digital.go.jp" },
    ],
    RU: [
      { name: "Federal Law 187-FZ on Critical Information Infrastructure", year: 2017, body: "FSTEC / FSB", note: "Security requirements for critical information infrastructure.", url: "http://pravo.gov.ru" },
      { name: "'Sovereign Internet' amendments", year: 2019, body: "Roskomnadzor", note: "Rules for routing and controlling internet traffic within Russia.", url: "http://pravo.gov.ru" },
    ],
  },
  legal: {
    SA: [
      { name: "Basic Law of Governance", year: 1992, body: "Royal Order A/90", note: "Foundational constitutional law; the Quran and Sunnah are the constitution.", url: "https://laws.boe.gov.sa" },
      { name: "Civil Transactions Law", year: 2023, body: "Royal Decree M/191", note: "First codified civil law: contracts, obligations, liability; in force from December 2023.", url: "https://laws.boe.gov.sa" },
      { name: "Personal Status Law", year: 2022, body: "Royal Decree M/73", note: "Codifies marriage, divorce, custody and inheritance rules.", url: "https://laws.boe.gov.sa" },
    ],
    US: [
      { name: "U.S. Constitution & Bill of Rights", year: 1789, body: "Federal", note: "Supreme law; federal system where states have their own laws and courts; common-law tradition.", url: "https://www.archives.gov" },
      { name: "HIPAA & sectoral privacy laws", year: 1996, body: "Federal + states (e.g. CCPA)", note: "No single federal privacy law; protection is sector-based plus state laws.", url: "https://www.hhs.gov/hipaa" },
    ],
    CN: [
      { name: "Civil Code of the PRC", year: 2021, body: "NPC", note: "First comprehensive civil code: property, contracts, personality rights, marriage, torts.", url: "http://www.npc.gov.cn" },
      { name: "Personal Information Protection Law (PIPL)", year: 2021, body: "NPC", note: "Comprehensive personal data law with strict cross-border transfer rules.", url: "http://www.npc.gov.cn" },
    ],
    JP: [
      { name: "Constitution of Japan", year: 1947, body: "Diet", note: "Post-war constitution; civil-law system influenced by German and French law.", url: "https://elaws.e-gov.go.jp" },
      { name: "Act on the Protection of Personal Information (APPI)", year: 2003, body: "PPC", note: "Japan's main data protection law, amended in 2020/2022.", url: "https://www.ppc.go.jp" },
    ],
    RU: [
      { name: "Constitution of the Russian Federation", year: 1993, body: "Amended 2020", note: "Supreme law; civil-law system with codified codes.", url: "http://pravo.gov.ru" },
      { name: "Federal Law No. 152-FZ on Personal Data", year: 2006, body: "Roskomnadzor", note: "Personal data law including data-localisation requirements.", url: "http://pravo.gov.ru" },
    ],
  },
  medical: {
    SA: [
      { name: "Saudi Food & Drug Authority (SFDA)", year: 2003, body: "SFDA", note: "Regulates medicines, medical devices (including AI-based devices) and food safety.", url: "https://www.sfda.gov.sa" },
      { name: "Ministry of Health services & Seha Virtual Hospital", year: 2022, body: "MOH", note: "National health services; virtual hospital links specialists to hospitals remotely. Emergency: 997 / 911.", url: "https://www.moh.gov.sa" },
    ],
    US: [
      { name: "FDA (drugs & medical devices, incl. AI/ML-enabled devices)", year: 1906, body: "FDA", note: "Approves drugs and clears medical devices; publishes a list of AI-enabled devices.", url: "https://www.fda.gov" },
      { name: "HIPAA Privacy Rule", year: 1996, body: "HHS", note: "Protects identifiable health information held by providers and insurers.", url: "https://www.hhs.gov/hipaa" },
    ],
    CN: [
      { name: "National Medical Products Administration (NMPA)", year: 2018, body: "NMPA", note: "Regulates drugs, medical devices and cosmetics.", url: "https://www.nmpa.gov.cn" },
    ],
    JP: [
      { name: "PMD Act & PMDA", year: 1960, body: "MHLW / PMDA", note: "Pharmaceuticals and Medical Devices Act; PMDA reviews drugs and devices. Japan has universal health insurance.", url: "https://www.pmda.go.jp" },
    ],
    RU: [
      { name: "Federal Law No. 323-FZ on Health Protection", year: 2011, body: "Ministry of Health", note: "Core law on citizens' health protection and medical care.", url: "http://pravo.gov.ru" },
      { name: "Roszdravnadzor", year: 2004, body: "Federal service", note: "Supervises healthcare quality, medicines and medical devices.", url: "https://roszdravnadzor.gov.ru" },
    ],
  },
};

/** Build a compact knowledge block for the selected countries in a domain. */
export function knowledgeBlock(domain, countryIds) {
  const d = POLICIES[domain] || {};
  return countryIds.map(id => {
    const c = COUNTRIES.find(x => x.id === id);
    const cards = (d[id] || []).map(p => `  - ${p.name} (${p.year}, ${p.body}): ${p.note} Source: ${p.url}`).join("\n");
    return `${c.en}:\n${cards}`;
  }).join("\n");
}
