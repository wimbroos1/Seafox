// Startpagina van een seizoenseditie (spring, summer, autumn of winter).
import { icon, ic, cover, small, asset, initSite, isoDate, longDate, renderFreeNights, seasonWindow, cardsHTML, stripHTML, FINDER, wireFinder } from "../site.js";
import { MAP } from "../map.js";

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
  <section class="winter-hero home ${!hero.img && S.flip ? "flip" : ""}" data-lights>
    <img src="${asset("assets/illustrations/" + (hero.img ?? S.scene))}" alt="${hero.alt ?? S.sceneAlt}">
    <div class="wrap">
      <span class="eyebrow gold">${hero.eyebrow}</span>
      <h1>${hero.h1}</h1>
      <p class="lead">${hero.lead}</p>
      ${FINDER}
    </div>
  </section>`;

  // Wat dit seizoen bijzonder maakt, met de vrije nachten erbij.
  const range = site.winter ? `${longDate(site.winter.from)} tot ${longDate(site.winter.until)}` : "";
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
          <span class="eyebrow ${S.key === "summer" ? "" : "gold"}">Blankenberge ${S.inThe}</span>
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
      <div class="pool-card reveal ${poolPhoto ? "photo" : ""}"${poolPhoto ? "" : ' role="img" aria-label="Illustratie van het zwembad op het dak bij zonsondergang"'}>
        ${poolPhoto ? `<img class="pool-pic" src="${poolPhoto.src}" alt="${poolPhoto.label}" loading="lazy">` : `<span class="sketch">Sfeerbeeld</span>`}
        <div class="text">
          <span class="eyebrow">Het dakzwembad</span>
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
      <div><b>3</b><span>Appartementen in één gebouw</span></div>
      <div><b>4,8<small>/ 5</small></b><span>Gemiddelde score van gasten</span></div>
      <div><b>236</b><span>Reviews op Airbnb</span></div>
      <div><b>15<small>uur</small></b><span>Self check-in vanaf</span></div>
    </div>
  </section>
  ${seasonBlock}

  <section id="appartementen">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Onze appartementen</span>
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
        <span class="eyebrow">Ligging</span>
        <h2>Alles op <em>wandelafstand</em>.</h2>
        <p class="lead">Seafox ligt aan het Koning Leopold III-plein, recht boven het station. Omdat het een eindstation is, hoor je amper treinen. De dijk en de winkelstraten liggen om de hoek.</p>
        <ul class="near">
          <li>${ic("beach")}<b>Strand en zeedijk</b><span>Een korte wandeling</span></li>
          <li>${ic("train")}<b>Station</b><span>Beneden in het gebouw</span></li>
          <li>${ic("pin")}<b>Kusttram</b><span>Halte voor de deur</span></li>
          <li>${ic("car")}<b>Parkeren</b><span>Indigo-parking vlakbij</span></li>
        </ul>
        <p class="address"><b>Koning Leopold III-plein 15, 8370 Blankenberge</b><br>De ingang is naast de krantenwinkel.</p>
        <div class="chips" style="gap:22px;align-items:center">
          <a class="btn ghost" href="omgeving.html">Ontdek de omgeving ${ic("arrow")}</a>
          <a class="link" href="https://www.google.com/maps/search/?api=1&query=Koning+Leopold+III-plein+15+8370+Blankenberge" target="_blank" rel="noopener">Open in Google Maps ${ic("arrow")}</a>
        </div>
      </div>
      <div class="map reveal d1">${MAP}</div>
    </div>
  </section>

  <section class="band" id="verblijf">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Je verblijf</span>
          <h2>Zorgeloos <em>aankomen</em>.</h2>
        </div>
        <p class="lead">Geen sleuteloverdracht, geen wachttijden. Je boekt rechtstreeks bij ons en je sleutel zit in je telefoon.</p>
      </div>
      <div class="steps">
        <div class="step reveal">${ic("calendar")}<h3>Kies je data</h3><p>Bekijk de actuele beschikbaarheid per appartement en kies je aankomst en vertrek.</p></div>
        <div class="step reveal d1">${ic("send")}<h3>Vraag aan</h3><p>Je betaalt niets vooraf. We bevestigen je aanvraag persoonlijk.</p></div>
        <div class="step reveal d2">${ic("phone")}<h3>Sleutel in je telefoon</h3><p>Vanaf 15 uur open je de sleutelkluis met de app Master Lock Vault Home.</p></div>
        <div class="step reveal d3">${ic("beach")}<h3>Geniet</h3><p>${t("step4")}</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow">Goed om te weten</span>
        <h2>Thuis <em>bij ons</em>.</h2>
        <p class="lead">Een paar afspraken, zodat het voor iedereen in het gebouw aangenaam blijft.</p>
        <a class="btn ghost" href="praktisch.html">Alle praktische info ${ic("arrow")}</a>
      </div>
      <ul class="rule-list reveal d1">
        <li>${ic("clock")}<b>Inchecken vanaf 15 uur, uitchecken voor 11 uur</b><span>Vroeger of later kan in overleg, als de planning het toelaat.</span></li>
        <li>${ic("towel")}<b>Lakens en handdoeken inbegrepen</b><span>Per persoon een grote en een kleine handdoek en een set lakens.</span></li>
        <li>${ic("dog")}<b>Honden zijn welkom</b><span>Alleen niet op de zetels of bedden.</span></li>
        <li>${ic("nosmoke")}<b>Volledig rookvrij</b><span>Ook de terrassen en het dakterras. Roken kan beneden voor het gebouw.</span></li>
        <li>${ic("moon")}<b>Rust tussen 22 en 7 uur</b><span>Er wonen ook vaste bewoners in het gebouw.</span></li>
      </ul>
    </div>
  </section>
  ${S.pool.last ? pool : ""}

  <section class="cta">
    <div class="wrap">
      <div class="cta-card reveal">
        <span class="eyebrow ${S.key === "summer" ? "" : "gold"}">${cta.eyebrow}</span>
        <h2>${cta.h2}</h2>
        <p>Zonder tussenpersoon, met een persoonlijke bevestiging van je gastheer.</p>
        <a class="btn" href="#appartementen">Kies je appartement ${ic("arrow")}</a>
      </div>
    </div>
  </section>`;
});

document.title = (pret && S.titlePret) || S.title;

if (season === "summer") {
  // Collage bovenaan: één foto per appartement.
  const pos = ["c1", "c2", "c3"];
  document.getElementById("collage").innerHTML = `<div class="orb"></div>` +
    [apartments[1], apartments[0], apartments[2]].map((a, i) => {
      const p = a.photos[i === 0 ? 1 : 0] ?? a.photos[0];
      const src = p ? small(p.src) : asset(`assets/illustrations/${a.id}.svg`);
      return `<figure class="${pos[i]}"><img src="${src}" alt="${a.name}, ${a.subtitle}" ${i ? 'loading="lazy"' : ""}><figcaption>${a.subtitle}</figcaption></figure>`;
    }).join("") +
    `<div class="badge b1"><i>${icon("pool")}</i><span><b>Dakzwembad</b>verwarmd, april tot oktober</span></div>
     <div class="badge b2"><i>${icon("star")}</i><span><b>4,8 op 5</b>236 reviews</span></div>`;
}

// Vrije nachten: tijdens Winterpret de periode van Winterpret, anders het seizoen zelf.
const free = document.getElementById("free");
if (free) {
  const today = isoDate(new Date());
  const win = pret ? [today > site.winter.from ? today : site.winter.from, site.winter.until] : seasonWindow(season, site);
  renderFreeNights(free, document.getElementById("free-note"), apartments, win, pret ? "Volzet tijdens Winterpret" : undefined);
}

document.getElementById("rooms").innerHTML = apartments.map((a, i) => `
  <a class="room reveal d${i}" href="appartement.html?id=${a.id}">
    <div class="pic">
      ${cover(a)}
      <span class="no">${a.name}</span>
      <span class="rate">${icon("star")}${a.rating.split(" uit")[0]}</span>
      ${a.photos.length ? `<span class="count">${icon("camera")}${a.photos.length} foto's</span>` : ""}
    </div>
    <div class="body">
      <h3><small>${a.floor}</small>${a.subtitle}</h3>
      <p>${a.summary}</p>
      <div class="chips">
        <span class="chip">${icon("users")}${a.guests} gasten</span>
        <span class="chip">${icon("bed")}${a.bedrooms} slaapkamer${a.bedrooms > 1 ? "s" : ""}</span>
      </div>
      <div class="foot"><span class="link">Bekijk en boek ${icon("arrow")}</span></div>
    </div>
  </a>`).join("");
document.querySelectorAll("#rooms .reveal").forEach((el) => requestAnimationFrame(() => el.classList.add("in")));

wireFinder(apartments);
