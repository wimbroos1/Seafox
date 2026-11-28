// Praktische info: de vragen die gasten het vaakst stellen. Alleen publieke info.
import { initSite } from "../site.js";

const PAGE = `
  <section class="page-hero solo" data-lights>
    <div class="wrap">
      <div>
        <span class="eyebrow">Praktische info</span>
        <h1>Alles voor een <em>zorgeloos</em> verblijf.</h1>
        <p class="lead">De antwoorden op de vragen die gasten ons het vaakst stellen. Staat je vraag er niet bij? Stuur ons gerust een bericht.</p>
        <div class="chips">
          <span class="chip"><span data-icon="clock"></span>Inchecken vanaf 15 uur</span>
          <span class="chip"><span data-icon="clock"></span>Uitchecken voor 11 uur</span>
          <span class="chip"><span data-icon="key"></span>Self check-in</span>
        </div>
      </div>
    </div>
  </section>

  <section class="tight">
    <div class="wrap faq">
      <nav class="faq-nav" aria-label="Onderwerpen">
        <a href="#aankomst"><span data-icon="key"></span>Aankomst en vertrek</a>
        <a href="#boeken"><span data-icon="calendar"></span>Boeken en betalen</a>
        <a href="#appartement"><span data-icon="bed"></span>In het appartement</a>
        <a href="#zwembad"><span data-icon="pool"></span>Zwembad</a>
        <a href="#huisregels"><span data-icon="heart"></span>Huisregels</a>
        <a href="#bereikbaarheid"><span data-icon="car"></span>Parkeren en vervoer</a>
        <a href="#contact"><span data-icon="mail"></span>Contact</a>
      </nav>

      <div>
        <div class="faq-group" id="aankomst">
          <h2><i data-icon="key"></i>Aankomst en vertrek</h2>
          <details open><summary>Vanaf wanneer kan ik inchecken en wanneer moet ik uitchecken?</summary><div><p>Inchecken kan vanaf 15 uur, uitchecken doe je voor 11 uur. Wil je vroeger aankomen of later vertrekken? Vraag het ons. Als de planning het toelaat, regelen we dat graag.</p></div></details>
          <details><summary>Hoe kom ik binnen?</summary><div><p>Je checkt zelf in, zonder sleuteloverdracht. Je sleutel haal je uit een sleutelkluis die je opent met de gratis app Master Lock Vault Home op je telefoon.</p><p>Voor je aankomst krijg je van ons een link en een stap-voor-stapuitleg. Installeer de app best al thuis, dan loopt het bij aankomst vlot.</p></div></details>
          <details><summary>Wat als ik 's avonds laat aankom?</summary><div><p>Dat is geen probleem. Omdat je zelf incheckt, kan je op elk uur aankomen. Voor een late aankomst krijg je van ons vooraf de nodige instructies voor de buitendeur.</p></div></details>
          <details><summary>Waar is de ingang?</summary><div><p>Het adres is Koning Leopold III-plein 15, 8370 Blankenberge. De ingang van het gebouw is naast de krantenwinkel. De drie appartementen liggen in hetzelfde gebouw en zijn bereikbaar met de lift.</p></div></details>
        </div>

        <div class="faq-group" id="boeken">
          <h2><i data-icon="calendar"></i>Boeken en betalen</h2>
          <details><summary>Hoe boek ik rechtstreeks?</summary><div><p>Kies een appartement, duid je aankomst en vertrek aan in de kalender en verstuur je aanvraag. Wij bekijken ze persoonlijk en bevestigen zo snel mogelijk. Pas na onze bevestiging ligt je verblijf vast.</p></div></details>
          <details><summary>Moet ik online betalen?</summary><div><p>Nee. Je betaalt niets bij je aanvraag. Bij de bevestiging spreken we met jou af hoe de betaling verloopt.</p></div></details>
          <details><summary>Klopt de kalender op de website?</summary><div><p>Ja. De beschikbaarheid wordt elk uur gelijkgezet met onze andere boekingskanalen. Bij elke kalender zie je wanneer die het laatst is bijgewerkt.</p></div></details>
        </div>

        <div class="faq-group" id="appartement">
          <h2><i data-icon="bed"></i>In het appartement</h2>
          <details><summary>Zijn lakens en handdoeken inbegrepen?</summary><div><p>Ja. Per persoon liggen er een grote en een kleine handdoek en een set lakens klaar. De bedden zijn opgemaakt als je aankomt.</p><p>Extra beddengoed of handdoeken nodig? Dat kan tegen 6 euro per wasbeurt en 9 euro per droogbeurt.</p></div></details>
          <details><summary>Is er wifi?</summary><div><p>Ja, in elk appartement is er gratis wifi. De gegevens om in te loggen krijg je samen met je aankomstinfo.</p></div></details>
          <details><summary>Kan ik zelf koken?</summary><div><p>Ja. Elk appartement heeft een volledig uitgeruste keuken. Supermarkten, bakkers en restaurants vind je op wandelafstand.</p></div></details>
          <details><summary>Komen jullie met een baby of kleine kinderen?</summary><div><p>Seafox 301 is ingericht voor gezinnen en heeft een stapelbed, net als Seafox 303. Heb je een reisbedje nodig? Vermeld het bij je aanvraag, dan bekijken we wat mogelijk is.</p></div></details>
        </div>

        <div class="faq-group" id="zwembad">
          <h2><i data-icon="pool"></i>Zwembad</h2>
          <details><summary>Wanneer is het dakzwembad open?</summary><div><p>Het verwarmde zwembad op het dak is open van april tot oktober, overdag en als het weer het toelaat. Er zijn geen vaste uren. In de winter is het zwembad gesloten.</p></div></details>
          <details><summary>Waar is het zwembad en wie mag er zwemmen?</summary><div><p>Het zwembad ligt op de vierde verdieping, op het dak van het gebouw, met ligbedden errond. Het is er alleen voor bewoners en gasten van het gebouw.</p><p>Neem altijd je sleutel mee naar boven. Je hebt hem nodig om weer binnen te kunnen.</p></div></details>
          <details><summary>Zijn er regels aan het zwembad?</summary><div><p>Eten, drinken en grote opblaasbare speeltuigen zijn niet toegelaten aan het zwembad. Het dakterras is rookvrij.</p></div></details>
        </div>

        <div class="faq-group" id="huisregels">
          <h2><i data-icon="heart"></i>Huisregels</h2>
          <details><summary>Mag mijn hond mee?</summary><div><p>Ja, honden zijn welkom. We vragen alleen om ze niet op de zetels of de bedden te laten.</p></div></details>
          <details><summary>Mag ik roken?</summary><div><p>Het hele gebouw is rookvrij: de appartementen, de terrassen en het dakterras. Roken kan beneden voor het gebouw. Bij peuken of rookgeur rekenen we een extra kost aan.</p></div></details>
          <details><summary>Zijn er stille uren?</summary><div><p>In het gebouw wonen ook vaste bewoners. We vragen om tussen 22 uur en 7 uur geen lawaai te maken.</p></div></details>
          <details><summary>Wat doe ik met mijn afval?</summary><div><p>We sorteren. Hoe dat precies werkt in het gebouw, lees je in de info die je bij aankomst krijgt.</p></div></details>
        </div>

        <div class="faq-group" id="bereikbaarheid">
          <h2><i data-icon="car"></i>Parkeren en vervoer</h2>
          <details><summary>Waar kan ik parkeren?</summary><div><p>Vlakbij ligt de betalende Indigo-parking. In de straten rond het station kan je ook parkeren. Dat is ook betalend, maar een stuk goedkoper.</p></div></details>
          <details><summary>Kan ik met de trein komen?</summary><div><p>Zeker. Seafox ligt recht boven het station van Blankenberge. Omdat het een eindstation is, heb je weinig last van treinlawaai. De kusttram stopt aan het plein.</p></div></details>
          <details><summary>Wat is er te doen in de buurt?</summary><div><p>Heel wat. Het strand, de pier, Sea Life en het Leopoldpark liggen op wandelafstand. Bekijk onze tips op de pagina <a href="omgeving.html">Omgeving</a>.</p></div></details>
        </div>

        <div class="faq-group" id="contact" style="margin-bottom:0">
          <h2><i data-icon="mail"></i>Contact</h2>
          <div class="lock">
            <i data-icon="mail"></i>
            <div>
              <h3 style="margin-bottom:6px">Nog een vraag?</h3>
              <p>Stuur een e-mail naar <a class="link" id="mail" href="mailto:info@seafox.be">info@seafox.be</a>. We antwoorden persoonlijk.</p>
            </div>
          </div>
          <div class="lock" style="margin-top:12px">
            <i data-icon="phone"></i>
            <div>
              <h3 style="margin-bottom:6px">Info voor gasten met een boeking</h3>
              <p>Je toegang, de wegbeschrijving in het gebouw en de wifi-gegevens zijn alleen voor gasten. Je ontvangt ze van ons voor je aankomst.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="cta-card reveal">
        <span class="eyebrow">Klaar voor zeelucht?</span>
        <h2>Boek <em>rechtstreeks</em> bij Seafox.</h2>
        <p>Zonder tussenpersoon, met een persoonlijke bevestiging van je gastheer.</p>
        <a class="btn" href="./#appartementen">Kies je appartement <span data-icon="arrow"></span></a>
      </div>
    </div>
  </section>

  `;

const { site } = await initSite("praktisch", () => PAGE);
const mail = document.getElementById("mail");
mail.textContent = site.email;
mail.href = `mailto:${site.email}`;
