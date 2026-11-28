// Sfeerbeelden van Blankenberge per seizoen, van Wikimedia Commons (vrije licenties, met naamsvermelding).
// Draait op GitHub (zie .github/workflows/fetch-sfeer.yml).
//
//   node scripts/fetch-sfeer.mjs zoek    zoekt kandidaten en bewaart miniaturen in kandidaten/ (om uit te kiezen)
//   node scripts/fetch-sfeer.mjs haal    haalt de gekozen foto's uit data/sfeer-sources.json op naar assets/photos/sfeer/
//
// Het seizoen van een foto volgt uit de datum waarop ze genomen is.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const API = "https://commons.wikimedia.org/w/api.php";
const UA = "CoastGalleryFetcher/1.0 (GitHub Actions; static site photo sync)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, binary = false) {
  let last = "";
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { headers: { "user-agent": UA, accept: binary ? "image/jpeg,image/*" : "application/json" }, signal: AbortSignal.timeout(40000) }).catch((e) => ({ ok: false, status: 0, error: String(e.cause ?? e) }));
    if (res.ok) return binary ? Buffer.from(await res.arrayBuffer()) : res.json();
    last = `HTTP ${res.status} ${res.error ?? (await res.text().catch(() => "")).slice(0, 200)}`;
    console.log(`  poging ${attempt + 1}: ${last}`);
    if (res.status === 429 || res.status >= 500 || res.status === 0) { await sleep(Math.min(60000, (+res.headers?.get?.("retry-after") || 4 * (attempt + 1)) * 1000)); continue; }
    break;
  }
  throw new Error(last || "mislukt");
}
const api = (params) => get(`${API}?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`);

const strip = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();
const seasonOf = (month) => (month >= 3 && month <= 5 ? "spring" : month >= 6 && month <= 8 ? "summer" : month >= 9 && month <= 11 ? "autumn" : "winter");
const FREE = /^(cc0|public domain|pd|cc[ -]by(-sa)?[ -][0-9.]+)/i;

// Gegevens van een reeks bestanden: maten, datum, maker, licentie en een verkleinde versie van de gevraagde breedte.
async function info(titles, width) {
  const out = [];
  for (let i = 0; i < titles.length; i += 40) {
    const data = await api({ action: "query", titles: titles.slice(i, i + 40).join("|"), prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: String(width), iiextmetadatafilter: "DateTimeOriginal|LicenseShortName|LicenseUrl|Artist|ImageDescription" });
    for (const page of data.query?.pages ?? []) {
      const ii = page.imageinfo?.[0];
      if (!ii) continue;
      const m = ii.extmetadata ?? {};
      const date = (strip(m.DateTimeOriginal?.value).match(/(\d{4})-(\d{2})-(\d{2})/) ?? [])[0] ?? null;
      out.push({ title: page.title, mime: ii.mime, width: ii.width, height: ii.height, thumb: ii.thumburl, page: ii.descriptionurl, date, license: strip(m.LicenseShortName?.value), licenseUrl: m.LicenseUrl?.value ?? null, artist: strip(m.Artist?.value).slice(0, 80), desc: strip(m.ImageDescription?.value).slice(0, 220) });
    }
    await sleep(150);
  }
  return out;
}

// ---------- zoeken ----------
async function zoek() {
  const cfg = JSON.parse(await readFile("data/sfeer-zoek.json", "utf8"));
  const skip = new RegExp(cfg.skip, "i");
  const files = new Map();  // titel -> categorie
  const seen = new Set();
  let queue = cfg.roots.map((c) => [c, 0]);
  while (queue.length && files.size < cfg.maxFiles) {
    const [cat, depth] = queue.shift();
    if (seen.has(cat)) continue;
    seen.add(cat);
    let cont = {};
    do {
      const data = await api({ action: "query", list: "categorymembers", cmtitle: `Category:${cat}`, cmtype: "subcat|file", cmlimit: "500", ...cont });
      for (const m of data.query?.categorymembers ?? []) {
        if (m.ns === 14) { const name = m.title.replace(/^Category:/, ""); if (depth < cfg.depth && !skip.test(name)) queue.push([name, depth + 1]); }
        else if (/\.jpe?g$/i.test(m.title) && !files.has(m.title)) files.set(m.title, cat);
      }
      cont = data.continue ?? null;
      await sleep(100);
    } while (cont);
  }
  console.log(`${seen.size} categorieën, ${files.size} bestanden`);

  const all = (await info([...files.keys()], 330)).filter((f) => f.mime === "image/jpeg" && Math.min(f.width, f.height) >= 1100 && f.width >= 1600 && FREE.test(f.license) && f.date && +f.date.slice(0, 4) >= 2006 && f.thumb);
  for (const f of all) { f.cat = files.get(f.title); f.season = seasonOf(+f.date.slice(5, 7)); }
  console.log(`${all.length} bruikbaar na filter`);

  // Per seizoen om beurten uit elke categorie kiezen, nieuwste eerst, zodat de keuze gevarieerd is.
  await rm("kandidaten", { recursive: true, force: true });
  const index = [];
  for (const season of ["spring", "summer", "autumn", "winter"]) {
    const byCat = new Map();
    for (const f of all.filter((x) => x.season === season).sort((a, b) => b.date.localeCompare(a.date))) (byCat.get(f.cat) ?? byCat.set(f.cat, []).get(f.cat)).push(f);
    const picked = [];
    for (let round = 0; picked.length < cfg.perSeason && round < cfg.perCategory; round++) for (const list of byCat.values()) if (list[round] && picked.length < cfg.perSeason) picked.push(list[round]);
    await mkdir(`kandidaten/${season}`, { recursive: true });
    for (const [i, f] of picked.entries()) {
      const name = `${season}/${String(i + 1).padStart(3, "0")}.jpg`;
      try { await writeFile(`kandidaten/${name}`, await get(f.thumb, true)); index.push({ file: name, ...f, thumb: undefined, mime: undefined }); }
      catch (e) { console.log(`  overgeslagen ${f.title}: ${e.message}`); }
      await sleep(120);
    }
    console.log(`${season}: ${picked.length} kandidaten uit ${byCat.size} categorieën`);
  }
  await writeFile("kandidaten/index.json", JSON.stringify(index, null, 1));
  await writeFile("kandidaten/categorieen.txt", [...seen].sort().join("\n"));
}

// ---------- ophalen ----------
async function haal() {
  const src = JSON.parse(await readFile("data/sfeer-sources.json", "utf8"));
  const meta = new Map((await info(src.photos.map((p) => p.title), src.width)).map((m) => [m.title, m]));
  const small = new Map((await info(src.photos.map((p) => p.title), src.smallWidth)).map((m) => [m.title, m.thumb]));
  const done = [];
  const count = {};
  for (const p of src.photos) {
    const m = meta.get(p.title);
    try {
      if (!m || !FREE.test(m.license)) throw new Error("geen vrije licentie of niet gevonden");
      const [large, sm] = [await get(m.thumb, true), await get(small.get(p.title), true)];
      count[p.season] = (count[p.season] ?? 0) + 1;
      done.push({ p, m, large, sm, name: `${p.season}/${String(count[p.season]).padStart(2, "0")}` });
      await sleep(250);
    } catch (e) { console.log(`  overgeslagen ${p.title}: ${e.message}`); }
  }
  if (!done.length) throw new Error("Geen enkele foto opgehaald; de bestaande foto's blijven staan.");
  await rm("assets/photos/sfeer", { recursive: true, force: true });
  const out = {};
  for (const d of done) {
    await mkdir(`assets/photos/sfeer/${d.p.season}`, { recursive: true });
    await writeFile(`assets/photos/sfeer/${d.name}.jpg`, d.large);
    await writeFile(`assets/photos/sfeer/${d.name}-s.jpg`, d.sm);
    (out[d.p.season] ??= []).push({ src: `assets/photos/sfeer/${d.name}.jpg`, label: d.p.label, text: d.p.text ?? "", tag: d.p.tag ?? "", ratio: +(d.m.width / d.m.height).toFixed(3), shape: d.m.height > d.m.width ? "tall" : d.m.width > d.m.height * 1.7 ? "wide" : "", ...(d.p.name ? { name: d.p.name } : {}), ...(d.p.hero ? { hero: true } : {}), ...(d.p.strip ? { strip: true } : {}), ...(d.p.place ? { place: d.p.place } : {}), credit: { artist: d.m.artist, license: d.m.license, licenseUrl: d.m.licenseUrl, source: d.m.page, date: d.m.date } });
    console.log(`  ${d.name}.jpg (${Math.round(d.large.length / 1024)} kB): ${d.p.label}`);
  }
  await writeFile("assets/photos/sfeer.json", JSON.stringify(out, null, 1) + "\n");
}

await (process.argv[2] === "zoek" ? zoek() : haal());
