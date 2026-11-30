// All fixed texts of the pages, in English (British spelling). The source is assets/i18n/nl/ui.js: same keys, same structure.
// Alle vaste teksten van de pagina's, in het Engels. De bron is assets/i18n/nl/ui.js: dezelfde sleutels, dezelfde opbouw.
// Iconen, id's en plekken niet vertalen.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.
export const UI = {
  // ---------------------------------------------------------------- de centrale pagina (index.html)
  landing: {
    title: "Seafox Blankenberge | One address by the sea, four seasons",
    desc: "Seafox: three holiday apartments with a rooftop pool in the centre of Blankenberge, above the station and close to the beach. Choose your season: spring, summer, autumn or winter.",
    eyebrow: "Blankenberge · Belgian coast",
    h1: "One address by the sea. <em>Four seasons.</em>",
    now: "Now",
    panelAria: (edition, season) => `Seafox ${edition}: ${season} by the sea`,
  },
  // ---------------------------------------------------------------- de plattegrond (namen in hoofdletters blijven kort)
  map: {
    alt: "Schematic map of Blankenberge with Seafox at the station",
    sea: "NORTH SEA", beach: "BEACH", promenade: "PROMENADE", pier: "Pier", marina: "Marina",
    tram: "COAST TRAM", station: "STATION", toBeach: "TO THE BEACH", shops: "SHOPPING STREET",
  },
  // ---------------------------------------------------------------- overal
  c: {
    langLabel: "Language",
    nav: { apartments: "Apartments", area: "Area", practical: "Practical", book: "Book direct", menu: "Menu" },
    homeAria: (edition) => `Seafox ${edition}, home page`,
    pickSeason: "Choose another season",
    pickSeasonAria: (edition) => `${edition}: choose another season`,
    footer: {
      seasons: "Seafox in four seasons", allSeasons: "All seasons",
      apartments: "Apartments", discover: "Discover", area: "The area", practical: "Practical info", pool: "Rooftop pool", contact: "Contact",
      legal: "Check-in from 3 pm · Check-out by 11 am",
    },
    finder: { apt: "Apartment", arr: "Arrival", dep: "Departure", go: "View", avg: "average on Airbnb", reviews: "guest reviews", selfCheckin: "Self check-in" },
    persShort: (n) => `sleeps ${n}`,
    guests: (n) => `${n} guest${n > 1 ? "s" : ""}`,
    bedrooms: (n) => `${n} bedroom${n > 1 ? "s" : ""}`,
    nights: (n) => `${n} night${n > 1 ? "s" : ""}`,
    allPhotos: (n, label) => `All ${n} ${label.toLowerCase()}`,
    // Score uit data/apartments.json: "4,69 uit 5 (83 reviews)", eventueel gevolgd door ", Gastenfavoriet".
    rating: (score, count, favourite) => `${score} out of 5 (${count} reviews)${favourite ? ", Guest favourite" : ""} on Airbnb`,
    photos: (n) => `${n} photos`,
    dateRange: (from, to) => `${from} to ${to}`,
    viewBook: "View and book",
    allPractical: "All practical info",
    seasonIn: (season) => `${season} in Blankenberge`,
    lb: { close: "Close", prev: "Previous photo", next: "Next photo" },
    free: {
      fullPret: "Fully booked during Winterpret",
      none: "No free nights in the calendar",
      down: "The calendar can't be reached right now. Check availability on each apartment's page.",
      range: (from, to) => `<b>${from}</b> to <b>${to}</b>`,
      more: (n) => `And ${n} more free period${n > 1 ? "s" : ""} in the calendar`,
      view: "View the apartment",
      updated: (when) => `Calendar last updated: ${when}. You can also check out on a day when the next guest arrives.`,
    },
  },

  // ---------------------------------------------------------------- startpagina van een seizoen
  home: {
    stripEyebrow: (inThe) => `Blankenberge ${inThe}`,
    poolAlt: "Illustration of the rooftop pool at sunset",
    sketch: "Artist's impression",
    poolEyebrow: "The rooftop pool",
    // Vier cijfers onder de opening: [groot, bijschrift].
    stats: (score) => [
      ["3", "Apartments in one building"],
      [`${score}<small>/ 5</small>`, "Average guest rating"],
      ["236", "Reviews on Airbnb"],
      ["3<small>pm</small>", "Self check-in from"],
    ],
    aptsEyebrow: "Our apartments",
    badgePool: ["Rooftop pool", "heated, April to October"],
    badgeScore: (score) => `${score} out of 5`,
    badgeReviews: (n) => `${n} reviews`,
    place: {
      eyebrow: "Location",
      h2: "Everything <em>within walking distance</em>.",
      lead: "Seafox is on Koning Leopold III-plein, right above the station. Because it's the end of the line, you barely hear any trains. The promenade and the shopping streets are just around the corner.",
      near: [
        ["beach", "Beach and promenade", "A short walk"],
        ["train", "Station", "Downstairs in the building"],
        ["pin", "Coast Tram", "Stop outside the door"],
        ["car", "Parking", "Indigo car park nearby"],
      ],
      entrance: "The entrance is next to the newsagent.",
      discover: "Discover the area",
      maps: "Open in Google Maps",
    },
    stay: {
      eyebrow: "Your stay",
      h2: "Arrive <em>without a care</em>.",
      lead: "No key handover, no waiting around. You book directly with us and your key is in your phone.",
      // De tekst van de vierde stap komt uit het seizoen (step4).
      steps: [
        ["calendar", "Choose your dates", "Check the up-to-date availability of each apartment and pick your arrival and departure."],
        ["send", "Send a request", "You pay nothing up front. We confirm your request personally."],
        ["phone", "Key in your phone", "From 3 pm you open the key safe with the Master Lock Vault Home app."],
        ["beach", "Enjoy"],
      ],
    },
    rules: {
      eyebrow: "Good to know",
      h2: "At home <em>with us</em>.",
      lead: "A few house rules, so that things stay pleasant for everyone in the building.",
      list: [
        ["clock", "Check-in from 3 pm, check-out by 11 am", "Earlier or later is possible by arrangement, if the schedule allows."],
        ["towel", "Bed linen and towels included", "One large towel, one small towel and a set of bed linen per person."],
        ["dog", "Dogs are welcome", "Just not on the sofas or beds."],
        ["nosmoke", "Completely smoke-free", "Including the terraces and the roof terrace. You can smoke downstairs in front of the building."],
        ["moon", "Quiet between 10 pm and 7 am", "Permanent residents live in the building too."],
      ],
    },
    cta: { text: "No middleman, with a personal confirmation from your host.", button: "Choose your apartment" },
  },

  // ---------------------------------------------------------------- pagina van een appartement
  apt: {
    all: "All apartments",
    poolCap: "The rooftop pool, open from April to October",
    inApt: ["In the apartment", "What you'll find"],
    inBuilding: ["In the building", "Pool, beach and station"],
    building: [
      ["pool", "Heated rooftop pool (April to October)"],
      ["key", "Self check-in with a digital key"],
      ["train", "Station and Coast Tram on the doorstep"],
      ["beach", "Beach within walking distance"],
      ["dog", "Dogs welcome (not on sofas or beds)"],
      ["nosmoke", "Completely smoke-free"],
    ],
    max: "maximum",
    bathroom: "Bathroom",
    withLift: "with lift",
    rinkUntil: (date) => `Ice rink on the doorstep until ${date}`,
    viewAvail: "Check availability",
    photoN: (n, label) => `Photo ${n}: ${label}`,
    allPhotos: (n) => `All ${n} photos`,
    seasonAt: (season) => `${season} at Seafox`,
    others: ["Also in the same building", "The other <em>apartments</em>."],
    cal: {
      eyebrow: "When are you coming?",
      h2: "Availability",
      prev: "Previous month", next: "Next month",
      free: "Free", busy: "Booked", yours: "Your choice",
      how: "Click your arrival day, then your departure day.",
      howUpdated: (when) => `Click your arrival day, then your departure day. Last updated: ${when}.`,
      // Maandag eerst.
      dow: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    },
    form: {
      h3: "Request a stay",
      hint: "You pay nothing now. You will first receive a price proposal by email.",
      adults: "Adults", kids: "Children", dog: "Dog", no: "No", yes: "Yes",
      name: "Name", email: "Email", phone: "Phone", msg: "Message (optional)",
      send: "Send request",
      business: "I am booking for a company and need an invoice", company: "Company name", vat: "VAT number", address: "Billing address",
    },
    msg: {
      nightTaken: "That night is already booked. Choose a different arrival day.",
      pickDeparture: "Now choose your departure day.",
      rangeTaken: "There is a booked night in that period. Choose a different period.",
      paramTaken: "Please note: this period is (partly) booked. Choose other dates in the calendar.",
      invalidDates: "Choose a valid arrival and departure date.",
      past: "The arrival date is in the past.",
      taken: "This period is (partly) booked. Choose other dates.",
      tooMany: (name, max) => `${name} sleeps a maximum of ${max} guests.`,
      nameEmail: "Enter your name and a valid email address.",
      sent: "Your email program will open with your request. Send that email to complete it.",
      sending: "Sending your request…",
      received: "Thank you! We have received your request. You will get a receipt by email straight away, followed by our price proposal.",
      confirmed: "Thank you! Your stay is confirmed. The confirmation is in your inbox.",
      offerSent: "Thank you! Your price proposal is in your inbox. Accept it with the link in the email to book.",
      company: "Enter the company name and address for the invoice.",
      tooManyRequests: "You have already sent several requests. Please try again later or email us directly.",
    },
    // De e-mail met de aanvraag: onderwerp en de regels van het bericht.
    mail: {
      subject: (name, arr, dep) => `Request ${name}: ${arr} to ${dep}`,
      body: (d) => [
        `Apartment: ${d.apt}`,
        `Arrival: ${d.arr}`,
        `Departure: ${d.dep} (nights: ${d.nights})`,
        `Adults: ${d.adults}, children: ${d.kids}`,
        `Dog: ${d.dog}`,
        "",
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Phone: ${d.phone}`,
        "",
        d.msg,
      ],
    },
  },

  // ---------------------------------------------------------------- fotopagina van een seizoen
  sfeer: {
    eyebrow: (season) => `In pictures · ${season}`,
    viewN: (n) => `View ${n} photos`,
    toDo: (inThe) => `Things to do ${inThe}`,
    pickTheme: "Choose a theme",
    all: "All",
    photo: (label) => `Photo: ${label}`,
    pretProgramme: "Winterpret programme",
    fixedAndFree: "Key dates and free nights",
    also: (inThe) => `Also ${inThe}`,
    stay: (inThe) => `Staying ${inThe}`,
    stayH2: "Three apartments, <em>one address</em>.",
    credits: "Photo credits",
    creditsText: "The photos on this page come from Wikimedia Commons and are shared under a free licence. Our thanks to the photographers.",
    unknown: "unknown",
    source: "source",
    photoBy: (artist) => `Photo: ${artist}`,
  },

  // ---------------------------------------------------------------- pagina over het seizoen
  seizoen: {
    availability: "Availability",
    viewFree: "See what's still free",
    fixed: "Key dates",
    fixedH2: 'Dates for <em class="gold">your diary</em>.',
    squareCap: "The square outside the door, seen from Seafox.",
    freeH2: (when) => `Still free <em>${when}</em>.`,
    freeLead: "The free nights this season, straight from our calendar. Click a period to request it.",
    // link(tekst) maakt van de tekst een link naar de pagina Omgeving.
    more: (link) => `You'll find more places within walking distance on the ${link("Area")} page.`,
    // Zolang Winterpret op het plein staat, toont de winterpagina dit.
    pret: {
      title: "Winterpret on the doorstep | Seafox Winter",
      alt: "Illustration of an ice rink and a Christmas market in the evening",
      eyebrow: "Winter by the sea",
      h1: "Ice skating and a Christmas market <em>on the doorstep</em>.",
      lead: (from, until) => `From ${from} to ${until}, Winterpret Blankenberge takes over Koning Leopold III-plein. That's the square Seafox stands on.`,
      programme: "Programme",
      cards: [
        ["skate", "Covered ice rink", "A rink of about 650 m² with a roof over it, so you can skate even when it rains. Skates can be hired on site."],
        ["gift", "Christmas market", "Christmas chalets with treats and gifts, a mulled wine tower and a giant LED sphere as the eye-catcher."],
        ["mug", "Winter bar", "Warm up with a hot drink while you watch the skaters. There's live music at weekends."],
      ],
      squareCap: "Winterpret is held on this square. Photo taken from Seafox.",
      split: {
        eyebrow: "On the square outside the door",
        h2: "From your sofa to <em>the rink</em>.",
        lead: "Seafox is on the square itself. Put on your coat, take the lift down and you're among the Christmas chalets. After skating you're back in the warm in no time.",
      },
      facts: [
        ["ticket", "Admission 6 euros, skate hire 6 euros", "According to Blankenberge Tourism"],
        ["clock", "Open every day from 11 am", "The rink closes one hour before closing time"],
        ["users", "For children", "Children's entertainment on Wednesday afternoons"],
      ],
      // link(tekst) maakt van de tekst een link naar de website van Toerisme Blankenberge.
      note: (link) => `Opening hours, prices and the programme come from the organiser and may change. Before you set off, check ${link("the Blankenberge Tourism website")}.`,
      datesH2: 'Dates to <em class="gold">remember</em>.',
      datesLead: "A selection of what's happening on the square. You'll find the full programme at Blankenberge Tourism.",
      fullProgramme: "Full programme",
      freeH2: "Still free <em>this winter</em>.",
      freeLead: "The free nights during Winterpret, straight from our calendar. Click a period to request it.",
      alsoTitle: "Also fun in winter", alsoSub: "Fresh air and warming up",
      // Het vierde veld is de tekst van een link naar de pagina Omgeving.
      also: [
        ["beach", "A bracing walk on the beach", "In winter you have the beach almost to yourself. Walk as far as the pier, then warm up in one of the cafés on the promenade."],
        ["fish", "Indoors in bad weather", "Sea Life and the Belle Epoque Centre are good outings when it's too rough outside.", "More in the area"],
        ["train", "Christmas in Bruges", "The train to Bruges leaves from downstairs in the building. It's especially atmospheric there at Christmas time too."],
      ],
      poolNote: "Good to know: the rooftop pool is open from April to October, so it's closed in winter.",
    },
  },

  // ---------------------------------------------------------------- pagina Omgeving
  omg: {
    title: (edition) => `The area | Seafox ${edition}`,
    h1: "Blankenberge is <em>at your feet</em>.",
    lead: "Seafox is on Koning Leopold III-plein, above the station. The beach, the promenade, shops and restaurants are within walking distance, and by train or Coast Tram you're soon in Bruges or another seaside town.",
    chips: [["beach", "Beach around the corner"], ["train", "Station downstairs"], ["pin", "Coast Tram outside the door"]],
    // Kaarten: [icoon, hoe je er komt, naam, tekst, plek van de foto]. De plek (laatste veld) niet vertalen.
    must: ["Not to be missed", "On foot or by bike"],
    mustCards: [
      ["beach", "On foot", "Beach and promenade", "A wide sandy beach with beach cabins and beach bars, and a long promenade for strolling, cycling or hiring a go-kart.", "strand"],
      ["wave", "On foot", "Belgium Pier", "Blankenberge's pier stretches 350 metres out to sea. The 1933 Art Deco building makes a fine destination for a walk along the beach.", "pier"],
      ["fish", "On foot", "Sea Life", "More than fifty aquariums, penguins, otters and sea lions, and a seal rescue centre. Ideal when the weather is less kind.", "sealife"],
      ["ticket", "On foot", "Leopold Park", "A town park with minigolf, tennis, kids' karting and a play area for the little ones. A firm favourite with families.", "park"],
      ["sun", "On foot", "Marina and Paravang", "Stroll past the boats in the marina as far as the Paravang, the Belle Epoque windbreak where you can sit on a bench out of the wind.", "haven"],
      ["bird", "By bike", "Uitkerkse Polder", "A wide-open nature reserve full of meadow birds and migratory birds, just outside town. Start at the visitor centre and walk or cycle through the polders.", "polder"],
    ],
    near: ["Also nearby", "On foot, by train or by tram"],
    nearCards: [
      ["star", "On foot", "Belle Epoque Centre", "Three restored villas tell the story of Blankenberge around 1900 through posters, photos and film."],
      ["bike", "On foot", "Lustige Velodroom", "A wooden track with the craziest bikes you'll ever ride. A classic on the promenade for generations."],
      ["shop", "On foot", "Shopping and eating out", "The shopping streets, terraces and restaurants of the centre start at the square. The casino is on the promenade."],
      ["train", "By train", "Bruges", "The train to Bruges leaves from downstairs in the building. In no time you're among the canals, the Belfry and the chocolate shops."],
      ["pin", "By tram", "The coast by Coast Tram", "The Coast Tram runs along the entire Belgian coast. Hop on at the square and visit De Haan, Ostend or Knokke-Heist."],
    ],
    // De extra kaart over het seizoen.
    pretCard: ["Winterpret on the square", "A covered ice rink and a Christmas market on the square outside the door."],
    bySea: (season) => `${season} by the sea`,
    now: "Now",
    readMore: "Read more",
    photosLink: (navLabel, inThe) => `${navLabel}: Blankenberge ${inThe}`,
    route: {
      eyebrow: "Getting here",
      h2: "By train right <em>to the door</em>.",
      lead: "Blankenberge is the end of the line, and Seafox is right above the station. You don't need a car here.",
      list: [
        ["train", "By train", "Get off at Blankenberge. The entrance to the building is next to the newsagent."],
        ["car", "By car", "You can park in the paid Indigo car park nearby. Parking in the streets around the station is also paid, but cheaper."],
        ["pin", "Address", "Koning Leopold III-plein 15, 8370 Blankenberge"],
      ],
    },
    cta: { eyebrow: "Feeling tempted?", h2: "Choose your <em>apartment</em>.", text: "Take a look at the three apartments and request your stay directly.", button: "View the apartments" },
    coastAlt: "Illustration of the Blankenberge coast",
  },

  // ---------------------------------------------------------------- pagina Praktisch
  prak: {
    title: (edition) => `Practical info | Seafox ${edition}`,
    h1: "Everything for a <em>carefree</em> stay.",
    lead: "The answers to the questions guests ask us most often. Can't find your question? Just send us a message.",
    chips: [["clock", "Check-in from 3 pm"], ["clock", "Check-out by 11 am"], ["key", "Self check-in"]],
    topics: "Topics",
    // Veelgestelde vragen per onderwerp. Elke vraag: [vraag, alinea, alinea ...]. De id en het icoon niet vertalen.
    groups: [
      { id: "aankomst", icon: "key", title: "Arrival and departure", items: [
        ["From what time can I check in, and when do I have to check out?", "Check-in is from 3 pm and check-out is by 11 am. Would you like to arrive earlier or leave later? Just ask. If the schedule allows, we'll gladly arrange it."],
        ["How do I get in?", "You check in by yourself, with no key handover. You collect your key from a key safe, which you open with the free Master Lock Vault Home app on your phone.", "Before you arrive we'll send you a link and step-by-step instructions. It's best to install the app at home, so everything goes smoothly when you get here."],
        ["What if I arrive late in the evening?", "That's no problem. Because you check in by yourself, you can arrive at any hour. For a late arrival we'll send you the instructions you need for the outside door in advance."],
        ["Where is the entrance?", "The address is Koning Leopold III-plein 15, 8370 Blankenberge. The entrance to the building is next to the newsagent. The three apartments are in the same building and can be reached by lift."],
      ] },
      { id: "boeken", icon: "calendar", title: "Booking and payment", items: [
        ["How do I book directly?", "Choose an apartment, mark your arrival and departure in the calendar and send your request. We look at it personally and send you a price proposal as soon as possible. Once you accept it, your stay is booked."],
        ["Do I have to pay online?", "No. You pay nothing when you send your request. After accepting our price proposal you pay by bank transfer: a 10% deposit, and the rest no later than 2 days before arrival. Booking for a company? Then you receive an invoice."],
        ["Is the calendar on the website up to date?", "Yes. Availability is synchronised with our other booking channels several times an hour. Each calendar shows when it was last updated."],
      ] },
      { id: "appartement", icon: "bed", title: "In the apartment", items: [
        ["Are bed linen and towels included?", "Yes. A large towel, a small towel and a set of bed linen are ready for each person. The beds are made when you arrive.", "Need extra bed linen or towels? That's possible for 6 euros per wash and 9 euros per drying cycle."],
        ["Is there Wi-Fi?", "Yes, every apartment has free Wi-Fi. You'll receive the login details together with your arrival information."],
        ["Can I cook for myself?", "Yes. Every apartment has a fully equipped kitchen. Supermarkets, bakeries and restaurants are within walking distance."],
        ["Coming with a baby or small children?", "Seafox 301 is furnished for families and has a bunk bed, as does Seafox 303. Do you need a travel cot? Mention it in your request and we'll see what's possible."],
      ] },
      { id: "zwembad", icon: "pool", title: "Pool", items: [
        ["When is the rooftop pool open?", "The heated pool on the roof is open from April to October, during the day and weather permitting. There are no fixed hours. The pool is closed in winter."],
        ["Where is the pool and who can swim there?", "The pool is on the fourth floor, on the roof of the building, with sun loungers around it. It's only for residents and guests of the building.", "Always take your key upstairs with you. You need it to get back in."],
        ["Are there rules at the pool?", "Food, drinks and large inflatables are not allowed at the pool. The roof terrace is smoke-free."],
      ] },
      { id: "huisregels", icon: "heart", title: "House rules", items: [
        ["Can I bring my dog?", "Yes, dogs are welcome. We only ask that you keep them off the sofas and the beds."],
        ["Can I smoke?", "The whole building is smoke-free: the apartments, the terraces and the roof terrace. You can smoke downstairs in front of the building. If we find cigarette butts or a smell of smoke, we charge an extra fee."],
        ["Are there quiet hours?", "Permanent residents live in the building too. We ask you not to make noise between 10 pm and 7 am."],
        ["What do I do with my rubbish?", "We sort our waste. Exactly how that works in the building is explained in the information you receive on arrival."],
      ] },
      { id: "bereikbaarheid", icon: "car", title: "Parking and transport", items: [
        ["Where can I park?", "The paid Indigo car park is nearby. You can also park in the streets around the station. That's paid too, but a good deal cheaper."],
        ["Can I come by train?", "Certainly. Seafox is right above Blankenberge station. Because it's the end of the line, train noise is hardly an issue. The Coast Tram stops at the square."],
        ["What is there to do nearby?", 'Plenty. The beach, the pier, Sea Life and Leopold Park are within walking distance. See our tips on the <a href="omgeving.html">Area</a> page.'],
      ] },
    ],
    // mail is de link met het e-mailadres.
    contact: { h3: "Another question?", text: (mail) => `Send an email to ${mail}. We reply personally.` },
    guests: { h3: "Info for guests with a booking", text: "Your access details, the directions inside the building and the Wi-Fi details are for guests only. We'll send them to you before you arrive." },
    cta: { eyebrow: "Ready for some sea air?", h2: "Book <em>direct</em> with Seafox." },
  },
};
