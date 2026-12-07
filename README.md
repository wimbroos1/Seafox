# Seafox Blankenberge: website

Website voor seafox.be met de drie appartementen (207, 301, 303), beschikbaarheid gesynchroniseerd met Airbnb en een aanvraagformulier. De site bestaat in vier talen: Nederlands, Frans, Engels en Duits.

## Hoe het werkt

- **Inhoud** van de appartementen staat in `data/apartments.json`. De andere teksten staan per taal in `assets/i18n/` (zie "Vier talen" hieronder).
- **Sinds 30 november 2026 draait seafox.be op OVH** (zie "Eigen server bij OVH" hieronder). Wat volgt over GitHub Pages en de GitHub-formulieren is geschiedenis: die workflows zijn weggehaald.
- **Beschikbaarheid uit Airbnb (vroeger):** elk kwartier haalt GitHub (de workflow in `.github/workflows/sync-calendars.yml`) de Airbnb-agenda van elk appartement op en zet de bezette nachten in `data/availability.json`. De site toont die als bezet.
- **Directe boekingen naar Airbnb:** een boeking die je rechtstreeks krijgt, geef je in met een formulier op GitHub: Actions > "Rechtstreekse boeking toevoegen of verwijderen" > Run workflow. Kies het appartement en typ de dag van aankomst en de dag van vertrek (bijvoorbeeld 12-07-2027). Het formulier weigert een periode die al bezet is, zet de boeking in `data/direct-bookings.json` en werkt meteen de website en `ical/207.ics` (of 301, 303) bij. Airbnb leest die link en blokkeert de data ook, ten laatste na ongeveer drie uur. Zet nergens namen of gegevens van gasten: deze repo is openbaar.
- **Aanvragen:** op GitHub Pages opent het formulier een ingevulde e-mail naar het adres uit `data/site.json`. Op de eigen server bij OVH gaat de aanvraag rechtstreeks binnen (zie hieronder). Er zijn geen online betalingen.

## Eigen server bij OVH (aanvragen, database en agenda's)

Naast de versie op GitHub Pages bestaat er een versie voor een OVH-webhosting (Starter of Personal) met PHP. Daarop werkt alles vanzelf:

- **Aanvragen** komen via het formulier rechtstreeks binnen (`php/www/api/aanvraag.php`). Ze worden bewaard, de gast krijgt meteen een ontvangstbewijs in zijn taal en Wim een mail met een link om met één klik te bevestigen of te weigeren. Bij een bevestiging krijgt de gast een mail en staan de nachten meteen in de agenda voor Airbnb. In het beheer kan "automatisch bevestigen" aan: dan wordt een vrije periode meteen geboekt.
- **Beheer** op `https://seafox.be/beheer/` (wachtwoord uit de secret `SEAFOX_BEHEER_WACHTWOORD`): aanvragen, eigen boekingen, nachten blokkeren of vrijgeven, en de stand van de Airbnb-agenda.
- **Agenda voor Airbnb:** `https://seafox.be/ical/207.ics` (en 301, 303) blijven dezelfde adressen, maar komen nu altijd actueel uit de database.
- **Agenda van Airbnb:** wordt minstens elk uur opgehaald: door een bezoeker van de kalender, door de geplande taak `seafox-prive/cron-sync.php` (als het pakket die heeft) en doordat GitHub de site elk uur aantikt. Lukt het zes uur niet, dan krijgt Wim één mail.
- **Database:** standaard SQLite in `seafox-prive/data/` (niets aan te maken). Wie toch de MySQL-database van OVH wil, zet de secrets `OVH_DB_HOST`, `OVH_DB_NAME`, `OVH_DB_USER`, `OVH_DB_PASSWORD`.

Opbouw op de server: `www/` is de website (de statische pagina's plus `php/www`), `seafox-prive/` staat ernaast en is niet via het web bereikbaar (code uit `php/prive`, `config.php` uit de secrets, en de map `data/` met database en sleutel). De workflow "Website naar OVH zetten" doet dat bij elke wijziging op main, maar pas als de secrets `OVH_FTP_HOST`, `OVH_FTP_USER` en `OVH_FTP_PASSWORD` bestaan. Geheimen (Airbnb-links, wachtwoorden) staan nooit in de repo.

Lokaal testen: `bash php/tests/run.sh` (start twee PHP-testservers en test formulier, mails, bevestigen, agenda's en beheer).

## Digitale sleutel (Master Lock kluisjes)

Gasten (Airbnb en seafox.be) openen het sleutelkluisje met de Master Lock Vault Enterprise-app, zodat de audit trail de gast bij naam noemt. Master Lock heeft geen publieke API, dus een robot doet de twee handelingen in het portaal.

- **Gastpagina** `/sleutel/` (4 talen): de gast geeft bevestigingscode + laatste 4 cijfers van het telefoonnummer (staan in de Airbnb-agenda) + naam + e-mail. Boekingen via seafox.be komen vanzelf in de wachtrij zodra ze bevestigd zijn.
- **Goedkeuring**: standaard krijgt Wim een mail met een link om toegang te geven (instelling in /beheer/ > Sleutels; later uit te zetten voor volledig automatisch).
- **Robot** `robot/sleutelrobot.mjs` (workflow `sleutelrobot.yml`, elk kwartier): haalt taken op via `/api/robot.php`, nodigt de gast uit in het portaal en zet op het kluisje een Individual Access voor het verblijf. Drie mislukte pogingen: mail aan Wim. Nooit verwijderen.
- **Alles staat uit** tot "Digitale sleutel" in /beheer/ > Sleutels aan staat en de secrets bestaan: `SEAFOX_ROBOT_SLEUTEL` (ook in de OVH-config), `VAULT_ROBOT_EMAIL`, `VAULT_ROBOT_PASSWORD`.
- Test: `bash php/tests/run.sh` (draait ook `php/tests/sleutel.php`). De portaalstappen van de robot zijn niet automatisch te testen; probeer eerst met `drooglop` en een testgast.

## Opbouw: Seafox centraal, vier seizoenen eronder

- `index.html` is **Seafox**, de centrale pagina. Ze toont de kust van Blankenberge in vier seizoenen naast elkaar; de bezoeker kiest er een. Meer staat er niet op: alle verdere links horen bij het gekozen seizoen.
- Elk seizoen is een eigen editie in een eigen map: `spring/` (Seafox Spring), `summer/` (Seafox Summer), `autumn/` (Seafox Autumn) en `winter/` (Seafox Winter).
- In elke map staan dezelfde zes pagina's: `index.html` (start), `appartement.html` (foto's, kalender en aanvraagformulier), `sfeer.html` (sfeerbeelden van Blankenberge in dat seizoen en wat er dan te doen is), `seizoen.html` (vaste momenten en de vrije nachten), `omgeving.html` en `praktisch.html` (veelgestelde vragen).
- Wie een seizoen kiest, blijft in dat seizoen: het menu, de appartementpagina's en de foto's horen er allemaal bij. Via het seizoenslabel naast het logo kies je een ander seizoen.

Die pagina's in de mappen zijn dunne omhulsels. De inhoud staat één keer, in `assets/pages/` (één bestand per soort pagina), en de teksten en beelden per seizoen staan in `assets/i18n/nl/seasons.js` (en in dezelfde map voor de andere talen). Een tekst van de lente aanpassen doe je dus daar. De kop en de voet komen uit `assets/site.js`. Komt er ooit een pagina of seizoen bij, dan maakt `node scripts/make-season-pages.mjs` de omhulsels opnieuw aan.

Oude adressen zoals `appartement.html` in de hoofdmap sturen vanzelf door naar de editie van het seizoen dat nu loopt.

## Vier talen

De site kiest zelf de taal van de bezoeker: Nederlands, Frans, Engels of Duits, volgens de taal van de browser. Wie een andere taal heeft ingesteld, krijgt Engels. Rechtsboven op elke pagina (en ook onderaan de pagina's van de seizoenen) staat een kleine taalkeuze om zelf te wisselen; die keuze wordt onthouden. Een link met `?lang=fr` (of `nl`, `en`, `de`) opent de site meteen in die taal, handig om door te sturen.

De teksten staan per taal in `assets/i18n/<taal>/`, met in elke map drie bestanden:

- `ui.js`: de vaste teksten van de pagina's (menu, knoppen, veelgestelde vragen, formulier, meldingen).
- `seasons.js`: de teksten per seizoen.
- `data.js`: de vertaling van wat in de gegevensbestanden in het Nederlands staat (de appartementen in `data/apartments.json`, de bijschriften van de foto's, het programma van Winterpret in `data/site.json`). Links staat de Nederlandse tekst, letterlijk zoals in het gegevensbestand, rechts de vertaling.

Het Nederlands is de bron. Pas je een Nederlandse tekst aan, pas dan ook de drie andere talen aan. Verander je een tekst in een gegevensbestand (bijvoorbeeld een bijschrift of een nieuw onderdeel van Winterpret), zet dan de nieuwe Nederlandse tekst met zijn vertaling in `data.js` van elke taal. Vergeet je dat, dan blijft die ene tekst gewoon in het Nederlands staan; de site blijft werken.

Controleren of alles volledig is doe je met `node scripts/check-translations.mjs`. Dat toont per taal wat ontbreekt of afwijkt.

## Ontwerp en foto's

De huisstijl (kleuren en lettertypes) staat bovenaan in `assets/style.css`. De illustraties staan in `assets/illustrations/`.

**Foto's** komen uit je eigen Airbnb-advertenties. De lijst staat in `data/photo-sources.json`: per appartement de foto's in de volgorde van de website, elk met een bijschrift (`label`) en de link naar de foto (`url`). De eerste foto is de hoofdfoto. Pas je dat bestand aan, dan haalt GitHub (de workflow "Foto's ophalen van Airbnb") de foto's opnieuw op en zet ze in `assets/photos/`. Je kan die workflow ook met de hand starten onder Actions.

**Sfeerbeelden per seizoen** zijn foto's van Blankenberge van Wikimedia Commons, gedeeld onder een vrije licentie. De keuze staat in `data/sfeer-sources.json`: per foto de titel op Commons, het seizoen, een bijschrift (`label`), een thema (`tag`) en eventueel `hero` (wisselt bovenaan de fotopagina), `strip` (staat in de strook op de startpagina), `name` (hoort bij een activiteit in `assets/i18n/nl/seasons.js`) of `place` (hoort bij een kaart op de pagina Omgeving). Pas je dat bestand aan, dan haalt de workflow "Sfeerbeelden ophalen van Wikimedia Commons" de foto's op naar `assets/photos/sfeer/` en schrijft hij `assets/photos/sfeer.json`, met de naam van de fotograaf en de licentie. Die bronvermelding staat onderaan elke fotopagina en is verplicht; haal ze niet weg.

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
