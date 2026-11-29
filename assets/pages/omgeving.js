// Omgeving: wat er te doen is rond Seafox, te voet en iets verder weg.
import { ic, asset, initSite } from "../site.js";
import { MAP } from "../map.js";
import { U, setMeta } from "../i18n.js";

const O = U.omg;

const { general, S } = await initSite("omgeving", ({ S, pret, place }) => {
  // Kaart van een plek. Is er een sfeerbeeld van, dan staat dat bovenaan (liefst een van dit seizoen).
  const card = (i, ico, tag, title, text, where) => {
    const p = where && place(where);
    return `        <div class="card ${p ? "has-pic" : ""} reveal ${i % 3 ? "d" + (i % 3) : ""}">${p ? `<img class="card-pic" src="${p.small}" alt="${p.label}" loading="lazy">` : `<i data-icon="${ico}"></i>`}<span class="tag">${tag}</span><h3>${title}</h3><p>${text}</p></div>`;
  };
  // Een extra kaart die naar de pagina van het seizoen verwijst.
  const [ico, title, text] = pret
    ? ["skate", ...O.pretCard]
    : [S.page.extras[0][0], O.bySea(S.name), S.tagline];
  const seasonCard = S.key === "summer" ? "" : `        <div class="card gold reveal d2"><i data-icon="${ico}"></i><span class="tag season">${O.now}</span><h3>${title}</h3><p>${text} <a class="link" href="seizoen.html" style="color:var(--gold)">${O.readMore} ${ic("arrow")}</a></p></div>`;
  return `
  <section class="page-hero" data-lights>
    <div class="wrap">
      <div>
        <span class="eyebrow">${U.c.nav.area}</span>
        <h1>${O.h1}</h1>
        <p class="lead">${O.lead}</p>
        <div class="chips">
          ${O.chips.map(([ico, text]) => `<span class="chip"><span data-icon="${ico}"></span>${text}</span>`).join("\n          ")}
        </div>
      </div>
      <figure class="shot reveal" id="plein"></figure>
    </div>
  </section>

  <section class="tight">
    <div class="wrap">
      <div class="group-title reveal"><h2>${O.must[0]}</h2><span>${O.must[1]}</span></div>
      <div class="cards">
${O.mustCards.map((c, i) => card(i, ...c)).join("\n")}
      </div>

      <div class="group-title reveal"><h2>${O.near[0]}</h2><span>${O.near[1]}</span></div>
      <div class="cards">
${O.nearCards.map((c, i) => card(i, ...c)).join("\n")}
${seasonCard}
      </div>
      <p class="more-link reveal"><a class="btn ghost" href="sfeer.html">${O.photosLink(S.nav.sfeer, S.inThe)} <span data-icon="arrow"></span></a></p>
    </div>
  </section>

  <section class="band">
    <div class="wrap split">
      <div class="reveal">
        <span class="eyebrow">${O.route.eyebrow}</span>
        <h2>${O.route.h2}</h2>
        <p class="lead">${O.route.lead}</p>
        <ul class="rule-list">
          ${O.route.list.map(([ico, b, span]) => `<li><span data-icon="${ico}"></span><b>${b}</b><span>${span}</span></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="map reveal d1">
        ${MAP}
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="cta-card reveal">
        <span class="eyebrow">${O.cta.eyebrow}</span>
        <h2>${O.cta.h2}</h2>
        <p>${O.cta.text}</p>
        <a class="btn" href="./#appartementen">${O.cta.button} <span data-icon="arrow"></span></a>
      </div>
    </div>
  </section>

  `;
});

const plein = general.find((p) => p.name === "plein");
document.getElementById("plein").innerHTML = plein
  ? `<img src="${plein.src}" alt="${plein.label}"><figcaption>${plein.label}</figcaption>`
  : `<img src="${asset("assets/illustrations/kust.svg")}" alt="${O.coastAlt}">`;

setMeta(O.title(S.edition));
