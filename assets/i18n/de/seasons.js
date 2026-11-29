// Die vier Saison-Ausgaben von Seafox, auf Deutsch.
// De vier seizoensedities van Seafox, in het Duits. De bron is assets/i18n/nl/seasons.js: precies dezelfde opbouw.
// Niet vertalen: key, edition, scene, garland, particles, iconen, de namen van foto's (laatste veld bij "doen") en img.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.

const AGENDA_NOTE = 'Die Termine der Veranstaltungen ändern sich von Jahr zu Jahr. Schauen Sie vor Ihrer Anreise kurz auf <a href="https://www.visit-blankenberge.be" target="_blank" rel="noopener">die Website von Toerisme Blankenberge</a>.';

export const SEASONS = {
  // ---------------------------------------------------------------- lente
  spring: {
    key: "spring", name: "Frühling", edition: "Spring", when: "in diesem Frühling", inThe: "im Frühling", months: "März · April · Mai",
    // Beschrijving voor zoekmachines.
    desc: "Frühling am Meer: drei helle Apartments im Zentrum von Blankenberge, über dem Bahnhof und ganz nah am Strand. Ab April ist der Dachpool geöffnet.",
    tagline: "Drachen über dem Strand, blühende Dünen und ein Dach, das wieder öffnet.",
    scene: "kust-spring.svg", sceneAlt: "Illustration des Strands von Blankenberge an einem Frühlingsmorgen, mit Drachen und blühenden Dünen",
    garland: "flags", particles: "petals",
    title: "Seafox Spring | Frühling am Meer in Blankenberge",
    hero: {
      eyebrow: "Seafox Spring · Blankenberge",
      h1: "Frühling am Meer.<br><em>Drachen</em> am Himmel.",
      lead: "Drei helle Apartments im Herzen von Blankenberge. Die Promenade erwacht wieder zum Leben, die Dünen werden grün und ab April öffnet der Pool auf dem Dach.",
    },
    section: {
      eyebrow: "In diesem Frühling",
      h2: "Die Küste <em class=\"gold\">erwacht</em>.",
      lead: "Von März bis Mai zeigt sich Blankenberge von seiner sanftesten Seite: lange Spaziergänge an einem ruhigen Strand, die ersten Terrassen in der Sonne und Vögel im Polder.",
      cards: [
        ["sun", "Die ersten Terrassen", "Sobald die Sonne herauskommt, stehen die Stühle wieder draußen, an der Promenade und in den Einkaufsstraßen. Diese beginnen am Platz vor der Tür."],
        ["bird", "Wiesenvögel im Polder", "Im Uitkerkse Polder, gleich außerhalb der Stadt, ist der Frühling die Zeit der Wiesenvögel. Starten Sie am Besucherzentrum, zu Fuß oder mit dem Rad."],
        ["pool", "Das Dach öffnet", "Ab April schwimmen Sie wieder im beheizten Dachpool, tagsüber und wenn das Wetter es zulässt."],
      ],
      freeTitle: "Noch frei in diesem Frühling", more: "Alles über den Frühling",
    },
    apts: { h2: "Licht und Luft,<br>eine Adresse <em>am Meer</em>.", lead: "Jedes Apartment hat seinen eigenen Charakter. Alle drei liegen im selben Gebäude, ab April mit Zugang zum Pool auf dem Dach." },
    pool: {
      h2: "Im April öffnet das <em>Dach</em> wieder.",
      lead: "Im vierten Stock liegt ein beheizter Pool mit Sonnenliegen und Blick in Richtung Küste. Er ist von April bis Oktober geöffnet, tagsüber und wenn das Wetter es zulässt.",
      chips: [["sun", "April bis Oktober"], ["pool", "Beheizt"], ["key", "Schlüssel mitnehmen"]],
    },
    step4: "Strand, Stadt und Polder. Der Check-out ist bis 11 Uhr.",
    cta: { eyebrow: "Osterferien oder ein langes Wochenende?", h2: "Erleben Sie den Frühling <em class=\"gold\">am Meer</em>." },
    footer: "Drei helle Apartments im Herzen von Blankenberge, nur wenige Gehminuten vom Strand.",
    chip: ["sun", "Dachpool ab April geöffnet"],
    nav: { sfeer: "Frühlingsbilder", seizoen: "Frühling am Meer" },
    sfeer: {
      title: "Frühlingsbilder aus Blankenberge | Seafox Spring",
      h1: "Der Frühling <em>in Bildern</em>.",
      lead: "Blankenberge von März bis Mai: viel Himmel, sanftes Licht und ein Strand mit viel Platz.",
      doenH2: "Unternehmungen <em class=\"gold\">im Frühling</em>.",
      doen: [
        ["bird", "Vögel beobachten im Polder", "Wiesenvögel im Uitkerkse Polder.", "vogels"],
        ["wave", "Frische Luft am Strand", "Viel Platz, sanftes Licht.", "strand"],
        ["beach", "Spaziergang zum Pier", "350 Meter ins Meer hinaus.", "pier"],
        ["pin", "Bummeln am Jachthafen", "Boote schauen in der Sonne.", "haven"],
        ["sun", "Ab in den Leopoldpark", "Grün mitten in der Stadt.", "park"],
        ["fish", "Sea Life bei einem Schauer", "Zu Fuß erreichbar.", "sealife"],
      ],
      ook: [["pool", "Schwimmen auf dem Dach, ab April"], ["bike", "Radfahren entlang der Küste"], ["sun", "Die erste Terrasse an der Promenade"], ["train", "Ein Tag in Brügge mit dem Zug"]],
    },
    page: {
      title: "Frühling in Blankenberge | Seafox Spring",
      eyebrow: "Frühling am Meer",
      h1: "Milde Tage, <em>frische Meeresluft</em>.",
      lead: "Von März bis Mai haben Sie die Küste noch weitgehend für sich. Das würden wir dann selbst unternehmen.",
      split: { eyebrow: "Von Seafox aus", h2: "Vom Frühstück an <em>den Strand</em>.", lead: "Seafox liegt nur wenige Gehminuten vom Strand und direkt über dem Bahnhof. Ein Auto brauchen Sie hier nicht." },
      facts: [
        ["pool", "Dachpool ab April geöffnet", "Tagsüber, wenn das Wetter es zulässt"],
        ["clock", "Check-in ab 15 Uhr", "Früher nach Absprache, wenn die Planung es zulässt"],
        ["dog", "Hunde sind willkommen", "Nur nicht auf den Sofas oder Betten"],
      ],
      agendaLead: "Ein paar feste Termine im Frühjahr.",
      agenda: [
        ["März", "Der Strand für Sie allein", "Im März ist es noch ruhig. Ideal, um frische Luft zu tanken und sich danach auf einer windgeschützten Terrasse aufzuwärmen.", "Den ganzen Monat"],
        ["Apr", "Der Pool öffnet", "Ab April können Sie wieder auf dem Dach schwimmen, wenn das Wetter es zulässt.", "Ab April"],
        ["Mai", "Zweitagemarsch", "Die Tweedaagse Voettocht ist ein Wanderklassiker in und um Blankenberge, traditionell am ersten Maiwochenende.", "Erstes Wochenende"],
        ["Mai", "Lange Wochenenden", "Christi Himmelfahrt und Pfingsten sind beliebt. Im Kalender unten sehen Sie sofort, was noch frei ist.", "Mai und Juni"],
      ],
      extraTitle: "Auch schön im Frühling", extraSub: "Draußen und drinnen",
      extras: [
        ["bike", "Radfahren entlang der Küste", "Fahren Sie los, die Promenade entlang oder durch die Polder. Hier ist alles flach, und auf dem Rückweg haben Sie den Wind im Rücken. Hoffentlich."],
        ["fish", "Drinnen bei einem Schauer", "Sea Life und das Belle-Epoque-Zentrum sind schöne Ausflüge, wenn es mal regnet. Beide sind zu Fuß erreichbar."],
        ["train", "Ein Tag in Brügge", "Der Zug nach Brügge fährt unten im Gebäude ab. Im Handumdrehen stehen Sie zwischen den Grachten."],
      ],
    },
  },

  // ---------------------------------------------------------------- zomer
  summer: {
    key: "summer", name: "Sommer", edition: "Summer", when: "in diesem Sommer", inThe: "im Sommer", months: "Juni · Juli · August",
    // Beschrijving voor zoekmachines.
    desc: "Drei Ferienwohnungen im Zentrum von Blankenberge, über dem Bahnhof und ganz nah am Strand, mit einem beheizten Pool auf dem Dach. Buchen Sie direkt.",
    tagline: "Strandkabinen, lange Abende und Bahnen ziehen auf dem Dach.",
    scene: "kust-summer.svg", sceneAlt: "Illustration des Strands von Blankenberge an einem Sommertag, mit Strandkabinen und Sonnenschirmen",
    garland: null, particles: null,
    title: "Seafox Summer | Apartments mit Dachpool am Meer in Blankenberge",
    hero: {
      eyebrow: "Blankenberge · Belgische Küste",
      h1: "Schlafen am Meer.<br><em>Schwimmen</em> auf dem Dach.",
      lead: "Drei charaktervolle Apartments im Herzen von Blankenberge, mit beheiztem Dachpool, dem Strand um die Ecke und dem Zug vor der Tür.",
    },
    section: { freeTitle: "Noch frei in diesem Sommer" },
    apts: { h2: "Drei Stimmungen,<br>eine Adresse <em>am Meer</em>.", lead: "Jedes Apartment hat seinen eigenen Charakter. Alle drei liegen im selben Gebäude, mit Zugang zum Pool auf dem Dach." },
    pool: {
      h2: "Bahnen ziehen <em>über</em> der Stadt.",
      lead: "Im vierten Stock liegt ein beheizter Pool mit Sonnenliegen und Blick in Richtung Küste. Exklusiv für Bewohner und Gäste.",
      chips: [["sun", "April bis Oktober"], ["pool", "Beheizt"], ["key", "Schlüssel mitnehmen"]],
    },
    step4: "Strand, Stadt und Pool. Der Check-out ist bis 11 Uhr.",
    cta: { eyebrow: "Bereit für Meeresluft?", h2: "Buchen Sie <em>direkt</em> bei Seafox." },
    footer: "Drei Apartments mit Dachpool im Herzen von Blankenberge, nur wenige Gehminuten vom Strand.",
    chip: null,
    nav: { sfeer: "Sommerbilder", seizoen: "Sommer am Meer" },
    sfeer: {
      title: "Sommerbilder aus Blankenberge | Seafox Summer",
      h1: "Der Sommer <em>in Bildern</em>.",
      lead: "Blankenberge von Juni bis August: Strandkabinen, volle Terrassen und lange Abende.",
      doenH2: "Unternehmungen <em>im Sommer</em>.",
      doen: [
        ["beach", "Ein Tag am Strand", "Breiter Sand, flach abfallend.", "strand"],
        ["moon", "Abenddämmerung am Pier", "Wenn die Lichter angehen.", "pier"],
        ["star", "Minigolf im Leopoldpark", "Für Groß und Klein.", "minigolf"],
        ["pin", "Segelboote schauen am Hafen", "Beim Leuchtturm.", "haven"],
        ["bike", "Radfahren Richtung Zeebrügge", "Flach, an den Dünen entlang.", "fietsen"],
        ["fish", "Pinguine im Sea Life", "Auch bei Regen schön.", "sealife"],
      ],
      ook: [["pool", "Schwimmen auf dem Dach"], ["bike", "Lustige Velodroom an der Promenade"], ["star", "Blumenkorso, letzter Sonntag im August"], ["pin", "Die Küste mit der Küstentram"]],
    },
    page: {
      title: "Sommer in Blankenberge | Seafox Summer",
      eyebrow: "Sommer am Meer",
      h1: "Strand, Sonne und <em>ein Pool auf dem Dach</em>.",
      lead: "Von Juni bis August läuft Blankenberge auf Hochtouren. Sie wohnen mittendrin, mit dem Strand um die Ecke und einem Pool über Ihrem Kopf.",
      cards: [
        ["pool", "Dachpool", "Beheizt, mit Sonnenliegen und Blick in Richtung Küste. Tagsüber geöffnet, wenn das Wetter es zulässt."],
        ["beach", "Strand und Kabinen", "Ein breiter Sandstrand mit Strandkabinen und Strandbars, nur wenige Gehminuten von Ihrem Apartment."],
        ["moon", "Lange Abende", "Flanieren auf der Promenade, ein Eis auf dem Weg zum Pier und die Sonne, die spät im Meer versinkt."],
      ],
      split: { eyebrow: "Von Seafox aus", h2: "Vom Strand auf <em>das Dach</em>.", lead: "Sand abspülen, Handtuch mitnehmen und mit dem Aufzug nach oben. Nach einem Tag am Meer wartet der Pool im vierten Stock." },
      facts: [
        ["pool", "Dachpool tagsüber geöffnet", "Wenn das Wetter es zulässt. Schlüssel mitnehmen"],
        ["train", "Bahnhof unten im Gebäude", "Im Sommer ist der Zug die entspannte Art anzureisen"],
        ["clock", "Check-in ab 15 Uhr", "Der Check-out ist bis 11 Uhr"],
      ],
      agendaLead: "Ein paar Sommerklassiker in Blankenberge.",
      agenda: [
        ["Juni", "Die längsten Abende", "Die Strandbars sind geöffnet und es bleibt lange hell. Der Juni ist Sommer ohne den großen Trubel.", "Den ganzen Monat"],
        ["Juli", "Meeressegnung", "Eine alte Küstentradition, bei der das Meer gesegnet wird.", "Im Juli"],
        ["Aug", "Blumenkorso", "Der Blumenumzug zieht durch die Stadt, traditionell am letzten Sonntag im August.", "Letzter Sonntag"],
      ],
      extraTitle: "Auch schön im Sommer", extraSub: "Für Groß und Klein",
      extras: [
        ["bike", "Lustige Velodroom", "Eine Holzbahn mit den verrücktesten Fahrrädern. Seit Generationen ein Klassiker an der Promenade."],
        ["pin", "Die Küste mit der Küstentram", "Steigen Sie am Platz ein und besuchen Sie De Haan, Ostende oder Knokke-Heist."],
        ["fish", "Sea Life", "Mehr als fünfzig Aquarien, Pinguine, Otter und Seelöwen. Auch schön, wenn es mal regnet."],
      ],
    },
  },

  // ---------------------------------------------------------------- herfst
  autumn: {
    key: "autumn", name: "Herbst", edition: "Autumn", when: "in diesem Herbst", inThe: "im Herbst", months: "September · Oktober · November",
    // Beschrijving voor zoekmachines.
    desc: "Herbst am Meer: drei gemütliche Apartments im Zentrum von Blankenberge, über dem Bahnhof und ganz nah am Strand. Frische Luft bei Sonnenuntergang und danach ins Warme.",
    tagline: "Frische Luft bei Sonnenuntergang, ein leerer Strand und danach ins Warme.",
    scene: "kust-autumn.svg", sceneAlt: "Illustration des Strands von Blankenberge bei Sonnenuntergang im Herbst, mit einem Spaziergänger und einem Hund",
    garland: "warm", particles: "leaves",
    title: "Seafox Autumn | Herbst am Meer in Blankenberge",
    hero: {
      eyebrow: "Seafox Autumn · Blankenberge",
      h1: "Herbst am Meer.<br><em>Durchatmen</em> im Abendlicht.",
      lead: "Drei gemütliche Apartments im Herzen von Blankenberge. Der Strand ist wieder breit und leer, der Himmel färbt sich und bis Oktober schwimmen Sie noch auf dem Dach.",
    },
    section: {
      eyebrow: "In diesem Herbst",
      h2: "Der Strand gehört wieder <em class=\"gold\">Ihnen</em>.",
      lead: "Von September bis November wird es an der Küste ruhig. Zeit für lange Spaziergänge, weite Himmel und ein warmes Apartment, in das Sie zurückkehren.",
      cards: [
        ["wave", "Frische Luft am Strand", "Spazieren Sie bei Ebbe bis zum Pier und sehen Sie zu, wie die Sonne im Meer versinkt. Den Strand haben Sie fast für sich allein."],
        ["bird", "Zugvögel im Polder", "Im Uitkerkse Polder, gleich außerhalb der Stadt, rasten im Herbst Zugvögel und Gänse. Starten Sie am Besucherzentrum."],
        ["pool", "Spätsommer auf dem Dach", "Bis Oktober bleibt der beheizte Dachpool geöffnet, tagsüber und wenn das Wetter es zulässt."],
      ],
      freeTitle: "Noch frei in diesem Herbst", more: "Alles über den Herbst",
    },
    apts: { h2: "Ins Warme kommen<br>nach einem Tag <em>im Wind</em>.", lead: "Jedes Apartment hat seinen eigenen Charakter. Alle drei liegen im selben Gebäude, nur wenige Gehminuten vom Strand." },
    pool: {
      h2: "Schwimmen bis <em>in den Herbst</em>.",
      lead: "Im vierten Stock liegt ein beheizter Pool mit Sonnenliegen und Blick in Richtung Küste. Er bleibt bis Oktober geöffnet, tagsüber und wenn das Wetter es zulässt. Danach schließt er bis April.",
      chips: [["sun", "Bis Oktober geöffnet"], ["pool", "Beheizt"], ["key", "Schlüssel mitnehmen"]],
    },
    step4: "Strand, Promenade und Stadt. Der Check-out ist bis 11 Uhr.",
    cta: { eyebrow: "Herbstferien oder ein Wochenende weg?", h2: "Durchatmen <em class=\"gold\">am Meer</em>." },
    footer: "Drei gemütliche Apartments im Herzen von Blankenberge, nur wenige Gehminuten von einem Strand, der im Herbst wieder Ihnen gehört.",
    chip: ["wave", "Strand zu Fuß erreichbar"],
    nav: { sfeer: "Herbstbilder", seizoen: "Herbst am Meer" },
    sfeer: {
      title: "Herbstbilder aus Blankenberge | Seafox Autumn",
      h1: "Der Herbst <em>in Bildern</em>.",
      lead: "Blankenberge von September bis November: tief stehendes Licht, weite Himmel und ein leerer Strand.",
      doenH2: "Unternehmungen <em class=\"gold\">im Herbst</em>.",
      doen: [
        ["wave", "Drachensteigen am leeren Strand", "Wind und Platz genug.", "vliegeren"],
        ["moon", "Das Abendlicht suchen", "Jeden Abend anders.", "licht"],
        ["beach", "Spaziergang zum Pier", "Bis ans Ende und zurück.", "wandelen"],
        ["wave", "Frische Brise auf der Mole", "Mit den Wellen unter Ihnen.", "staketsel"],
        ["bike", "Radfahren am Kanal entlang", "Hinein in den Polder.", "vaart"],
        ["train", "Ein Tag in Brügge", "Der Zug fährt unten ab.", "trein"],
      ],
      ook: [["pool", "Spätsommer im Dachpool, bis Oktober"], ["bird", "Zugvögel im Uitkerkse Polder"], ["fish", "Sea Life bei Regen"], ["mug", "Aufwärmen an der Promenade"]],
    },
    page: {
      title: "Herbst in Blankenberge | Seafox Autumn",
      eyebrow: "Herbst am Meer",
      h1: "Weite Himmel, <em>ein leerer Strand</em>.",
      lead: "Von September bis November kommt die Küste zur Ruhe. Das würden wir dann selbst unternehmen.",
      split: { eyebrow: "Von Seafox aus", h2: "Aus dem Wind in <em>die Wärme</em>.", lead: "Seafox liegt nur wenige Gehminuten vom Strand. Nach Ihrem Spaziergang sind Sie im Nu wieder drinnen, mit der Heizung an und etwas Warmem in der Hand." },
      facts: [
        ["pool", "Dachpool bis Oktober geöffnet", "Tagsüber, wenn das Wetter es zulässt"],
        ["dog", "Hunde sind willkommen", "Nur nicht auf den Sofas oder Betten"],
        ["clock", "Check-in ab 15 Uhr", "Früher nach Absprache, wenn die Planung es zulässt"],
      ],
      agendaLead: "Ein paar feste Termine im Herbst.",
      agenda: [
        ["Sept", "Spätsommer", "Der Trubel ist vorbei, das Meer ist noch am wärmsten und der Dachpool ist noch geöffnet.", "Den ganzen Monat"],
        ["Okt", "Letzte Schwimmwochen", "Der Dachpool schließt im Oktober und öffnet im April wieder.", "Bis Oktober"],
        ["Nov", "Herbstferien", "Eine Woche frische Luft rund um den 1. November. Im Kalender unten sehen Sie, was noch frei ist.", "Rund um den 1. November"],
        ["Nov", "Der Platz wird zum Winterdorf", "Ende November zieht Winterpret auf den Platz vor der Tür, mit einer Eisbahn und einem Weihnachtsmarkt.", "Ende November"],
      ],
      extraTitle: "Auch schön im Herbst", extraSub: "Frische Luft und Aufwärmen",
      extras: [
        ["mug", "Aufwärmen nach dem Strand", "Nach Ihrem Spaziergang wärmen Sie sich in einem der Lokale an der Promenade oder in den Einkaufsstraßen um die Ecke auf."],
        ["fish", "Drinnen bei Regen", "Sea Life und das Belle-Epoque-Zentrum sind schöne Ausflüge, wenn es draußen zu ungemütlich ist. Beide sind zu Fuß erreichbar."],
        ["train", "Ein Tag in Brügge", "Der Zug nach Brügge fährt unten im Gebäude ab. Im Herbst ist es dort ruhiger und mindestens genauso schön."],
      ],
    },
  },

  // ---------------------------------------------------------------- winter
  // "pret" zijn de teksten zolang Winterpret op het plein staat; daarbuiten gelden de gewone winterteksten.
  winter: {
    key: "winter", name: "Winter", edition: "Winter", when: "in diesem Winter", inThe: "im Winter", months: "Dezember · Januar · Februar",
    // Beschrijving voor zoekmachines.
    desc: "Winter am Meer: drei gemütliche Apartments im Zentrum von Blankenberge, über dem Bahnhof und ganz nah am Strand. Buchen Sie direkt.",
    tagline: "Lichter auf dem Pier, ein leerer Strand und danach ins Warme.",
    taglinePret: "Eisbahn und Weihnachtsmarkt auf dem Platz vor der Tür.",
    scene: "kust-winter.svg", sceneAlt: "Illustration des Strands von Blankenberge im Schnee bei Mondlicht, mit Lichtern auf dem Pier",
    garland: "lights", particles: "snow",
    title: "Seafox Winter | Winter am Meer in Blankenberge",
    titlePret: "Seafox Winter | Eislaufen und Weihnachtsmarkt vor der Tür in Blankenberge",
    hero: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter am Meer.<br>Ins <em>Warme</em> kommen.",
      lead: "Drei gemütliche Apartments im Herzen von Blankenberge. Draußen ein leerer Strand und Lichter auf dem Pier, drinnen läuft die Heizung.",
    },
    heroPret: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter am Meer.<br><em>Eislaufen</em> vor der Tür.",
      lead: "Drei gemütliche Apartments im Herzen von Blankenberge. In diesem Winter stehen die Eisbahn und der Weihnachtsmarkt auf dem Platz, an dem Seafox liegt.",
      img: "winter.svg", alt: "Illustration einer Eisbahn und eines Weihnachtsmarkts am Abend",
    },
    section: {
      eyebrow: "In diesem Winter",
      h2: "Die Küste, so <em class=\"gold\">still</em> wie nie.",
      lead: "Im Winter haben Sie Blankenberge fast für sich allein. Frische Luft am Strand, Aufwärmen in der Stadt und danach ins Warme.",
      cards: [
        ["beach", "Frische Luft am Strand", "Im Winter haben Sie den Strand fast für sich allein. Spazieren Sie bis zum Pier und wärmen Sie sich danach in einem der Lokale an der Promenade auf."],
        ["fish", "Drinnen bei schlechtem Wetter", "Sea Life und das Belle-Epoque-Zentrum sind schöne Ausflüge, wenn es draußen zu ungemütlich ist. Beide sind zu Fuß erreichbar."],
        ["train", "Ein Tag in Brügge", "Der Zug nach Brügge fährt unten im Gebäude ab. Im Winter ist es dort besonders stimmungsvoll."],
      ],
      freeTitle: "Noch frei in diesem Winter", more: "Alles über den Winter",
    },
    sectionPret: {
      eyebrow: "In diesem Winter",
      h2: "Der Platz vor der Tür<br>wird zum <em class=\"gold\">Winterdorf</em>.",
      lead: "Vom {range} findet Winterpret Blankenberge auf dem Koning Leopold III-plein statt. Sie treten vor die Tür und stehen zwischen den Weihnachtshütten.",
      cards: [
        ["skate", "Überdachte Eisbahn", "Eine Bahn von rund 650 m², überdacht, sodass Sie auch bei Regen eislaufen können. Schlittschuhe leihen Sie vor Ort."],
        ["gift", "Weihnachtsmarkt", "Weihnachtshütten mit Leckereien und Geschenken, ein Glühweinturm und eine riesige LED-Kugel als Blickfang."],
        ["mug", "Winterbar", "Aufwärmen bei einem heißen Getränk, mit Blick auf die Eisläufer. Am Wochenende gibt es Live-Auftritte."],
      ],
      freeTitle: "Noch frei in diesem Winter", more: "Programm und praktische Infos",
    },
    apts: { h2: "Ins Warme kommen<br>nach einem Tag <em>am Meer</em>.", lead: "Jedes Apartment hat seinen eigenen Charakter. Alle drei liegen im selben Gebäude, nur wenige Gehminuten vom Strand." },
    aptsPret: { h2: "Ins Warme kommen<br>nach einem Tag <em>am Meer</em>.", lead: "Jedes Apartment hat seinen eigenen Charakter. Alle drei liegen im selben Gebäude, am Platz mit der Eisbahn." },
    pool: {
      h2: "Im April öffnet das <em>Dach</em> wieder.",
      lead: "Im Winter ist der beheizte Pool auf dem Dach geschlossen. Von April bis Oktober ziehen Sie dort wieder Ihre Bahnen über der Stadt, mit Blick in Richtung Küste.",
      chips: [["snow", "Im Winter geschlossen"], ["sun", "Geöffnet von April bis Oktober"]],
      last: true,
    },
    step4: "Strand, Promenade und Stadt. Der Check-out ist bis 11 Uhr.",
    step4Pret: "Strand, Stadt und Eisbahn. Der Check-out ist bis 11 Uhr.",
    cta: { eyebrow: "Ein Winterwochenende weg?", h2: "Feiern Sie den Winter <em class=\"gold\">am Meer</em>." },
    ctaPret: { eyebrow: "Weihnachtsferien oder ein Winterwochenende?", h2: "Feiern Sie den Winter <em class=\"gold\">am Meer</em>." },
    footer: "Drei gemütliche Apartments im Herzen von Blankenberge, nur wenige Gehminuten vom Strand.",
    footerPret: "Drei gemütliche Apartments im Herzen von Blankenberge, mit der Eisbahn und dem Weihnachtsmarkt auf dem Platz vor der Tür.",
    chip: null,
    nav: { sfeer: "Winterbilder", seizoen: "Winter am Meer" },
    navPret: { sfeer: "Winterbilder", seizoen: "Winterpret" },
    sfeer: {
      title: "Winterbilder aus Blankenberge | Seafox Winter",
      h1: "Der Winter <em>in Bildern</em>.",
      lead: "Blankenberge von Dezember bis Februar: klares Licht, ein stiller Strand und Lichter in der Stadt.",
      doenH2: "Unternehmungen <em class=\"gold\">im Winter</em>.",
      doen: [
        ["skate", "Eislaufen vor der Tür", "Winterpret auf dem Platz.", "illus:winter.svg", "pret"],
        ["beach", "Winterspaziergang am Strand", "Der Strand für Sie allein.", "strand"],
        ["wave", "Frische Brise auf der Mole", "Frische Luft garantiert.", "staketsel"],
        ["bird", "Hinein in den Polder", "Schilf, Wasser und Gänse.", "polder"],
        ["fish", "Sea Life, wenn es ungemütlich ist", "Zu Fuß erreichbar.", "sealife"],
        ["star", "Karneval", "Im Februar.", "carnaval"],
        ["pin", "Zum Hafenfeuer", "Ein Spaziergang am Hafen entlang.", "haven", "gewoon"],
      ],
      ook: [["mug", "Aufwärmen an der Promenade"], ["train", "Ein Tag in Brügge mit dem Zug"], ["pin", "Die Küste mit der Küstentram"]],
    },
    page: {
      title: "Winter in Blankenberge | Seafox Winter",
      eyebrow: "Winter am Meer",
      h1: "Stille Strände, <em>warme Zimmer</em>.",
      lead: "Von Dezember bis Februar ist die Küste am ruhigsten. Das würden wir dann selbst unternehmen.",
      split: { eyebrow: "Von Seafox aus", h2: "Aus der Kälte in <em>die Wärme</em>.", lead: "Seafox liegt nur wenige Gehminuten vom Strand und direkt über dem Bahnhof. Nach Ihrem Spaziergang sind Sie im Nu wieder drinnen." },
      facts: [
        ["snow", "Dachpool geschlossen", "Er öffnet wieder im April"],
        ["train", "Bahnhof unten im Gebäude", "Auch im Winter kommen Sie ohne Auto bis vor die Tür"],
        ["clock", "Check-in ab 15 Uhr", "Früher nach Absprache, wenn die Planung es zulässt"],
      ],
      agendaLead: "Ein paar feste Termine im Winter.",
      agenda: [
        ["Dez", "Weihnachtsferien", "Zwei Wochen frische Luft und Aufwärmen. Im Kalender unten sehen Sie, was noch frei ist.", "Ende Dezember"],
        ["Jan", "Neujahr am Meer", "Beginnen Sie das Jahr mit frischer Meeresluft am Strand.", "1. Januar"],
        ["Feb", "Karnevalsferien", "Eine Woche Auszeit im Februar, wenn die Tage schon wieder länger werden.", "Im Februar"],
      ],
      extraTitle: "Auch schön im Winter", extraSub: "Frische Luft und Aufwärmen",
      extras: [
        ["mug", "Aufwärmen nach dem Strand", "Nach Ihrem Spaziergang wärmen Sie sich in einem der Lokale an der Promenade oder in den Einkaufsstraßen um die Ecke auf."],
        ["star", "Belle-Epoque-Zentrum", "Drei restaurierte Villen erzählen die Geschichte von Blankenberge um 1900."],
        ["pin", "Die Küste mit der Küstentram", "Steigen Sie am Platz ein und besuchen Sie De Haan oder Ostende, auch im Winter."],
      ],
    },
  },
};

export { AGENDA_NOTE };
