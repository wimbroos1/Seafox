// Alle vaste teksten van de pagina's, in het Nederlands. Dit is de bron.
// De andere talen (fr, en, de) hebben een bestand met precies dezelfde sleutels.
// Waar een getal of een naam in de zin komt, staat een kleine functie: (n) => `...`.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.
export const UI = {
  // ---------------------------------------------------------------- overal
  c: {
    langLabel: "Taal",
    noscript: "Deze website heeft JavaScript nodig. Mail ons gerust op info@seafox.be.",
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
      hint: "Je betaalt nu niets. We bevestigen je aanvraag persoonlijk.",
      adults: "Volw.", kids: "Kind.", dog: "Hond", no: "Nee", yes: "Ja",
      name: "Naam", email: "E-mail", phone: "Telefoon", msg: "Bericht (optioneel)",
      send: "Aanvraag versturen",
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
};
