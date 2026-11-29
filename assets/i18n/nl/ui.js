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
};
