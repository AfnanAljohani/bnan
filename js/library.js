// ─────────────────────────────────────────────────────────────
// Bnan · بنان — on-device knowledge library (local RAG)
// Each robot keeps its own library of files, stored in IndexedDB on this device.
// Files are parsed, chunked and searched (BM25) in the browser. The retrieved
// passages are fed to Gemini Nano, so robots answer from your files fully offline.
// Nothing here is uploaded anywhere.
// ─────────────────────────────────────────────────────────────
const DB = "bnan-library", STORE = "chunks", VER = 1;
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";

function db() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, VER);
    r.onupgradeneeded = () => {
      const s = r.result.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
      s.createIndex("robot", "robot");
    };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction(STORE, mode); const out = fn(t.objectStore(STORE)); t.oncomplete = () => res(out?.result ?? out); t.onerror = () => rej(t.error); }); };

// ---------- text extraction ----------
async function pdfText(buf) {
  const pdfjs = await import(PDFJS + "pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  let out = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    out += `\n[page ${p}]\n` + tc.items.map(i => i.str).join(" ");
  }
  return out;
}
function notebookText(json) {
  const nb = JSON.parse(json);
  return (nb.cells || []).map(c => (c.cell_type === "code" ? "```\n" : "") + [].concat(c.source || []).join("") + (c.cell_type === "code" ? "\n```" : "")).join("\n\n");
}
export async function extract(file) {
  const name = file.name.toLowerCase();
  if (name.endsWith(".pdf")) return pdfText(await file.arrayBuffer());
  const text = await file.text();
  if (name.endsWith(".ipynb")) return notebookText(text);
  if (name.endsWith(".json")) { try { return JSON.stringify(JSON.parse(text), null, 1); } catch { return text; } }
  return text; // .txt .md .csv .html …
}

// ---------- chunking + tokenising ----------
export function chunk(text, size = 900, overlap = 150) {
  const clean = text.replace(/\s+/g, " ").trim();
  const out = [];
  for (let i = 0; i < clean.length; i += size - overlap) out.push(clean.slice(i, i + size));
  return out.filter(c => c.length > 40);
}
const STOP = new Set("the a an and or of to in is are was were be on for with as by at it this that from what how why who which can do does i you we they من في على إلى الى عن ما ماذا كيف هل هو هي هذا هذه التي الذي وش ليش و أو او ان أن مع كان".split(" "));
const norm = s => s.toLowerCase().replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[ً-ْ]/g, "");
export const tokens = s => norm(s).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 1 && !STOP.has(w));

// ---------- public API ----------
export async function addFile(robot, file, onStep) {
  onStep?.("reading");
  const text = await extract(file);
  const parts = chunk(text);
  onStep?.(`indexing ${parts.length} chunks`);
  await tx("readwrite", s => parts.forEach((t, i) => s.add({ robot, file: file.name, i, text: t, toks: tokens(t) })));
  return parts.length;
}
export async function listFiles(robot) {
  const all = await tx("readonly", s => s.index("robot").getAll(robot));
  const m = new Map(); all.forEach(c => m.set(c.file, (m.get(c.file) || 0) + 1));
  return [...m].map(([file, chunks]) => ({ file, chunks }));
}
export async function removeFile(robot, file) {
  const all = await tx("readonly", s => s.index("robot").getAll(robot));
  await tx("readwrite", s => all.filter(c => c.file === file).forEach(c => s.delete(c.id)));
}

/** BM25 retrieval over this robot's chunks. Returns top-k passages with their file names. */
export async function search(robot, query, k = 3) {
  const docs = await tx("readonly", s => s.index("robot").getAll(robot));
  if (!docs.length) return [];
  const q = [...new Set(tokens(query))];
  if (!q.length) return [];
  const N = docs.length, avg = docs.reduce((a, d) => a + d.toks.length, 0) / N, k1 = 1.4, b = 0.75;
  const df = Object.fromEntries(q.map(t => [t, docs.filter(d => d.toks.includes(t)).length]));
  return docs.map(d => {
    let score = 0;
    for (const t of q) {
      if (!df[t]) continue;
      const f = d.toks.filter(x => x === t).length; if (!f) continue;
      const idf = Math.log(1 + (N - df[t] + 0.5) / (df[t] + 0.5));
      score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.toks.length / avg));
    }
    return { file: d.file, text: d.text, score };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
}
