// Tous les textes fixes des pages, en français. La source est assets/i18n/nl/ui.js : mêmes clés, même structure.
// Alle vaste teksten van de pagina's, in het Frans. De bron is assets/i18n/nl/ui.js: dezelfde sleutels, dezelfde opbouw.
// Voor ? ! : ; staat in het Frans een vaste (niet-afbrekende) spatie. Iconen, id's en plekken niet vertalen.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.

// "Été" wordt "l'été", "Printemps" wordt "le printemps".
const le = (season, capital = false) => {
  const s = (/^[aeéh]/i.test(season) ? "l'" : "le ") + season.toLowerCase();
  return capital ? s[0].toUpperCase() + s.slice(1) : s;
};

export const UI = {
  // ---------------------------------------------------------------- de centrale pagina (index.html)
  landing: {
    title: "Seafox Blankenberge | Une adresse à la mer, quatre saisons",
    desc: "Seafox : trois appartements de vacances avec piscine sur le toit au centre de Blankenberge, au-dessus de la gare et à deux pas de la plage. Choisissez votre saison : printemps, été, automne ou hiver.",
    eyebrow: "Blankenberge · Côte belge",
    h1: "Une adresse à la mer. <em>Quatre saisons.</em>",
    now: "Maintenant",
    panelAria: (edition, season) => `Seafox ${edition} : ${le(season)} à la mer`,
  },
  // ---------------------------------------------------------------- de plattegrond (namen in hoofdletters blijven kort)
  map: {
    alt: "Plan schématique de Blankenberge avec Seafox à la gare",
    sea: "MER DU NORD", beach: "PLAGE", promenade: "DIGUE", pier: "Pier", marina: "Port de plaisance",
    tram: "TRAM DE LA CÔTE", station: "GARE", toBeach: "VERS LA PLAGE", shops: "RUE COMMERÇANTE",
  },
  // ---------------------------------------------------------------- overal
  c: {
    langLabel: "Langue",
    nav: { apartments: "Appartements", area: "Environs", practical: "Pratique", book: "Réserver en direct", menu: "Menu" },
    homeAria: (edition) => `Seafox ${edition}, page d'accueil`,
    pickSeason: "Choisir une autre saison",
    pickSeasonAria: (edition) => `${edition} : choisir une autre saison`,
    footer: {
      seasons: "Seafox en quatre saisons", allSeasons: "Toutes les saisons",
      apartments: "Appartements", discover: "Découvrir", area: "Environs", practical: "Infos pratiques", pool: "Piscine sur le toit", contact: "Contact",
      legal: "Arrivée à partir de 15 h · Départ avant 11 h",
    },
    finder: { apt: "Appartement", arr: "Arrivée", dep: "Départ", go: "Voir", avg: "en moyenne sur Airbnb", reviews: "avis de voyageurs", selfCheckin: "Arrivée autonome" },
    persShort: (n) => `${n} pers.`,
    guests: (n) => `${n} personne${n > 1 ? "s" : ""}`,
    bedrooms: (n) => `${n} chambre${n > 1 ? "s" : ""}`,
    nights: (n) => `${n} nuit${n > 1 ? "s" : ""}`,
    allPhotos: (n, label) => `Voir les ${n} photos`,
    // Score uit data/apartments.json: "4,69 uit 5 (83 reviews)", eventueel gevolgd door ", Gastenfavoriet".
    rating: (score, count, favourite) => `${score} sur 5 (${count} avis)${favourite ? ", Coup de cœur voyageurs" : ""} sur Airbnb`,
    photos: (n) => `${n} photos`,
    dateRange: (from, to) => `${from} au ${to}`,
    viewBook: "Voir et réserver",
    allPractical: "Toutes les infos pratiques",
    seasonIn: (season) => `${le(season, true)} à Blankenberge`,
    lb: { close: "Fermer", prev: "Photo précédente", next: "Photo suivante" },
    free: {
      fullPret: "Complet pendant Winterpret",
      none: "Aucune nuit libre dans le calendrier",
      down: "Le calendrier est momentanément indisponible. Consultez les disponibilités sur la page de chaque appartement.",
      range: (from, to) => `Du <b>${from}</b> au <b>${to}</b>`,
      more: (n) => `Et encore ${n} période${n > 1 ? "s" : ""} libre${n > 1 ? "s" : ""} dans le calendrier`,
      view: "Voir l'appartement",
      updated: (when) => `Dernière mise à jour du calendrier : ${when}. Vous pouvez aussi partir le jour où les voyageurs suivants arrivent.`,
    },
  },

  // ---------------------------------------------------------------- startpagina van een seizoen
  home: {
    stripEyebrow: (inThe) => `Blankenberge ${inThe}`,
    poolAlt: "Illustration de la piscine sur le toit au coucher du soleil",
    sketch: "Image d'ambiance",
    poolEyebrow: "La piscine sur le toit",
    // Vier cijfers onder de opening: [groot, bijschrift].
    stats: (score) => [
      ["3", "Appartements dans le même immeuble"],
      [`${score}<small>/ 5</small>`, "Note moyenne des voyageurs"],
      ["236", "Avis sur Airbnb"],
      ["15<small>h</small>", "Arrivée autonome dès"],
    ],
    aptsEyebrow: "Nos appartements",
    badgePool: ["Piscine sur le toit", "chauffée, d'avril à octobre"],
    badgeScore: (score) => `${score} sur 5`,
    badgeReviews: (n) => `${n} avis`,
    place: {
      eyebrow: "Situation",
      h2: "Tout se fait <em>à pied</em>.",
      lead: "Seafox se trouve sur la place Koning Leopold III, juste au-dessus de la gare. Comme c'est un terminus, on entend à peine les trains. La digue et les rues commerçantes sont au coin de la rue.",
      near: [
        ["beach", "Plage et digue", "À quelques minutes à pied"],
        ["train", "Gare", "Au pied de l'immeuble"],
        ["pin", "Tram de la Côte", "Arrêt devant la porte"],
        ["car", "Parking", "Parking Indigo tout près"],
      ],
      entrance: "L'entrée se trouve à côté du marchand de journaux.",
      discover: "Découvrir les environs",
      maps: "Ouvrir dans Google Maps",
    },
    stay: {
      eyebrow: "Votre séjour",
      h2: "Arriver <em>l'esprit léger</em>.",
      lead: "Pas de remise de clés, pas d'attente. Vous réservez directement chez nous et votre clé est dans votre téléphone.",
      // De tekst van de vierde stap komt uit het seizoen (step4).
      steps: [
        ["calendar", "Choisissez vos dates", "Consultez les disponibilités à jour de chaque appartement et choisissez votre arrivée et votre départ."],
        ["send", "Envoyez votre demande", "Vous ne payez rien à l'avance. Nous confirmons votre demande personnellement."],
        ["phone", "La clé dans votre téléphone", "À partir de 15 h, vous ouvrez la boîte à clés avec l'application Master Lock Vault Home."],
        ["beach", "Profitez"],
      ],
    },
    rules: {
      eyebrow: "Bon à savoir",
      h2: "Chez nous, <em>comme chez vous</em>.",
      lead: "Quelques règles simples, pour que le séjour reste agréable pour tout le monde dans l'immeuble.",
      list: [
        ["clock", "Arrivée à partir de 15 h, départ avant 11 h", "Plus tôt ou plus tard, c'est possible sur demande, si le planning le permet."],
        ["towel", "Draps et serviettes compris", "Par personne : une grande et une petite serviette et une parure de draps."],
        ["dog", "Les chiens sont les bienvenus", "Mais pas sur les canapés ni sur les lits."],
        ["nosmoke", "Entièrement non-fumeur", "Y compris les terrasses et le toit-terrasse. On peut fumer en bas, devant l'immeuble."],
        ["moon", "Calme entre 22 h et 7 h", "Des résidents permanents habitent aussi l'immeuble."],
      ],
    },
    cta: { text: "Sans intermédiaire, avec une confirmation personnelle de votre hôte.", button: "Choisissez votre appartement" },
  },

  // ---------------------------------------------------------------- pagina van een appartement
  apt: {
    all: "Tous les appartements",
    poolCap: "La piscine sur le toit, ouverte d'avril à octobre",
    inApt: ["Dans l'appartement", "Ce que vous y trouvez"],
    inBuilding: ["Dans l'immeuble", "Piscine, plage et gare"],
    building: [
      ["pool", "Piscine chauffée sur le toit (d'avril à octobre)"],
      ["key", "Arrivée autonome avec clé numérique"],
      ["train", "Gare et tram de la Côte devant la porte"],
      ["beach", "Plage accessible à pied"],
      ["dog", "Chiens bienvenus (pas sur les canapés ni les lits)"],
      ["nosmoke", "Entièrement non-fumeur"],
    ],
    max: "maximum",
    bathroom: "Salle de bain",
    withLift: "avec ascenseur",
    rinkUntil: (date) => `Patinoire devant la porte jusqu'au ${date}`,
    viewAvail: "Voir les disponibilités",
    photoN: (n, label) => `Photo ${n} : ${label}`,
    allPhotos: (n) => `Voir les ${n} photos`,
    seasonAt: (season) => `${le(season, true)} chez Seafox`,
    others: ["Dans le même immeuble", "Les autres <em>appartements</em>."],
    cal: {
      eyebrow: "Quand venez-vous ?",
      h2: "Disponibilités",
      prev: "Mois précédent", next: "Mois suivant",
      free: "Libre", busy: "Occupé", yours: "Votre choix",
      how: "Cliquez sur votre jour d'arrivée, puis sur votre jour de départ.",
      howUpdated: (when) => `Cliquez sur votre jour d'arrivée, puis sur votre jour de départ. Dernière mise à jour : ${when}.`,
      // Maandag eerst.
      dow: ["lu", "ma", "me", "je", "ve", "sa", "di"],
    },
    form: {
      h3: "Demander un séjour",
      hint: "Vous ne payez rien maintenant. Vous recevez d'abord une proposition de prix par e-mail.",
      adults: "Adultes", kids: "Enfants", dog: "Chien", no: "Non", yes: "Oui",
      name: "Nom", email: "E-mail", phone: "Téléphone", msg: "Message (facultatif)",
      send: "Envoyer la demande",
      business: "Je réserve pour une entreprise et souhaite une facture", company: "Nom de l'entreprise", vat: "Numéro de TVA", address: "Adresse de facturation",
    },
    msg: {
      nightTaken: "Cette nuit est déjà occupée. Choisissez un autre jour d'arrivée.",
      pickDeparture: "Choisissez maintenant votre jour de départ.",
      rangeTaken: "Cette période comprend une nuit déjà occupée. Choisissez une autre période.",
      paramTaken: "Attention : cette période est (en partie) occupée. Choisissez d'autres dates dans le calendrier.",
      invalidDates: "Choisissez une date d'arrivée et une date de départ valides.",
      past: "La date d'arrivée est déjà passée.",
      taken: "Cette période est (en partie) occupée. Choisissez d'autres dates.",
      tooMany: (name, max) => `${name} convient pour ${max} personnes au maximum.`,
      nameEmail: "Indiquez votre nom et une adresse e-mail valide.",
      sent: "Votre programme de messagerie s'ouvre avec votre demande. Envoyez cet e-mail pour terminer.",
      sending: "Envoi de votre demande…",
      received: "Merci ! Votre demande a bien été reçue. Vous recevez tout de suite un accusé de réception par e-mail, puis notre proposition de prix.",
      confirmed: "Merci ! Votre séjour est confirmé. La confirmation vous attend dans votre boîte mail.",
      offerSent: "Merci ! Votre proposition de prix vous attend dans votre boîte mail. Acceptez-la via le lien dans l'e-mail pour réserver.",
      company: "Indiquez le nom et l'adresse de l'entreprise pour la facture.",
      tooManyRequests: "Vous avez déjà envoyé plusieurs demandes. Réessayez plus tard ou écrivez-nous directement.",
    },
    // De e-mail met de aanvraag: onderwerp en de regels van het bericht.
    mail: {
      subject: (name, arr, dep) => `Demande ${name} : du ${arr} au ${dep}`,
      body: (d) => [
        `Appartement : ${d.apt}`,
        `Arrivée : ${d.arr}`,
        `Départ : ${d.dep} (nuits : ${d.nights})`,
        `Adultes : ${d.adults}, enfants : ${d.kids}`,
        `Chien : ${d.dog}`,
        "",
        `Nom : ${d.name}`,
        `E-mail : ${d.email}`,
        `Téléphone : ${d.phone}`,
        "",
        d.msg,
      ],
    },
  },

  // ---------------------------------------------------------------- fotopagina van een seizoen
  sfeer: {
    eyebrow: (season) => `En images · ${season}`,
    viewN: (n) => `Voir les ${n} photos`,
    toDo: (inThe) => `À faire ${inThe}`,
    pickTheme: "Choisir un thème",
    all: "Tout",
    photo: (label) => `Photo : ${label}`,
    pretProgramme: "Programme de Winterpret",
    fixedAndFree: "Rendez-vous et nuits libres",
    also: (inThe) => `Aussi ${inThe}`,
    stay: (inThe) => `Séjourner ${inThe}`,
    stayH2: "Trois appartements, <em>une seule adresse</em>.",
    credits: "Crédits photo",
    creditsText: "Les photos d'ambiance de cette page proviennent de Wikimedia Commons et sont partagées sous licence libre. Merci aux photographes.",
    unknown: "inconnu",
    source: "source",
    photoBy: (artist) => `Photo : ${artist}`,
  },

  // ---------------------------------------------------------------- pagina over het seizoen
  seizoen: {
    availability: "Disponibilités",
    viewFree: "Voir ce qui est encore libre",
    fixed: "Les rendez-vous",
    fixedH2: 'Les <em class="gold">rendez-vous</em> de la saison.',
    squareCap: "La place devant la porte, vue depuis Seafox.",
    freeH2: (when) => `Encore libre <em>${when}</em>.`,
    freeLead: "Les nuits libres de cette saison, directement depuis notre calendrier. Cliquez sur une période pour en faire la demande.",
    // link(tekst) maakt van de tekst een link naar de pagina Omgeving.
    more: (link) => `Vous trouverez d'autres adresses accessibles à pied sur la page ${link("Environs")}.`,
    // Zolang Winterpret op het plein staat, toont de winterpagina dit.
    pret: {
      title: "Winterpret devant la porte | Seafox Winter",
      alt: "Illustration d'une patinoire et d'un marché de Noël le soir",
      eyebrow: "L'hiver à la mer",
      h1: "Patinoire et marché de Noël <em>devant la porte</em>.",
      lead: (from, until) => `Du ${from} au ${until}, Winterpret Blankenberge s'installe sur la place Koning Leopold III. C'est la place où se trouve Seafox.`,
      programme: "Programme",
      cards: [
        ["skate", "Patinoire couverte", "Une piste d'environ 650 m², couverte : on patine donc aussi quand il pleut. Les patins se louent sur place."],
        ["gift", "Marché de Noël", "Des chalets de Noël remplis de gourmandises et de cadeaux, une tour à vin chaud et une sphère LED géante qui attire tous les regards."],
        ["mug", "Bar d'hiver", "On s'y réchauffe avec une boisson chaude, avec vue sur les patineurs. Le week-end, il y a des concerts."],
      ],
      squareCap: "C'est sur cette place que s'installe Winterpret. Photo prise depuis Seafox.",
      split: {
        eyebrow: "Sur la place devant la porte",
        h2: "Du canapé à <em>la piste</em>.",
        lead: "Seafox donne sur la place même. Vous enfilez votre manteau, vous prenez l'ascenseur et vous voilà entre les chalets de Noël. Après le patinage, vous êtes de retour au chaud en un instant.",
      },
      facts: [
        ["ticket", "Entrée 6 euros, location de patins 6 euros", "Selon l'office de tourisme de Blankenberge"],
        ["clock", "Ouvert tous les jours à partir de 11 h", "La piste ferme une heure avant la fermeture"],
        ["users", "Pour les enfants", "Animations pour enfants le mercredi après-midi"],
      ],
      // link(tekst) maakt van de tekst een link naar de website van Toerisme Blankenberge.
      note: (link) => `Les horaires, les prix et le programme viennent de l'organisateur et peuvent changer. Avant de partir, consultez ${link("le site de l'office de tourisme de Blankenberge")}.`,
      datesH2: 'Des dates à <em class="gold">retenir</em>.',
      datesLead: "Un aperçu de ce qui se passe sur la place. Le programme complet se trouve sur le site de l'office de tourisme de Blankenberge.",
      fullProgramme: "Programme complet",
      freeH2: "Encore libre <em>cet hiver</em>.",
      freeLead: "Les nuits libres pendant Winterpret, directement depuis notre calendrier. Cliquez sur une période pour en faire la demande.",
      alsoTitle: "À faire aussi en hiver", alsoSub: "Prendre l'air et se réchauffer",
      // Het vierde veld is de tekst van een link naar de pagina Omgeving.
      also: [
        ["beach", "Prendre l'air sur la plage", "En hiver, la plage est presque à vous. Marchez jusqu'au Pier, puis réchauffez-vous dans l'un des établissements de la digue."],
        ["fish", "À l'abri par mauvais temps", "Sea Life et le Centre Belle Époque sont de belles sorties quand il fait trop mauvais dehors.", "Plus d'idées dans les environs"],
        ["train", "Noël à Bruges", "Le train pour Bruges part au pied de l'immeuble. Là aussi, l'ambiance est particulièrement belle pendant les fêtes."],
      ],
      poolNote: "Bon à savoir : la piscine sur le toit est ouverte d'avril à octobre et donc fermée en hiver.",
    },
  },

  // ---------------------------------------------------------------- pagina Omgeving
  omg: {
    title: (edition) => `Environs | Seafox ${edition}`,
    h1: "Blankenberge est <em>à vos pieds</em>.",
    lead: "Seafox se trouve sur la place Koning Leopold III, au-dessus de la gare. La plage, la digue, les magasins et les restaurants sont accessibles à pied, et en train ou en tram de la Côte, vous êtes vite à Bruges ou dans une autre station balnéaire.",
    chips: [["beach", "La plage au coin de la rue"], ["train", "La gare en bas"], ["pin", "Le tram de la Côte devant la porte"]],
    // Kaarten: [icoon, hoe je er komt, naam, tekst, plek van de foto]. De plek (laatste veld) niet vertalen.
    must: ["À ne pas manquer", "À pied ou à vélo"],
    mustCards: [
      ["beach", "À pied", "Plage et digue", "Une large plage de sable avec ses cabines et ses bars de plage, et une longue digue pour flâner, rouler à vélo ou louer un cuistax.", "strand"],
      ["wave", "À pied", "Belgium Pier", "Le Pier de Blankenberge s'avance de 350 mètres dans la mer. Le bâtiment Art déco de 1933 est un beau but de promenade sur la plage.", "pier"],
      ["fish", "À pied", "Sea Life", "Plus de cinquante aquariums, des manchots, des loutres et des otaries, et un centre de soins pour phoques. Idéal quand le temps est moins beau.", "sealife"],
      ["ticket", "À pied", "Parc Léopold", "Un parc en ville avec minigolf, tennis, karting pour enfants et un espace de jeux pour les plus petits. Une valeur sûre pour les familles.", "park"],
      ["sun", "À pied", "Port de plaisance et Paravang", "Flânez le long des bateaux du port de plaisance jusqu'au Paravang, le brise-vent Belle Époque où l'on s'assied sur un banc à l'abri du vent.", "haven"],
      ["bird", "À vélo", "Uitkerkse Polder", "Une vaste réserve naturelle peuplée d'oiseaux des prairies et d'oiseaux migrateurs, juste à la sortie de la ville. Partez du centre d'accueil et parcourez les polders à pied ou à vélo.", "polder"],
    ],
    near: ["Tout près aussi", "À pied, en train ou en tram"],
    nearCards: [
      ["star", "À pied", "Centre Belle Époque", "Trois villas restaurées racontent, à travers des affiches, des photos et des films, l'histoire de Blankenberge vers 1900."],
      ["bike", "À pied", "Lustige Velodroom", "Une piste en bois et les vélos les plus farfelus. Un classique de la digue depuis des générations."],
      ["shop", "À pied", "Shopping et restaurants", "Les rues commerçantes, les terrasses et les restaurants du centre commencent sur la place. Le casino se trouve sur la digue."],
      ["train", "En train", "Bruges", "Le train pour Bruges part au pied de l'immeuble. En un rien de temps, vous voilà entre les canaux, le Beffroi et les chocolatiers."],
      ["pin", "En tram", "La côte en tram", "Le tram de la Côte longe toute la côte belge. Montez sur la place et visitez Le Coq (De Haan), Ostende ou Knokke-Heist."],
    ],
    // De extra kaart over het seizoen.
    pretCard: ["Winterpret sur la place", "Une patinoire couverte et un marché de Noël sur la place devant la porte."],
    bySea: (season) => `${le(season, true)} à la mer`,
    now: "En ce moment",
    readMore: "En savoir plus",
    photosLink: (navLabel, inThe) => `En images : Blankenberge ${inThe}`,
    route: {
      eyebrow: "Comment venir",
      h2: "En train jusque <em>devant la porte</em>.",
      lead: "Blankenberge est un terminus, et Seafox se trouve juste au-dessus de la gare. Ici, vous n'avez pas besoin de voiture.",
      list: [
        ["train", "En train", "Descendez à Blankenberge. L'entrée de l'immeuble se trouve à côté du marchand de journaux."],
        ["car", "En voiture", "Vous pouvez vous garer au parking payant Indigo, tout près. Dans les rues autour de la gare, le stationnement est payant aussi, mais moins cher."],
        ["pin", "Adresse", "Koning Leopold III-plein 15, 8370 Blankenberge"],
      ],
    },
    cta: { eyebrow: "Envie d'y être ?", h2: "Choisissez votre <em>appartement</em>.", text: "Découvrez les trois appartements et demandez votre séjour directement.", button: "Voir les appartements" },
    coastAlt: "Illustration de la côte de Blankenberge",
  },

  // ---------------------------------------------------------------- pagina Praktisch
  prak: {
    title: (edition) => `Infos pratiques | Seafox ${edition}`,
    h1: "Tout pour un séjour <em>sans souci</em>.",
    lead: "Les réponses aux questions que nos voyageurs nous posent le plus souvent. Votre question n'y figure pas ? Envoyez-nous un message.",
    chips: [["clock", "Arrivée à partir de 15 h"], ["clock", "Départ avant 11 h"], ["key", "Arrivée autonome"]],
    topics: "Sujets",
    // Veelgestelde vragen per onderwerp. Elke vraag: [vraag, alinea, alinea ...]. De id en het icoon niet vertalen.
    groups: [
      { id: "aankomst", icon: "key", title: "Arrivée et départ", items: [
        ["À partir de quelle heure puis-je arriver et quand dois-je partir ?", "L'arrivée se fait à partir de 15 h, le départ avant 11 h. Vous souhaitez arriver plus tôt ou partir plus tard ? Demandez-le-nous. Si le planning le permet, nous l'organisons volontiers."],
        ["Comment est-ce que j'entre ?", "Vous arrivez en toute autonomie, sans remise de clés. Votre clé se trouve dans une boîte à clés que vous ouvrez avec l'application gratuite Master Lock Vault Home sur votre téléphone.", "Avant votre arrivée, nous vous envoyons un lien et des explications pas à pas. Installez de préférence l'application chez vous : tout ira plus vite à l'arrivée."],
        ["Et si j'arrive tard le soir ?", "Aucun problème. Comme l'arrivée est autonome, vous pouvez arriver à n'importe quelle heure. Pour une arrivée tardive, nous vous envoyons à l'avance les instructions nécessaires pour la porte extérieure."],
        ["Où se trouve l'entrée ?", "L'adresse est Koning Leopold III-plein 15, 8370 Blankenberge. L'entrée de l'immeuble se trouve à côté du marchand de journaux. Les trois appartements sont dans le même immeuble et accessibles en ascenseur."],
      ] },
      { id: "boeken", icon: "calendar", title: "Réserver et payer", items: [
        ["Comment réserver en direct ?", "Choisissez un appartement, indiquez votre arrivée et votre départ dans le calendrier et envoyez votre demande. Nous l'examinons personnellement et vous envoyons au plus vite une proposition de prix. Dès que vous l'acceptez, votre séjour est réservé."],
        ["Dois-je payer en ligne ?", "Non. Vous ne payez rien au moment de votre demande. Après avoir accepté notre proposition de prix, vous payez par virement : un acompte de 10 %, le solde au plus tard 2 jours avant votre arrivée. Si vous réservez pour une entreprise, vous recevez une facture."],
        ["Le calendrier du site est-il à jour ?", "Oui. Les disponibilités sont synchronisées plusieurs fois par heure avec nos autres canaux de réservation. Sous chaque calendrier, vous voyez quand il a été mis à jour pour la dernière fois."],
      ] },
      { id: "appartement", icon: "bed", title: "Dans l'appartement", items: [
        ["Les draps et les serviettes sont-ils compris ?", "Oui. Pour chaque personne, une grande et une petite serviette et une parure de draps vous attendent. Les lits sont faits à votre arrivée.", "Besoin de linge de lit ou de serviettes supplémentaires ? C'est possible pour 6 euros par lavage et 9 euros par séchage."],
        ["Y a-t-il le wifi ?", "Oui, chaque appartement dispose du wifi gratuit. Vous recevez les données de connexion avec vos informations d'arrivée."],
        ["Puis-je cuisiner ?", "Oui. Chaque appartement a une cuisine entièrement équipée. Supermarchés, boulangeries et restaurants sont accessibles à pied."],
        ["Vous venez avec un bébé ou de jeunes enfants ?", "Seafox 301 est aménagé pour les familles et dispose de lits superposés, tout comme Seafox 303. Besoin d'un lit bébé ? Indiquez-le dans votre demande et nous verrons ce qui est possible."],
      ] },
      { id: "zwembad", icon: "pool", title: "Piscine", items: [
        ["Quand la piscine sur le toit est-elle ouverte ?", "La piscine chauffée sur le toit est ouverte d'avril à octobre, en journée et si le temps le permet. Il n'y a pas d'horaires fixes. En hiver, la piscine est fermée."],
        ["Où se trouve la piscine et qui peut s'y baigner ?", "La piscine se trouve au quatrième étage, sur le toit de l'immeuble, entourée de transats. Elle est réservée aux résidents et aux voyageurs de l'immeuble.", "Emportez toujours votre clé là-haut. Vous en avez besoin pour pouvoir rentrer."],
        ["Y a-t-il des règles à la piscine ?", "La nourriture, les boissons et les grands jeux gonflables ne sont pas autorisés à la piscine. Le toit-terrasse est non-fumeur."],
      ] },
      { id: "huisregels", icon: "heart", title: "Règles de la maison", items: [
        ["Mon chien peut-il venir ?", "Oui, les chiens sont les bienvenus. Nous demandons seulement de ne pas les laisser monter sur les canapés ni sur les lits."],
        ["Puis-je fumer ?", "Tout l'immeuble est non-fumeur : les appartements, les terrasses et le toit-terrasse. On peut fumer en bas, devant l'immeuble. En cas de mégots ou d'odeur de fumée, nous facturons un supplément."],
        ["Y a-t-il des heures de calme ?", "Des résidents permanents habitent aussi l'immeuble. Nous demandons de ne pas faire de bruit entre 22 h et 7 h."],
        ["Que faire de mes déchets ?", "Nous trions. Le fonctionnement précis dans l'immeuble est expliqué dans les informations que vous recevez à l'arrivée."],
      ] },
      { id: "bereikbaarheid", icon: "car", title: "Parking et transports", items: [
        ["Où puis-je me garer ?", "Le parking payant Indigo se trouve tout près. Vous pouvez aussi vous garer dans les rues autour de la gare. C'est payant également, mais nettement moins cher."],
        ["Puis-je venir en train ?", "Bien sûr. Seafox se trouve juste au-dessus de la gare de Blankenberge. Comme c'est un terminus, le bruit des trains ne dérange guère. Le tram de la Côte s'arrête sur la place."],
        ["Que peut-on faire dans les environs ?", `Beaucoup de choses. La plage, le Pier, Sea Life et le parc Léopold sont accessibles à pied. Découvrez nos conseils sur la page <a href="omgeving.html">Environs</a>.`],
      ] },
    ],
    // mail is de link met het e-mailadres.
    contact: { h3: "Encore une question ?", text: (mail) => `Envoyez un e-mail à ${mail}. Nous répondons personnellement.` },
    guests: { h3: "Infos pour les voyageurs ayant une réservation", text: "Votre accès, l'itinéraire dans l'immeuble et les données du wifi sont réservés aux voyageurs. Vous les recevez de notre part avant votre arrivée." },
    cta: { eyebrow: "Envie d'air marin ?", h2: "Réservez <em>en direct</em> chez Seafox." },
  },
};
