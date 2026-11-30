// Alle festen Texte der Seiten, auf Deutsch. Die Quelle ist assets/i18n/nl/ui.js: gleiche Schlüssel, gleicher Aufbau.
// Alle vaste teksten van de pagina's, in het Duits. De bron is assets/i18n/nl/ui.js: dezelfde sleutels, dezelfde opbouw.
// Gasten worden met "Sie" aangesproken. Iconen, id's en plekken niet vertalen.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.
export const UI = {
  // ---------------------------------------------------------------- de centrale pagina (index.html)
  landing: {
    title: "Seafox Blankenberge | Eine Adresse am Meer, vier Jahreszeiten",
    desc: "Seafox: drei Ferienwohnungen mit Dachpool im Zentrum von Blankenberge, über dem Bahnhof und ganz nah am Strand. Wählen Sie Ihre Jahreszeit: Frühling, Sommer, Herbst oder Winter.",
    eyebrow: "Blankenberge · Belgische Küste",
    h1: "Eine Adresse am Meer. <em>Vier Jahreszeiten.</em>",
    now: "Jetzt",
    panelAria: (edition, season) => `Seafox ${edition}: ${season} am Meer`,
  },
  // ---------------------------------------------------------------- de plattegrond (namen in hoofdletters blijven kort)
  map: {
    alt: "Schematische Karte von Blankenberge mit Seafox am Bahnhof",
    sea: "NORDSEE", beach: "STRAND", promenade: "PROMENADE", pier: "Pier", marina: "Jachthafen",
    tram: "KÜSTENTRAM", station: "BAHNHOF", toBeach: "ZUM STRAND", shops: "EINKAUFSSTRASSE",
  },
  // ---------------------------------------------------------------- overal
  c: {
    langLabel: "Sprache",
    nav: { apartments: "Apartments", area: "Umgebung", practical: "Praktisches", book: "Direkt buchen", menu: "Menü" },
    homeAria: (edition) => `Seafox ${edition}, Startseite`,
    pickSeason: "Andere Jahreszeit wählen",
    pickSeasonAria: (edition) => `${edition}: andere Jahreszeit wählen`,
    footer: {
      seasons: "Seafox in vier Jahreszeiten", allSeasons: "Alle Jahreszeiten",
      apartments: "Apartments", discover: "Entdecken", area: "Umgebung", practical: "Praktische Infos", pool: "Dachpool", contact: "Kontakt",
      legal: "Check-in ab 15 Uhr · Check-out bis 11 Uhr",
    },
    finder: { apt: "Apartment", arr: "Anreise", dep: "Abreise", go: "Ansehen", avg: "im Durchschnitt auf Airbnb", reviews: "Gästebewertungen", selfCheckin: "Self-Check-in" },
    persShort: (n) => `${n} Pers.`,
    guests: (n) => `${n} ${n > 1 ? "Gäste" : "Gast"}`,
    bedrooms: (n) => `${n} Schlafzimmer`,
    nights: (n) => `${n} ${n > 1 ? "Nächte" : "Nacht"}`,
    allPhotos: (n, label) => `Alle ${n} ${label}`,
    // Score uit data/apartments.json: "4,69 uit 5 (83 reviews)", eventueel gevolgd door ", Gastenfavoriet".
    rating: (score, count, favourite) => `${score} von 5 (${count} Bewertungen)${favourite ? ", Gäste-Favorit" : ""} auf Airbnb`,
    photos: (n) => `${n} Fotos`,
    dateRange: (from, to) => `${from} bis ${to}`,
    viewBook: "Ansehen und buchen",
    allPractical: "Alle praktischen Infos",
    seasonIn: (season) => `${season} in Blankenberge`,
    lb: { close: "Schließen", prev: "Vorheriges Foto", next: "Nächstes Foto" },
    free: {
      fullPret: "Ausgebucht während Winterpret",
      none: "Keine freien Nächte im Kalender",
      down: "Der Kalender ist gerade nicht erreichbar. Die Verfügbarkeit finden Sie auf der Seite jedes Apartments.",
      range: (from, to) => `<b>${from}</b> bis <b>${to}</b>`,
      more: (n) => `Und noch ${n} ${n > 1 ? "freie Zeiträume" : "freier Zeitraum"} im Kalender`,
      view: "Apartment ansehen",
      updated: (when) => `Kalender zuletzt aktualisiert: ${when}. Die Abreise ist auch an einem Tag möglich, an dem die nächsten Gäste anreisen.`,
    },
  },

  // ---------------------------------------------------------------- startpagina van een seizoen
  home: {
    stripEyebrow: (inThe) => `Blankenberge ${inThe}`,
    poolAlt: "Illustration des Pools auf dem Dach bei Sonnenuntergang",
    sketch: "Illustration",
    poolEyebrow: "Der Dachpool",
    // Vier cijfers onder de opening: [groot, bijschrift].
    stats: (score) => [
      ["3", "Apartments in einem Gebäude"],
      [`${score}<small>/ 5</small>`, "Durchschnittliche Gästebewertung"],
      ["236", "Bewertungen auf Airbnb"],
      ["15<small>Uhr</small>", "Self-Check-in ab"],
    ],
    aptsEyebrow: "Unsere Apartments",
    badgePool: ["Dachpool", "beheizt, April bis Oktober"],
    badgeScore: (score) => `${score} von 5`,
    badgeReviews: (n) => `${n} Bewertungen`,
    place: {
      eyebrow: "Lage",
      h2: "Alles <em>zu Fuß erreichbar</em>.",
      lead: "Seafox liegt am Koning Leopold III-plein, direkt über dem Bahnhof. Weil es ein Endbahnhof ist, hören Sie kaum Züge. Die Promenade und die Einkaufsstraßen liegen gleich um die Ecke.",
      near: [
        ["beach", "Strand und Promenade", "Ein kurzer Spaziergang"],
        ["train", "Bahnhof", "Unten im Gebäude"],
        ["pin", "Küstentram", "Haltestelle vor der Tür"],
        ["car", "Parken", "Bei Indigo, ganz in der Nähe"],
      ],
      entrance: "Der Eingang befindet sich neben dem Zeitungsladen.",
      discover: "Die Umgebung entdecken",
      maps: "In Google Maps öffnen",
    },
    stay: {
      eyebrow: "Ihr Aufenthalt",
      h2: "Sorglos <em>ankommen</em>.",
      lead: "Keine Schlüsselübergabe, keine Wartezeiten. Sie buchen direkt bei uns und Ihr Schlüssel steckt in Ihrem Telefon.",
      // De tekst van de vierde stap komt uit het seizoen (step4).
      steps: [
        ["calendar", "Daten wählen", "Sehen Sie die aktuelle Verfügbarkeit jedes Apartments und wählen Sie Ihre An- und Abreise."],
        ["send", "Anfrage senden", "Sie zahlen nichts im Voraus. Wir bestätigen Ihre Anfrage persönlich."],
        ["phone", "Schlüssel im Telefon", "Ab 15 Uhr öffnen Sie die Schlüsselbox mit der App Master Lock Vault Home."],
        ["beach", "Genießen"],
      ],
    },
    rules: {
      eyebrow: "Gut zu wissen",
      h2: "Zu Hause <em>bei uns</em>.",
      lead: "Ein paar Regeln, damit es für alle im Haus angenehm bleibt.",
      list: [
        ["clock", "Check-in ab 15 Uhr, Check-out bis 11 Uhr", "Früher oder später ist nach Absprache möglich, wenn die Planung es zulässt."],
        ["towel", "Bettwäsche und Handtücher inklusive", "Pro Person ein großes und ein kleines Handtuch sowie ein Satz Bettwäsche."],
        ["dog", "Hunde sind willkommen", "Nur nicht auf den Sofas oder Betten."],
        ["nosmoke", "Komplett rauchfrei", "Auch die Terrassen und die Dachterrasse. Rauchen können Sie unten vor dem Gebäude."],
        ["moon", "Ruhe zwischen 22 und 7 Uhr", "Im Gebäude wohnen auch feste Bewohner."],
      ],
    },
    cta: { text: "Ohne Vermittler, mit einer persönlichen Bestätigung Ihres Gastgebers.", button: "Apartment wählen" },
  },

  // ---------------------------------------------------------------- pagina van een appartement
  apt: {
    all: "Alle Apartments",
    poolCap: "Der Dachpool, geöffnet von April bis Oktober",
    inApt: ["Im Apartment", "Was Sie dort finden"],
    inBuilding: ["Im Gebäude", "Pool, Strand und Bahnhof"],
    building: [
      ["pool", "Beheizter Dachpool (April bis Oktober)"],
      ["key", "Self-Check-in mit digitalem Schlüssel"],
      ["train", "Bahnhof und Küstentram vor der Tür"],
      ["beach", "Strand zu Fuß erreichbar"],
      ["dog", "Hunde willkommen (nicht auf Sofas oder Betten)"],
      ["nosmoke", "Komplett rauchfrei"],
    ],
    max: "maximal",
    bathroom: "Badezimmer",
    withLift: "mit Aufzug",
    rinkUntil: (date) => `Eisbahn vor der Tür bis ${date}`,
    viewAvail: "Verfügbarkeit ansehen",
    photoN: (n, label) => `Foto ${n}: ${label}`,
    allPhotos: (n) => `Alle ${n} Fotos`,
    seasonAt: (season) => `${season} bei Seafox`,
    others: ["Auch im selben Gebäude", "Die anderen <em>Apartments</em>."],
    cal: {
      eyebrow: "Wann kommen Sie?",
      h2: "Verfügbarkeit",
      prev: "Vorheriger Monat", next: "Nächster Monat",
      free: "Frei", busy: "Belegt", yours: "Ihre Auswahl",
      how: "Klicken Sie auf Ihren Anreisetag und danach auf Ihren Abreisetag.",
      howUpdated: (when) => `Klicken Sie auf Ihren Anreisetag und danach auf Ihren Abreisetag. Zuletzt aktualisiert: ${when}.`,
      // Maandag eerst.
      dow: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    },
    form: {
      h3: "Aufenthalt anfragen",
      hint: "Sie zahlen jetzt nichts. Sie erhalten zuerst ein Preisangebot per E-Mail.",
      adults: "Erw.", kids: "Kinder", dog: "Hund", no: "Nein", yes: "Ja",
      name: "Name", email: "E-Mail", phone: "Telefon", msg: "Nachricht (optional)",
      send: "Anfrage senden",
      business: "Ich buche für ein Unternehmen und brauche eine Rechnung", company: "Firmenname", vat: "USt-IdNr.", address: "Rechnungsadresse",
    },
    msg: {
      nightTaken: "Diese Nacht ist bereits belegt. Wählen Sie einen anderen Anreisetag.",
      pickDeparture: "Wählen Sie jetzt Ihren Abreisetag.",
      rangeTaken: "In diesem Zeitraum liegt eine belegte Nacht. Wählen Sie einen anderen Zeitraum.",
      paramTaken: "Achtung: Dieser Zeitraum ist (teilweise) belegt. Wählen Sie andere Daten im Kalender.",
      invalidDates: "Wählen Sie ein gültiges An- und Abreisedatum.",
      past: "Das Anreisedatum liegt in der Vergangenheit.",
      taken: "Dieser Zeitraum ist (teilweise) belegt. Wählen Sie andere Daten.",
      tooMany: (name, max) => `${name} ist für maximal ${max} Gäste geeignet.`,
      nameEmail: "Geben Sie Ihren Namen und eine gültige E-Mail-Adresse ein.",
      sent: "Ihr E-Mail-Programm öffnet sich mit Ihrer Anfrage. Senden Sie diese E-Mail ab, um die Anfrage abzuschließen.",
      sending: "Ihre Anfrage wird gesendet …",
      received: "Vielen Dank! Ihre Anfrage ist eingegangen. Sie erhalten sofort eine Eingangsbestätigung per E-Mail und danach unser Preisangebot.",
      confirmed: "Vielen Dank! Ihr Aufenthalt ist bestätigt. Die Bestätigung finden Sie in Ihrem Postfach.",
      offerSent: "Vielen Dank! Ihr Preisangebot ist in Ihrem Postfach. Nehmen Sie es über den Link in der E-Mail an, um zu buchen.",
      company: "Geben Sie Firmenname und Adresse für die Rechnung ein.",
      tooManyRequests: "Sie haben bereits mehrere Anfragen gesendet. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt.",
    },
    // De e-mail met de aanvraag: onderwerp en de regels van het bericht.
    mail: {
      subject: (name, arr, dep) => `Anfrage ${name}: ${arr} bis ${dep}`,
      body: (d) => [
        `Apartment: ${d.apt}`,
        `Anreise: ${d.arr}`,
        `Abreise: ${d.dep} (Nächte: ${d.nights})`,
        `Erwachsene: ${d.adults}, Kinder: ${d.kids}`,
        `Hund: ${d.dog}`,
        "",
        `Name: ${d.name}`,
        `E-Mail: ${d.email}`,
        `Telefon: ${d.phone}`,
        "",
        d.msg,
      ],
    },
  },

  // ---------------------------------------------------------------- fotopagina van een seizoen
  sfeer: {
    eyebrow: (season) => `Impressionen · ${season}`,
    viewN: (n) => `${n} Bilder ansehen`,
    toDo: (inThe) => `Unternehmungen ${inThe}`,
    pickTheme: "Thema wählen",
    all: "Alle",
    photo: (label) => `Foto: ${label}`,
    pretProgramme: "Programm von Winterpret",
    fixedAndFree: "Feste Termine und freie Nächte",
    also: (inThe) => `Auch ${inThe}`,
    stay: (inThe) => `Übernachten ${inThe}`,
    stayH2: "Drei Apartments, <em>eine Adresse</em>.",
    credits: "Bildnachweis",
    creditsText: "Die Stimmungsbilder auf dieser Seite stammen von Wikimedia Commons und werden unter einer freien Lizenz geteilt. Vielen Dank an die Fotografinnen und Fotografen.",
    unknown: "unbekannt",
    source: "Quelle",
    photoBy: (artist) => `Foto: ${artist}`,
  },

  // ---------------------------------------------------------------- pagina over het seizoen
  seizoen: {
    availability: "Verfügbarkeit",
    viewFree: "Sehen, was noch frei ist",
    fixed: "Feste Termine",
    fixedH2: 'Feste <em class="gold">Termine</em>.',
    squareCap: "Der Platz vor der Tür, von Seafox aus gesehen.",
    freeH2: (when) => `Noch frei <em>${when}</em>.`,
    freeLead: "Die freien Nächte in dieser Saison, direkt aus unserem Kalender. Klicken Sie auf einen Zeitraum, um ihn anzufragen.",
    // link(tekst) maakt van de tekst een link naar de pagina Omgeving.
    more: (link) => `Weitere Adressen in Gehweite finden Sie auf der Seite ${link("Umgebung")}.`,
    // Zolang Winterpret op het plein staat, toont de winterpagina dit.
    pret: {
      title: "Winterpret vor der Tür | Seafox Winter",
      alt: "Illustration einer Eisbahn und eines Weihnachtsmarkts am Abend",
      eyebrow: "Winter am Meer",
      h1: "Eislaufen und Weihnachtsmarkt <em>vor der Tür</em>.",
      lead: (from, until) => `Vom ${from} bis zum ${until} findet Winterpret Blankenberge auf dem Koning Leopold III-plein statt. Das ist der Platz, an dem Seafox liegt.`,
      programme: "Programm",
      cards: [
        ["skate", "Überdachte Eisbahn", "Eine Bahn von rund 650 m², überdacht, sodass Sie auch bei Regen eislaufen können. Schlittschuhe leihen Sie vor Ort."],
        ["gift", "Weihnachtsmarkt", "Weihnachtshütten mit Leckereien und Geschenken, ein Glühweinturm und eine riesige LED-Kugel als Blickfang."],
        ["mug", "Winterbar", "Aufwärmen bei einem heißen Getränk, mit Blick auf die Eisläufer. Am Wochenende gibt es Live-Auftritte."],
      ],
      squareCap: "Auf diesem Platz findet Winterpret statt. Foto aufgenommen von Seafox aus.",
      split: {
        eyebrow: "Auf dem Platz vor der Tür",
        h2: "Vom Sofa auf <em>die Eisbahn</em>.",
        lead: "Seafox liegt direkt am Platz. Sie ziehen Ihre Jacke an, fahren mit dem Aufzug nach unten und stehen zwischen den Weihnachtshütten. Nach dem Eislaufen sind Sie im Nu wieder im Warmen.",
      },
      facts: [
        ["ticket", "Eintritt 6 Euro, Schlittschuhverleih 6 Euro", "Laut Toerisme Blankenberge"],
        ["clock", "Täglich ab 11 Uhr geöffnet", "Die Eisbahn schließt eine Stunde vor Betriebsschluss"],
        ["users", "Für Kinder", "Kinderanimation am Mittwochnachmittag"],
      ],
      // link(tekst) maakt van de tekst een link naar de website van Toerisme Blankenberge.
      note: (link) => `Zeiten, Preise und Programm stammen vom Veranstalter und können sich ändern. Schauen Sie vor Ihrer Anreise kurz auf ${link("die Website von Toerisme Blankenberge")}.`,
      datesH2: 'Termine zum <em class="gold">Vormerken</em>.',
      datesLead: "Eine Auswahl dessen, was auf dem Platz stattfindet. Das vollständige Programm finden Sie bei Toerisme Blankenberge.",
      fullProgramme: "Vollständiges Programm",
      freeH2: "Noch frei <em>in diesem Winter</em>.",
      freeLead: "Die freien Nächte während Winterpret, direkt aus unserem Kalender. Klicken Sie auf einen Zeitraum, um ihn anzufragen.",
      alsoTitle: "Auch schön im Winter", alsoSub: "Frische Luft und Aufwärmen",
      // Het vierde veld is de tekst van een link naar de pagina Omgeving.
      also: [
        ["beach", "Frische Luft am Strand", "Im Winter haben Sie den Strand fast für sich allein. Spazieren Sie bis zum Pier und wärmen Sie sich danach in einem der Lokale an der Promenade auf."],
        ["fish", "Drinnen bei schlechtem Wetter", "Sea Life und das Belle-Epoque-Zentrum sind schöne Ausflüge, wenn es draußen zu ungemütlich ist.", "Mehr in der Umgebung"],
        ["train", "Weihnachten in Brügge", "Der Zug nach Brügge fährt unten im Gebäude ab. Auch dort ist es in der Weihnachtszeit besonders stimmungsvoll."],
      ],
      poolNote: "Gut zu wissen: Der Dachpool ist von April bis Oktober geöffnet und im Winter daher geschlossen.",
    },
  },

  // ---------------------------------------------------------------- pagina Omgeving
  omg: {
    title: (edition) => `Umgebung | Seafox ${edition}`,
    h1: "Blankenberge liegt <em>Ihnen zu Füßen</em>.",
    lead: "Seafox liegt am Koning Leopold III-plein, über dem Bahnhof. Strand, Promenade, Geschäfte und Restaurants sind zu Fuß erreichbar, und mit Zug oder Küstentram sind Sie schnell in Brügge oder in einem anderen Badeort.",
    chips: [["beach", "Strand um die Ecke"], ["train", "Bahnhof im Haus"], ["pin", "Küstentram vor der Tür"]],
    // Kaarten: [icoon, hoe je er komt, naam, tekst, plek van de foto]. De plek (laatste veld) niet vertalen.
    must: ["Nicht verpassen", "Zu Fuß oder mit dem Rad"],
    mustCards: [
      ["beach", "Zu Fuß", "Strand und Promenade", "Ein breiter Sandstrand mit Strandkabinen und Strandbars und eine lange Promenade zum Flanieren, Radfahren oder Gokart-Mieten.", "strand"],
      ["wave", "Zu Fuß", "Belgium Pier", "Der Pier von Blankenberge ragt 350 Meter ins Meer hinaus. Das Art-déco-Gebäude von 1933 ist ein schönes Ziel für einen Strandspaziergang.", "pier"],
      ["fish", "Zu Fuß", "Sea Life", "Mehr als fünfzig Aquarien, Pinguine, Otter und Seelöwen sowie eine Auffangstation für Robben. Ideal bei weniger schönem Wetter.", "sealife"],
      ["ticket", "Zu Fuß", "Leopoldpark", "Ein Stadtpark mit Minigolf, Tennis, Kinder-Kartbahn und einem Spielbereich für die Kleinsten. Ein Dauerbrenner für Familien.", "park"],
      ["sun", "Zu Fuß", "Jachthafen und Paravang", "Schlendern Sie an den Booten im Jachthafen entlang bis zum Paravang, dem Windschutz aus der Belle Époque, wo Sie windgeschützt auf einer Bank sitzen.", "haven"],
      ["bird", "Fahrrad", "Uitkerkse Polder", "Ein weites Naturschutzgebiet voller Wiesen- und Zugvögel, gleich außerhalb der Stadt. Starten Sie am Besucherzentrum und wandern oder radeln Sie durch die Polder.", "polder"],
    ],
    near: ["Auch in der Nähe", "Zu Fuß, mit Zug oder Tram"],
    nearCards: [
      ["star", "Zu Fuß", "Belle-Epoque-Zentrum", "Drei restaurierte Villen erzählen mit Plakaten, Fotos und Filmen die Geschichte von Blankenberge um 1900."],
      ["bike", "Zu Fuß", "Lustige Velodroom", "Eine Holzbahn mit den verrücktesten Fahrrädern. Seit Generationen ein Klassiker an der Promenade."],
      ["shop", "Zu Fuß", "Einkaufen und Essen", "Die Einkaufsstraßen, Terrassen und Restaurants des Zentrums beginnen am Platz. Das Casino liegt an der Promenade."],
      ["train", "Zug", "Brügge", "Der Zug nach Brügge fährt unten im Gebäude ab. Im Handumdrehen stehen Sie zwischen den Grachten, dem Belfried und den Schokoladengeschäften."],
      ["pin", "Tram", "Die Küste mit der Küstentram", "Die Küstentram fährt die gesamte belgische Küste entlang. Steigen Sie am Platz ein und besuchen Sie De Haan, Ostende oder Knokke-Heist."],
    ],
    // De extra kaart over het seizoen.
    pretCard: ["Winterpret auf dem Platz", "Eine überdachte Eisbahn und ein Weihnachtsmarkt auf dem Platz vor der Tür."],
    bySea: (season) => `${season} am Meer`,
    now: "Jetzt",
    readMore: "Mehr lesen",
    photosLink: (navLabel, inThe) => `${navLabel}: Blankenberge ${inThe}`,
    route: {
      eyebrow: "So kommen Sie hin",
      h2: "Mit dem Zug bis <em>vor die Tür</em>.",
      lead: "Blankenberge ist ein Endbahnhof, und Seafox liegt direkt darüber. Ein Auto brauchen Sie hier nicht.",
      list: [
        ["train", "Mit dem Zug", "Steigen Sie in Blankenberge aus. Der Eingang des Gebäudes befindet sich neben dem Zeitungsladen."],
        ["car", "Mit dem Auto", "Ganz in der Nähe können Sie kostenpflichtig bei Indigo parken. In den Straßen rund um den Bahnhof zahlen Sie ebenfalls, aber weniger."],
        ["pin", "Adresse", "Koning Leopold III-plein 15, 8370 Blankenberge"],
      ],
    },
    cta: { eyebrow: "Lust bekommen?", h2: "Wählen Sie Ihr <em>Apartment</em>.", text: "Sehen Sie sich die drei Apartments an und fragen Sie Ihren Aufenthalt direkt an.", button: "Apartments ansehen" },
    coastAlt: "Illustration der Küste von Blankenberge",
  },

  // ---------------------------------------------------------------- pagina Praktisch
  prak: {
    title: (edition) => `Praktische Infos | Seafox ${edition}`,
    h1: "Alles für einen <em>sorglosen</em> Aufenthalt.",
    lead: "Die Antworten auf die Fragen, die uns Gäste am häufigsten stellen. Ihre Frage ist nicht dabei? Schreiben Sie uns gern eine Nachricht.",
    chips: [["clock", "Check-in ab 15 Uhr"], ["clock", "Check-out bis 11 Uhr"], ["key", "Self-Check-in"]],
    topics: "Themen",
    // Veelgestelde vragen per onderwerp. Elke vraag: [vraag, alinea, alinea ...]. De id en het icoon niet vertalen.
    groups: [
      { id: "aankomst", icon: "key", title: "Anreise und Abreise", items: [
        ["Ab wann kann ich einchecken und wann muss ich auschecken?", "Einchecken können Sie ab 15 Uhr, auschecken bis 11 Uhr. Möchten Sie früher anreisen oder später abreisen? Fragen Sie uns einfach. Wenn die Planung es zulässt, richten wir das gern ein."],
        ["Wie komme ich hinein?", "Sie checken selbst ein, ohne Schlüsselübergabe. Ihren Schlüssel entnehmen Sie einer Schlüsselbox, die Sie mit der kostenlosen App Master Lock Vault Home auf Ihrem Telefon öffnen.", "Vor Ihrer Anreise erhalten Sie von uns einen Link und eine Schritt-für-Schritt-Anleitung. Installieren Sie die App am besten schon zu Hause, dann klappt bei der Ankunft alles reibungslos."],
        ["Was ist, wenn ich spät am Abend ankomme?", "Das ist kein Problem. Da Sie selbst einchecken, können Sie zu jeder Uhrzeit anreisen. Für eine späte Ankunft erhalten Sie von uns vorab die nötigen Hinweise für die Außentür."],
        ["Wo ist der Eingang?", "Die Adresse lautet Koning Leopold III-plein 15, 8370 Blankenberge. Der Eingang des Gebäudes befindet sich neben dem Zeitungsladen. Die drei Apartments liegen im selben Gebäude und sind mit dem Aufzug erreichbar."],
      ] },
      { id: "boeken", icon: "calendar", title: "Buchen und bezahlen", items: [
        ["Wie buche ich direkt?", "Wählen Sie ein Apartment, markieren Sie Ihre An- und Abreise im Kalender und senden Sie Ihre Anfrage ab. Wir sehen sie uns persönlich an und senden Ihnen so schnell wie möglich ein Preisangebot. Sobald Sie es annehmen, ist Ihr Aufenthalt gebucht."],
        ["Muss ich online bezahlen?", "Nein. Bei Ihrer Anfrage zahlen Sie nichts. Nach Annahme unseres Preisangebots zahlen Sie per Überweisung: 10 % Anzahlung, den Rest spätestens 2 Tage vor der Anreise. Buchen Sie für ein Unternehmen, erhalten Sie eine Rechnung."],
        ["Stimmt der Kalender auf der Website?", "Ja. Die Verfügbarkeit wird mehrmals pro Stunde mit unseren anderen Buchungskanälen abgeglichen. Bei jedem Kalender sehen Sie, wann er zuletzt aktualisiert wurde."],
      ] },
      { id: "appartement", icon: "bed", title: "Im Apartment", items: [
        ["Sind Bettwäsche und Handtücher inklusive?", "Ja. Pro Person liegen ein großes und ein kleines Handtuch sowie ein Satz Bettwäsche bereit. Die Betten sind bei Ihrer Ankunft bezogen.", "Benötigen Sie zusätzliche Bettwäsche oder Handtücher? Das ist für 6 Euro pro Waschgang und 9 Euro pro Trockengang möglich."],
        ["Gibt es WLAN?", "Ja, in jedem Apartment gibt es kostenloses WLAN. Die Zugangsdaten erhalten Sie zusammen mit Ihren Anreiseinformationen."],
        ["Kann ich selbst kochen?", "Ja. Jedes Apartment hat eine voll ausgestattete Küche. Supermärkte, Bäckereien und Restaurants finden Sie in Gehweite."],
        ["Kommen Sie mit einem Baby oder kleinen Kindern?", "Seafox 301 ist für Familien eingerichtet und hat ein Etagenbett, genau wie Seafox 303. Brauchen Sie ein Reisebett? Geben Sie es bei Ihrer Anfrage an, dann schauen wir, was möglich ist."],
      ] },
      { id: "zwembad", icon: "pool", title: "Pool", items: [
        ["Wann ist der Dachpool geöffnet?", "Der beheizte Pool auf dem Dach ist von April bis Oktober geöffnet, tagsüber und wenn das Wetter es zulässt. Feste Zeiten gibt es nicht. Im Winter ist der Pool geschlossen."],
        ["Wo ist der Pool und wer darf dort schwimmen?", "Der Pool liegt im vierten Stock, auf dem Dach des Gebäudes, umgeben von Sonnenliegen. Er steht nur Bewohnern und Gästen des Gebäudes zur Verfügung.", "Nehmen Sie immer Ihren Schlüssel mit nach oben. Sie brauchen ihn, um wieder hineinzukommen."],
        ["Gibt es Regeln am Pool?", "Essen, Getränke und große aufblasbare Spielgeräte sind am Pool nicht erlaubt. Die Dachterrasse ist rauchfrei."],
      ] },
      { id: "huisregels", icon: "heart", title: "Hausregeln", items: [
        ["Darf mein Hund mitkommen?", "Ja, Hunde sind willkommen. Wir bitten nur darum, sie nicht auf die Sofas oder Betten zu lassen."],
        ["Darf ich rauchen?", "Das gesamte Gebäude ist rauchfrei: die Apartments, die Terrassen und die Dachterrasse. Rauchen können Sie unten vor dem Gebäude. Bei Zigarettenkippen oder Rauchgeruch berechnen wir zusätzliche Kosten."],
        ["Gibt es Ruhezeiten?", "Im Gebäude wohnen auch feste Bewohner. Wir bitten Sie, zwischen 22 Uhr und 7 Uhr keinen Lärm zu machen."],
        ["Was mache ich mit meinem Müll?", "Wir trennen den Müll. Wie das im Gebäude genau funktioniert, lesen Sie in den Informationen, die Sie bei der Ankunft erhalten."],
      ] },
      { id: "bereikbaarheid", icon: "car", title: "Parken und Verkehr", items: [
        ["Wo kann ich parken?", "Ganz in der Nähe können Sie kostenpflichtig bei Indigo parken. Auch in den Straßen rund um den Bahnhof können Sie parken. Das kostet ebenfalls, ist aber deutlich günstiger."],
        ["Kann ich mit dem Zug anreisen?", "Natürlich. Seafox liegt direkt über dem Bahnhof von Blankenberge. Weil es ein Endbahnhof ist, stört der Zuglärm kaum. Die Küstentram hält am Platz."],
        ["Was kann man in der Nähe unternehmen?", 'Eine ganze Menge. Der Strand, der Pier, Sea Life und der Leopoldpark sind zu Fuß erreichbar. Unsere Tipps finden Sie auf der Seite <a href="omgeving.html">Umgebung</a>.'],
      ] },
    ],
    // mail is de link met het e-mailadres.
    contact: { h3: "Noch eine Frage?", text: (mail) => `Senden Sie eine E-Mail an ${mail}. Wir antworten persönlich.` },
    guests: { h3: "Infos für Gäste mit einer Buchung", text: "Ihr Zugang, die Wegbeschreibung im Gebäude und die WLAN-Daten sind nur für Gäste bestimmt. Sie erhalten sie von uns vor Ihrer Anreise." },
    cta: { eyebrow: "Bereit für Meeresluft?", h2: "Buchen Sie <em>direkt</em> bei Seafox." },
  },
};
