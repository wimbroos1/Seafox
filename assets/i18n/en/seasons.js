// The four seasonal editions of Seafox, in English (British spelling).
// De vier seizoensedities van Seafox, in het Engels. De bron is assets/i18n/nl/seasons.js: precies dezelfde opbouw.
// Niet vertalen: key, edition, scene, garland, particles, iconen, de namen van foto's (laatste veld bij "doen") en img.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.

const AGENDA_NOTE = 'Event dates change from year to year. Before you set off, check <a href="https://www.visit-blankenberge.be" target="_blank" rel="noopener">the Blankenberge Tourism website</a>.';

export const SEASONS = {
  // ---------------------------------------------------------------- lente
  spring: {
    key: "spring", name: "Spring", edition: "Spring", when: "this spring", inThe: "in spring", months: "March · April · May",
    // Beschrijving voor zoekmachines.
    desc: "Spring by the sea: three bright apartments in the centre of Blankenberge, above the station and close to the beach. The rooftop pool opens in April.",
    tagline: "Kites above the beach, dunes in bloom and a rooftop that opens again.",
    scene: "kust-spring.svg", sceneAlt: "Illustration of Blankenberge beach on a spring morning, with kites and dunes in bloom",
    garland: "flags", particles: "petals",
    title: "Seafox Spring | Spring by the sea in Blankenberge",
    hero: {
      eyebrow: "Seafox Spring · Blankenberge",
      h1: "Spring by the sea.<br><em>Kites</em> in the sky.",
      lead: "Three bright apartments in the heart of Blankenberge. The promenade comes back to life, the dunes turn green and from April the rooftop pool is open.",
    },
    section: {
      eyebrow: "This spring",
      h2: "The coast <em class=\"gold\">wakes up</em>.",
      lead: "From March to May, Blankenberge is at its gentlest: long walks on a quiet beach, the first terraces in the sun and birds in the polder.",
      cards: [
        ["sun", "The first terraces", "As soon as the sun comes out, the chairs are back outside on the promenade and in the shopping streets, which start at the square outside the door."],
        ["bird", "Meadow birds in the polder", "In the Uitkerkse Polder, just outside town, spring is the season of the meadow birds. Start at the visitor centre, on foot or by bike."],
        ["pool", "The rooftop opens", "From April you can swim in the heated rooftop pool again, during the day and weather permitting."],
      ],
      freeTitle: "Still free this spring", more: "All about spring",
    },
    apts: { h2: "Light and air,<br>one address <em>by the sea</em>.", lead: "Each apartment has a character of its own. All three are in the same building, with access to the rooftop pool from April." },
    pool: {
      h2: "In April the <em>rooftop</em> opens again.",
      lead: "On the fourth floor there's a heated pool with sun loungers and a view towards the coast. It's open from April to October, during the day and weather permitting.",
      chips: [["sun", "April to October"], ["pool", "Heated"], ["key", "Bring your key"]],
    },
    step4: "Beach, town and polder. Check-out is by 11 am.",
    cta: { eyebrow: "Easter holidays or a long weekend?", h2: "Taste spring <em class=\"gold\">by the sea</em>." },
    footer: "Three bright apartments in the heart of Blankenberge, within walking distance of the beach.",
    chip: ["sun", "Rooftop pool open from April"],
    nav: { sfeer: "Spring photos", seizoen: "Spring by the sea" },
    sfeer: {
      title: "Spring photos from Blankenberge | Seafox Spring",
      h1: "Spring <em>in pictures</em>.",
      lead: "Blankenberge from March to May: big skies, soft light and a beach with room to spare.",
      doenH2: "Things to do <em class=\"gold\">in spring</em>.",
      doen: [
        ["bird", "Birdwatching in the polder", "Meadow birds in the Uitkerkse Polder.", "vogels"],
        ["wave", "A breezy walk on the beach", "Plenty of room, soft light.", "strand"],
        ["beach", "Walking to the pier", "350 metres out to sea.", "pier"],
        ["pin", "Strolling along the marina", "Watching boats in the sun.", "haven"],
        ["sun", "Into Leopold Park", "Green in the middle of town.", "park"],
        ["fish", "Sea Life in a shower", "Within walking distance.", "sealife"],
      ],
      ook: [["pool", "Swimming on the roof, from April"], ["bike", "Cycling along the coast"], ["sun", "The first terrace on the promenade"], ["train", "A day in Bruges by train"]],
    },
    page: {
      title: "Spring in Blankenberge | Seafox Spring",
      eyebrow: "Spring by the sea",
      h1: "Mild days, <em>fresh sea air</em>.",
      lead: "From March to May you still have the coast largely to yourself. This is what we would do ourselves.",
      split: { eyebrow: "From Seafox", h2: "From breakfast to <em>the beach</em>.", lead: "Seafox is within walking distance of the beach and right above the station. You don't need a car here." },
      facts: [
        ["pool", "Rooftop pool open from April", "During the day, weather permitting"],
        ["clock", "Check-in from 3 pm", "Earlier by arrangement, if the schedule allows"],
        ["dog", "Dogs are welcome", "Just not on the sofas or beds"],
      ],
      agendaLead: "A few fixtures in spring.",
      agenda: [
        ["Mar", "The beach to yourself", "March is still quiet. Ideal for a bracing walk, followed by warming up on a terrace out of the wind.", "All month"],
        ["Apr", "The pool opens", "From April you can swim on the roof again, weather permitting.", "From April"],
        ["May", "Two-Day Walk", "The Tweedaagse Voettocht is a walking classic in and around Blankenberge, traditionally on the first weekend of May.", "First weekend"],
        ["May", "Long weekends", "Ascension and Whitsun are popular. The calendar below shows straight away what's still free.", "May and June"],
      ],
      extraTitle: "Also fun in spring", extraSub: "Outdoors and indoors",
      extras: [
        ["bike", "Cycling along the coast", "Head out along the promenade or through the polders. It's flat everywhere here, and on the way back the wind is behind you. Hopefully."],
        ["fish", "Indoors in a shower", "Sea Life and the Belle Epoque Centre are good outings when it rains for a while. Both within walking distance."],
        ["train", "A day in Bruges", "The train to Bruges leaves from downstairs in the building. In no time you're among the canals."],
      ],
    },
  },

  // ---------------------------------------------------------------- zomer
  summer: {
    key: "summer", name: "Summer", edition: "Summer", when: "this summer", inThe: "in summer", months: "June · July · August",
    // Beschrijving voor zoekmachines.
    desc: "Three holiday apartments in the centre of Blankenberge, above the station and close to the beach, with a heated pool on the roof. Book direct.",
    tagline: "Beach cabins, long evenings and swimming lengths on the roof.",
    scene: "kust-summer.svg", sceneAlt: "Illustration of Blankenberge beach on a summer's day, with beach cabins and parasols",
    garland: null, particles: null,
    title: "Seafox Summer | Apartments with a rooftop pool by the sea in Blankenberge",
    hero: {
      eyebrow: "Blankenberge · Belgian coast",
      h1: "Sleep by the sea.<br><em>Swim</em> on the roof.",
      lead: "Three apartments full of character in the heart of Blankenberge, with a heated rooftop pool, the beach around the corner and the train on the doorstep.",
    },
    section: { freeTitle: "Still free this summer" },
    apts: { h2: "Three moods,<br>one address <em>by the sea</em>.", lead: "Each apartment has a character of its own. All three are in the same building, with access to the rooftop pool." },
    pool: {
      h2: "Swimming lengths <em>above</em> the town.",
      lead: "On the fourth floor there's a heated pool with sun loungers and a view towards the coast. Exclusively for residents and guests.",
      chips: [["sun", "April to October"], ["pool", "Heated"], ["key", "Bring your key"]],
    },
    step4: "Beach, town and pool. Check-out is by 11 am.",
    cta: { eyebrow: "Ready for some sea air?", h2: "Book <em>direct</em> with Seafox." },
    footer: "Three apartments with a rooftop pool in the heart of Blankenberge, within walking distance of the beach.",
    chip: null,
    nav: { sfeer: "Summer photos", seizoen: "Summer by the sea" },
    sfeer: {
      title: "Summer photos from Blankenberge | Seafox Summer",
      h1: "Summer <em>in pictures</em>.",
      lead: "Blankenberge from June to August: beach cabins, busy terraces and long evenings.",
      doenH2: "Things to do <em>in summer</em>.",
      doen: [
        ["beach", "A day on the beach", "Wide sands, gently sloping.", "strand"],
        ["moon", "Dusk at the pier", "When the lights come on.", "pier"],
        ["star", "Minigolf in Leopold Park", "For young and old.", "minigolf"],
        ["pin", "Watching sailing boats at the harbour", "By the lighthouse.", "haven"],
        ["bike", "Cycling towards Zeebrugge", "Flat, along the dunes.", "fietsen"],
        ["fish", "Penguins at Sea Life", "Fun in the rain, too.", "sealife"],
      ],
      ook: [["pool", "Swimming on the roof"], ["bike", "Lustige Velodroom on the promenade"], ["star", "Flower Parade, last Sunday of August"], ["pin", "The coast by Coast Tram"]],
    },
    page: {
      title: "Summer in Blankenberge | Seafox Summer",
      eyebrow: "Summer by the sea",
      h1: "Beach, sun and <em>a pool on the roof</em>.",
      lead: "From June to August, Blankenberge is in full swing. You're staying right in the middle of it, with the beach around the corner and a pool above your head.",
      cards: [
        ["pool", "Rooftop pool", "Heated, with sun loungers and a view towards the coast. Open during the day, weather permitting."],
        ["beach", "Beach and cabins", "A wide sandy beach with beach cabins and beach bars, within walking distance of your apartment."],
        ["moon", "Long evenings", "A stroll on the promenade, an ice cream on the way to the pier and the sun sinking late into the sea."],
      ],
      split: { eyebrow: "From Seafox", h2: "From the beach to <em>the roof</em>.", lead: "Rinse off the sand, grab a towel and take the lift up. After a day by the sea, the pool is waiting on the fourth floor." },
      facts: [
        ["pool", "Rooftop pool open during the day", "Weather permitting. Bring your key"],
        ["train", "Station downstairs in the building", "In summer the train is the carefree way to get here"],
        ["clock", "Check-in from 3 pm", "Check-out is by 11 am"],
      ],
      agendaLead: "A few summer classics in Blankenberge.",
      agenda: [
        ["Jun", "The longest evenings", "The beach bars are open and it stays light until late. June is summer without the big crowds.", "All month"],
        ["Jul", "Blessing of the Sea", "An old coastal tradition in which the sea is blessed.", "In July"],
        ["Aug", "Flower Parade", "The Bloemencorso winds through town, traditionally on the last Sunday of August.", "Last Sunday"],
      ],
      extraTitle: "Also fun in summer", extraSub: "For young and old",
      extras: [
        ["bike", "Lustige Velodroom", "A wooden track with the craziest bikes you'll ever ride. A classic on the promenade for generations."],
        ["pin", "The coast by Coast Tram", "Hop on at the square and visit De Haan, Ostend or Knokke-Heist."],
        ["fish", "Sea Life", "More than fifty aquariums, penguins, otters and sea lions. Fun when it rains, too."],
      ],
    },
  },

  // ---------------------------------------------------------------- herfst
  autumn: {
    key: "autumn", name: "Autumn", edition: "Autumn", when: "this autumn", inThe: "in autumn", months: "September · October · November",
    // Beschrijving voor zoekmachines.
    desc: "Autumn by the sea: three warm apartments in the centre of Blankenberge, above the station and close to the beach. Bracing walks at sunset and a warm place to come home to.",
    tagline: "Bracing walks at sunset, an empty beach and a warm place to come home to.",
    scene: "kust-autumn.svg", sceneAlt: "Illustration of Blankenberge beach at sunset in autumn, with a walker and a dog",
    garland: "warm", particles: "leaves",
    title: "Seafox Autumn | Autumn by the sea in Blankenberge",
    hero: {
      eyebrow: "Seafox Autumn · Blankenberge",
      h1: "Autumn by the sea.<br><em>Fresh air</em> in the evening light.",
      lead: "Three warm apartments in the heart of Blankenberge. The beach is wide and empty again, the skies turn colour and until October you can still swim on the roof.",
    },
    section: {
      eyebrow: "This autumn",
      h2: "The beach is <em class=\"gold\">yours</em> again.",
      lead: "From September to November the coast grows quiet. Time for long walks, big skies and a warm apartment to come back to.",
      cards: [
        ["wave", "A bracing walk on the beach", "At low tide, walk as far as the pier and watch the sun sink into the sea. You have the beach almost to yourself."],
        ["bird", "Migratory birds in the polder", "In the Uitkerkse Polder, just outside town, migratory birds and geese settle in autumn. Start at the visitor centre."],
        ["pool", "Late summer on the roof", "The heated rooftop pool stays open until October, during the day and weather permitting."],
      ],
      freeTitle: "Still free this autumn", more: "All about autumn",
    },
    apts: { h2: "Come home to warmth<br>after a day <em>in the wind</em>.", lead: "Each apartment has a character of its own. All three are in the same building, within walking distance of the beach." },
    pool: {
      h2: "Swimming <em>into the autumn</em>.",
      lead: "On the fourth floor there's a heated pool with sun loungers and a view towards the coast. It stays open until October, during the day and weather permitting. After that it closes until April.",
      chips: [["sun", "Open until October"], ["pool", "Heated"], ["key", "Bring your key"]],
    },
    step4: "Beach, promenade and town. Check-out is by 11 am.",
    cta: { eyebrow: "Autumn half-term or a weekend away?", h2: "Clear your head <em class=\"gold\">by the sea</em>." },
    footer: "Three warm apartments in the heart of Blankenberge, within walking distance of a beach that is yours again in autumn.",
    chip: ["wave", "Beach within walking distance"],
    nav: { sfeer: "Autumn photos", seizoen: "Autumn by the sea" },
    sfeer: {
      title: "Autumn photos from Blankenberge | Seafox Autumn",
      h1: "Autumn <em>in pictures</em>.",
      lead: "Blankenberge from September to November: low light, big skies and an empty beach.",
      doenH2: "Things to do <em class=\"gold\">in autumn</em>.",
      doen: [
        ["wave", "Kite flying on an empty beach", "Wind and room to spare.", "vliegeren"],
        ["moon", "Chasing the evening light", "Different every evening.", "licht"],
        ["beach", "Walking to the pier", "To the very end and back.", "wandelen"],
        ["wave", "A blustery walk on the jetty", "With the waves beneath you.", "staketsel"],
        ["bike", "Cycling along the canal", "Into the polder.", "vaart"],
        ["train", "A day in Bruges", "The train leaves from downstairs.", "trein"],
      ],
      ook: [["pool", "Late-summer swims in the rooftop pool, until October"], ["bird", "Migratory birds in the Uitkerkse Polder"], ["fish", "Sea Life when it rains"], ["mug", "Warming up on the promenade"]],
    },
    page: {
      title: "Autumn in Blankenberge | Seafox Autumn",
      eyebrow: "Autumn by the sea",
      h1: "Big skies, <em>an empty beach</em>.",
      lead: "From September to November the coast settles down. This is what we would do ourselves.",
      split: { eyebrow: "From Seafox", h2: "From the wind into <em>the warmth</em>.", lead: "Seafox is within walking distance of the beach. After your walk you're back indoors in no time, with the heating on and something warm in your hands." },
      facts: [
        ["pool", "Rooftop pool open until October", "During the day, weather permitting"],
        ["dog", "Dogs are welcome", "Just not on the sofas or beds"],
        ["clock", "Check-in from 3 pm", "Earlier by arrangement, if the schedule allows"],
      ],
      agendaLead: "A few fixtures in autumn.",
      agenda: [
        ["Sep", "Late summer", "The crowds have gone, the sea is still at its warmest and the rooftop pool is still open.", "All month"],
        ["Oct", "Last weeks for swimming", "The rooftop pool closes in October and reopens in April.", "Until October"],
        ["Nov", "Autumn half-term", "A week of fresh air around 1 November. The calendar below shows what's still free.", "Around 1 November"],
        ["Nov", "The square becomes a winter village", "At the end of November, Winterpret arrives on the square outside the door, with an ice rink and a Christmas market.", "End of November"],
      ],
      extraTitle: "Also fun in autumn", extraSub: "Fresh air and warming up",
      extras: [
        ["mug", "Warming up after the beach", "After your walk, warm up in one of the cafés on the promenade or in the shopping streets around the corner."],
        ["fish", "Indoors when it rains", "Sea Life and the Belle Epoque Centre are good outings when it's too rough outside. Both within walking distance."],
        ["train", "A day in Bruges", "The train to Bruges leaves from downstairs in the building. In autumn it's quieter there and every bit as beautiful."],
      ],
    },
  },

  // ---------------------------------------------------------------- winter
  // "pret" zijn de teksten zolang Winterpret op het plein staat; daarbuiten gelden de gewone winterteksten.
  winter: {
    key: "winter", name: "Winter", edition: "Winter", when: "this winter", inThe: "in winter", months: "December · January · February",
    // Beschrijving voor zoekmachines.
    desc: "Winter by the sea: three warm apartments in the centre of Blankenberge, above the station and close to the beach. Book direct.",
    tagline: "Lights on the pier, an empty beach and a warm place to come home to.",
    taglinePret: "Ice rink and Christmas market on the square outside the door.",
    scene: "kust-winter.svg", sceneAlt: "Illustration of Blankenberge beach in the snow by moonlight, with lights on the pier",
    garland: "lights", particles: "snow",
    title: "Seafox Winter | Winter by the sea in Blankenberge",
    titlePret: "Seafox Winter | Ice skating and a Christmas market on the doorstep in Blankenberge",
    hero: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter by the sea.<br>Come home to <em>warmth</em>.",
      lead: "Three warm apartments in the heart of Blankenberge. Outside, an empty beach and lights on the pier; inside, the heating is on.",
    },
    heroPret: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "Winter by the sea.<br><em>Ice skating</em> on the doorstep.",
      lead: "Three warm apartments in the heart of Blankenberge. This winter, the ice rink and the Christmas market are on the square where Seafox stands.",
      img: "winter.svg", alt: "Illustration of an ice rink and a Christmas market in the evening",
    },
    section: {
      eyebrow: "This winter",
      h2: "The coast at its <em class=\"gold\">quietest</em>.",
      lead: "In winter you have Blankenberge almost to yourself. Fresh air on the beach, warming up in town and a warm place to come home to.",
      cards: [
        ["beach", "A bracing walk on the beach", "In winter you have the beach almost to yourself. Walk as far as the pier, then warm up in one of the cafés on the promenade."],
        ["fish", "Indoors in bad weather", "Sea Life and the Belle Epoque Centre are good outings when it's too rough outside. Both within walking distance."],
        ["train", "A day in Bruges", "The train to Bruges leaves from downstairs in the building. In winter it's especially atmospheric there."],
      ],
      freeTitle: "Still free this winter", more: "All about winter",
    },
    sectionPret: {
      eyebrow: "This winter",
      h2: "The square outside the door<br>becomes a <em class=\"gold\">winter village</em>.",
      lead: "From {range}, Winterpret Blankenberge takes over Koning Leopold III-plein. You step outside and you're among the Christmas chalets.",
      cards: [
        ["skate", "Covered ice rink", "A rink of about 650 m² with a roof over it, so you can skate even when it rains. Skates can be hired on site."],
        ["gift", "Christmas market", "Christmas chalets with treats and gifts, a mulled wine tower and a giant LED sphere as the eye-catcher."],
        ["mug", "Winter bar", "Warm up with a hot drink while you watch the skaters. There's live music at weekends."],
      ],
      freeTitle: "Still free this winter", more: "Programme and practical info",
    },
    apts: { h2: "Come home to warmth<br>after a day <em>by the sea</em>.", lead: "Each apartment has a character of its own. All three are in the same building, within walking distance of the beach." },
    aptsPret: { h2: "Come home to warmth<br>after a day <em>by the sea</em>.", lead: "Each apartment has a character of its own. All three are in the same building, on the square with the ice rink." },
    pool: {
      h2: "In April the <em>rooftop</em> opens again.",
      lead: "In winter the heated rooftop pool is closed. From April to October you can swim lengths above the town again, with a view towards the coast.",
      chips: [["snow", "Closed in winter"], ["sun", "Open from April to October"]],
      last: true,
    },
    step4: "Beach, promenade and town. Check-out is by 11 am.",
    step4Pret: "Beach, town and ice rink. Check-out is by 11 am.",
    cta: { eyebrow: "A winter weekend away?", h2: "Celebrate winter <em class=\"gold\">by the sea</em>." },
    ctaPret: { eyebrow: "Christmas holidays or a winter weekend?", h2: "Celebrate winter <em class=\"gold\">by the sea</em>." },
    footer: "Three warm apartments in the heart of Blankenberge, within walking distance of the beach.",
    footerPret: "Three warm apartments in the heart of Blankenberge, with the ice rink and the Christmas market on the square outside the door.",
    chip: null,
    nav: { sfeer: "Winter photos", seizoen: "Winter by the sea" },
    navPret: { sfeer: "Winter photos", seizoen: "Winterpret" },
    sfeer: {
      title: "Winter photos from Blankenberge | Seafox Winter",
      h1: "Winter <em>in pictures</em>.",
      lead: "Blankenberge from December to February: clear light, a quiet beach and lights in town.",
      doenH2: "Things to do <em class=\"gold\">in winter</em>.",
      doen: [
        ["skate", "Ice skating on the doorstep", "Winterpret on the square.", "illus:winter.svg", "pret"],
        ["beach", "A winter walk on the beach", "The beach to yourself.", "strand"],
        ["wave", "A blustery walk on the jetty", "Cobwebs blown away, guaranteed.", "staketsel"],
        ["bird", "Into the polder", "Reeds, water and geese.", "polder"],
        ["fish", "Sea Life when it's bleak", "Within walking distance.", "sealife"],
        ["star", "Carnival", "In February.", "carnaval"],
        ["pin", "To the harbour light", "A walk along the harbour.", "haven", "gewoon"],
      ],
      ook: [["mug", "Warming up on the promenade"], ["train", "A day in Bruges by train"], ["pin", "The coast by Coast Tram"]],
    },
    page: {
      title: "Winter in Blankenberge | Seafox Winter",
      eyebrow: "Winter by the sea",
      h1: "Quiet beaches, <em>warm rooms</em>.",
      lead: "From December to February the coast is at its quietest. This is what we would do ourselves.",
      split: { eyebrow: "From Seafox", h2: "From the cold into <em>the warmth</em>.", lead: "Seafox is within walking distance of the beach and right above the station. After your walk you're back indoors in no time." },
      facts: [
        ["snow", "Rooftop pool closed", "It reopens in April"],
        ["train", "Station downstairs in the building", "In winter too, you can get right to the door without a car"],
        ["clock", "Check-in from 3 pm", "Earlier by arrangement, if the schedule allows"],
      ],
      agendaLead: "A few fixtures in winter.",
      agenda: [
        ["Dec", "Christmas holidays", "Two weeks of fresh air and warming up. The calendar below shows what's still free.", "End of December"],
        ["Jan", "New Year by the sea", "Start the year with a breath of fresh air on the beach.", "1 January"],
        ["Feb", "February half-term", "A week away in February, when the days are already getting longer.", "In February"],
      ],
      extraTitle: "Also fun in winter", extraSub: "Fresh air and warming up",
      extras: [
        ["mug", "Warming up after the beach", "After your walk, warm up in one of the cafés on the promenade or in the shopping streets around the corner."],
        ["star", "Belle Epoque Centre", "Three restored villas tell the story of Blankenberge around 1900."],
        ["pin", "The coast by Coast Tram", "Hop on at the square and visit De Haan or Ostend, in winter too."],
      ],
    },
  },
};

export { AGENDA_NOTE };
