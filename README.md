# Seafox Blankenberge: website

Website voor seafox.be met de drie appartementen (207, 301, 303), beschikbaarheid gesynchroniseerd met Airbnb en een aanvraagformulier.

## Hoe het werkt

- **Inhoud** van de appartementen staat in `data/apartments.json`. De andere teksten staan in de pagina's zelf.
- **Beschikbaarheid uit Airbnb:** elk kwartier haalt GitHub (de workflow in `.github/workflows/sync-calendars.yml`) de Airbnb-agenda van elk appartement op en zet de bezette nachten in `data/availability.json`. De site toont die als bezet.
- **Directe boekingen naar Airbnb:** een boeking die je rechtstreeks krijgt, geef je in met een formulier op GitHub: Actions > "Rechtstreekse boeking toevoegen of verwijderen" > Run workflow. Kies het appartement en typ de dag van aankomst en de dag van vertrek (bijvoorbeeld 12-07-2027). Het formulier weigert een periode die al bezet is, zet de boeking in `data/direct-bookings.json` en werkt meteen de website en `ical/207.ics` (of 301, 303) bij. Airbnb leest die link en blokkeert de data ook, ten laatste na ongeveer drie uur. Zet nergens namen of gegevens van gasten: deze repo is openbaar.
- **Aanvragen:** het formulier opent een ingevulde e-mail naar het adres uit `data/site.json`. Er zijn geen online betalingen.

## Opbouw: Seafox centraal, vier seizoenen eronder

- `index.html` is **Seafox**, de centrale pagina. Ze toont de kust van Blankenberge in vier seizoenen naast elkaar; de bezoeker kiest er een. Meer staat er niet op: alle verdere links horen bij het gekozen seizoen.
- Elk seizoen is een eigen editie in een eigen map: `spring/` (Seafox Spring), `summer/` (Seafox Summer), `autumn/` (Seafox Autumn) en `winter/` (Seafox Winter).
- In elke map staan dezelfde zes pagina's: `index.html` (start), `appartement.html` (foto's, kalender en aanvraagformulier), `sfeer.html` (sfeerbeelden van Blankenberge in dat seizoen en wat er dan te doen is), `seizoen.html` (vaste momenten en de vrije nachten), `omgeving.html` en `praktisch.html` (veelgestelde vragen).
- Wie een seizoen kiest, blijft in dat seizoen: het menu, de appartementpagina's en de foto's horen er allemaal bij. Via het seizoenslabel naast het logo kies je een ander seizoen.

Die pagina's in de mappen zijn dunne omhulsels. De inhoud staat één keer, in `assets/pages/` (één bestand per soort pagina), en de teksten en beelden per seizoen staan in `assets/seasons.js`. Een tekst van de lente aanpassen doe je dus in `assets/seasons.js`. De kop en de voet komen uit `assets/site.js`. Komt er ooit een pagina of seizoen bij, dan maakt `node scripts/make-season-pages.mjs` de omhulsels opnieuw aan.

Oude adressen zoals `appartement.html` in de hoofdmap sturen vanzelf door naar de editie van het seizoen dat nu loopt.

## Ontwerp en foto's

De huisstijl (kleuren en lettertypes) staat bovenaan in `assets/style.css`. De illustraties staan in `assets/illustrations/`.

**Foto's** komen uit je eigen Airbnb-advertenties. De lijst staat in `data/photo-sources.json`: per appartement de foto's in de volgorde van de website, elk met een bijschrift (`label`) en de link naar de foto (`url`). De eerste foto is de hoofdfoto. Pas je dat bestand aan, dan haalt GitHub (de workflow "Foto's ophalen van Airbnb") de foto's opnieuw op en zet ze in `assets/photos/`. Je kan die workflow ook met de hand starten onder Actions.

**Sfeerbeelden per seizoen** zijn foto's van Blankenberge van Wikimedia Commons, gedeeld onder een vrije licentie. De keuze staat in `data/sfeer-sources.json`: per foto de titel op Commons, het seizoen, een bijschrift (`label`), een thema (`tag`) en eventueel `hero` (wisselt bovenaan de fotopagina), `strip` (staat in de strook op de startpagina), `name` (hoort bij een activiteit in `assets/seasons.js`) of `place` (hoort bij een kaart op de pagina Omgeving). Pas je dat bestand aan, dan haalt de workflow "Sfeerbeelden ophalen van Wikimedia Commons" de foto's op naar `assets/photos/sfeer/` en schrijft hij `assets/photos/sfeer.json`, met de naam van de fotograaf en de licentie. Die bronvermelding staat onderaan elke fotopagina en is verplicht; haal ze niet weg.

**Het zwembad.** De twee foto's van het dakzwembad komen ook uit de Airbnb-advertenties en staan in `data/photo-sources.json` onder `general` als `zwembad` (het blok "Het dakzwembad" op de startpagina van elk seizoen) en `zwembad-ligbedden` (het blok "In het gebouw" op de pagina van elk appartement). Een eigen foto gebruiken kan ook: zet ze als `assets/photos/algemeen/zwembad.jpg` (met een kleine versie `zwembad-s.jpg`) en laat bij die regel de `url` weg.

## De vier seizoenen

Elke editie heeft een eigen sfeer: een eigen accentkleur, een eigen openingsbeeld, een vos met een bloem, een herfstblad of een muts, en iets dat beweegt (bloesem in de lente, blaadjes in de herfst, sneeuw in de winter). Summer is de gewone versie met de fotocollage.

De centrale pagina toont met het label "Nu" welk seizoen loopt. De dag waarop elk seizoen begint staat in `data/site.json` onder `seasons` (maand-dag, bijvoorbeeld `"winter": "11-20"`).

**Winterpret.** Zolang Winterpret op het plein staat, opent Seafox Winter met de schaatsbaan en de kerstmarkt en toont de pagina van het seizoen het programma. Dat wordt geregeld in `data/site.json` onder `winter`:

- `"show": "auto"` toont Winterpret vanzelf van `showFrom` tot en met `until`. Daarna schakelt Seafox Winter over op de gewone winterteksten, zonder dat je iets hoeft te doen.
- `"show": "aan"` toont het altijd, `"show": "uit"` nooit.
- `from`, `until` en `events` zijn de data en het programma van Winterpret. Pas ze volgend jaar aan.

In hetzelfde bestand staat ook het e-mailadres (`email`) waar aanvragen naartoe gaan.

## Eenmalig instellen

1. **Airbnb-links als geheim bewaren.** In Airbnb: Agenda > Beschikbaarheid > Agenda's koppelen > Airbnb-agenda exporteren. Kopieer de link per appartement.
   In GitHub: Settings > Secrets and variables > Actions > New repository secret. Maak `AIRBNB_ICAL_207`, `AIRBNB_ICAL_301` en `AIRBNB_ICAL_303` aan.
2. **Website aanzetten.** GitHub: Settings > Pages > Source: "Deploy from a branch", branch `main`, map `/ (root)`. De site staat dan op het testadres `https://wimbroos1.github.io/Seafox/`. Vul pas bij Custom domain `seafox.be` in wanneer je klaar bent om live te gaan, en vink dan "Enforce HTTPS" aan zodra dat kan.
3. **Domein koppelen bij OVHcloud.** In de DNS-zone van seafox.be:
   - A-records voor `seafox.be` naar 185.199.108.153, 185.199.109.153, 185.199.110.153 en 185.199.111.153 (verwijder andere A-records voor het hoofddomein).
   - CNAME voor `www` naar `<jouw-github-naam>.github.io.`
   - Laat de MX-records (e-mail) ongemoeid.
4. **Directe boekingen in Airbnb importeren.** In Airbnb per appartement: Agenda > het appartement kiezen > Beschikbaarheid > Agenda's koppelen > Koppelen met een andere website. Plak in het vak voor een agenda van een andere website de link `https://wimbroos1.github.io/Seafox/ical/207.ics` (en 301, 303 bij de andere twee), geef hem de naam "Seafox website" en klik op Agenda toevoegen. Airbnb ververst die agenda zelf om de drie uur; met "Agenda vernieuwen" kan het meteen. Staat de site later op seafox.be, vervang dan de link door `https://seafox.be/ical/207.ics`.
