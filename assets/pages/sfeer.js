// Sfeerbeelden van een seizoen: echte foto's van Blankenberge, met wat er dan te doen is.
// De foto's en hun bronvermelding komen uit assets/photos/sfeer.json (zie scripts/fetch-sfeer.mjs).
import { icon, ic, asset, cover, initSite } from "../site.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const { apartments, S, pret, sfeer } = await initSite("sfeer", ({ S, pret, sfeer }) => {
  const P = S.sfeer;
  const heroes = sfeer.filter((p) => p.hero).slice(0, 4);
  if (!heroes.length && sfeer.length) heroes.push(sfeer[0]);
  const tags = [...new Set(sfeer.map((p) => p.tag).filter(Boolean))];
  // "pret" staat er alleen zolang Winterpret loopt, "gewoon" alleen daarbuiten.
  const doen = P.doen.filter(([, , , , flag]) => !flag || (flag === "pret") === pret);

  return `
  <section class="sfeer-hero" data-lights>
    <div class="sh-pics" id="sh-pics">${heroes.length
      ? heroes.map((p, i) => `<img src="${p.src}" alt="${esc(p.label)}" class="${i ? "" : "on"}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join("")
      : `<img class="on scene" src="${asset("assets/illustrations/" + S.scene)}" alt="${S.sceneAlt}">`}</div>
    <div class="wrap">
      <span class="eyebrow">Sfeerbeelden · ${S.name}</span>
      <h1>${P.h1}</h1>
      <p class="lead">${P.lead}</p>
      <div class="chips" style="gap:12px">
        ${sfeer.length ? `<a class="btn ${S.key === "summer" ? "" : "gold"}" href="#beelden">Bekijk ${sfeer.length} beelden ${ic("arrow")}</a>` : ""}
        <a class="btn ghost" href="#doen">Te doen ${S.inThe}</a>
      </div>
    </div>
    ${heroes.length ? `<p class="sh-credit" id="sh-credit"></p>` : ""}
  </section>

  ${sfeer.length ? `
  <section class="tight" id="beelden">
    <div class="wrap">
      ${tags.length > 1 ? `<div class="g-filter reveal" id="filter" role="group" aria-label="Kies een thema">
        <button type="button" class="on" data-tag="">Alles</button>
        ${tags.map((t) => `<button type="button" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>` : ""}
      <div class="gal" id="gal">${sfeer.map((p, i) => `
        <button type="button" class="g-item reveal" data-i="${i}" data-tag="${esc(p.tag)}" style="--r:${Math.max(p.ratio ?? 1.5, 1)}" aria-label="Foto: ${esc(p.label)}">
          <img src="${p.small}" alt="${esc(p.label)}" loading="lazy">
          <span class="g-cap">${p.tag ? `<small>${esc(p.tag)}</small>` : ""}<b>${esc(p.label)}</b></span>
        </button>`).join("")}</div>
    </div>
  </section>` : ""}

  <section class="band" id="doen">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow ${S.key === "summer" ? "" : "gold"}">${S.name} in Blankenberge</span>
          <h2>${P.doenH2}</h2>
        </div>
        <a class="btn ghost" href="seizoen.html">${pret ? "Programma van Winterpret" : "Vaste momenten en vrije nachten"} ${ic("arrow")}</a>
      </div>
      <div class="doen">${doen.map(([ico, title, text, name, flag], i) => {
        const src = name?.startsWith("illus:") ? asset("assets/illustrations/" + name.slice(6)) : sfeer.find((x) => x.name === name)?.small;
        const tag = flag === "pret" ? ["a", ' href="seizoen.html"'] : ["div", ""];
        return `<${tag[0]}${tag[1]} class="doe ${src ? "pic" : ""} reveal ${i % 3 ? "d" + (i % 3) : ""}">${src ? `<img src="${src}" alt="" loading="lazy">` : ""}<i>${icon(ico)}</i><div><b>${title}</b><span>${text}</span></div></${tag[0]}>`;
      }).join("")}</div>
      <div class="ook reveal"><span>Ook ${S.inThe}</span>${P.ook.map(([ico, label]) => `<span class="chip">${ic(ico)}${label}</span>`).join("")}</div>
    </div>
  </section>

  <section id="slapen">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Logeren ${S.inThe}</span>
          <h2>Drie appartementen, <em>één adres</em>.</h2>
        </div>
        <a class="btn" href="./#appartementen">Bekijk en boek ${ic("arrow")}</a>
      </div>
      <div class="rooms slim" id="rooms"></div>
      ${sfeer.length ? `
      <details class="credits reveal">
        <summary>${ic("camera")}Fotoverantwoording</summary>
        <p>De sfeerbeelden op deze pagina komen van Wikimedia Commons en worden gedeeld onder een vrije licentie. Dank aan de fotografen.</p>
        <ol>${sfeer.map((p) => `<li><b>${esc(p.label)}</b> · ${esc(p.credit.artist || "onbekend")}${p.credit.date ? `, ${p.credit.date.slice(0, 4)}` : ""} · ${p.credit.licenseUrl ? `<a href="${esc(p.credit.licenseUrl)}" target="_blank" rel="noopener license">${esc(p.credit.license)}</a>` : esc(p.credit.license)} · <a href="${esc(p.credit.source)}" target="_blank" rel="noopener">bron</a></li>`).join("")}</ol>
      </details>` : ""}
    </div>
  </section>

  <div class="lightbox sfeer-lb" id="lightbox" aria-hidden="true">
    <img id="lb-img" alt="">
    <div class="lb-cap" id="lb-cap"></div>
    <button class="x" id="lb-x" aria-label="Sluiten"></button>
    <button class="prev" id="lb-prev" aria-label="Vorige foto"></button>
    <button class="next" id="lb-next" aria-label="Volgende foto"></button>
  </div>`;
});

document.title = S.sfeer.title;

const creditLine = (p) => `Foto: ${esc(p.credit.artist || "onbekend")} · ${esc(p.credit.license)}`;

// ---------- Opening: de beelden wisselen rustig af ----------
const pics = [...document.querySelectorAll("#sh-pics img:not(.scene)")];
const heroCredit = document.getElementById("sh-credit");
if (pics.length) {
  const heroes = pics.map((img) => sfeer.find((p) => p.src === img.getAttribute("src")));
  let cur = 0;
  const show = (i) => {
    pics[cur].classList.remove("on");
    cur = i % pics.length;
    pics[cur].classList.add("on");
    heroCredit.innerHTML = `${esc(heroes[cur].label)} · ${creditLine(heroes[cur])}`;
  };
  show(0);
  if (pics.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!document.hidden) show(cur + 1); }, 6500);
}

// ---------- Appartementen ----------
document.getElementById("rooms").innerHTML = apartments.map((a, i) => `
  <a class="room reveal in d${i}" href="appartement.html?id=${a.id}">
    <div class="pic">${cover(a)}<span class="no">${a.name}</span><span class="rate">${icon("star")}${a.rating.split(" uit")[0]}</span></div>
    <div class="body">
      <h3><small>${a.floor}</small>${a.subtitle}</h3>
      <div class="chips"><span class="chip">${icon("users")}${a.guests} gasten</span><span class="chip">${icon("bed")}${a.bedrooms} slaapkamer${a.bedrooms > 1 ? "s" : ""}</span></div>
      <div class="foot"><span class="link">Bekijk en boek ${icon("arrow")}</span></div>
    </div>
  </a>`).join("");

// ---------- Thema's en lichtbak ----------
const gal = document.getElementById("gal");
if (gal) {
  const items = [...gal.querySelectorAll(".g-item")];
  let shown = sfeer.map((_, i) => i);
  document.getElementById("filter")?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    e.currentTarget.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    shown = [];
    items.forEach((it, i) => {
      const ok = !b.dataset.tag || it.dataset.tag === b.dataset.tag;
      it.hidden = !ok;
      if (ok) { shown.push(i); it.classList.add("in"); }
    });
  });

  const lb = document.getElementById("lightbox"), img = document.getElementById("lb-img"), cap = document.getElementById("lb-cap");
  let pos = 0;
  const show = (n) => {
    pos = (n + shown.length) % shown.length;
    const p = sfeer[shown[pos]];
    img.src = p.src;
    img.alt = p.label;
    cap.innerHTML = `<b>${esc(p.label)}</b>${p.text ? `<span>${esc(p.text)}</span>` : ""}<small>${creditLine(p)} · <a href="${esc(p.credit.source)}" target="_blank" rel="noopener">Wikimedia Commons</a> · ${pos + 1} / ${shown.length}</small>`;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  };
  const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
  gal.addEventListener("click", (e) => { const b = e.target.closest(".g-item"); if (b) show(shown.indexOf(Number(b.dataset.i))); });
  document.getElementById("lb-x").innerHTML = icon("close");
  document.getElementById("lb-prev").innerHTML = icon("chevL");
  document.getElementById("lb-next").innerHTML = icon("chevR");
  document.getElementById("lb-x").onclick = close;
  document.getElementById("lb-prev").onclick = () => show(pos - 1);
  document.getElementById("lb-next").onclick = () => show(pos + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(pos + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(pos - 1);
    if (e.key === "ArrowRight") show(pos + 1);
  });
}
