// Alle vaste teksten van de pagina's, in het Nederlands. Dit is de bron.
// De andere talen (fr, en, de) hebben een bestand met precies dezelfde sleutels.
// Waar een getal of een naam in de zin komt, staat een kleine functie: (n) => `...`.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.
export const UI = {
  // ---------------------------------------------------------------- de centrale pagina (index.html)
  landing: {
    title: "Seafox Blankenberge | Eén adres aan zee, vier seizoenen",
    desc: "Seafox: drie vakantieappartementen met dakzwembad in het centrum van Blankenberge, boven het station en vlak bij het strand. Kies je seizoen: lente, zomer, herfst of winter.",
    eyebrow: "Blankenberge · Belgische kust",
    h1: "Eén adres aan zee. <em>Vier seizoenen.</em>",
    now: "Nu",
    panelAria: (edition, season) => `Seafox ${edition}: ${season} aan zee`,
  },
  // ---------------------------------------------------------------- de plattegrond (namen in hoofdletters blijven kort)
  map: {
    alt: "Schematische kaart van Blankenberge met Seafox bij het station",
    sea: "NOORDZEE", beach: "STRAND", promenade: "ZEEDIJK", pier: "Pier", marina: "Jachthaven",
    tram: "KUSTTRAM", station: "STATION", toBeach: "NAAR HET STRAND", shops: "WINKELSTRAAT",
  },
  // ---------------------------------------------------------------- overal
  c: {
    langLabel: "Taal",
    nav: { apartments: "Appartementen", area: "Omgeving", practical: "Praktisch", book: "Boek rechtstreeks", menu: "Menu" },
    homeAria: (edition) => `Seafox ${edition}, startpagina`,
    pickSeason: "Kies een ander seizoen",
    pickSeasonAria: (edition) => `${edition}: kies een ander seizoen`,
    footer: {
      seasons: "Seafox in vier seizoenen", allSeasons: "Alle seizoenen",
      apartments: "Appartementen", discover: "Ontdek", area: "Omgeving", practical: "Praktische info", pool: "Dakzwembad", contact: "Contact",
      legal: "Inchecken vanaf 15 uur · Uitchecken voor 11 uur",
    },
    finder: { apt: "Appartement", arr: "Aankomst", dep: "Vertrek", go: "Bekijk", avg: "gemiddeld op Airbnb", reviews: "gastenreviews", selfCheckin: "Self check-in" },
    persShort: (n) => `${n} pers.`,
    guests: (n) => `${n} gasten`,
    bedrooms: (n) => `${n} slaapkamer${n > 1 ? "s" : ""}`,
    nights: (n) => `${n} nacht${n > 1 ? "en" : ""}`,
    allPhotos: (n, label) => `Alle ${n} ${label.toLowerCase()}`,
    // Score uit data/apartments.json: "4,69 uit 5 (83 reviews)", eventueel gevolgd door ", Gastenfavoriet".
    rating: (score, count, favourite) => `${score} uit 5 (${count} reviews)${favourite ? ", Gastenfavoriet" : ""} op Airbnb`,
    photos: (n) => `${n} foto's`,
    dateRange: (from, to) => `${from} tot ${to}`,
    viewBook: "Bekijk en boek",
    allPractical: "Alle praktische info",
    seasonIn: (season) => `${season} in Blankenberge`,
    lb: { close: "Sluiten", prev: "Vorige foto", next: "Volgende foto" },
    free: {
      fullPret: "Volzet tijdens Winterpret",
      none: "Geen vrije nachten in de agenda",
      down: "De agenda is nu even niet bereikbaar. Bekijk de beschikbaarheid op de pagina van elk appartement.",
      range: (from, to) => `<b>${from}</b> tot <b>${to}</b>`,
      more: (n) => `En nog ${n} vrije periode${n > 1 ? "s" : ""} in de kalender`,
      view: "Bekijk het appartement",
      updated: (when) => `Agenda laatst bijgewerkt: ${when}. Vertrekken kan ook op een dag waarop een volgende gast aankomt.`,
    },
  },

  // ---------------------------------------------------------------- startpagina van een seizoen
  home: {
    stripEyebrow: (inThe) => `Blankenberge ${inThe}`,
    poolAlt: "Illustratie van het zwembad op het dak bij zonsondergang",
    sketch: "Sfeerbeeld",
    poolEyebrow: "Het dakzwembad",
    // Vier cijfers onder de opening: [groot, bijschrift].
    stats: (score) => [
      ["3", "Appartementen in één gebouw"],
      [`${score}<small>/ 5</small>`, "Gemiddelde score van gasten"],
      ["236", "Reviews op Airbnb"],
      ["15<small>uur</small>", "Self check-in vanaf"],
    ],
    aptsEyebrow: "Onze appartementen",
    badgePool: ["Dakzwembad", "verwarmd, april tot oktober"],
    badgeScore: (score) => `${score} op 5`,
    badgeReviews: (n) => `${n} reviews`,
    place: {
      eyebrow: "Ligging",
      h2: "Alles op <em>wandelafstand</em>.",
      lead: "Seafox ligt aan het Koning Leopold III-plein, recht boven het station. Omdat het een eindstation is, hoor je amper treinen. De dijk en de winkelstraten liggen om de hoek.",
      near: [
        ["beach", "Strand en zeedijk", "Een korte wandeling"],
        ["train", "Station", "Beneden in het gebouw"],
        ["pin", "Kusttram", "Halte voor de deur"],
        ["car", "Parkeren", "Indigo-parking vlakbij"],
      ],
      entrance: "De ingang is naast de krantenwinkel.",
      discover: "Ontdek de omgeving",
      maps: "Open in Google Maps",
    },
    stay: {
      eyebrow: "Je verblijf",
      h2: "Zorgeloos <em>aankomen</em>.",
      lead: "Geen sleuteloverdracht, geen wachttijden. Je boekt rechtstreeks bij ons en je sleutel zit in je telefoon.",
      // De tekst van de vierde stap komt uit het seizoen (step4).
      steps: [
        ["calendar", "Kies je data", "Bekijk de actuele beschikbaarheid per appartement en kies je aankomst en vertrek."],
        ["send", "Vraag aan", "Je betaalt niets vooraf. We bevestigen je aanvraag persoonlijk."],
        ["phone", "Sleutel in je telefoon", "Vanaf 15 uur open je de sleutelkluis met de app Master Lock Vault Home."],
        ["beach", "Geniet"],
      ],
    },
    rules: {
      eyebrow: "Goed om te weten",
      h2: "Thuis <em>bij ons</em>.",
      lead: "Een paar afspraken, zodat het voor iedereen in het gebouw aangenaam blijft.",
      list: [
        ["clock", "Inchecken vanaf 15 uur, uitchecken voor 11 uur", "Vroeger of later kan in overleg, als de planning het toelaat."],
        ["towel", "Lakens en handdoeken inbegrepen", "Per persoon een grote en een kleine handdoek en een set lakens."],
        ["dog", "Honden zijn welkom", "Alleen niet op de zetels of bedden."],
        ["nosmoke", "Volledig rookvrij", "Ook de terrassen en het dakterras. Roken kan beneden voor het gebouw."],
        ["moon", "Rust tussen 22 en 7 uur", "Er wonen ook vaste bewoners in het gebouw."],
      ],
    },
    cta: { text: "Zonder tussenpersoon, met een persoonlijke bevestiging van je gastheer.", button: "Kies je appartement" },
  },

  // ---------------------------------------------------------------- pagina van een appartement
  apt: {
    all: "Alle appartementen",
    poolCap: "Het dakzwembad, open van april tot oktober",
    inApt: ["In het appartement", "Wat je er vindt"],
    inBuilding: ["In het gebouw", "Zwembad, strand en station"],
    building: [
      ["pool", "Verwarmd dakzwembad (april tot oktober)"],
      ["key", "Self check-in met digitale sleutel"],
      ["train", "Station en kusttram aan de deur"],
      ["beach", "Strand op wandelafstand"],
      ["dog", "Honden welkom (niet op zetels of bedden)"],
      ["nosmoke", "Volledig rookvrij"],
    ],
    max: "maximaal",
    bathroom: "Badkamer",
    withLift: "met lift",
    rinkUntil: (date) => `Schaatsbaan voor de deur tot ${date}`,
    viewAvail: "Bekijk beschikbaarheid",
    photoN: (n, label) => `Foto ${n}: ${label}`,
    allPhotos: (n) => `Alle ${n} foto's`,
    seasonAt: (season) => `${season} bij Seafox`,
    others: ["Ook in hetzelfde gebouw", "De andere <em>appartementen</em>."],
    cal: {
      eyebrow: "Wanneer kom je?",
      h2: "Beschikbaarheid",
      prev: "Vorige maand", next: "Volgende maand",
      free: "Vrij", busy: "Bezet", yours: "Jouw keuze",
      how: "Klik op je aankomstdag en daarna op je vertrekdag.",
      howUpdated: (when) => `Klik op je aankomstdag en daarna op je vertrekdag. Laatst bijgewerkt: ${when}.`,
      // Maandag eerst.
      dow: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    },
    form: {
      h3: "Verblijf aanvragen",
      hint: "Je betaalt nu niets. Je krijgt eerst een prijsvoorstel per e-mail.",
      adults: "Volw.", kids: "Kind.", dog: "Hond", no: "Nee", yes: "Ja",
      name: "Naam", email: "E-mail", phone: "Telefoon", msg: "Bericht (optioneel)",
      send: "Aanvraag versturen",
      business: "Ik boek voor een bedrijf en wil een factuur", company: "Bedrijfsnaam", vat: "Btw-nummer", address: "Facturatieadres",
    },
    msg: {
      nightTaken: "Die nacht is al bezet. Kies een andere aankomstdag.",
      pickDeparture: "Kies nu je vertrekdag.",
      rangeTaken: "Er zit een bezette nacht in die periode. Kies een andere periode.",
      paramTaken: "Let op: deze periode is (deels) bezet. Kies andere data in de kalender.",
      invalidDates: "Kies een geldige aankomst- en vertrekdatum.",
      past: "De aankomstdatum ligt in het verleden.",
      taken: "Deze periode is (deels) bezet. Kies andere data.",
      tooMany: (name, max) => `${name} is geschikt voor maximaal ${max} gasten.`,
      nameEmail: "Vul je naam en een geldig e-mailadres in.",
      sent: "Je e-mailprogramma opent met je aanvraag. Verstuur die e-mail om af te ronden.",
      sending: "Je aanvraag wordt verstuurd…",
      received: "Bedankt! Je aanvraag is goed ontvangen. Je krijgt meteen een ontvangstbewijs per e-mail en daarna ons prijsvoorstel.",
      confirmed: "Bedankt! Je verblijf is bevestigd. De bevestiging staat in je mailbox.",
      offerSent: "Bedankt! Je prijsvoorstel staat in je mailbox. Aanvaard het via de link in de mail om te boeken.",
      company: "Vul de naam en het adres van het bedrijf in voor de factuur.",
      tooManyRequests: "Je hebt al enkele aanvragen verstuurd. Probeer het later opnieuw of mail ons rechtstreeks.",
    },
    // De e-mail met de aanvraag: onderwerp en de regels van het bericht.
    mail: {
      subject: (name, arr, dep) => `Aanvraag ${name}: ${arr} tot ${dep}`,
      body: (d) => [
        `Appartement: ${d.apt}`,
        `Aankomst: ${d.arr}`,
        `Vertrek: ${d.dep} (${d.nights} nachten)`,
        `Volwassenen: ${d.adults}, kinderen: ${d.kids}`,
        `Hond: ${d.dog}`,
        "",
        `Naam: ${d.name}`,
        `E-mail: ${d.email}`,
        `Telefoon: ${d.phone}`,
        "",
        d.msg,
      ],
    },
  },

  // ---------------------------------------------------------------- fotopagina van een seizoen
  sfeer: {
    eyebrow: (season) => `Sfeerbeelden · ${season}`,
    viewN: (n) => `Bekijk ${n} beelden`,
    toDo: (inThe) => `Te doen ${inThe}`,
    pickTheme: "Kies een thema",
    all: "Alles",
    photo: (label) => `Foto: ${label}`,
    pretProgramme: "Programma van Winterpret",
    fixedAndFree: "Vaste momenten en vrije nachten",
    also: (inThe) => `Ook ${inThe}`,
    stay: (inThe) => `Logeren ${inThe}`,
    stayH2: "Drie appartementen, <em>één adres</em>.",
    credits: "Fotoverantwoording",
    creditsText: "De sfeerbeelden op deze pagina komen van Wikimedia Commons en worden gedeeld onder een vrije licentie. Dank aan de fotografen.",
    unknown: "onbekend",
    source: "bron",
    photoBy: (artist) => `Foto: ${artist}`,
  },

  // ---------------------------------------------------------------- pagina over het seizoen
  seizoen: {
    availability: "Beschikbaarheid",
    viewFree: "Bekijk wat nog vrij is",
    fixed: "Vaste momenten",
    fixedH2: 'Vaste <em class="gold">momenten</em>.',
    squareCap: "Het plein voor de deur, gezien vanuit Seafox.",
    freeH2: (when) => `Nog vrij <em>${when}</em>.`,
    freeLead: "De vrije nachten in dit seizoen, rechtstreeks uit onze agenda. Klik op een periode om ze aan te vragen.",
    // link(tekst) maakt van de tekst een link naar de pagina Omgeving.
    more: (link) => `Meer adressen op wandelafstand vind je op de pagina ${link("Omgeving")}.`,
    // Zolang Winterpret op het plein staat, toont de winterpagina dit.
    pret: {
      title: "Winterpret voor de deur | Seafox Winter",
      alt: "Illustratie van een schaatsbaan en kerstmarkt bij avond",
      eyebrow: "Winter aan zee",
      h1: "Schaatsen en kerstmarkt <em>voor de deur</em>.",
      lead: (from, until) => `Van ${from} tot ${until} staat Winterpret Blankenberge op het Koning Leopold III-plein. Dat is het plein waar Seafox aan ligt.`,
      programme: "Programma",
      cards: [
        ["skate", "Overdekte schaatsbaan", "Een piste van ongeveer 650 m², overdekt, dus ook bij regen kun je schaatsen. Schaatsen huur je ter plaatse."],
        ["gift", "Kerstmarkt", "Kerstchalets met lekkers en cadeautjes, een glühweintoren en een reuzegrote ledbol als blikvanger."],
        ["mug", "Winterbar", "Opwarmen met iets warms, met zicht op de schaatsers. In het weekend zijn er optredens."],
      ],
      squareCap: "Op dit plein staat Winterpret. Foto genomen vanuit Seafox.",
      split: {
        eyebrow: "Op het plein voor de deur",
        h2: "Van je zetel naar <em>de piste</em>.",
        lead: "Seafox ligt aan het plein zelf. Je trekt je jas aan, neemt de lift naar beneden en je staat tussen de kerstchalets. Na het schaatsen sta je zo weer binnen in de warmte.",
      },
      facts: [
        ["ticket", "Toegang 6 euro, schaatsverhuur 6 euro", "Volgens Toerisme Blankenberge"],
        ["clock", "Elke dag open vanaf 11 uur", "De piste sluit een uur voor sluitingstijd"],
        ["users", "Voor kinderen", "Kinderanimatie op woensdagnamiddag"],
      ],
      // link(tekst) maakt van de tekst een link naar de website van Toerisme Blankenberge.
      note: (link) => `Uren, prijzen en programma komen van de organisator en kunnen wijzigen. Kijk voor je vertrek even op ${link("de website van Toerisme Blankenberge")}.`,
      datesH2: 'Data om te <em class="gold">onthouden</em>.',
      datesLead: "Een greep uit wat er op het plein gebeurt. Het volledige programma vind je bij Toerisme Blankenberge.",
      fullProgramme: "Volledig programma",
      freeH2: "Nog vrij <em>deze winter</em>.",
      freeLead: "De vrije nachten tijdens Winterpret, rechtstreeks uit onze agenda. Klik op een periode om ze aan te vragen.",
      alsoTitle: "Ook leuk in de winter", alsoSub: "Uitwaaien en opwarmen",
      // Het vierde veld is de tekst van een link naar de pagina Omgeving.
      also: [
        ["beach", "Uitwaaien op het strand", "In de winter heb je het strand bijna voor jezelf. Wandel tot aan de pier en warm daarna op in een van de zaken op de dijk."],
        ["fish", "Binnen bij slecht weer", "Sea Life en het Belle Epoque Centrum zijn leuke uitstappen als het buiten te guur is.", "Meer in de omgeving"],
        ["train", "Kerst in Brugge", "De trein naar Brugge vertrekt beneden in het gebouw. Ook daar is het in de kerstperiode extra sfeervol."],
      ],
      poolNote: "Goed om te weten: het dakzwembad is open van april tot oktober en dus gesloten in de winter.",
    },
  },

  // ---------------------------------------------------------------- pagina Omgeving
  omg: {
    title: (edition) => `Omgeving | Seafox ${edition}`,
    h1: "Blankenberge ligt <em>aan je voeten</em>.",
    lead: "Seafox ligt aan het Koning Leopold III-plein, boven het station. Strand, dijk, winkels en restaurants liggen op wandelafstand, en met trein of kusttram sta je zo in Brugge of een andere badstad.",
    chips: [["beach", "Strand om de hoek"], ["train", "Station beneden"], ["pin", "Kusttram voor de deur"]],
    // Kaarten: [icoon, hoe je er komt, naam, tekst, plek van de foto]. De plek (laatste veld) niet vertalen.
    must: ["Niet te missen", "Te voet of met de fiets"],
    mustCards: [
      ["beach", "Te voet", "Strand en zeedijk", "Een breed zandstrand met strandcabines en strandbars, en een lange dijk om te flaneren, te fietsen of een go-cart te huren.", "strand"],
      ["wave", "Te voet", "Belgium Pier", "De pier van Blankenberge loopt 350 meter de zee in. Het art-decogebouw uit 1933 is een mooi eindpunt voor een strandwandeling.", "pier"],
      ["fish", "Te voet", "Sea Life", "Meer dan vijftig aquaria, pinguïns, otters en zeeleeuwen, en een opvangcentrum voor zeehonden. Ideaal bij minder weer.", "sealife"],
      ["ticket", "Te voet", "Leopoldpark", "Een stadspark met minigolf, tennis, kidkarting en een speelzone voor de kleinsten. Een vaste waarde voor gezinnen.", "park"],
      ["sun", "Te voet", "Jachthaven en Paravang", "Slenter langs de boten in de jachthaven tot aan de Paravang, het belle-epoquewindscherm waar je uit de wind op een bankje zit.", "haven"],
      ["bird", "Fiets", "Uitkerkse Polder", "Een weids natuurgebied vol weide- en trekvogels, net buiten de stad. Start bij het bezoekerscentrum en wandel of fiets door de polders.", "polder"],
    ],
    near: ["Ook dichtbij", "Te voet, met trein of tram"],
    nearCards: [
      ["star", "Te voet", "Belle Epoque Centrum", "Drie gerestaureerde villa's vertellen met affiches, foto's en film het verhaal van Blankenberge rond 1900."],
      ["bike", "Te voet", "Lustige Velodroom", "Een houten piste met de gekste fietsen. Al generaties lang een klassieker op de dijk."],
      ["shop", "Te voet", "Winkelen en eten", "De winkelstraten, terrassen en restaurants van het centrum beginnen aan het plein. Het casino ligt op de dijk."],
      ["train", "Trein", "Brugge", "De trein naar Brugge vertrekt beneden in het gebouw. Je staat in een mum van tijd tussen de reien, het Belfort en de chocoladewinkels."],
      ["pin", "Tram", "De kust met de kusttram", "De kusttram rijdt langs de hele Belgische kust. Stap op aan het plein en bezoek De Haan, Oostende of Knokke-Heist."],
    ],
    // De extra kaart over het seizoen.
    pretCard: ["Winterpret op het plein", "Een overdekte schaatsbaan en een kerstmarkt op het plein voor de deur."],
    bySea: (season) => `${season} aan zee`,
    now: "Nu",
    readMore: "Lees meer",
    photosLink: (navLabel, inThe) => `${navLabel}: Blankenberge ${inThe}`,
    route: {
      eyebrow: "Zo kom je er",
      h2: "Met de trein tot <em>aan de deur</em>.",
      lead: "Blankenberge is een eindstation, en Seafox ligt er recht boven. Je hebt hier geen auto nodig.",
      list: [
        ["train", "Met de trein", "Stap uit in Blankenberge. De ingang van het gebouw is naast de krantenwinkel."],
        ["car", "Met de auto", "Parkeren kan in de betalende Indigo-parking vlakbij. In de straten rond het station betaal je ook, maar minder."],
        ["pin", "Adres", "Koning Leopold III-plein 15, 8370 Blankenberge"],
      ],
    },
    cta: { eyebrow: "Zin gekregen?", h2: "Kies je <em>appartement</em>.", text: "Bekijk de drie appartementen en vraag je verblijf rechtstreeks aan.", button: "Bekijk de appartementen" },
    coastAlt: "Illustratie van de kust van Blankenberge",
  },

  // ---------------------------------------------------------------- pagina Praktisch
  prak: {
    title: (edition) => `Praktische info | Seafox ${edition}`,
    h1: "Alles voor een <em>zorgeloos</em> verblijf.",
    lead: "De antwoorden op de vragen die gasten ons het vaakst stellen. Staat je vraag er niet bij? Stuur ons gerust een bericht.",
    chips: [["clock", "Inchecken vanaf 15 uur"], ["clock", "Uitchecken voor 11 uur"], ["key", "Self check-in"]],
    topics: "Onderwerpen",
    // Veelgestelde vragen per onderwerp. Elke vraag: [vraag, alinea, alinea ...]. De id en het icoon niet vertalen.
    groups: [
      { id: "aankomst", icon: "key", title: "Aankomst en vertrek", items: [
        ["Vanaf wanneer kan ik inchecken en wanneer moet ik uitchecken?", "Inchecken kan vanaf 15 uur, uitchecken doe je voor 11 uur. Wil je vroeger aankomen of later vertrekken? Vraag het ons. Als de planning het toelaat, regelen we dat graag."],
        ["Hoe kom ik binnen?", "Je checkt zelf in, zonder sleuteloverdracht. Je sleutel haal je uit een sleutelkluis die je opent met de gratis app Master Lock Vault Home op je telefoon.", "Voor je aankomst krijg je van ons een link en een stap-voor-stapuitleg. Installeer de app best al thuis, dan loopt het bij aankomst vlot."],
        ["Wat als ik 's avonds laat aankom?", "Dat is geen probleem. Omdat je zelf incheckt, kan je op elk uur aankomen. Voor een late aankomst krijg je van ons vooraf de nodige instructies voor de buitendeur."],
        ["Waar is de ingang?", "Het adres is Koning Leopold III-plein 15, 8370 Blankenberge. De ingang van het gebouw is naast de krantenwinkel. De drie appartementen liggen in hetzelfde gebouw en zijn bereikbaar met de lift."],
      ] },
      { id: "boeken", icon: "calendar", title: "Boeken en betalen", items: [
        ["Hoe boek ik rechtstreeks?", "Kies een appartement, duid je aankomst en vertrek aan in de kalender en verstuur je aanvraag. Wij bekijken ze persoonlijk en sturen je zo snel mogelijk een prijsvoorstel. Zodra je dat aanvaardt, ligt je verblijf vast."],
        ["Moet ik online betalen?", "Nee. Je betaalt niets bij je aanvraag. Na het aanvaarden van ons prijsvoorstel betaal je per overschrijving: 10% voorschot, de rest ten laatste 2 dagen voor je aankomst. Boek je voor een bedrijf, dan krijg je een factuur."],
        ["Klopt de kalender op de website?", "Ja. De beschikbaarheid wordt meerdere keren per uur gelijkgezet met onze andere boekingskanalen. Bij elke kalender zie je wanneer die het laatst is bijgewerkt."],
      ] },
      { id: "appartement", icon: "bed", title: "In het appartement", items: [
        ["Zijn lakens en handdoeken inbegrepen?", "Ja. Per persoon liggen er een grote en een kleine handdoek en een set lakens klaar. De bedden zijn opgemaakt als je aankomt.", "Extra beddengoed of handdoeken nodig? Dat kan tegen 6 euro per wasbeurt en 9 euro per droogbeurt."],
        ["Is er wifi?", "Ja, in elk appartement is er gratis wifi. De gegevens om in te loggen krijg je samen met je aankomstinfo."],
        ["Kan ik zelf koken?", "Ja. Elk appartement heeft een volledig uitgeruste keuken. Supermarkten, bakkers en restaurants vind je op wandelafstand."],
        ["Komen jullie met een baby of kleine kinderen?", "Seafox 301 is ingericht voor gezinnen en heeft een stapelbed, net als Seafox 303. Heb je een reisbedje nodig? Vermeld het bij je aanvraag, dan bekijken we wat mogelijk is."],
      ] },
      { id: "zwembad", icon: "pool", title: "Zwembad", items: [
        ["Wanneer is het dakzwembad open?", "Het verwarmde zwembad op het dak is open van april tot oktober, overdag en als het weer het toelaat. Er zijn geen vaste uren. In de winter is het zwembad gesloten."],
        ["Waar is het zwembad en wie mag er zwemmen?", "Het zwembad ligt op de vierde verdieping, op het dak van het gebouw, met ligbedden errond. Het is er alleen voor bewoners en gasten van het gebouw.", "Neem altijd je sleutel mee naar boven. Je hebt hem nodig om weer binnen te kunnen."],
        ["Zijn er regels aan het zwembad?", "Eten, drinken en grote opblaasbare speeltuigen zijn niet toegelaten aan het zwembad. Het dakterras is rookvrij."],
      ] },
      { id: "huisregels", icon: "heart", title: "Huisregels", items: [
        ["Mag mijn hond mee?", "Ja, honden zijn welkom. We vragen alleen om ze niet op de zetels of de bedden te laten."],
        ["Mag ik roken?", "Het hele gebouw is rookvrij: de appartementen, de terrassen en het dakterras. Roken kan beneden voor het gebouw. Bij peuken of rookgeur rekenen we een extra kost aan."],
        ["Zijn er stille uren?", "In het gebouw wonen ook vaste bewoners. We vragen om tussen 22 uur en 7 uur geen lawaai te maken."],
        ["Wat doe ik met mijn afval?", "We sorteren. Hoe dat precies werkt in het gebouw, lees je in de info die je bij aankomst krijgt."],
      ] },
      { id: "bereikbaarheid", icon: "car", title: "Parkeren en vervoer", items: [
        ["Waar kan ik parkeren?", "Vlakbij ligt de betalende Indigo-parking. In de straten rond het station kan je ook parkeren. Dat is ook betalend, maar een stuk goedkoper."],
        ["Kan ik met de trein komen?", "Zeker. Seafox ligt recht boven het station van Blankenberge. Omdat het een eindstation is, heb je weinig last van treinlawaai. De kusttram stopt aan het plein."],
        ["Wat is er te doen in de buurt?", 'Heel wat. Het strand, de pier, Sea Life en het Leopoldpark liggen op wandelafstand. Bekijk onze tips op de pagina <a href="omgeving.html">Omgeving</a>.'],
      ] },
    ],
    // mail is de link met het e-mailadres.
    contact: { h3: "Nog een vraag?", text: (mail) => `Stuur een e-mail naar ${mail}. We antwoorden persoonlijk.` },
    guests: { h3: "Info voor gasten met een boeking", text: "Je toegang, de wegbeschrijving in het gebouw en de wifi-gegevens zijn alleen voor gasten. Je ontvangt ze van ons voor je aankomst." },
    cta: { eyebrow: "Klaar voor zeelucht?", h2: "Boek <em>rechtstreeks</em> bij Seafox." },
  },
};
