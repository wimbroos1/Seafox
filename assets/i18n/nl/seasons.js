// De vier seizoensedities van Seafox: namen, beelden en teksten, in het Nederlands.
// Dit is de bron: de andere talen (fr, en, de) hebben een bestand met precies dezelfde opbouw.
// Elke editie heeft een eigen map (spring, summer, autumn, winter) onder de centrale pagina.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.

const AGENDA_NOTE = 'Data van evenementen wisselen per jaar. Kijk voor je vertrek even op <a href="https://www.visit-blankenberge.be" target="_blank" rel="noopener">de website van Toerisme Blankenberge</a>.';

export const SEASONS = {
  // ---------------------------------------------------------------- lente
  spring: {
    key: "spring", name: "Lente", edition: "Spring", when: "deze lente", inThe: "in de lente", months: "maart · april · mei",
    // Beschrijving voor zoekmachines.
    desc: "Lente aan zee: drie lichte appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Vanaf april is het dakzwembad open.",
    tagline: "Vliegers boven het strand, bloeiende duinen en een dak dat weer opengaat.",
    scene: "kust-spring.svg", sceneAlt: "Illustratie van het strand van Blankenberge op een lenteochtend, met vliegers en bloeiende duinen",
    garland: "flags", particles: "petals",
    title: "Seafox Spring | Lente aan zee in Blankenberge",
    hero: {
      eyebrow: "Seafox Spring · Blankenberge",
      h1: "Lente aan zee.<br><em>Vliegers</em> in de lucht.",
      lead: "Drie lichte appartementen in het hart van Blankenberge. De dijk komt weer tot leven, de duinen kleuren groen en vanaf april gaat het zwembad op het dak open.",
    },
    section: {
      eyebrow: "Deze lente",
      h2: "De kust <em class=\"gold\">ontwaakt</em>.",
      lead: "Van maart tot mei is Blankenberge op zijn zachtst: lange wandelingen op een rustig strand, de eerste terrassen in de zon en vogels in de polder.",
      cards: [
        ["sun", "De eerste terrassen", "Zodra de zon erdoor komt, staan de stoelen weer buiten op de dijk en in de winkelstraten. Die beginnen aan het plein voor de deur."],
        ["bird", "Weidevogels in de polder", "In de Uitkerkse Polder, net buiten de stad, is de lente het seizoen van de weidevogels. Start bij het bezoekerscentrum, te voet of met de fiets."],
        ["pool", "Het dak gaat open", "Vanaf april zwem je weer in het verwarmde dakzwembad, overdag en als het weer het toelaat."],
      ],
      freeTitle: "Nog vrij deze lente", more: "Alles over de lente",
    },
    apts: { h2: "Licht en lucht,<br>één adres <em>aan zee</em>.", lead: "Elk appartement heeft een eigen karakter. Alle drie liggen in hetzelfde gebouw, met vanaf april toegang tot het zwembad op het dak." },
    pool: {
      h2: "In april gaat het <em>dak</em> weer open.",
      lead: "Op de vierde verdieping ligt een verwarmd zwembad met ligbedden en zicht richting de kust. Het is open van april tot oktober, overdag en als het weer het toelaat.",
      chips: [["sun", "April tot oktober"], ["pool", "Verwarmd"], ["key", "Neem je sleutel mee"]],
    },
    step4: "Strand, stad en polder. Uitchecken doe je voor 11 uur.",
    cta: { eyebrow: "Paasvakantie of een lang weekend?", h2: "Proef de lente <em class=\"gold\">aan zee</em>." },
    footer: "Drie lichte appartementen in het hart van Blankenberge, op wandelafstand van het strand.",
    chip: ["sun", "Dakzwembad open vanaf april"],
    nav: { sfeer: "Lentebeelden", seizoen: "Lente aan zee" },
    sfeer: {
      title: "Lentebeelden uit Blankenberge | Seafox Spring",
      h1: "De lente <em>in beelden</em>.",
      lead: "Blankenberge van maart tot mei: veel lucht, zacht licht en een strand met plaats.",
      doenH2: "Te doen <em class=\"gold\">in de lente</em>.",
      doen: [
        ["bird", "Vogels spotten in de polder", "Weidevogels in de Uitkerkse Polder.", "vogels"],
        ["wave", "Uitwaaien op het strand", "Veel plaats, zacht licht.", "strand"],
        ["beach", "Wandelen naar de pier", "350 meter de zee in.", "pier"],
        ["pin", "Kuieren langs de jachthaven", "Boten kijken in de zon.", "haven"],
        ["sun", "Het Leopoldpark in", "Groen midden in de stad.", "park"],
        ["fish", "Sea Life bij een bui", "Op wandelafstand.", "sealife"],
      ],
      ook: [["pool", "Zwemmen op het dak, vanaf april"], ["bike", "Fietsen langs de kust"], ["sun", "Het eerste terras op de dijk"], ["train", "Een dag Brugge met de trein"]],
    },
    page: {
      title: "Lente in Blankenberge | Seafox Spring",
      eyebrow: "Lente aan zee",
      h1: "Zachte dagen, <em>frisse zeelucht</em>.",
      lead: "Van maart tot mei heb je de kust nog grotendeels voor jezelf. Dit is wat wij dan zelf zouden doen.",
      split: { eyebrow: "Vanuit Seafox", h2: "Van je ontbijt naar <em>het strand</em>.", lead: "Seafox ligt op wandelafstand van het strand en recht boven het station. Een auto heb je hier niet nodig." },
      facts: [
        ["pool", "Dakzwembad open vanaf april", "Overdag, als het weer het toelaat"],
        ["clock", "Inchecken vanaf 15 uur", "Vroeger kan in overleg, als de planning het toelaat"],
        ["dog", "Honden zijn welkom", "Alleen niet op de zetels of bedden"],
      ],
      agendaLead: "Een paar vaste momenten in het voorjaar.",
      agenda: [
        ["mrt", "Het strand voor jezelf", "In maart is het nog rustig. Ideaal om uit te waaien en daarna op te warmen op een terras uit de wind.", "Hele maand"],
        ["apr", "Het zwembad gaat open", "Vanaf april kun je weer zwemmen op het dak, als het weer het toelaat.", "Vanaf april"],
        ["mei", "Tweedaagse Voettocht", "Een wandelklassieker in en rond Blankenberge, traditioneel in het eerste weekend van mei.", "Eerste weekend"],
        ["mei", "Lange weekends", "Hemelvaart en Pinksteren zijn geliefd. In de agenda hieronder zie je meteen wat nog vrij is.", "Mei en juni"],
      ],
      extraTitle: "Ook leuk in de lente", extraSub: "Buiten en binnen",
      extras: [
        ["bike", "Fietsen langs de kust", "Trek erop uit langs de dijk of door de polders. Het is hier overal vlak, en de wind heb je op de terugweg in de rug. Hopelijk."],
        ["fish", "Binnen bij een bui", "Sea Life en het Belle Epoque Centrum zijn leuke uitstappen als het even regent. Allebei op wandelafstand."],
        ["train", "Een dag Brugge", "De trein naar Brugge vertrekt beneden in het gebouw. Je staat in een mum van tijd tussen de reien."],
      ],
    },
  },

  // ---------------------------------------------------------------- zomer
  summer: {
    key: "summer", name: "Zomer", edition: "Summer", when: "deze zomer", inThe: "in de zomer", months: "juni · juli · augustus",
    // Beschrijving voor zoekmachines.
    desc: "Drie vakantieappartementen in het centrum van Blankenberge, boven het station en vlak bij het strand, met een verwarmd zwembad op het dak. Boek rechtstreeks.",
    tagline: "Strandcabines, lange avonden en baantjes trekken op het dak.",
    scene: "kust-summer.svg", sceneAlt: "Illustratie van het strand van Blankenberge op een zomerdag, met strandcabines en parasols",
    garland: null, particles: null,
    title: "Seafox Summer | Appartementen met dakzwembad aan zee in Blankenberge",
    hero: {
      eyebrow: "Blankenberge · Belgische kust",
      h1: "Slapen aan zee.<br><em>Zwemmen</em> op het dak.",
      lead: "Drie karaktervolle appartementen in het hart van Blankenberge, met een verwarmd dakzwembad, het strand om de hoek en de trein voor de deur.",
    },
    section: { freeTitle: "Nog vrij deze zomer" },
    apts: { h2: "Drie sferen,<br>één adres <em>aan zee</em>.", lead: "Elk appartement heeft een eigen karakter. Alle drie liggen in hetzelfde gebouw, met toegang tot het zwembad op het dak." },
    pool: {
      h2: "Baantjes trekken <em>boven</em> de stad.",
      lead: "Op de vierde verdieping ligt een verwarmd zwembad met ligbedden en zicht richting de kust. Exclusief voor bewoners en gasten.",
      chips: [["sun", "April tot oktober"], ["pool", "Verwarmd"], ["key", "Neem je sleutel mee"]],
    },
    step4: "Strand, stad en zwembad. Uitchecken doe je voor 11 uur.",
    cta: { eyebrow: "Klaar voor zeelucht?", h2: "Boek <em>rechtstreeks</em> bij Seafox." },
    footer: "Drie appartementen met dakzwembad in het hart van Blankenberge, op wandelafstand van het strand.",
    chip: null,
    nav: { sfeer: "Zomerbeelden", seizoen: "Zomer aan zee" },
    sfeer: {
      title: "Zomerbeelden uit Blankenberge | Seafox Summer",
      h1: "De zomer <em>in beelden</em>.",
      lead: "Blankenberge van juni tot augustus: strandcabines, volle terrassen en lange avonden.",
      doenH2: "Te doen <em>in de zomer</em>.",
      doen: [
        ["beach", "Een dag op het strand", "Breed zand, zacht aflopend.", "strand"],
        ["moon", "Valavond bij de pier", "Als de lichtjes aangaan.", "pier"],
        ["star", "Minigolf in het Leopoldpark", "Voor groot en klein.", "minigolf"],
        ["pin", "Zeilboten kijken aan de haven", "Bij de vuurtoren.", "haven"],
        ["bike", "Fietsen richting Zeebrugge", "Vlak, langs de duinen.", "fietsen"],
        ["fish", "Pinguïns in Sea Life", "Ook leuk bij regen.", "sealife"],
      ],
      ook: [["pool", "Zwemmen op het dak"], ["bike", "Lustige Velodroom op de dijk"], ["star", "Bloemencorso, laatste zondag van augustus"], ["pin", "De kust met de kusttram"]],
    },
    page: {
      title: "Zomer in Blankenberge | Seafox Summer",
      eyebrow: "Zomer aan zee",
      h1: "Strand, zon en <em>een zwembad op het dak</em>.",
      lead: "Van juni tot augustus draait Blankenberge op volle toeren. Jij logeert er middenin, met het strand om de hoek en een zwembad boven je hoofd.",
      cards: [
        ["pool", "Dakzwembad", "Verwarmd, met ligbedden en zicht richting de kust. Overdag open, als het weer het toelaat."],
        ["beach", "Strand en cabines", "Een breed zandstrand met strandcabines en strandbars, op wandelafstand van je appartement."],
        ["moon", "Lange avonden", "Flaneren op de dijk, een ijsje op weg naar de pier en de zon die laat in zee zakt."],
      ],
      split: { eyebrow: "Vanuit Seafox", h2: "Van het strand naar <em>het dak</em>.", lead: "Zand afspoelen, handdoek mee en de lift naar boven. Na een dag aan zee wacht het zwembad op de vierde verdieping." },
      facts: [
        ["pool", "Dakzwembad overdag open", "Als het weer het toelaat. Neem je sleutel mee"],
        ["train", "Station beneden in het gebouw", "In de zomer is de trein de zorgeloze manier om te komen"],
        ["clock", "Inchecken vanaf 15 uur", "Uitchecken doe je voor 11 uur"],
      ],
      agendaLead: "Een paar zomerklassiekers in Blankenberge.",
      agenda: [
        ["jun", "De langste avonden", "De strandbars zijn open en het blijft lang licht. Juni is zomer zonder de grote drukte.", "Hele maand"],
        ["jul", "Zeezegening", "Een oude kusttraditie waarbij de zee wordt gezegend.", "In juli"],
        ["aug", "Bloemencorso", "De bloemenstoet trekt door de stad, traditioneel op de laatste zondag van augustus.", "Laatste zondag"],
      ],
      extraTitle: "Ook leuk in de zomer", extraSub: "Voor groot en klein",
      extras: [
        ["bike", "Lustige Velodroom", "Een houten piste met de gekste fietsen. Al generaties lang een klassieker op de dijk."],
        ["pin", "De kust met de kusttram", "Stap op aan het plein en bezoek De Haan, Oostende of Knokke-Heist."],
        ["fish", "Sea Life", "Meer dan vijftig aquaria, pinguïns, otters en zeeleeuwen. Ook leuk als het eens regent."],
      ],
    },
  },

  // ---------------------------------------------------------------- herfst
  autumn: {
    key: "autumn", name: "Herfst", edition: "Autumn", when: "deze herfst", inThe: "in de herfst", months: "september · oktober · november",
    // Beschrijving voor zoekmachines.
    desc: "Herfst aan zee: drie warme appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Uitwaaien bij zonsondergang en warm thuiskomen.",
    tagline: "Uitwaaien bij zonsondergang, een leeg strand en warm thuiskomen.",
    scene: "kust-autumn.svg", sceneAlt: "Illustratie van het strand van Blankenberge bij zonsondergang in de herfst, met een wandelaar en een hond",
    garland: "warm", particles: "leaves",
    title: "Seafox Autumn | Herfst aan zee in Blankenberge",
    hero: {
      eyebrow: "Seafox Autumn · Blankenberge",
      h1: "Herfst aan zee.<br><em>Uitwaaien</em> bij avondlicht.",
      lead: "Drie warme appartementen in het hart van Blankenberge. Het strand is weer breed en leeg, de luchten kleuren en tot oktober zwem je nog op het dak.",
    },
    section: {
      eyebrow: "Deze herfst",
      h2: "Het strand is weer <em class=\"gold\">van jou</em>.",
      lead: "Van september tot november wordt de kust rustig. Tijd voor lange wandelingen, grote luchten en een warm appartement om naar terug te keren.",
      cards: [
        ["wave", "Uitwaaien op het strand", "Wandel bij laag water tot aan de pier en kijk hoe de zon in zee zakt. Het strand heb je bijna voor jezelf."],
        ["bird", "Trekvogels in de polder", "In de Uitkerkse Polder, net buiten de stad, strijken in het najaar trekvogels en ganzen neer. Start bij het bezoekerscentrum."],
        ["pool", "Nazomeren op het dak", "Tot oktober blijft het verwarmde dakzwembad open, overdag en als het weer het toelaat."],
      ],
      freeTitle: "Nog vrij deze herfst", more: "Alles over de herfst",
    },
    apts: { h2: "Warm thuiskomen<br>na een dag <em>in de wind</em>.", lead: "Elk appartement heeft een eigen karakter. Alle drie liggen in hetzelfde gebouw, op wandelafstand van het strand." },
    pool: {
      h2: "Zwemmen tot <em>in het najaar</em>.",
      lead: "Op de vierde verdieping ligt een verwarmd zwembad met ligbedden en zicht richting de kust. Het blijft open tot oktober, overdag en als het weer het toelaat. Daarna gaat het dicht tot april.",
      chips: [["sun", "Open tot oktober"], ["pool", "Verwarmd"], ["key", "Neem je sleutel mee"]],
    },
    step4: "Strand, dijk en stad. Uitchecken doe je voor 11 uur.",
    cta: { eyebrow: "Herfstvakantie of een weekend weg?", h2: "Waai uit <em class=\"gold\">aan zee</em>." },
    footer: "Drie warme appartementen in het hart van Blankenberge, op wandelafstand van een strand dat in de herfst weer van jou is.",
    chip: ["wave", "Strand op wandelafstand"],
    nav: { sfeer: "Herfstbeelden", seizoen: "Herfst aan zee" },
    sfeer: {
      title: "Herfstbeelden uit Blankenberge | Seafox Autumn",
      h1: "De herfst <em>in beelden</em>.",
      lead: "Blankenberge van september tot november: laag licht, grote luchten en een leeg strand.",
      doenH2: "Te doen <em class=\"gold\">in de herfst</em>.",
      doen: [
        ["wave", "Vliegeren op een leeg strand", "Wind en plaats genoeg.", "vliegeren"],
        ["moon", "Het avondlicht opzoeken", "Elke avond anders.", "licht"],
        ["beach", "Wandelen naar de pier", "Tot aan het einde en terug.", "wandelen"],
        ["wave", "Uitwaaien op het staketsel", "Met de golven onder je.", "staketsel"],
        ["bike", "Fietsen langs de vaart", "De polder in.", "vaart"],
        ["train", "Een dag Brugge", "De trein vertrekt beneden.", "trein"],
      ],
      ook: [["pool", "Nazomeren in het dakzwembad, tot oktober"], ["bird", "Trekvogels in de Uitkerkse Polder"], ["fish", "Sea Life bij regen"], ["mug", "Opwarmen op de dijk"]],
    },
    page: {
      title: "Herfst in Blankenberge | Seafox Autumn",
      eyebrow: "Herfst aan zee",
      h1: "Grote luchten, <em>een leeg strand</em>.",
      lead: "Van september tot november komt de kust tot rust. Dit is wat wij dan zelf zouden doen.",
      split: { eyebrow: "Vanuit Seafox", h2: "Van de wind naar <em>de warmte</em>.", lead: "Seafox ligt op wandelafstand van het strand. Na je wandeling sta je zo weer binnen, met de verwarming aan en iets warms in de hand." },
      facts: [
        ["pool", "Dakzwembad open tot oktober", "Overdag, als het weer het toelaat"],
        ["dog", "Honden zijn welkom", "Alleen niet op de zetels of bedden"],
        ["clock", "Inchecken vanaf 15 uur", "Vroeger kan in overleg, als de planning het toelaat"],
      ],
      agendaLead: "Een paar vaste momenten in het najaar.",
      agenda: [
        ["sep", "Nazomer", "De drukte is weg, de zee is nog op haar warmst en het dakzwembad is nog open.", "Hele maand"],
        ["okt", "Laatste zwemweken", "Het dakzwembad sluit in oktober en gaat in april weer open.", "Tot oktober"],
        ["nov", "Herfstvakantie", "Een week uitwaaien rond 1 november. In de agenda hieronder zie je wat nog vrij is.", "Rond 1 november"],
        ["nov", "Het plein wordt een winterdorp", "Eind november strijkt Winterpret neer op het plein voor de deur, met een schaatsbaan en een kerstmarkt.", "Eind november"],
      ],
      extraTitle: "Ook leuk in de herfst", extraSub: "Uitwaaien en opwarmen",
      extras: [
        ["mug", "Opwarmen na het strand", "Na je wandeling warm je op in een van de zaken op de dijk of in de winkelstraten om de hoek."],
        ["fish", "Binnen bij regen", "Sea Life en het Belle Epoque Centrum zijn leuke uitstappen als het buiten te guur is. Allebei op wandelafstand."],
        ["train", "Een dag Brugge", "De trein naar Brugge vertrekt beneden in het gebouw. In de herfst is het er rustiger en minstens zo mooi."],
      ],
    },
  },

  // ---------------------------------------------------------------- winter
  // "pret" zijn de teksten zolang Winterpret op het plein staat; daarbuiten gelden de gewone winterteksten.
  winter: {
    key: "winter", name: "Winter", edition: "Winter", when: "deze winter", inThe: "in de winter", months: "december · januari · februari",
    // Beschrijving voor zoekmachines.
    desc: "Winter aan zee: drie warme appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Boek rechtstreeks.",
    tagline: "Lichtjes op de pier, een leeg strand en warm thuiskomen.",
    taglinePret: "Schaatsbaan en kerstmarkt op het plein voor de deur.",
    scene: "kust-winter.svg", sceneAlt: "Illustratie van het strand van Blankenberge in de sneeuw bij maanlicht, met lichtjes op de pier",
    garland: "lights", particles: "snow",
    title: "Seafox Winter | Winter aan zee in Blankenberge",
    titlePret: "Seafox Winter | Schaatsen en kerstmarkt voor de deur in Blankenberge",
    hero: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter aan zee.<br><em>Warm</em> thuiskomen.",
      lead: "Drie warme appartementen in het hart van Blankenberge. Buiten een leeg strand en lichtjes op de pier, binnen de verwarming aan.",
    },
    heroPret: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter aan zee.<br><em>Schaatsen</em> voor de deur.",
      lead: "Drie warme appartementen in het hart van Blankenberge. Deze winter staan de schaatsbaan en de kerstmarkt op het plein waar Seafox aan ligt.",
      img: "winter.svg", alt: "Illustratie van een schaatsbaan en kerstmarkt bij avond",
    },
    section: {
      eyebrow: "Deze winter",
      h2: "De kust op haar <em class=\"gold\">stilst</em>.",
      lead: "In de winter heb je Blankenberge bijna voor jezelf. Uitwaaien op het strand, opwarmen in de stad en warm thuiskomen.",
      cards: [
        ["beach", "Uitwaaien op het strand", "In de winter heb je het strand bijna voor jezelf. Wandel tot aan de pier en warm daarna op in een van de zaken op de dijk."],
        ["fish", "Binnen bij slecht weer", "Sea Life en het Belle Epoque Centrum zijn leuke uitstappen als het buiten te guur is. Allebei op wandelafstand."],
        ["train", "Een dag Brugge", "De trein naar Brugge vertrekt beneden in het gebouw. In de winter is het er extra sfeervol."],
      ],
      freeTitle: "Nog vrij deze winter", more: "Alles over de winter",
    },
    sectionPret: {
      eyebrow: "Deze winter",
      h2: "Het plein voor de deur<br>wordt een <em class=\"gold\">winterdorp</em>.",
      lead: "Van {range} staat Winterpret Blankenberge op het Koning Leopold III-plein. Je stapt buiten en staat tussen de kerstchalets.",
      cards: [
        ["skate", "Overdekte schaatsbaan", "Een piste van ongeveer 650 m², overdekt, dus ook bij regen kun je schaatsen. Schaatsen huur je ter plaatse."],
        ["gift", "Kerstmarkt", "Kerstchalets met lekkers en cadeautjes, een glühweintoren en een reuzegrote ledbol als blikvanger."],
        ["mug", "Winterbar", "Opwarmen met iets warms, met zicht op de schaatsers. In het weekend zijn er optredens."],
      ],
      freeTitle: "Nog vrij deze winter", more: "Programma en praktische info",
    },
    apts: { h2: "Warm thuiskomen<br>na een dag <em>aan zee</em>.", lead: "Elk appartement heeft een eigen karakter. Alle drie liggen in hetzelfde gebouw, op wandelafstand van het strand." },
    aptsPret: { h2: "Warm thuiskomen<br>na een dag <em>aan zee</em>.", lead: "Elk appartement heeft een eigen karakter. Alle drie liggen in hetzelfde gebouw, aan het plein van de schaatsbaan." },
    pool: {
      h2: "In april gaat het <em>dak</em> weer open.",
      lead: "In de winter is het verwarmde zwembad op het dak gesloten. Van april tot oktober trek je er weer baantjes boven de stad, met zicht richting de kust.",
      chips: [["snow", "Gesloten in de winter"], ["sun", "Open van april tot oktober"]],
      last: true,
    },
    step4: "Strand, dijk en stad. Uitchecken doe je voor 11 uur.",
    step4Pret: "Strand, stad en schaatsbaan. Uitchecken doe je voor 11 uur.",
    cta: { eyebrow: "Een winterweekend weg?", h2: "Vier de winter <em class=\"gold\">aan zee</em>." },
    ctaPret: { eyebrow: "Kerstvakantie of een winterweekend?", h2: "Vier de winter <em class=\"gold\">aan zee</em>." },
    footer: "Drie warme appartementen in het hart van Blankenberge, op wandelafstand van het strand.",
    footerPret: "Drie warme appartementen in het hart van Blankenberge, met de schaatsbaan en de kerstmarkt op het plein voor de deur.",
    chip: null,
    nav: { sfeer: "Winterbeelden", seizoen: "Winter aan zee" },
    navPret: { sfeer: "Winterbeelden", seizoen: "Winterpret" },
    sfeer: {
      title: "Winterbeelden uit Blankenberge | Seafox Winter",
      h1: "De winter <em>in beelden</em>.",
      lead: "Blankenberge van december tot februari: helder licht, een stil strand en lichtjes in de stad.",
      doenH2: "Te doen <em class=\"gold\">in de winter</em>.",
      doen: [
        ["skate", "Schaatsen voor de deur", "Winterpret op het plein.", "illus:winter.svg", "pret"],
        ["beach", "Winterwandeling op het strand", "Het strand voor jezelf.", "strand"],
        ["wave", "Uitwaaien op het staketsel", "Frisse neus gegarandeerd.", "staketsel"],
        ["bird", "De polder in", "Riet, water en ganzen.", "polder"],
        ["fish", "Sea Life als het guur is", "Op wandelafstand.", "sealife"],
        ["star", "Carnaval", "In februari.", "carnaval"],
        ["pin", "Naar het havenlicht", "Een wandeling langs de haven.", "haven", "gewoon"],
      ],
      ook: [["mug", "Opwarmen op de dijk"], ["train", "Een dag Brugge met de trein"], ["pin", "De kust met de kusttram"]],
    },
    page: {
      title: "Winter in Blankenberge | Seafox Winter",
      eyebrow: "Winter aan zee",
      h1: "Stille stranden, <em>warme kamers</em>.",
      lead: "Van december tot februari is de kust op haar rustigst. Dit is wat wij dan zelf zouden doen.",
      split: { eyebrow: "Vanuit Seafox", h2: "Van de kou naar <em>de warmte</em>.", lead: "Seafox ligt op wandelafstand van het strand en recht boven het station. Na je wandeling sta je zo weer binnen." },
      facts: [
        ["snow", "Dakzwembad gesloten", "Het gaat weer open in april"],
        ["train", "Station beneden in het gebouw", "Ook in de winter kom je zonder auto tot aan de deur"],
        ["clock", "Inchecken vanaf 15 uur", "Vroeger kan in overleg, als de planning het toelaat"],
      ],
      agendaLead: "Een paar vaste momenten in de winter.",
      agenda: [
        ["dec", "Kerstvakantie", "Twee weken uitwaaien en opwarmen. In de agenda hieronder zie je wat nog vrij is.", "Eind december"],
        ["jan", "Nieuwjaar aan zee", "Begin het jaar met een frisse neus op het strand.", "1 januari"],
        ["feb", "Krokusvakantie", "Een week weg in februari, als de dagen alweer langer worden.", "In februari"],
      ],
      extraTitle: "Ook leuk in de winter", extraSub: "Uitwaaien en opwarmen",
      extras: [
        ["mug", "Opwarmen na het strand", "Na je wandeling warm je op in een van de zaken op de dijk of in de winkelstraten om de hoek."],
        ["star", "Belle Epoque Centrum", "Drie gerestaureerde villa's vertellen het verhaal van Blankenberge rond 1900."],
        ["pin", "De kust met de kusttram", "Stap op aan het plein en bezoek De Haan of Oostende, ook in de winter."],
      ],
    },
  },
};

export { AGENDA_NOTE };
