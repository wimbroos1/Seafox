// De pagina over het seizoen zelf: wat er te doen is, vaste momenten en wat nog vrij is.
// Zolang Winterpret op het plein staat, toont de wintereditie het programma daarvan.
import { ic, asset, initSite, isoDate, longDate, renderFreeNights, seasonWindow, cardsHTML } from "../site.js";
import { AGENDA_NOTE } from "../seasons.js";
import { U, LOCALE, setMeta } from "../i18n.js";

const Z = U.seizoen;

const d = (s) => new Date(s + "T12:00:00");
const today = isoDate(new Date());

const freeBlock = (h2, lead) => `
  <section id="vrij">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">${Z.availability}</span>
          <h2>${h2}</h2>
        </div>
        <p class="lead">${lead}</p>
      </div>
      <div class="free" id="free"></div>
      <p class="cal-note" id="free-note" style="margin-top:18px"></p>
    </div>
  </section>`;

// ---------- Winterpret ----------
const pretPage = ({ site }) => {
  const w = site.winter, P = Z.pret;
  const link = (text) => `<a href="${w.source}" target="_blank" rel="noopener">${text}</a>`;
  return `
  <section class="winter-hero" data-lights>
    <img src="${asset("assets/illustrations/winter.svg")}" alt="${P.alt}">
    <div class="wrap">
      <span class="eyebrow gold">${P.eyebrow}</span>
      <h1>${P.h1}</h1>
      <p class="lead">${P.lead(longDate(w.from), longDate(w.until, true))}</p>
      <div class="chips" style="gap:12px">
        <a class="btn gold" href="#vrij">${Z.viewFree} ${ic("arrow")}</a>
        <a class="btn ghost" href="#programma">${P.programme}</a>
      </div>
    </div>
  </section>

  <section class="tight">
    <div class="wrap">
      <div class="cards">${cardsHTML(P.cards, true)}</div>
    </div>
  </section>

  <section style="padding-top:20px">
    <div class="wrap split">
      <figure class="shot reveal" id="plein" style="aspect-ratio:4/3" data-cap="${P.squareCap}"></figure>
      <div class="reveal d1">
        <span class="eyebrow">${P.split.eyebrow}</span>
        <h2>${P.split.h2}</h2>
        <p class="lead">${P.split.lead}</p>
        <ul class="facts" style="margin-bottom:24px">
          ${P.facts.map(([ico, b, span]) => `<li><i data-icon="${ico}"></i><span><b>${b}</b>${span}</span></li>`).join("\n          ")}
        </ul>
        <div class="note">${ic("check")}<span>${P.note(link)}</span></div>
      </div>
    </div>
  </section>

  <section class="band" id="programma">
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow gold">${P.programme}</span>
        <h2>${P.datesH2}</h2>
        <p class="lead">${P.datesLead}</p>
        <a class="btn ghost" href="${w.source}" target="_blank" rel="noopener">${P.fullProgramme} ${ic("arrow")}</a>
      </div>
      <ul class="timeline reveal d1">${w.events.map((e) => `
        <li class="${e.date < today ? "past" : ""}">
          <div class="day">${d(e.date).getDate()}<small>${d(e.date).toLocaleDateString(LOCALE, { month: "short" }).replace(".", "")}</small></div>
          <div><b>${e.title}</b><p>${e.text}</p></div>
          <span class="when">${[d(e.date).toLocaleDateString(LOCALE, { weekday: "long" }), e.time].filter(Boolean).join(" · ")}</span>
        </li>`).join("")}</ul>
    </div>
  </section>
  ${freeBlock(P.freeH2, P.freeLead)}

  <section style="padding-top:0">
    <div class="wrap">
      <div class="group-title reveal"><h2>${P.alsoTitle}</h2><span>${P.alsoSub}</span></div>
      <div class="cards">
        ${P.also.map(([ico, title, text, more], i) => `<div class="card reveal ${i ? "d" + i : ""}"><i data-icon="${ico}"></i><h3>${title}</h3><p>${text}${more ? ` <a class="link" href="omgeving.html">${more} ${ic("arrow")}</a>` : ""}</p></div>`).join("\n        ")}
      </div>
      <div class="note reveal" style="margin-top:22px">${ic("pool")}<span>${P.poolNote}</span></div>
    </div>
  </section>`;
};

// ---------- Lente, zomer, herfst en de gewone winter ----------
const seasonPage = ({ S, t }) => {
  const P = S.page, cards = P.cards ?? t("section").cards;
  return `
  <section class="winter-hero" data-lights>
    <img src="${asset("assets/illustrations/" + S.scene)}" alt="${S.sceneAlt}">
    <div class="wrap">
      <span class="eyebrow gold">${P.eyebrow}</span>
      <h1>${P.h1}</h1>
      <p class="lead">${P.lead}</p>
      <div class="chips" style="gap:12px">
        <a class="btn gold" href="#vrij">${Z.viewFree} ${ic("arrow")}</a>
        <a class="btn ghost" href="#agenda">${Z.fixed}</a>
      </div>
    </div>
  </section>

  <section class="tight">
    <div class="wrap">
      <div class="cards">${cardsHTML(cards, true)}</div>
    </div>
  </section>

  <section style="padding-top:20px">
    <div class="wrap split">
      <figure class="shot reveal" id="plein" style="aspect-ratio:4/3" data-cap="${Z.squareCap}"></figure>
      <div class="reveal d1">
        <span class="eyebrow">${P.split.eyebrow}</span>
        <h2>${P.split.h2}</h2>
        <p class="lead">${P.split.lead}</p>
        <ul class="facts" style="margin-bottom:24px">
          ${P.facts.map(([ico, b, s]) => `<li><i data-icon="${ico}"></i><span><b>${b}</b>${s}</span></li>`).join("")}
        </ul>
        <a class="btn ghost" href="praktisch.html">${U.c.allPractical} ${ic("arrow")}</a>
      </div>
    </div>
  </section>

  <section class="band" id="agenda">
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow gold">${U.c.seasonIn(S.name)}</span>
        <h2>${Z.fixedH2}</h2>
        <p class="lead">${P.agendaLead}</p>
        <div class="note">${ic("check")}<span>${AGENDA_NOTE}</span></div>
      </div>
      <ul class="timeline months reveal d1">${P.agenda.map(([m, title, text, when]) => `
        <li>
          <div class="day">${m}</div>
          <div><b>${title}</b><p>${text}</p></div>
          <span class="when">${when}</span>
        </li>`).join("")}</ul>
    </div>
  </section>
  ${freeBlock(Z.freeH2(S.when), Z.freeLead)}

  <section style="padding-top:0">
    <div class="wrap">
      <div class="group-title reveal"><h2>${P.extraTitle}</h2><span>${P.extraSub}</span></div>
      <div class="cards">${cardsHTML(P.extras)}</div>
      <div class="note reveal" style="margin-top:22px">${ic("pin")}<span>${Z.more((text) => `<a href="omgeving.html">${text}</a>`)}</span></div>
    </div>
  </section>`;
};

const { site, apartments, season, S, pret, general } = await initSite("seizoen", (ctx) => (ctx.pret ? pretPage(ctx) : seasonPage(ctx)));

setMeta(pret ? Z.pret.title : S.page.title);

const fig = document.getElementById("plein");
const plein = general.find((p) => p.name === "plein");
if (plein) fig.innerHTML = `<img src="${plein.src}" alt="${plein.label}" loading="lazy"><figcaption>${fig.dataset.cap}</figcaption>`;
else fig.innerHTML = `<img src="${asset("assets/illustrations/" + S.scene)}" alt="${S.sceneAlt}" loading="lazy">`;

const win = pret ? [today > site.winter.from ? today : site.winter.from, site.winter.until] : seasonWindow(season, site);
await renderFreeNights(document.getElementById("free"), document.getElementById("free-note"), apartments, win, pret ? U.c.free.fullPret : undefined);
