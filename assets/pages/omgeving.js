// Omgeving: wat er te doen is rond Seafox, te voet en iets verder weg.
import { ic, asset, initSite } from "../site.js";
import { MAP } from "../map.js";

const { general } = await initSite("omgeving", ({ S, pret }) => {
  // Een extra kaart die naar de pagina van het seizoen verwijst.
  const [ico, title, text] = pret
    ? ["skate", "Winterpret op het plein", "Een overdekte schaatsbaan en een kerstmarkt op het plein voor de deur."]
    : [S.page.extras[0][0], `${S.nl} aan zee`, S.tagline];
  const seasonCard = S.key === "summer" ? "" : `        <div class="card gold reveal d2"><i data-icon="${ico}"></i><span class="tag season">Nu</span><h3>${title}</h3><p>${text} <a class="link" href="seizoen.html" style="color:var(--gold)">Lees meer ${ic("arrow")}</a></p></div>`;
  return `
  <section class="page-hero" data-lights>
    <div class="wrap">
      <div>
        <span class="eyebrow">Omgeving</span>
        <h1>Blankenberge ligt <em>aan je voeten</em>.</h1>
        <p class="lead">Seafox ligt aan het Koning Leopold III-plein, boven het station. Strand, dijk, winkels en restaurants liggen op wandelafstand, en met trein of kusttram sta je zo in Brugge of een andere badstad.</p>
        <div class="chips">
          <span class="chip"><span data-icon="beach"></span>Strand om de hoek</span>
          <span class="chip"><span data-icon="train"></span>Station beneden</span>
          <span class="chip"><span data-icon="pin"></span>Kusttram voor de deur</span>
        </div>
      </div>
      <figure class="shot reveal" id="plein"></figure>
    </div>
  </section>

  <section class="tight">
    <div class="wrap">
      <div class="group-title reveal"><h2>Te voet vanuit Seafox</h2><span>Zee, dijk en stad</span></div>
      <div class="cards">
        <div class="card reveal"><i data-icon="beach"></i><span class="tag">Te voet</span><h3>Strand en zeedijk</h3><p>Een breed zandstrand met strandcabines en strandbars, en een lange dijk om te flaneren, te fietsen of een go-cart te huren.</p></div>
        <div class="card reveal d1"><i data-icon="wave"></i><span class="tag">Te voet</span><h3>Belgium Pier</h3><p>De pier van Blankenberge loopt 350 meter de zee in. Het art-decogebouw uit 1933 is een mooi eindpunt voor een strandwandeling.</p></div>
        <div class="card reveal d2"><i data-icon="fish"></i><span class="tag">Te voet</span><h3>Sea Life</h3><p>Meer dan vijftig aquaria, pinguïns, otters en zeeleeuwen, en een opvangcentrum voor zeehonden. Ideaal bij minder weer.</p></div>
        <div class="card reveal"><i data-icon="ticket"></i><span class="tag">Te voet</span><h3>Leopoldpark</h3><p>Een stadspark met minigolf, tennis, kidkarting en een speelzone voor de kleinsten. Een vaste waarde voor gezinnen.</p></div>
        <div class="card reveal d1"><i data-icon="star"></i><span class="tag">Te voet</span><h3>Belle Epoque Centrum</h3><p>Drie gerestaureerde villa's vertellen met affiches, foto's en film het verhaal van Blankenberge rond 1900.</p></div>
        <div class="card reveal d2"><i data-icon="bike"></i><span class="tag">Te voet</span><h3>Lustige Velodroom</h3><p>Een houten piste met de gekste fietsen. Al generaties lang een klassieker op de dijk.</p></div>
        <div class="card reveal"><i data-icon="sun"></i><span class="tag">Te voet</span><h3>Jachthaven en Paravang</h3><p>Slenter langs de boten in de jachthaven tot aan de Paravang, het belle-epoquewindscherm waar je uit de wind op een bankje zit.</p></div>
        <div class="card reveal d1"><i data-icon="shop"></i><span class="tag">Te voet</span><h3>Winkelen en eten</h3><p>De winkelstraten, terrassen en restaurants van het centrum beginnen aan het plein. Het casino ligt op de dijk.</p></div>
${seasonCard}
      </div>

      <div class="group-title reveal"><h2>Iets verder weg</h2><span>Met fiets, trein of tram</span></div>
      <div class="cards">
        <div class="card reveal"><i data-icon="bird"></i><span class="tag">Fiets</span><h3>Uitkerkse Polder</h3><p>Een weids natuurgebied vol weide- en trekvogels, net buiten de stad. Start bij het bezoekerscentrum en wandel of fiets door de polders.</p></div>
        <div class="card reveal d1"><i data-icon="train"></i><span class="tag">Trein</span><h3>Brugge</h3><p>De trein naar Brugge vertrekt beneden in het gebouw. Je staat in een mum van tijd tussen de reien, het Belfort en de chocoladewinkels.</p></div>
        <div class="card reveal d2"><i data-icon="pin"></i><span class="tag">Tram</span><h3>De kust met de kusttram</h3><p>De kusttram rijdt langs de hele Belgische kust. Stap op aan het plein en bezoek De Haan, Oostende of Knokke-Heist.</p></div>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap split">
      <div class="reveal">
        <span class="eyebrow">Zo kom je er</span>
        <h2>Met de trein tot <em>aan de deur</em>.</h2>
        <p class="lead">Blankenberge is een eindstation, en Seafox ligt er recht boven. Je hebt hier geen auto nodig.</p>
        <ul class="rule-list">
          <li><span data-icon="train"></span><b>Met de trein</b><span>Stap uit in Blankenberge. De ingang van het gebouw is naast de krantenwinkel.</span></li>
          <li><span data-icon="car"></span><b>Met de auto</b><span>Parkeren kan in de betalende Indigo-parking vlakbij. In de straten rond het station betaal je ook, maar minder.</span></li>
          <li><span data-icon="pin"></span><b>Adres</b><span>Koning Leopold III-plein 15, 8370 Blankenberge</span></li>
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
        <span class="eyebrow">Zin gekregen?</span>
        <h2>Kies je <em>appartement</em>.</h2>
        <p>Bekijk de drie appartementen en vraag je verblijf rechtstreeks aan.</p>
        <a class="btn" href="./#appartementen">Bekijk de appartementen <span data-icon="arrow"></span></a>
      </div>
    </div>
  </section>

  `;
});

const plein = general.find((p) => p.name === "plein");
document.getElementById("plein").innerHTML = plein
  ? `<img src="${plein.src}" alt="${plein.label}"><figcaption>${plein.label}</figcaption>`
  : `<img src="${asset("assets/illustrations/kust.svg")}" alt="Illustratie van de kust van Blankenberge">`;
