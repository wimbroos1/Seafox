// De taal van de site: Nederlands, Frans, Engels of Duits.
// Volgorde: een keuze in het adres (?lang=fr), dan een eerder gemaakte keuze, dan de taal van de browser.
// Wie een andere taal heeft ingesteld, krijgt Engels. De teksten zelf staan in assets/i18n/<taal>/.
export const LANGS = ["nl", "fr", "en", "de"];
export const LANG_NAMES = { nl: "Nederlands", fr: "Français", en: "English", de: "Deutsch" };
const KEY = "seafox-taal";

function detect() {
  const url = new URL(location.href);
  const asked = url.searchParams.get("lang")?.toLowerCase().slice(0, 2);
  if (LANGS.includes(asked)) {
    try { localStorage.setItem(KEY, asked); } catch {}
    // Het adres weer opschonen, zodat een gedeelde link de taal van de ontvanger volgt.
    url.searchParams.delete("lang");
    try { history.replaceState(null, "", url); } catch {}
    return asked;
  }
  try { const saved = localStorage.getItem(KEY); if (LANGS.includes(saved)) return saved; } catch {}
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = String(l ?? "").toLowerCase().slice(0, 2);
    if (LANGS.includes(code)) return code;
  }
  return "en";
}

export const lang = detect();
export const LOCALE = { nl: "nl-BE", fr: "fr-BE", en: "en-GB", de: "de-DE" }[lang];
document.documentElement.lang = lang;

const [ui, seasons, data] = await Promise.all([
  import(`./i18n/${lang}/ui.js`),
  import(`./i18n/${lang}/seasons.js`),
  import(`./i18n/${lang}/data.js`),
]);
export const U = ui.UI;
export const SEASONS = seasons.SEASONS;
export const AGENDA_NOTE = seasons.AGENDA_NOTE;
export const DATA = data.DATA;

// Vertaalt een tekst uit de gegevensbestanden (appartementen, fotobijschriften, programma van Winterpret).
// Staat er geen vertaling, dan blijft de Nederlandse tekst staan.
export const tr = (s) => DATA.t?.[s] ?? s;
// Een uur uit data/site.json ("19 uur", "14 tot 17 uur") in de gekozen taal.
export const trTime = (s) => (s && DATA.time ? DATA.time(s) : s);

// Een getal zoals het in deze taal geschreven wordt (4,8 of 4.8).
export const num = (n, digits = 1) => n.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Het adres van deze pagina in een andere taal.
export function langUrl(code) {
  const url = new URL(location.href);
  url.searchParams.set("lang", code);
  return url.pathname + url.search + url.hash;
}

// Vertelt zoekmachines dat deze pagina in vier talen bestaat.
for (const code of [...LANGS, "x-default"]) {
  const link = document.createElement("link");
  link.rel = "alternate";
  link.hreflang = code;
  const url = new URL(location.href);
  url.hash = "";
  if (code === "x-default") url.searchParams.delete("lang"); else url.searchParams.set("lang", code);
  link.href = url.href;
  document.head.append(link);
}

// De beschrijving voor zoekmachines in de gekozen taal.
export function setMeta(title, description) {
  if (title) document.title = title;
  if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
}

// De kleine taalkeuze in de kop en de voet.
export const langSwitch = (cls = "") => `
  <div class="lang ${cls}">
    <button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="${U.c.langLabel} (${LANG_NAMES[lang]})">${lang.toUpperCase()}<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
    <ul class="lang-menu">${LANGS.map((code) => `<li><a href="${langUrl(code)}" hreflang="${code}" lang="${code}" ${code === lang ? 'aria-current="true"' : ""}><b>${code.toUpperCase()}</b>${LANG_NAMES[code]}</a></li>`).join("")}</ul>
  </div>`;

export function wireLangSwitch(root = document) {
  root.querySelectorAll(".lang").forEach((box) => {
    const btn = box.querySelector(".lang-btn");
    const set = (open) => { box.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(!box.classList.contains("open")); });
    document.addEventListener("click", (e) => { if (!box.contains(e.target)) set(false); });
    box.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
  });
}
