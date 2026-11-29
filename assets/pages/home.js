// Startpagina van een seizoenseditie (spring, summer, autumn of winter).
import { icon, ic, cover, small, asset, initSite, isoDate, longDate, renderFreeNights, seasonWindow, cardsHTML, stripHTML, FINDER, wireFinder } from "../site.js";
import { MAP } from "../map.js";
import { U, num, setMeta } from "../i18n.js";

const H = U.home;

const chips = (list) => list.map(([ico, label]) => `<span class="chip">${ic(ico)}${label}</span>`).join("");

const { site, apartments, season, S, pret, t } = await initSite("home", (ctx) => {
  const { site, S, pret, t } = ctx;
  const hero = t("hero"), sec = t("section"), apts = t("apts"), cta = t("cta");

  // Opening: in de zomer de fotocollage, in de andere seizoenen een groot sfeerbeeld.
  const opening = S.key === "summer" ? `
  <section class="hero">
    <div class="wrap">
      <div>
        <span class="eyebrow">${hero.eyebrow}</span>
        <h1>${hero.h1}</h1>
        <p class="lead">${hero.lead}</p>
        ${FINDER}
      </div>
      <div class="collage" id="collage"></div>
    </div>
    <svg class="waves" viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 30q60-24 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0"/><path d="M0 56q60-24 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" opacity=".6"/><path d="M0 80q60-24 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" opacity=".3"/></svg>
  </section>` : `
  <section class="winter-hero home" data-lights>
    <img src="${asset("assets/illustrations/" + (hero.img ?? S.scene))}" alt="${hero.alt ?? S.sceneAlt}">
    <div class="wrap">
      <span class="eyebrow gold">${hero.eyebrow}</span>
      <h1>${hero.h1}</h1>
      <p class="lead">${hero.lead}</p>
      ${FINDER}
    </div>
  </section>`;

  // Wat dit seizoen bijzonder maakt, met de vrije nachten erbij.
  const range = site.winter ? U.c.dateRange(longDate(site.winter.from), longDate(site.winter.until)) : "";
  const seasonBlock = sec.cards ? `
  <section id="seizoen">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow gold">${sec.eyebrow}</span>
          <h2>${sec.h2}</h2>
        </div>
        <p class="lead">${sec.lead.replace("{range}", range)}</p>
      </div>
      <div class="cards">${cardsHTML(sec.cards, true)}</div>
      <div class="group-title reveal"><h2>${sec.freeTitle}</h2><a class="link" href="seizoen.html" style="color:var(--gold)">${sec.more} ${ic("arrow")}</a></div>
      <div class="free" id="free"></div>
      <p class="cal-note" id="free-note" style="margin-top:18px"></p>
    </div>
  </section>` : "";

  // Een voorsmaakje van de fotopagina van dit seizoen.
  const stripPics = stripHTML(ctx);
  const strip = stripPics ? `
  <section id="sfeer" style="padding-top:0">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow ${S.key === "summer" ? "" : "gold"}">${H.stripEyebrow(S.inThe)}</span>
          <h2>${S.sfeer.h1}</h2>
        </div>
        <a class="btn ghost" href="sfeer.html">${t("nav").sfeer} ${ic("arrow")}</a>
      </div>
      ${stripPics}
    </div>
  </section>` : "";

  // Staat er een echte foto van het zwembad (assets/photos/algemeen/zwembad.jpg), dan vervangt die de illustratie.
  const poolPhoto = ctx.general.find((p) => p.name === "zwembad");
  const pool = `
  <section class="pool" id="zwembad">
    <div class="wrap">
      <div class="pool-card reveal ${poolPhoto ? "photo" : ""}"${poolPhoto ? "" : ` role="img" aria-label="${H.poolAlt}"`}>
        ${poolPhoto ? `<img class="pool-pic" src="${poolPhoto.src}" alt="${poolPhoto.label}" loading="lazy">` : `<span class="sketch">${H.sketch}</span>`}
        <div class="text">
          <span class="eyebrow">${H.poolEyebrow}</span>
          <h2>${S.pool.h2}</h2>
          <p class="lead">${S.pool.lead}</p>
          <div class="chips">${chips(S.pool.chips)}</div>
        </div>
      </div>
    </div>
  </section>`;

  return `${opening}

  <section class="stats">
    <div class="wrap reveal">
      ${H.stats(num(4.8)).map(([big, label]) => `<div><b>${big}</b><span>${label}</span></div>`).join("\n      ")}
    </div>
  </section>
  ${seasonBlock}

  <section id="appartementen">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">${H.aptsEyebrow}</span>
          <h2>${apts.h2}</h2>
        </div>
        <p class="lead">${apts.lead}</p>
      </div>
      <div class="rooms" id="rooms"></div>
    </div>
  </section>
  ${strip}
  ${S.pool.last ? "" : pool}

  <section id="ligging" style="padding-top:0">
    <div class="wrap place">
      <div class="reveal">
        <span class="eyebrow">${H.place.eyebrow}</span>
        <h2>${H.place.h2}</h2>
        <p class="lead">${H.place.lead}</p>
        <ul class="near">
          ${H.place.near.map(([ico, b, span]) => `<li>${ic(ico)}<b>${b}</b><span>${span}</span></li>`).join("\n          ")}
        </ul>
        <p class="address"><b>Koning Leopold III-plein 15, 8370 Blankenberge</b><br>${H.place.entrance}</p>
        <div class="chips" style="gap:22px;align-items:center">
          <a class="btn ghost" href="omgeving.html">${H.place.discover} ${ic("arrow")}</a>
          <a class="link" href="https://www.google.com/maps/search/?api=1&query=Koning+Leopold+III-plein+15+8370+Blankenberge" target="_blank" rel="noopener">${H.place.maps} ${ic("arrow")}</a>
        </div>
      </div>
      <div class="map reveal d1">${MAP}</div>
    </div>
  </section>

  <section class="band" id="verblijf">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">${H.stay.eyebrow}</span>
          <h2>${H.stay.h2}</h2>
        </div>
        <p class="lead">${H.stay.lead}</p>
      </div>
      <div class="steps">
        ${H.stay.steps.map(([ico, title, text], i) => `<div class="step reveal ${i ? "d" + i : ""}">${ic(ico)}<h3>${title}</h3><p>${text ?? t("step4")}</p></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section>
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow">${H.rules.eyebrow}</span>
        <h2>${H.rules.h2}</h2>
        <p class="lead">${H.rules.lead}</p>
        <a class="btn ghost" href="praktisch.html">${U.c.allPractical} ${ic("arrow")}</a>
      </div>
      <ul class="rule-list reveal d1">
        ${H.rules.list.map(([ico, b, span]) => `<li>${ic(ico)}<b>${b}</b><span>${span}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </section>
  ${S.pool.last ? pool : ""}

  <section class="cta">
    <div class="wrap">
      <div class="cta-card reveal">
        <span class="eyebrow ${S.key === "summer" ? "" : "gold"}">${cta.eyebrow}</span>
        <h2>${cta.h2}</h2>
        <p>${H.cta.text}</p>
        <a class="btn" href="#appartementen">${H.cta.button} ${ic("arrow")}</a>
      </div>
    </div>
  </section>`;
});

setMeta((pret && S.titlePret) || S.title);

if (season === "summer") {
  // Collage bovenaan: één foto per appartement.
  const pos = ["c1", "c2", "c3"];
  document.getElementById("collage").innerHTML = `<div class="orb"></div>` +
    [apartments[1], apartments[0], apartments[2]].map((a, i) => {
      const p = a.photos[i === 0 ? 1 : 0] ?? a.photos[0];
      const src = p ? small(p.src) : asset(`assets/illustrations/${a.id}.svg`);
      return `<figure class="${pos[i]}"><img src="${src}" alt="${a.name}, ${a.subtitle}" ${i ? 'loading="lazy"' : ""}><figcaption>${a.subtitle}</figcaption></figure>`;
    }).join("") +
    `<div class="badge b1"><i>${icon("pool")}</i><span><b>${H.badgePool[0]}</b>${H.badgePool[1]}</span></div>
     <div class="badge b2"><i>${icon("star")}</i><span><b>${H.badgeScore(num(4.8))}</b>${H.badgeReviews(236)}</span></div>`;
}

// Vrije nachten: tijdens Winterpret de periode van Winterpret, anders het seizoen zelf.
const free = document.getElementById("free");
if (free) {
  const today = isoDate(new Date());
  const win = pret ? [today > site.winter.from ? today : site.winter.from, site.winter.until] : seasonWindow(season, site);
  renderFreeNights(free, document.getElementById("free-note"), apartments, win, pret ? U.c.free.fullPret : undefined);
}

document.getElementById("rooms").innerHTML = apartments.map((a, i) => `
  <a class="room reveal d${i}" href="appartement.html?id=${a.id}">
    <div class="pic">
      ${cover(a)}
      <span class="no">${a.name}</span>
      <span class="rate">${icon("star")}${a.score}</span>
      ${a.photos.length ? `<span class="count">${icon("camera")}${U.c.photos(a.photos.length)}</span>` : ""}
    </div>
    <div class="body">
      <h3><small>${a.floor}</small>${a.subtitle}</h3>
      <p>${a.summary}</p>
      <div class="chips">
        <span class="chip">${icon("users")}${U.c.guests(a.guests)}</span>
        <span class="chip">${icon("bed")}${U.c.bedrooms(a.bedrooms)}</span>
      </div>
      <div class="foot"><span class="link">${U.c.viewBook} ${icon("arrow")}</span></div>
    </div>
  </a>`).join("");
document.querySelectorAll("#rooms .reveal").forEach((el) => requestAnimationFrame(() => el.classList.add("in")));

wireFinder(apartments);
