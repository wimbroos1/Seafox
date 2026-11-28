// De pagina over het seizoen zelf: wat er te doen is, vaste momenten en wat nog vrij is.
// Zolang Winterpret op het plein staat, toont de wintereditie het programma daarvan.
import { ic, asset, initSite, isoDate, longDate, renderFreeNights, seasonWindow, cardsHTML } from "../site.js";
import { AGENDA_NOTE } from "../seasons.js";

const d = (s) => new Date(s + "T12:00:00");
const today = isoDate(new Date());

const freeBlock = (h2, lead) => `
  <section id="vrij">
    <div class="wrap">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Beschikbaarheid</span>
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
  const w = site.winter;
  return `
  <section class="winter-hero" data-lights>
    <img src="${asset("assets/illustrations/winter.svg")}" alt="Illustratie van een schaatsbaan en kerstmarkt bij avond">
    <div class="wrap">
      <span class="eyebrow gold">Winter aan zee</span>
      <h1>Schaatsen en kerstmarkt <em>voor de deur</em>.</h1>
      <p class="lead">Van ${longDate(w.from)} tot ${longDate(w.until, true)} staat Winterpret Blankenberge op het Koning Leopold III-plein. Dat is het plein waar Seafox aan ligt.</p>
      <div class="chips" style="gap:12px">
        <a class="btn gold" href="#vrij">Bekijk wat nog vrij is ${ic("arrow")}</a>
        <a class="btn ghost" href="#programma">Programma</a>
      </div>
    </div>
  </section>

  <section class="tight">
    <div class="wrap">
      <div class="cards">
        <div class="card gold reveal"><i data-icon="skate"></i><h3>Overdekte schaatsbaan</h3><p>Een piste van ongeveer 650 m², overdekt, dus ook bij regen kun je schaatsen. Schaatsen huur je ter plaatse.</p></div>
        <div class="card gold reveal d1"><i data-icon="gift"></i><h3>Kerstmarkt</h3><p>Kerstchalets met lekkers en cadeautjes, een glühweintoren en een reuzegrote ledbol als blikvanger.</p></div>
        <div class="card gold reveal d2"><i data-icon="mug"></i><h3>Winterbar</h3><p>Opwarmen met iets warms, met zicht op de schaatsers. In het weekend zijn er optredens.</p></div>
      </div>
    </div>
  </section>

  <section style="padding-top:20px">
    <div class="wrap split">
      <figure class="shot reveal" id="plein" style="aspect-ratio:4/3" data-cap="Op dit plein staat Winterpret. Foto genomen vanuit Seafox."></figure>
      <div class="reveal d1">
        <span class="eyebrow">Op het plein voor de deur</span>
        <h2>Van je zetel naar <em>de piste</em>.</h2>
        <p class="lead">Seafox ligt aan het plein zelf. Je trekt je jas aan, neemt de lift naar beneden en je staat tussen de kerstchalets. Na het schaatsen sta je zo weer binnen in de warmte.</p>
        <ul class="facts" style="margin-bottom:24px">
          <li><i data-icon="ticket"></i><span><b>Toegang 6 euro, schaatsverhuur 6 euro</b>Volgens Toerisme Blankenberge</span></li>
          <li><i data-icon="clock"></i><span><b>Elke dag open vanaf 11 uur</b>De piste sluit een uur voor sluitingstijd</span></li>
          <li><i data-icon="users"></i><span><b>Voor kinderen</b>Kinderanimatie op woensdagnamiddag</span></li>
        </ul>
        <div class="note">${ic("check")}<span>Uren, prijzen en programma komen van de organisator en kunnen wijzigen. Kijk voor je vertrek even op <a href="${w.source}" target="_blank" rel="noopener">de website van Toerisme Blankenberge</a>.</span></div>
      </div>
    </div>
  </section>

  <section class="band" id="programma">
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow gold">Programma</span>
        <h2>Data om te <em class="gold">onthouden</em>.</h2>
        <p class="lead">Een greep uit wat er op het plein gebeurt. Het volledige programma vind je bij Toerisme Blankenberge.</p>
        <a class="btn ghost" href="${w.source}" target="_blank" rel="noopener">Volledig programma ${ic("arrow")}</a>
      </div>
      <ul class="timeline reveal d1">${w.events.map((e) => `
        <li class="${e.date < today ? "past" : ""}">
          <div class="day">${d(e.date).getDate()}<small>${d(e.date).toLocaleDateString("nl-BE", { month: "short" }).replace(".", "")}</small></div>
          <div><b>${e.title}</b><p>${e.text}</p></div>
          <span class="when">${[d(e.date).toLocaleDateString("nl-BE", { weekday: "long" }), e.time].filter(Boolean).join(" · ")}</span>
        </li>`).join("")}</ul>
    </div>
  </section>
  ${freeBlock("Nog vrij <em>deze winter</em>.", "De vrije nachten tijdens Winterpret, rechtstreeks uit onze agenda. Klik op een periode om ze aan te vragen.")}

  <section style="padding-top:0">
    <div class="wrap">
      <div class="group-title reveal"><h2>Ook leuk in de winter</h2><span>Uitwaaien en opwarmen</span></div>
      <div class="cards">
        <div class="card reveal"><i data-icon="beach"></i><h3>Uitwaaien op het strand</h3><p>In de winter heb je het strand bijna voor jezelf. Wandel tot aan de pier en warm daarna op in een van de zaken op de dijk.</p></div>
        <div class="card reveal d1"><i data-icon="fish"></i><h3>Binnen bij slecht weer</h3><p>Sea Life en het Belle Epoque Centrum zijn leuke uitstappen als het buiten te guur is. <a class="link" href="omgeving.html">Meer in de omgeving ${ic("arrow")}</a></p></div>
        <div class="card reveal d2"><i data-icon="train"></i><h3>Kerst in Brugge</h3><p>De trein naar Brugge vertrekt beneden in het gebouw. Ook daar is het in de kerstperiode extra sfeervol.</p></div>
      </div>
      <div class="note reveal" style="margin-top:22px">${ic("pool")}<span>Goed om te weten: het dakzwembad is open van april tot oktober en dus gesloten in de winter.</span></div>
    </div>
  </section>`;
};

// ---------- Lente, zomer, herfst en de gewone winter ----------
const seasonPage = ({ S, t }) => {
  const P = S.page, cards = P.cards ?? t("section").cards;
  return `
  <section class="winter-hero ${S.flip ? "flip" : ""}" data-lights>
    <img src="${asset("assets/illustrations/" + S.scene)}" alt="${S.sceneAlt}">
    <div class="wrap">
      <span class="eyebrow gold">${P.eyebrow}</span>
      <h1>${P.h1}</h1>
      <p class="lead">${P.lead}</p>
      <div class="chips" style="gap:12px">
        <a class="btn gold" href="#vrij">Bekijk wat nog vrij is ${ic("arrow")}</a>
        <a class="btn ghost" href="#agenda">Vaste momenten</a>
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
      <figure class="shot reveal" id="plein" style="aspect-ratio:4/3" data-cap="Het plein voor de deur, gezien vanuit Seafox."></figure>
      <div class="reveal d1">
        <span class="eyebrow">${P.split.eyebrow}</span>
        <h2>${P.split.h2}</h2>
        <p class="lead">${P.split.lead}</p>
        <ul class="facts" style="margin-bottom:24px">
          ${P.facts.map(([ico, b, s]) => `<li><i data-icon="${ico}"></i><span><b>${b}</b>${s}</span></li>`).join("")}
        </ul>
        <a class="btn ghost" href="praktisch.html">Alle praktische info ${ic("arrow")}</a>
      </div>
    </div>
  </section>

  <section class="band" id="agenda">
    <div class="wrap rules">
      <div class="reveal">
        <span class="eyebrow gold">${S.nl} in Blankenberge</span>
        <h2>Vaste <em class="gold">momenten</em>.</h2>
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
  ${freeBlock(`Nog vrij <em>${S.when}</em>.`, "De vrije nachten in dit seizoen, rechtstreeks uit onze agenda. Klik op een periode om ze aan te vragen.")}

  <section style="padding-top:0">
    <div class="wrap">
      <div class="group-title reveal"><h2>${P.extraTitle}</h2><span>${P.extraSub}</span></div>
      <div class="cards">${cardsHTML(P.extras)}</div>
      <div class="note reveal" style="margin-top:22px">${ic("pin")}<span>Meer adressen op wandelafstand vind je op de pagina <a href="omgeving.html">Omgeving</a>.</span></div>
    </div>
  </section>`;
};

const { site, apartments, season, S, pret, general } = await initSite("seizoen", (ctx) => (ctx.pret ? pretPage(ctx) : seasonPage(ctx)));

document.title = pret ? "Winterpret voor de deur | Seafox Winter" : S.page.title;

const fig = document.getElementById("plein");
const plein = general.find((p) => p.name === "plein");
if (plein) fig.innerHTML = `<img src="${plein.src}" alt="${plein.label}" loading="lazy"><figcaption>${fig.dataset.cap}</figcaption>`;
else fig.innerHTML = `<img src="${asset("assets/illustrations/" + S.scene)}" alt="${S.sceneAlt}" loading="lazy">`;

const win = pret ? [today > site.winter.from ? today : site.winter.from, site.winter.until] : seasonWindow(season, site);
await renderFreeNights(document.getElementById("free"), document.getElementById("free-note"), apartments, win, pret ? "Volzet tijdens Winterpret" : undefined);
