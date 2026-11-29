// Controleert of de vertalingen (Frans, Engels, Duits) volledig zijn en dezelfde opbouw hebben als het Nederlands.
// Uitvoeren na elke tekstwijziging:  node scripts/check-translations.mjs
// Toont per taal wat ontbreekt of afwijkt. Eindigt met een fout als er iets niet klopt.
import { readFile } from "node:fs/promises";

const LANGS = ["fr", "en", "de"];
const load = async (lang) => {
  const [ui, seasons, data] = await Promise.all(["ui", "seasons", "data"].map((f) => import(`../assets/i18n/${lang}/${f}.js`)));
  return { UI: ui.UI, SEASONS: seasons.SEASONS, AGENDA_NOTE: seasons.AGENDA_NOTE, DATA: data.DATA };
};
const json = async (p) => JSON.parse(await readFile(new URL(`../${p}`, import.meta.url), "utf8"));

const problems = [];
const same = [];   // teksten die in de vertaling gelijk zijn aan het Nederlands (ter info)
const say = (lang, path, msg) => problems.push(`[${lang}] ${path}: ${msg}`);

// Wat in een tekst niet vertaald mag worden: html-tags en plaatshouders zoals {range}.
const tokens = (s) => (String(s).match(/<[^>]+>|\{[a-z]+\}/g) ?? []).sort().join(" ");
// Velden die in elke taal gelijk moeten zijn.
const FIXED_KEYS = new Set(["key", "edition", "scene", "garland", "particles", "img", "id", "icon", "last"]);
const fixedPath = (path, key, parent) =>
  FIXED_KEYS.has(key) ||
  /\.doen\.\d+\.[34]$/.test(path) || /\.mustCards\.\d+\.4$/.test(path) ||
  // het eerste veld van een rijtje is een icoon, behalve bij de agenda (maand) en de dagen van de week
  (Array.isArray(parent) && key === "0" && parent.length > 1 && typeof parent[1] === "string" && /^[a-z]+$/.test(parent[0]) && !/\.agenda\.\d+\.0$|\.dow\.|\.stats|\.inApt|\.inBuilding|\.others|\.must\.|\.near\.|\.pretCard|\.badgePool/.test(path) && !/\.items\.\d+\.0$/.test(path));

// Roept een tekstfunctie aan met voorbeeldwaarden, zodat ook die teksten vergeleken kunnen worden.
function sample(fn) {
  const names = fn.toString().match(/^\(?([^)=]*)\)?\s*=>/)?.[1].split(",").map((s) => s.trim().split("=")[0].trim()).filter(Boolean) ?? [];
  const args = names.map((n) => {
    if (n === "link") return (t) => `<a>${t}</a>`;
    if (n === "d") return new Proxy({}, { get: (_, k) => `«${String(k)}»` });
    if (n === "n" || n === "max" || n === "count") return 2;
    if (n === "favourite") return true;
    if (n === "season") return "Zomer";
    return `«${n}»`;
  });
  return { names, out: fn(...args) };
}

function compare(lang, nl, tr, path, key = "", parent = null) {
  if (typeof nl !== typeof tr || Array.isArray(nl) !== Array.isArray(tr) || (nl === null) !== (tr === null)) return say(lang, path, "ander soort waarde dan in het Nederlands");
  if (nl === null || typeof nl === "boolean" || typeof nl === "number") { if (nl !== tr) say(lang, path, `moet ${nl} zijn`); return; }
  if (typeof nl === "function") {
    const a = sample(nl), b = sample(tr);
    if (a.names.length !== b.names.length) return say(lang, path, "ander aantal invulvelden");
    compare(lang, a.out, b.out, path + "()");
    // elk invulveld dat het Nederlands gebruikt, moet ook in de vertaling terugkomen
    const flat = (v) => JSON.stringify(v);
    for (const n of a.names) if (flat(a.out).includes(`«${n}»`) && !flat(b.out).includes(`«${n}»`)) same.push(`[${lang}] ${path}: gebruikt het veld "${n}" niet (nakijken of dat de bedoeling is)`);
    return;
  }
  if (typeof nl === "string") {
    if (fixedPath(path, key, parent)) { if (nl !== tr) say(lang, path, `moet gelijk blijven: "${nl}" (nu "${tr}")`); return; }
    if (!tr.trim() && nl.trim()) return say(lang, path, "lege vertaling");
    if (tokens(nl) !== tokens(tr)) say(lang, path, `andere opmaak: "${tokens(nl)}" tegenover "${tokens(tr)}"`);
    if (nl === tr && /\s/.test(nl) && !path.endsWith("()")) same.push(`[${lang}] ${path}: gelijk aan het Nederlands: "${nl}"`);
    return;
  }
  if (Array.isArray(nl)) {
    if (nl.length !== tr.length) return say(lang, path, `${tr.length} onderdelen, het Nederlands heeft er ${nl.length}`);
    nl.forEach((v, i) => compare(lang, v, tr[i], `${path}.${i}`, String(i), nl));
    return;
  }
  for (const k of Object.keys(nl)) {
    if (!(k in tr)) { say(lang, `${path}.${k}`, "ontbreekt"); continue; }
    compare(lang, nl[k], tr[k], `${path}.${k}`, k, nl);
  }
  for (const k of Object.keys(tr)) if (!(k in nl)) say(lang, `${path}.${k}`, "bestaat niet in het Nederlands");
}

// ---------- De teksten uit de gegevensbestanden ----------
const [apartments, manifest, sfeer, site] = await Promise.all([
  json("data/apartments.json"), json("assets/photos/manifest.json"), json("assets/photos/sfeer.json"), json("data/site.json"),
]);
const needed = new Map();   // Nederlandse tekst -> waar hij vandaan komt
const need = (s, where) => { if (s && !needed.has(s)) needed.set(s, where); };
for (const a of apartments) {
  for (const k of ["subtitle", "beds", "bathrooms", "floor", "summary"]) need(a[k], `data/apartments.json (${a.id}, ${k})`);
  need(a.bathrooms.replace(/^1 badkamer en /, "plus "), `data/apartments.json (${a.id}, badkamer kort)`);
  a.features.forEach((f) => need(f, `data/apartments.json (${a.id}, kenmerk)`));
}
for (const [id, list] of Object.entries(manifest)) list.forEach((p) => need(p.label, `assets/photos/manifest.json (${id})`));
for (const [season, list] of Object.entries(sfeer)) list.forEach((p) => ["label", "text", "tag"].forEach((k) => need(p[k], `assets/photos/sfeer.json (${season}, ${k})`)));
for (const e of site.winter?.events ?? []) { need(e.title, "data/site.json (Winterpret)"); need(e.text, "data/site.json (Winterpret)"); }

// ---------- Vergelijken ----------
const nl = await load("nl");
for (const lang of LANGS) {
  const tr = await load(lang);
  compare(lang, nl.UI, tr.UI, "ui");
  compare(lang, nl.SEASONS, tr.SEASONS, "seasons");
  compare(lang, nl.AGENDA_NOTE, tr.AGENDA_NOTE, "seasons.AGENDA_NOTE");
  const t = tr.DATA.t ?? {};
  for (const [s, where] of needed) if (!(s in t)) say(lang, "data", `geen vertaling voor "${s}" uit ${where}`);
  for (const s of Object.keys(t)) if (!needed.has(s)) same.push(`[${lang}] data: "${s}" komt niet meer voor in de gegevens (mag weg)`);
  for (const e of site.winter?.events ?? []) if (e.time && tr.DATA.time?.(e.time) === e.time) say(lang, "data.time", `het uur "${e.time}" wordt niet vertaald`);
}

if (process.argv.includes("--info") && same.length) console.log("Ter info:\n" + same.join("\n") + "\n");
if (problems.length) { console.error(problems.join("\n")); console.error(`\n${problems.length} problemen gevonden.`); process.exit(1); }
console.log(`In orde: Frans, Engels en Duits zijn volledig (${needed.size} teksten uit de gegevens, plus alle vaste teksten).${process.argv.includes("--info") ? "" : " Meer details: voeg --info toe."}`);
