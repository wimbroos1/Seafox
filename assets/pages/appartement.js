// Pagina van één appartement: foto's, kenmerken, kalender en aanvraagformulier.
import { icon, cover, small, asset, initSite, longDate, stripHTML, cardsHTML, AVAILABILITY_URL } from "../site.js";
import { U, LOCALE, setMeta, lang } from "../i18n.js";

const A = U.apt;

const MONTHS_SHOWN = 2;

// De echte foto van het dakzwembad, als die er is (zie data/photo-sources.json onder "general").
const poolFigure = ({ general }) => {
  const p = general.find((x) => x.name === "zwembad-ligbedden") ?? general.find((x) => x.name === "zwembad");
  return p ? `<figure class="pool-fig"><img src="${p.src}" alt="${p.label}" loading="lazy"><figcaption class="cap">${A.poolCap}</figcaption></figure>` : "";
};

// Ook hier blijft het gekozen seizoen zichtbaar: het kustbeeld achter de titel en verderop de sfeer van dat seizoen.
const PAGE = (ctx) => `
  <section class="apt-top" data-lights>
    <div class="apt-scene"><img src="${asset("assets/illustrations/" + ctx.S.scene)}" alt=""></div>
    <div class="wrap">
      <a class="crumb" href="./#appartementen"><span data-icon="arrow"></span>${A.all}</a>
      <div class="apt-title">
        <h1><small id="title">Seafox</small><span id="subtitle"></span></h1>
        <div class="chips" id="chips"></div>
      </div>
      <div class="mosaic" id="mosaic"></div>
    </div>
  </section>

  <main class="wrap">
    <div class="apt-layout">
      <div>
        <div class="block">
          <p class="lead" id="summary"></p>
          <ul class="specs-big" id="specs"></ul>
        </div>

        <div class="block">
          <span class="eyebrow">${A.inApt[0]}</span>
          <h2>${A.inApt[1]}</h2>
          <ul class="features" id="features"></ul>
        </div>

        <div class="block">
          <span class="eyebrow">${A.inBuilding[0]}</span>
          <h2>${A.inBuilding[1]}</h2>
          ${poolFigure(ctx)}
          <ul class="features">
            ${A.building.map(([ico, text]) => `<li data-icon="${ico}">${text}</li>`).join("\n            ")}
          </ul>
        </div>

        <div class="block">
          <span class="eyebrow">${A.cal.eyebrow}</span>
          <div class="cal-head">
            <h2>${A.cal.h2}</h2>
            <div class="cal-nav">
              <button id="prev" aria-label="${A.cal.prev}"></button>
              <button id="next" aria-label="${A.cal.next}"></button>
            </div>
          </div>
          <div class="cal-months" id="months"></div>
          <div class="legend">
            <span><i class="free-i"></i>${A.cal.free}</span>
            <span><i class="busy-i"></i>${A.cal.busy}</span>
            <span><i class="sel-i"></i>${A.cal.yours}</span>
          </div>
          <p class="cal-note" id="updated">${A.cal.how}</p>
        </div>
      </div>

      <aside class="book" id="boeken">
        <h3>${A.form.h3}</h3>
        <p class="hint">${A.form.hint}</p>
        <form id="form" novalidate>
          <div class="dates">
            <label>${U.c.finder.arr}<input type="date" id="arr" required></label>
            <label>${U.c.finder.dep}<input type="date" id="dep" required></label>
          </div>
          <div class="guests">
            <label>${A.form.adults}<input type="number" id="adults" min="1" value="2"></label>
            <label>${A.form.kids}<input type="number" id="kids" min="0" value="0"></label>
            <label>${A.form.dog}<select id="dog"><option>${A.form.no}</option><option>${A.form.yes}</option></select></label>
          </div>
          <div class="nights" id="nights"></div>
          <label for="name">${A.form.name}</label><input id="name" autocomplete="name" required>
          <label for="email">${A.form.email}</label><input id="email" type="email" autocomplete="email" required>
          <label for="phone">${A.form.phone}</label><input id="phone" type="tel" autocomplete="tel">
          <label class="zakelijk"><input type="checkbox" id="business"> <span>${A.form.business}</span></label>
          <div id="companyFields" hidden>
            <label for="company">${A.form.company}</label><input id="company" autocomplete="organization">
            <label for="vat">${A.form.vat}</label><input id="vat">
            <label for="address">${A.form.address}</label><textarea id="address" autocomplete="street-address" rows="3"></textarea>
          </div>
          <label for="msg">${A.form.msg}</label><textarea id="msg"></textarea>
          <div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" tabindex="-1" autocomplete="off"></div>
          <button class="btn" type="submit">${A.form.send} <span data-icon="arrow"></span></button>
          <p class="form-msg" id="formMsg"></p>
        </form>
      </aside>
    </div>
  </main>

  <section class="apt-season">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow ${ctx.S.key === "summer" ? "" : "gold"}">${A.seasonAt(ctx.S.name)}</span>
          <h2>${ctx.t("section").h2 ?? ctx.S.page.h1}</h2>
        </div>
        <div class="chips" style="gap:12px">
          <a class="btn ghost" href="sfeer.html">${ctx.t("nav").sfeer} <span data-icon="arrow"></span></a>
          <a class="btn ghost" href="seizoen.html">${ctx.t("nav").seizoen} <span data-icon="arrow"></span></a>
        </div>
      </div>
      ${stripHTML(ctx, 4) || `<div class="cards">${cardsHTML(ctx.t("section").cards ?? ctx.S.page.cards, true)}</div>`}
    </div>
  </section>

  <section class="others">
    <div class="wrap">
      <div class="section-head">
        <div>
          <span class="eyebrow">${A.others[0]}</span>
          <h2>${A.others[1]}</h2>
        </div>
      </div>
      <div class="rooms" id="others"></div>
    </div>
  </section>

  <div class="lightbox" id="lightbox" aria-hidden="true">
    <img id="lb-img" alt="">
    <div class="lb-cap" id="lb-cap"></div>
    <button class="x" id="lb-x" aria-label="${U.c.lb.close}"></button>
    <button class="prev" id="lb-prev" aria-label="${U.c.lb.prev}"></button>
    <button class="next" id="lb-next" aria-label="${U.c.lb.next}"></button>
  </div>

  `;

const params = new URLSearchParams(location.search);
const [{ site, apartments, S, pret }, availability] = await Promise.all([
  initSite("appartement", PAGE),
  fetch(AVAILABILITY_URL).then((r) => (r.ok ? r.json() : { apartments: {} })).catch(() => ({ apartments: {} })),
]);
const apt = apartments.find((a) => a.id === params.get("id")) ?? apartments[0];
const CONTACT_EMAIL = site.email ?? "info@seafox.be";

// ---------- Inhoud ----------
setMeta(`${apt.name} · ${apt.subtitle} | Seafox ${S.edition}`);
document.getElementById("title").textContent = `${apt.name} · ${apt.floor}`;
document.getElementById("subtitle").textContent = apt.subtitle;
document.getElementById("summary").textContent = apt.summary;
document.getElementById("chips").innerHTML = `
  <span class="chip star">${icon("star")}${apt.rating}</span>
  ${pret ? `<a class="chip gold" href="seizoen.html">${icon("skate")}${A.rinkUntil(longDate(site.winter.until))}</a>` : S.chip ? `<a class="chip gold" href="seizoen.html">${icon(S.chip[0])}${S.chip[1]}</a>` : ""}
  <a class="btn sm" href="#boeken">${A.viewAvail} ${icon("arrow")}</a>`;
document.getElementById("specs").innerHTML = [
  ["users", U.c.guests(apt.guests), A.max],
  ["bed", U.c.bedrooms(apt.bedrooms), apt.beds],
  ["bath", A.bathroom, apt.bathShort],
  ["lift", apt.floor, A.withLift],
].map(([i, b, s]) => `<li>${icon(i)}<b>${b}</b><span>${s}</span></li>`).join("");
document.getElementById("features").innerHTML = apt.features.map((f, i) => `<li>${icon(apt.featureIcons[i])}${f}</li>`).join("");
document.getElementById("adults").max = apt.guests;

document.getElementById("others").innerHTML = apartments.filter((a) => a.id !== apt.id).map((a) => `
  <a class="room" href="appartement.html?id=${a.id}">
    <div class="pic">${cover(a)}<span class="no">${a.name}</span><span class="rate">${icon("star")}${a.score}</span></div>
    <div class="body">
      <h3><small>${a.floor}</small>${a.subtitle}</h3>
      <div class="chips"><span class="chip">${icon("users")}${U.c.guests(a.guests)}</span><span class="chip">${icon("bed")}${U.c.bedrooms(a.bedrooms)}</span></div>
      <div class="foot"><span class="link">${U.c.viewBook} ${icon("arrow")}</span></div>
    </div>
  </a>`).join("");

// ---------- Foto's en lichtbak ----------
const photos = apt.photos;
const mosaic = document.getElementById("mosaic");
if (!photos.length) {
  mosaic.classList.add("single");
  mosaic.innerHTML = `<button type="button" style="cursor:default"><img src="${asset(`assets/illustrations/${apt.id}.svg`)}" alt="${apt.name}"></button>`;
} else {
  mosaic.innerHTML = photos.map((p, i) => `<button type="button" data-i="${i}" ${i > 4 ? "hidden" : ""} aria-label="${A.photoN(i + 1, p.label)}"><img src="${i === 0 ? p.src : small(p.src)}" alt="${p.label}" ${i ? 'loading="lazy"' : ""}></button>`).join("") +
    `<button type="button" class="all" data-i="0">${icon("grid")}${A.allPhotos(photos.length)}</button>`;
  const lb = document.getElementById("lightbox");
  let cur = 0;
  const show = (i) => {
    cur = (i + photos.length) % photos.length;
    document.getElementById("lb-img").src = photos[cur].src;
    document.getElementById("lb-img").alt = photos[cur].label;
    document.getElementById("lb-cap").textContent = `${photos[cur].label} · ${cur + 1} / ${photos.length}`;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  };
  const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
  mosaic.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(Number(b.dataset.i)); });
  document.getElementById("lb-x").innerHTML = icon("close");
  document.getElementById("lb-prev").innerHTML = icon("chevL");
  document.getElementById("lb-next").innerHTML = icon("chevR");
  document.getElementById("lb-x").onclick = close;
  document.getElementById("lb-prev").onclick = () => show(cur - 1);
  document.getElementById("lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
}

// ---------- Datums ----------
// Een boeking [start, end) bezet de nachten van start tot de dag voor end.
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); };
const today = iso(new Date());

const busy = new Set();
for (const b of availability.apartments?.[apt.id] ?? []) {
  for (let d = b.start; d < b.end; d = addDays(d, 1)) busy.add(d);
}
const rangeFree = (a, b) => { for (let d = a; d < b; d = addDays(d, 1)) if (busy.has(d)) return false; return true; };

if (availability.updated) {
  const t = new Date(availability.updated).toLocaleString(LOCALE, { dateStyle: "medium", timeStyle: "short" });
  document.getElementById("updated").textContent = A.cal.howUpdated(t);
}

// ---------- Kalender ----------
let offset = 0;
let arr = null, dep = null;
const arrInput = document.getElementById("arr");
const depInput = document.getElementById("dep");
arrInput.min = today;
depInput.min = today;

function renderMonth(year, month) {
  const first = new Date(year, month, 1);
  const label = first.toLocaleDateString(LOCALE, { month: "long", year: "numeric" });
  const lead = (first.getDay() + 6) % 7; // maandag eerst
  const days = new Date(year, month + 1, 0).getDate();
  let cells = A.cal.dow.map((d) => `<div class="dow">${d}</div>`).join("");
  cells += "<div></div>".repeat(lead);
  for (let i = 1; i <= days; i++) {
    const d = `${year}-${pad(month + 1)}-${pad(i)}`;
    const cls = ["day"];
    if (d < today) cls.push("past");
    else if (busy.has(d) && d !== dep) cls.push("busy");
    if (d === arr || d === dep) cls.push("sel");
    else if (arr && dep && d > arr && d < dep) cls.push("range");
    cells += `<div class="${cls.join(" ")}" data-d="${d}">${i}</div>`;
  }
  return `<div class="cal-month"><h4>${label}</h4><div class="cal-grid">${cells}</div></div>`;
}

function render() {
  const now = new Date();
  let html = "";
  for (let i = 0; i < MONTHS_SHOWN; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + offset + i, 1);
    html += renderMonth(d.getFullYear(), d.getMonth());
  }
  document.getElementById("months").innerHTML = html;
  document.getElementById("prev").disabled = offset === 0;
  document.getElementById("next").disabled = offset >= 16;
  const n = arr && dep ? nights() : 0;
  document.getElementById("nights").innerHTML = n > 0 ? `<span>${U.c.nights(n)}</span><span>${apt.name}</span>` : "";
}

function setMsg(text, err = false) {
  const el = document.getElementById("formMsg");
  el.textContent = text;
  el.className = "form-msg" + (err ? " err" : "");
}

const nights = () => Math.round((new Date(dep) - new Date(arr)) / 864e5);

function pick(d) {
  if (d < today) return;
  // Een bezette dag kan nog wel je vertrekdag zijn (de volgende gast komt pas na je vertrek aan).
  if (!arr || dep || d <= arr) {
    if (busy.has(d)) return setMsg(A.msg.nightTaken, true);
    arr = d; dep = null;
    setMsg(A.msg.pickDeparture);
  } else {
    if (!rangeFree(arr, d)) return setMsg(A.msg.rangeTaken, true);
    dep = d;
    setMsg("");
  }
  arrInput.value = arr ?? "";
  depInput.value = dep ?? "";
  render();
}

document.getElementById("months").addEventListener("click", (e) => {
  const d = e.target.closest(".day")?.dataset.d;
  if (d) pick(d);
});
document.getElementById("prev").innerHTML = icon("chevL");
document.getElementById("next").innerHTML = icon("chevR");
document.getElementById("prev").onclick = () => { offset = Math.max(0, offset - 1); render(); };
document.getElementById("next").onclick = () => { offset += 1; render(); };
arrInput.onchange = () => { arr = arrInput.value || null; render(); };
depInput.onchange = () => { dep = depInput.value || null; render(); };

// Datums meegegeven vanaf de zoekbalk op de startpagina.
if (params.get("arr")) { arr = params.get("arr"); arrInput.value = arr; }
if (params.get("dep")) { dep = params.get("dep"); depInput.value = dep; }
if (arr) {
  const a = new Date(arr + "T12:00:00"), now = new Date();
  offset = Math.max(0, (a.getFullYear() - now.getFullYear()) * 12 + a.getMonth() - now.getMonth());
  if (dep && !rangeFree(arr, dep)) setMsg(A.msg.paramTaken, true);
}
render();

// ---------- Aanvraag ----------
// Op de eigen server (OVH) gaat de aanvraag rechtstreeks naar api/aanvraag.php: bewaard, Wim krijgt een mail
// en de gast een ontvangstbewijs. Is er geen server (zoals op GitHub Pages), dan opent een kant-en-klare e-mail.
// Of er een server is, kijken we vooraf: zo opent de e-mail op GitHub Pages meteen bij de klik (anders blokkeert de browser ze soms).
let hasServer = false;
fetch(asset("api/status.php"), { cache: "no-store" })
  .then((r) => { hasServer = r.ok && (r.headers.get("content-type") ?? "").includes("application/json"); })
  .catch(() => {});
const form = document.getElementById("form");
const business = document.getElementById("business");
business.onchange = () => { document.getElementById("companyFields").hidden = !business.checked; };
const sendBtn = form.querySelector("button[type=submit]");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = (k) => document.getElementById(k).value.trim();
  arr = v("arr"); dep = v("dep");
  if (!arr || !dep || dep <= arr) return setMsg(A.msg.invalidDates, true);
  if (arr < today) return setMsg(A.msg.past, true);
  if (!rangeFree(arr, dep)) return setMsg(A.msg.taken, true);
  const guests = Number(v("adults")) + Number(v("kids"));
  if (guests > apt.guests) return setMsg(A.msg.tooMany(apt.name, apt.guests), true);
  if (!v("name") || !/^\S+@\S+\.\S+$/.test(v("email"))) return setMsg(A.msg.nameEmail, true);
  if (business.checked && (!v("company") || !v("address"))) return setMsg(A.msg.company, true);
  const firma = business.checked ? { company: v("company"), vat: v("vat"), address: v("address") } : {};

  if (hasServer) try {
    sendBtn.disabled = true;
    setMsg(A.msg.sending);
    const res = await fetch(asset("api/aanvraag.php"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        apt: apt.id, arr, dep, adults: Number(v("adults")), kids: Number(v("kids")),
        dog: document.getElementById("dog").selectedIndex === 1,
        name: v("name"), email: v("email"), phone: v("phone"), msg: v("msg"), lang, website: v("website"), ...firma,
      }),
    });
    if ((res.headers.get("content-type") ?? "").includes("application/json")) {
      const j = await res.json();
      sendBtn.disabled = false;
      if (j.ok) {
        if (j.status === "bevestigd" || j.status === "offerte") for (let d = arr; d < dep; d = addDays(d, 1)) busy.add(d);
        arr = dep = null; arrInput.value = depInput.value = "";
        render();
        return setMsg({ bevestigd: A.msg.confirmed, offerte: A.msg.offerSent }[j.status] ?? A.msg.received);
      }
      const err = { bezet: A.msg.taken, gasten: A.msg.tooMany(apt.name, apt.guests), naam: A.msg.nameEmail, bedrijf: A.msg.company, data: A.msg.invalidDates, teveel: A.msg.tooManyRequests }[j.fout];
      if (err) return setMsg(err, true);
    }
  } catch {}
  sendBtn.disabled = false;
  mailRequest(v, firma);
});

function mailRequest(v, firma = {}) {
  const fmt = (s) => new Date(s + "T12:00:00").toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const body = A.mail.body({
    apt: `${apt.name} (${apt.subtitle})`, arr: fmt(arr), dep: fmt(dep), nights: nights(),
    adults: v("adults"), kids: v("kids"), dog: v("dog"), name: v("name"), email: v("email"), phone: v("phone") || "-",
    msg: [v("msg"), firma.company ? `${A.form.company}: ${firma.company}\n${A.form.vat}: ${firma.vat || "-"}\n${A.form.address}: ${firma.address}` : ""].filter(Boolean).join("\n\n"),
  }).join("\n");
  const subject = A.mail.subject(apt.name, arr, dep);
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setMsg(A.msg.sent);
}
