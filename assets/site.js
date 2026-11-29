// Gedeelde stukjes voor alle pagina's: iconen, kop en voet, foto's, de vier seizoenen en animaties.
import { ORDER, SEASONS, pick } from "./seasons.js";
import { U, LOCALE, num, tr, trTime, setMeta, langSwitch, wireLangSwitch } from "./i18n.js";

const P = {
  pool: '<path d="M2 18c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><path d="M2 22c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0"/><path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8M8 13h8"/>',
  beach: '<path d="M3 21h18"/><path d="M12 21V8"/><path d="M4 9a8 8 0 0 1 16 0z"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-4M15 21l2-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
  dog: '<path d="M10 5L8 3 5 6v4l3 2v6a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-6l3-2V6l-3-3-2 2z"/><circle cx="10" cy="9" r=".6"/><circle cx="14" cy="9" r=".6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  bed: '<path d="M3 18V7M3 13h18v5M21 18v-5a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
  bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2"/>',
  stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r=".6"/><circle cx="16.5" cy="16" r=".6"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  nosmoke: '<path d="M3 3l18 18M3 14h9M16 14h5v3h-2M3 14v3h12"/><path d="M17 7c0-2 2-2 2-4"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
  towel: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 8h14M9 13h6"/>',
  kitchen: '<path d="M6 3v8a2 2 0 0 0 4 0V3M8 11v10M16 21V3c-2 1-3 4-3 8h3"/>',
  desk: '<rect x="3" y="4" width="18" height="11" rx="1.5"/><path d="M8 20h8M12 15v5"/>',
  coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  terrace: '<path d="M4 21V11M20 21V11M2 11h20M7 7l5-4 5 4"/>',
  crib: '<rect x="4" y="8" width="16" height="9" rx="1"/><path d="M4 17v4M20 17v4M8 8v9M12 8v9M16 8v9"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.2"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  heart: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>',
  snow: '<path d="M12 2v20M4.2 7l15.6 10M19.8 7L4.2 17"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.4 10.6l3.4-.9-.9-3.4M20.6 13.4l-3.4.9.9 3.4M20.6 10.6l-3.4-.9.9-3.4M3.4 13.4l3.4.9-.9 3.4"/>',
  skate: '<path d="M7 3v9l8 2a4 4 0 0 1 4 4H5V3z"/><path d="M3 21h17a2 2 0 0 0 2-2M8 18v3M16 18v3M7 7h3M7 10h3"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19V6h-19zM12 6v14M12 6c-1-3-5-4-5-1.5S10 6 12 6zm0 0c1-3 5-4 5-1.5S14 6 12 6z"/>',
  mug: '<path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2"/>',
  tree: '<path d="M12 2l5 7h-3l4 6h-4l4 5H6l4-5H6l4-6H7zM12 20v2"/>',
  wave: '<path d="M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5-1M2 15c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5-1"/>',
  bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l4 8M9 5h3"/>',
  bird: '<path d="M3 13c3-5 7-6 10-3 2-3 5-3 8-1-3 0-4 2-4 4a6 6 0 0 1-6 6H5l3-3c-2 0-4-1-5-3z"/>',
  ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM14 6v12"/>',
  fish: '<path d="M3 12c3-5 9-6 14-2l4-3v10l-4-3c-5 4-11 3-14-2z"/><circle cx="8" cy="11.5" r=".7"/>',
  shop: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  lift: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18M8.5 10l-1.5 2h3zM15.5 14l1.5-2h-3z"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6h2M12 6h.5"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  chevD: '<path d="M6 9l6 6 6-6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
};

export const icon = (name, cls = "") =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] ?? ""}</svg>`;

// Kiest een icoon bij een kenmerk uit apartments.json.
export function featureIcon(text) {
  const t = text.toLowerCase();
  if (t.includes("zwembad")) return "pool";
  if (t.includes("wifi")) return "wifi";
  if (t.includes("keuken")) return "kitchen";
  if (t.includes("werkplek")) return "desk";
  if (t.includes("koffie")) return "coffee";
  if (t.includes("terras")) return "terrace";
  if (t.includes("reisbed")) return "crib";
  if (t.includes("trap")) return "stairs";
  return "star";
}


// ---------- Paden ----------
// Elke seizoenseditie staat in een eigen map (spring, summer, autumn, winter).
// Alles wat gedeeld is (assets, data) staat een niveau hoger, bij de centrale pagina.
export const ROOT = new URL("../", import.meta.url).href;
export const asset = (path) => ROOT + path;

// ---------- Foto's ----------
// Eigen illustratie per appartement; wordt getoond als een foto ontbreekt.
export const illustration = (apt) => asset(`assets/illustrations/${apt.id}.svg`);

// Kleine versie van een foto (voor kaarten en miniaturen).
export const small = (src) => src.replace(/\.jpg$/, "-s.jpg");

// <img> met de eerste foto van het appartement, of de illustratie als die foto niet bestaat.
export function cover(apt, eager = false) {
  const first = apt.photos?.[0]?.src;
  const src = first ? small(first) : illustration(apt);
  return `<img src="${src}" alt="${apt.name}, ${apt.subtitle}" ${eager ? "" : 'loading="lazy"'} data-fallback="${illustration(apt)}">`;
}

// Laadt een foto niet, dan toont de pagina de illustratie (data-fallback). Dit staat hier en niet als onerror
// in de HTML, omdat de beveiligingsregels (Content-Security-Policy) geen JavaScript in de HTML toelaten.
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img instanceof HTMLImageElement && img.dataset.fallback) {
    img.src = img.dataset.fallback;
    delete img.dataset.fallback;
  }
}, true);

// ---------- Instellingen en seizoen ----------
// Waar de agenda met bezette nachten staat.
export const AVAILABILITY_URL = asset("data/availability.json");

const pad = (n) => String(n).padStart(2, "0");
export const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const noon = (s) => new Date(s + "T12:00:00");
export const addDays = (s, n) => { const x = noon(s); x.setDate(x.getDate() + n); return isoDate(x); };
export const longDate = (s, year = false) => noon(s).toLocaleDateString(LOCALE, { day: "numeric", month: "long", ...(year ? { year: "numeric" } : {}) });
// Korte datum zonder de punten van afkortingen ("vr 4 dec"); in het Duits blijft de punt na het dagnummer ("Fr, 4. Dez").
const shortDate = (s) => noon(s).toLocaleDateString(LOCALE, { weekday: "short", day: "numeric", month: "short" }).replace(/(\D)\./g, "$1");

let sitePromise;
export const loadSite = () => (sitePromise ??= fetch(asset("data/site.json")).then((r) => r.json()).catch(() => ({})));

// De dag (maand-dag) waarop elk seizoen begint. Aan te passen in data/site.json onder "seasons".
const starts = (site) => ({ spring: "03-01", summer: "06-01", autumn: "09-01", winter: "11-20", ...(site.seasons ?? {}) });

// Het seizoen van vandaag.
export function seasonNow(site, today = isoDate(new Date())) {
  const st = starts(site), md = today.slice(5);
  let now = "winter";
  for (const key of ORDER) if (md >= st[key]) now = key;
  return now;
}

// De periode [eerste dag, laatste dag] van een seizoen: het lopende, of anders het eerstvolgende.
export function seasonWindow(key, site, today = isoDate(new Date())) {
  const st = starts(site), next = ORDER[(ORDER.indexOf(key) + 1) % 4], y = +today.slice(0, 4);
  for (const yy of [y - 1, y, y + 1]) {
    const from = `${yy}-${st[key]}`;
    const until = addDays(`${key === "winter" ? yy + 1 : yy}-${st[next]}`, -1);
    if (until >= today) return [from > today ? from : today, until];
  }
  return [today, today];
}

// Winterpret staat op het plein: volgens data/site.json ("aan"), of vanzelf ("auto") tussen de twee datums.
export function pretActive(site) {
  const w = site.winter;
  if (!w || w.show === "uit") return false;
  if (w.show === "aan") return true;
  const today = isoDate(new Date());
  return today >= w.showFrom && today <= w.until;
}

// Het seizoen van deze pagina staat in de html-tag (data-season); de centrale pagina heeft er geen.
export const SEASON = document.documentElement.dataset.season || null;

// ---------- De vos ----------
const FOX = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 5l9 9h10l9-9-2 17-12 12L8 22z" fill="#ff6a3d"/><path d="M8 22h7l5 6 5-6h7L20 34z" fill="#ffd9b0"/><circle cx="15" cy="19" r="1.4" fill="#0a2230"/><circle cx="25" cy="19" r="1.4" fill="#0a2230"/><circle cx="20" cy="31.4" r="1.5" fill="#0a2230"/></svg>';
const dress = (extra) => FOX.replace("</svg>", extra + "</svg>");
// In elk seizoen draagt de vos iets anders: een bloem, niets, een herfstblad of een muts.
export const FOXES = {
  plain: FOX,
  spring: dress('<g fill="#ff9fbe"><circle cx="32" cy="3.6" r="2.7"/><circle cx="36" cy="6.6" r="2.7"/><circle cx="34.5" cy="11.2" r="2.7"/><circle cx="29.5" cy="11.2" r="2.7"/><circle cx="28" cy="6.6" r="2.7"/></g><circle cx="32" cy="7.8" r="2.3" fill="#ffd34d"/>'),
  summer: FOX,
  autumn: dress('<path d="M25.5 13c-1-7 4-11.5 12-11 .5 7.5-4 12-12 11z" fill="#ffab57"/><path d="M26.5 12L36 3.5M30 8.5l1-3.5M30 8.5l4 .5" fill="none" stroke="#b5562f" stroke-width="1.1" stroke-linecap="round"/>'),
  winter: dress('<path d="M21 13.5c2-7 8-11.5 15-9.5-3 1.5-3.5 5-2.5 9.5z" fill="#e63b2e"/><rect x="19.5" y="11.5" width="16" height="4.6" rx="2.3" fill="#fff"/><circle cx="36.5" cy="4" r="2.9" fill="#fff"/>'),
};

// ---------- Kleine bouwstenen ----------
// Plaatshouder voor een icoon; fillIcons zet het icoon erin zodra de pagina is opgebouwd.
export const ic = (name) => `<span data-icon="${name}"></span>`;
export const cardsHTML = (list, accent = false) => list.map(([ico, title, text], i) =>
  `<div class="card ${accent ? "gold" : ""} reveal ${i % 3 ? "d" + (i % 3) : ""}"><i>${icon(ico)}</i><h3>${title}</h3><p>${text}</p></div>`).join("");

// Een strook met vier sfeerbeelden van het seizoen; de laatste leidt naar de fotopagina.
// Met "skip" begint de strook verderop in de reeks, zodat niet elke pagina dezelfde beelden toont.
export function stripHTML({ sfeer, t }, skip = 0) {
  const wide = [...sfeer.filter((p) => p.strip), ...sfeer.filter((p) => !p.strip && p.shape !== "tall")];
  if (wide.length < skip + 4) return "";
  const pick = wide.slice(skip, skip + 4);
  return `<div class="strip reveal">${pick.map((p, i) => i < 3
    ? `<a href="sfeer.html"><img src="${i ? p.small : p.src}" alt="${p.label}" loading="lazy"><b>${p.label}</b></a>`
    : `<a class="more" href="sfeer.html"><img src="${p.small}" alt="" loading="lazy"><span>${U.c.allPhotos(sfeer.length, t("nav").sfeer)} ${icon("arrow")}</span></a>`).join("")}</div>`;
}

// Zoekbalk bovenaan: stuurt door naar het gekozen appartement met de datums al ingevuld.
export const FINDER = `
  <form class="finder">
    <label>${U.c.finder.apt} <select name="apt"></select></label>
    <label>${U.c.finder.arr} <input type="date" name="arr"></label>
    <label>${U.c.finder.dep} <input type="date" name="dep"></label>
    <button class="btn" type="submit">${U.c.finder.go} <span data-icon="arrow"></span></button>
  </form>
  <div class="trust">
    <span><span class="stars">★★★★★</span><b>${num(4.8)}</b> ${U.c.finder.avg}</span>
    <span><span data-icon="heart"></span><b>236</b> ${U.c.finder.reviews}</span>
    <span><span data-icon="key"></span>${U.c.finder.selfCheckin}</span>
  </div>`;

export function wireFinder(apartments) {
  const today = isoDate(new Date());
  document.querySelectorAll(".finder").forEach((form) => {
    form.apt.innerHTML = apartments.map((a) => `<option value="${a.id}">${a.name} · ${U.c.persShort(a.guests)}</option>`).join("");
    form.arr.min = today;
    form.dep.min = today;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = new URLSearchParams({ id: form.apt.value });
      if (form.arr.value) q.set("arr", form.arr.value);
      if (form.dep.value) q.set("dep", form.dep.value);
      location.href = `appartement.html?${q}#boeken`;
    });
  });
}

// ---------- Kop en voet (op elke pagina hetzelfde) ----------
function renderChrome({ site, apartments, season, S, pret, t }, page) {
  const fox = FOXES[season];
  // De links horen bij het gekozen seizoen: eigen sfeerbeelden en een eigen pagina met wat er dan te doen is.
  const links = [
    [page === "home" ? "#appartementen" : "./#appartementen", U.c.nav.apartments, "home"],
    ["sfeer.html", t("nav").sfeer, "sfeer"],
    ["seizoen.html", t("nav").seizoen, "seizoen"],
    ["omgeving.html", U.c.nav.area, "omgeving"],
    ["praktisch.html", U.c.nav.practical, "praktisch"],
  ];
  const brand = `<div class="brand"><a class="logo" href="./" aria-label="${U.c.homeAria(S.edition)}">${fox}<span>Seafox</span></a><a class="edition" href="../" title="${U.c.pickSeason}" aria-label="${U.c.pickSeasonAria(S.edition)}">${S.edition}${icon("chevD")}</a></div>`;
  const header = document.getElementById("site-header");
  header.className = "hdr";
  header.innerHTML = `
    <div class="wrap">
      ${brand}
      <nav class="nav" id="nav">
        ${links.map(([href, label, key]) => `<a href="${href}" ${key === page || (key === "home" && page === "appartement") ? 'aria-current="page"' : ""}>${label}${key === "seizoen" && pret ? '<i class="dot"></i>' : ""}</a>`).join("")}
        <a class="btn sm" href="./#appartementen">${U.c.nav.book}</a>
      </nav>
      ${langSwitch()}
      <button class="burger" id="burger" aria-label="${U.c.nav.menu}" aria-expanded="false"><span></span><span></span></button>
    </div>`;
  const burger = document.getElementById("burger");
  const toggle = (open) => {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => toggle(!document.body.classList.contains("menu-open")));
  header.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  const onScroll = () => header.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const email = site.email ?? "info@seafox.be";
  const footer = document.getElementById("site-footer");
  footer.className = "ftr";
  footer.innerHTML = `
    <div class="wrap">
      <div class="ftr-seasons">
        <span>${U.c.footer.seasons}</span>
        <div>${ORDER.map((k) => `<a class="s-${k}" href="../${k}/" ${k === season ? 'aria-current="true"' : ""}><i></i>${SEASONS[k].name}</a>`).join("")}<a class="all" href="../">${U.c.footer.allSeasons} ${icon("arrow")}</a></div>
      </div>
      <div class="ftr-top">
        <div>
          ${brand.replace(icon("chevD"), "")}
          <p>${t("footer")}</p>
        </div>
        <div>
          <h4>${U.c.footer.apartments}</h4>
          <ul>${apartments.map((a) => `<li><a href="appartement.html?id=${a.id}">${a.name} · ${a.subtitle}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>${U.c.footer.discover}</h4>
          <ul>
            <li><a href="omgeving.html">${U.c.footer.area}</a></li>
            <li><a href="sfeer.html">${t("nav").sfeer}</a></li>
            <li><a href="seizoen.html">${t("nav").seizoen}</a></li>
            <li><a href="praktisch.html">${U.c.footer.practical}</a></li>
            <li><a href="./#zwembad">${U.c.footer.pool}</a></li>
          </ul>
        </div>
        <div>
          <h4>${U.c.footer.contact}</h4>
          <ul>
            <li>Koning Leopold III-plein 15<br>8370 Blankenberge</li>
            <li><a href="mailto:${email}">${email}</a></li>
          </ul>
        </div>
      </div>
      <div class="ftr-legal"><span>© ${new Date().getFullYear()} Seafox Blankenberge</span><span>${U.c.footer.legal}</span>${langSwitch("up")}</div>
    </div>`;
}

// ---------- Sfeer per seizoen: sneeuw, bloesem of blaadjes ----------
// Zacht over de hele pagina. Staat uit voor wie liever geen beweging ziet.
const PARTICLES = {
  snow: { max: 70, per: 22000, colors: ["#ffffff"], size: [0.8, 3], fall: [0.25, 1], wind: 0, sway: 0.3 },
  petals: { max: 26, per: 52000, colors: ["#ffc4d6", "#ffffff", "#ff9fbe", "#ffe3ec"], size: [3, 6], fall: [0.3, 0.8], wind: 0.25, sway: 0.7 },
  leaves: { max: 20, per: 64000, colors: ["#ffab57", "#e2703a", "#f5c451", "#b5562f"], size: [5, 9], fall: [0.35, 0.9], wind: 0.55, sway: 0.9 },
};
export function startParticles(kind, host = document.body) {
  const cfg = PARTICLES[kind];
  if (!cfg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.className = "snow";
  c.setAttribute("aria-hidden", "true");
  host.append(c);
  const ctx = c.getContext("2d");
  const rnd = (a, b) => a + Math.random() * (b - a);
  let w, h, items = [];
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(cfg.max, (w * h) / cfg.per));
    items = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: rnd(...cfg.size), v: rnd(...cfg.fall), p: Math.random() * 6.3,
      o: rnd(0.25, 0.75), a: Math.random() * 6.3, va: rnd(-0.02, 0.02), col: cfg.colors[Math.floor(Math.random() * cfg.colors.length)],
    }));
  };
  size();
  addEventListener("resize", size);
  const tick = (t) => {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (const f of items) {
        f.y += f.v; f.x += Math.sin(t / 1400 + f.p) * cfg.sway + cfg.wind; f.a += f.va;
        if (f.y > h + 12) { f.y = -12; f.x = Math.random() * w; }
        if (f.x > w + 12) f.x = -12;
        ctx.globalAlpha = f.o;
        ctx.fillStyle = f.col;
        ctx.beginPath();
        if (kind === "snow") ctx.arc(f.x, f.y, f.r, 0, 6.3);
        else if (kind === "petals") ctx.ellipse(f.x, f.y, f.r, f.r * 0.55, f.a, 0, 6.3);
        else {
          // blaadje: twee bogen die samen een punt vormen
          const s = f.r, cs = Math.cos(f.a), sn = Math.sin(f.a);
          const pt = (px, py) => [f.x + px * cs - py * sn, f.y + px * sn + py * cs];
          const [x0, y0] = pt(-s, 0), [x1, y1] = pt(s, 0), [c1x, c1y] = pt(0, -s * 0.9), [c2x, c2y] = pt(0, s * 0.9);
          ctx.moveTo(x0, y0); ctx.quadraticCurveTo(c1x, c1y, x1, y1); ctx.quadraticCurveTo(c2x, c2y, x0, y0);
        }
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Een slinger bovenaan elk blok met data-lights: gekleurde lichtjes (winter), warme lampjes (herfst) of vlaggetjes (lente).
function hangGarland(kind) {
  const colors = {
    lights: ["#f5c451", "#ff6a3d", "#62d6d8", "#fff3d6"],
    warm: ["#ffab57", "#ffd9a0", "#ff8a4c", "#fff3d6"],
    flags: ["#ff9fbe", "#bfe8dc", "#ffe9a8", "#62d6d8", "#fffdf6"],
  }[kind];
  document.querySelectorAll("[data-lights]").forEach((host) => {
    // Minder bogen op een smal scherm, zodat lampjes en vlaggetjes hun vorm houden.
    const spans = host.clientWidth < 700 ? 2 : host.clientWidth < 1100 ? 4 : 5, W = spans * 240, H = 70;
    let wire = "", items = "", k = 0;
    for (let s = 0; s < spans; s++) {
      const x0 = (W / spans) * s, x1 = (W / spans) * (s + 1), sag = 34 + (s % 2) * 10;
      wire += `M${x0} 4Q${(x0 + x1) / 2} ${4 + sag * 2} ${x1} 4`;
      const n = kind === "flags" ? 7 : 6;
      for (let i = 1; i <= n; i++) {
        const t = i / (n + 1), x = x0 + (x1 - x0) * t, y = 4 + 2 * sag * 2 * t * (1 - t);
        const col = colors[k % colors.length];
        items += kind === "flags"
          ? `<path d="M${(x - 9).toFixed(1)} ${(y - 0.5).toFixed(1)}h18l-9 20z" fill="${col}"/>`
          : `<circle cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="4" fill="${col}" style="color:${col};animation-delay:${(k * 0.37) % 2.4}s"/>`;
        k++;
      }
    }
    host.insertAdjacentHTML("afterbegin", `<svg class="lights ${kind}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${wire}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2" vector-effect="non-scaling-stroke"/>${items}</svg>`);
  });
}

// ---------- Vrije nachten in een periode ----------
// Toont per appartement de vrije periodes tussen twee datums, uit dezelfde agenda als de kalender.
export async function renderFreeNights(el, noteEl, apartments, [from, until], noneText = U.c.free.none) {
  const availability = await fetch(AVAILABILITY_URL).then((r) => r.json()).catch(() => null);
  if (!availability) {
    el.innerHTML = `<p class="muted">${U.c.free.down}</p>`;
    return;
  }
  const MAX = 4;
  el.innerHTML = apartments.map((a) => {
    const busy = new Set();
    for (const b of availability.apartments?.[a.id] ?? []) for (let x = b.start; x < b.end; x = addDays(x, 1)) busy.add(x);
    // Opeenvolgende vrije nachten samennemen tot periodes [aankomst, vertrek).
    const ranges = [];
    let start = null;
    for (let x = from; x <= until; x = addDays(x, 1)) {
      if (!busy.has(x)) start ??= x;
      else if (start) { ranges.push([start, x]); start = null; }
    }
    if (start) ranges.push([start, addDays(until, 1)]);
    const rows = ranges.slice(0, MAX).map(([s, e]) => {
      const n = Math.round((noon(e) - noon(s)) / 864e5);
      return `<li><a href="appartement.html?id=${a.id}&arr=${s}&dep=${e}#boeken">${U.c.free.range(shortDate(s), shortDate(e))}</a><span>${U.c.nights(n)}</span></li>`;
    }).join("") || `<li class="none">${noneText}</li>`;
    const more = ranges.length > MAX ? `<li class="none">${U.c.free.more(ranges.length - MAX)}</li>` : "";
    return `<div class="card">
      <h3><small>${a.name} · ${U.c.guests(a.guests)}</small>${a.subtitle}</h3>
      <ul>${rows}${more}</ul>
      <a class="link" href="appartement.html?id=${a.id}">${U.c.free.view} ${icon("arrow")}</a>
    </div>`;
  }).join("");
  if (noteEl && availability.updated) {
    const t = new Date(availability.updated).toLocaleString(LOCALE, { dateStyle: "medium", timeStyle: "short" });
    noteEl.textContent = U.c.free.updated(t);
  }
}

// ---------- Animaties ----------
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  els.forEach((e) => io.observe(e));
}

export function fillIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
    el.removeAttribute("data-icon");
  });
}

// Start een pagina van een seizoenseditie: laadt de gegevens, bouwt de inhoud (build), en zet kop, voet en sfeer erbij.
// Geeft alles terug wat de pagina verder nodig heeft.
export async function initSite(page, build) {
  const [site, apartments, photos, sfeerAll] = await Promise.all([
    loadSite(),
    fetch(asset("data/apartments.json")).then((r) => r.json()),
    fetch(asset("assets/photos/manifest.json")).then((r) => r.json()).catch(() => ({})),
    fetch(asset("assets/photos/sfeer.json")).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]);
  // De foto's komen uit de lijst die de foto-workflow bijhoudt.
  const withPath = (list) => (list ?? []).map((p) => ({ ...p, src: asset(p.src), label: tr(p.label) }));
  for (const a of apartments) {
    a.photos = withPath(photos[a.id]);
    // Het icoon bij een kenmerk hangt af van de Nederlandse tekst; de vertaling komt er daarna over.
    a.featureIcons = a.features.map(featureIcon);
    a.bathShort = tr(a.bathrooms.replace(/^1 badkamer en /, "plus "));
    for (const k of ["subtitle", "beds", "bathrooms", "floor", "summary"]) a[k] = tr(a[k]);
    a.features = a.features.map(tr);
    // De score staat in data/apartments.json als "4,69 uit 5 (83 reviews)"; hier komt ze in de gekozen taal.
    const m = String(a.rating ?? "").match(/^(\d+)[,.](\d+) uit 5 \((\d+) reviews\)(.*)$/);
    if (m) {
      a.score = num(Number(`${m[1]}.${m[2]}`), m[2].length);
      a.reviews = Number(m[3]);
      a.rating = U.c.rating(a.score, a.reviews, /gastenfavoriet/i.test(m[4]));
    } else a.score = a.rating;
  }
  const season = SEASON ?? seasonNow(site);
  const S = SEASONS[season];
  const pret = season === "winter" && pretActive(site);
  setMeta(null, S.desc);
  const root = document.documentElement;
  root.classList.add(season);
  root.classList.toggle("pret", pret);
  root.classList.toggle("garland", !!S.garland);
  // Sfeerbeelden van Blankenberge in dit seizoen (echte foto's, met bronvermelding).
  const shot = (p) => ({ ...p, src: asset(p.src), small: small(asset(p.src)), label: tr(p.label), text: tr(p.text), tag: tr(p.tag) });
  const sfeer = (sfeerAll[season] ?? []).map(shot);
  // Foto van een plek (strand, pier, polder ...): die van dit seizoen, anders die van een ander seizoen.
  const place = (name) => sfeer.find((p) => p.place === name)
    ?? Object.values(sfeerAll).flat().filter((p) => p.place === name).map(shot)[0];
  // Het programma van Winterpret uit data/site.json, in de gekozen taal.
  for (const e of site.winter?.events ?? []) Object.assign(e, { title: tr(e.title), text: tr(e.text), time: trTime(e.time) });
  const ctx = { site, apartments, season, S, pret, sfeer, place, general: withPath(photos.algemeen), t: (key) => pick(S, key, pret) };
  if (build) document.getElementById("site-header").insertAdjacentHTML("afterend", build(ctx));
  renderChrome(ctx, page);
  wireLangSwitch();
  fillIcons();
  if (S.particles) startParticles(S.particles);
  if (S.garland) hangGarland(S.garland);
  initReveal();
  return ctx;
}
