// Les quatre éditions saisonnières de Seafox, en français.
// De vier seizoensedities van Seafox, in het Frans. De bron is assets/i18n/nl/seasons.js: precies dezelfde opbouw.
// Niet vertalen: key, edition, scene, garland, particles, iconen, de namen van foto's (laatste veld bij "doen") en img.
// Wat hier staat is publiek. Geen deurcode, wifi of andere info die alleen voor gasten is.

const AGENDA_NOTE = `Les dates des événements changent chaque année. Avant de partir, consultez <a href="https://www.visit-blankenberge.be" target="_blank" rel="noopener">le site de l'office de tourisme de Blankenberge</a>.`;

export const SEASONS = {
  // ---------------------------------------------------------------- lente
  spring: {
    key: "spring", name: "Printemps", edition: "Spring", when: "ce printemps", inThe: "au printemps", months: "mars · avril · mai",
    // Beschrijving voor zoekmachines.
    desc: "Le printemps à la mer : trois appartements lumineux au centre de Blankenberge, au-dessus de la gare et à deux pas de la plage. La piscine sur le toit ouvre en avril.",
    tagline: "Des cerfs-volants au-dessus de la plage, des dunes en fleurs et un toit qui rouvre.",
    scene: "kust-spring.svg", sceneAlt: "Illustration de la plage de Blankenberge un matin de printemps, avec des cerfs-volants et des dunes en fleurs",
    garland: "flags", particles: "petals",
    title: "Seafox Spring | Le printemps à la mer à Blankenberge",
    hero: {
      eyebrow: "Seafox Spring · Blankenberge",
      h1: "Le printemps à la mer.<br><em>Cerfs-volants</em> dans le ciel.",
      lead: "Trois appartements lumineux au cœur de Blankenberge. La digue reprend vie, les dunes reverdissent et, dès avril, la piscine sur le toit rouvre.",
    },
    section: {
      eyebrow: "Ce printemps",
      h2: "La côte <em class=\"gold\">se réveille</em>.",
      lead: "De mars à mai, Blankenberge se montre sous son jour le plus doux : de longues promenades sur une plage tranquille, les premières terrasses au soleil et les oiseaux dans les polders.",
      cards: [
        ["sun", "Les premières terrasses", "Dès que le soleil perce, les chaises ressortent sur la digue et dans les rues commerçantes, qui commencent sur la place devant la porte."],
        ["bird", "Les oiseaux des prairies", "Dans l'Uitkerkse Polder, juste à la sortie de la ville, le printemps est la saison des oiseaux des prairies. Partez du centre d'accueil, à pied ou à vélo."],
        ["pool", "Le toit rouvre", "Dès avril, on nage à nouveau dans la piscine chauffée sur le toit, en journée et si le temps le permet."],
      ],
      freeTitle: "Encore libre ce printemps", more: "Tout sur le printemps",
    },
    apts: { h2: "Lumière et grand air,<br>une adresse <em>à la mer</em>.", lead: "Chaque appartement a son propre caractère. Tous les trois se trouvent dans le même immeuble, avec accès à la piscine sur le toit dès avril." },
    pool: {
      h2: "En avril, le <em>toit</em> rouvre.",
      lead: "Au quatrième étage se trouve une piscine chauffée, avec des transats et une vue vers la côte. Elle est ouverte d'avril à octobre, en journée et si le temps le permet.",
      chips: [["sun", "D'avril à octobre"], ["pool", "Chauffée"], ["key", "Emportez votre clé"]],
    },
    step4: "Plage, ville et polders. Le départ se fait avant 11 h.",
    cta: { eyebrow: "Vacances de Pâques ou long week-end ?", h2: "Goûtez au printemps <em class=\"gold\">à la mer</em>." },
    footer: "Trois appartements lumineux au cœur de Blankenberge, à quelques minutes à pied de la plage.",
    chip: ["sun", "Piscine sur le toit ouverte dès avril"],
    nav: { sfeer: "En images", seizoen: "Le printemps à la mer" },
    sfeer: {
      title: "Le printemps à Blankenberge en images | Seafox Spring",
      h1: "Le printemps <em>en images</em>.",
      lead: "Blankenberge de mars à mai : beaucoup de ciel, une lumière douce et une plage où l'on a de la place.",
      doenH2: "À faire <em class=\"gold\">au printemps</em>.",
      doen: [
        ["bird", "Observer les oiseaux dans les polders", "Les oiseaux des prairies de l'Uitkerkse Polder.", "vogels"],
        ["wave", "Prendre l'air sur la plage", "De la place, une lumière douce.", "strand"],
        ["beach", "Marcher jusqu'au Pier", "350 mètres dans la mer.", "pier"],
        ["pin", "Flâner au port de plaisance", "Regarder les bateaux au soleil.", "haven"],
        ["sun", "Un tour au parc Léopold", "De la verdure en pleine ville.", "park"],
        ["fish", "Sea Life en cas d'averse", "Accessible à pied.", "sealife"],
      ],
      ook: [["pool", "Nager sur le toit, dès avril"], ["bike", "Rouler à vélo le long de la côte"], ["sun", "La première terrasse sur la digue"], ["train", "Une journée à Bruges en train"]],
    },
    page: {
      title: "Le printemps à Blankenberge | Seafox Spring",
      eyebrow: "Le printemps à la mer",
      h1: "Des journées douces, <em>l'air frais du large</em>.",
      lead: "De mars à mai, la côte est encore presque à vous. Voici ce que nous ferions nous-mêmes.",
      split: { eyebrow: "Depuis Seafox", h2: "Du petit-déjeuner à <em>la plage</em>.", lead: "Seafox est à quelques minutes à pied de la plage et juste au-dessus de la gare. Ici, vous n'avez pas besoin de voiture." },
      facts: [
        ["pool", "Piscine sur le toit ouverte dès avril", "En journée, si le temps le permet"],
        ["clock", "Arrivée à partir de 15 h", "Plus tôt sur demande, si le planning le permet"],
        ["dog", "Les chiens sont les bienvenus", "Mais pas sur les canapés ni sur les lits"],
      ],
      agendaLead: "Quelques rendez-vous du printemps.",
      agenda: [
        ["mars", "La plage pour vous", "En mars, c'est encore calme. Idéal pour prendre l'air, puis se réchauffer sur une terrasse à l'abri du vent.", "Tout le mois"],
        ["avr", "La piscine rouvre", "Dès avril, on nage à nouveau sur le toit, si le temps le permet.", "Dès avril"],
        ["mai", "Tweedaagse Voettocht", "Un classique de la marche : deux jours à Blankenberge et dans les environs, traditionnellement le premier week-end de mai.", "Premier week-end"],
        ["mai", "Longs week-ends", "L'Ascension et la Pentecôte sont très demandées. Le calendrier ci-dessous montre tout de suite ce qui est encore libre.", "Mai et juin"],
      ],
      extraTitle: "À faire aussi au printemps", extraSub: "Dehors et dedans",
      extras: [
        ["bike", "À vélo le long de la côte", "Partez en balade sur la digue ou à travers les polders. Tout est plat ici, et au retour vous avez le vent dans le dos. Espérons-le."],
        ["fish", "À l'abri en cas d'averse", "Sea Life et le Centre Belle Époque sont de belles sorties quand il pleut un peu. Tous les deux accessibles à pied."],
        ["train", "Une journée à Bruges", "Le train pour Bruges part au pied de l'immeuble. En un rien de temps, vous voilà au bord des canaux."],
      ],
    },
  },

  // ---------------------------------------------------------------- zomer
  summer: {
    key: "summer", name: "Été", edition: "Summer", when: "cet été", inThe: "en été", months: "juin · juillet · août",
    // Beschrijving voor zoekmachines.
    desc: "Trois appartements de vacances au centre de Blankenberge, au-dessus de la gare et à deux pas de la plage, avec une piscine chauffée sur le toit. Réservez en direct.",
    tagline: "Cabines de plage, longues soirées et quelques longueurs sur le toit.",
    scene: "kust-summer.svg", sceneAlt: "Illustration de la plage de Blankenberge un jour d'été, avec des cabines de plage et des parasols",
    garland: null, particles: null,
    title: "Seafox Summer | Appartements avec piscine sur le toit à la mer, à Blankenberge",
    hero: {
      eyebrow: "Blankenberge · Côte belge",
      h1: "Dormir à la mer.<br><em>Nager</em> sur le toit.",
      lead: "Trois appartements de caractère au cœur de Blankenberge, avec une piscine chauffée sur le toit, la plage au coin de la rue et le train devant la porte.",
    },
    section: { freeTitle: "Encore libre cet été" },
    apts: { h2: "Trois ambiances,<br>une adresse <em>à la mer</em>.", lead: "Chaque appartement a son propre caractère. Tous les trois se trouvent dans le même immeuble, avec accès à la piscine sur le toit." },
    pool: {
      h2: "Des longueurs <em>au-dessus</em> de la ville.",
      lead: "Au quatrième étage se trouve une piscine chauffée, avec des transats et une vue vers la côte. Elle est réservée aux résidents et aux voyageurs.",
      chips: [["sun", "D'avril à octobre"], ["pool", "Chauffée"], ["key", "Emportez votre clé"]],
    },
    step4: "Plage, ville et piscine. Le départ se fait avant 11 h.",
    cta: { eyebrow: "Envie d'air marin ?", h2: "Réservez <em>en direct</em> chez Seafox." },
    footer: "Trois appartements avec piscine sur le toit au cœur de Blankenberge, à quelques minutes à pied de la plage.",
    chip: null,
    nav: { sfeer: "En images", seizoen: "L'été à la mer" },
    sfeer: {
      title: "L'été à Blankenberge en images | Seafox Summer",
      h1: "L'été <em>en images</em>.",
      lead: "Blankenberge de juin à août : cabines de plage, terrasses animées et longues soirées.",
      doenH2: "À faire <em>en été</em>.",
      doen: [
        ["beach", "Une journée à la plage", "Une large plage, en pente douce.", "strand"],
        ["moon", "La tombée du jour au Pier", "Quand les lumières s'allument.", "pier"],
        ["star", "Minigolf au parc Léopold", "Pour petits et grands.", "minigolf"],
        ["pin", "Regarder les voiliers au port", "Près du phare.", "haven"],
        ["bike", "À vélo vers Zeebruges", "À plat, le long des dunes.", "fietsen"],
        ["fish", "Les manchots de Sea Life", "Bien aussi quand il pleut.", "sealife"],
      ],
      ook: [["pool", "Nager sur le toit"], ["bike", "Lustige Velodroom sur la digue"], ["star", "Corso fleuri, le dernier dimanche d'août"], ["pin", "La côte en tram"]],
    },
    page: {
      title: "L'été à Blankenberge | Seafox Summer",
      eyebrow: "L'été à la mer",
      h1: "Plage, soleil et <em>une piscine sur le toit</em>.",
      lead: "De juin à août, Blankenberge tourne à plein régime. Vous logez en plein cœur, avec la plage au coin de la rue et une piscine au-dessus de la tête.",
      cards: [
        ["pool", "Piscine sur le toit", "Chauffée, avec des transats et une vue vers la côte. Ouverte en journée, si le temps le permet."],
        ["beach", "Plage et cabines", "Une large plage de sable avec ses cabines et ses bars de plage, à quelques minutes à pied de votre appartement."],
        ["moon", "Longues soirées", "Flâner sur la digue, une glace en chemin vers le Pier, et le soleil qui se couche tard dans la mer."],
      ],
      split: { eyebrow: "Depuis Seafox", h2: "De la plage <em>au toit</em>.", lead: "On rince le sable, on prend sa serviette et on monte en ascenseur. Après une journée à la mer, la piscine vous attend au quatrième étage." },
      facts: [
        ["pool", "Piscine sur le toit ouverte en journée", "Si le temps le permet. Emportez votre clé"],
        ["train", "La gare au pied de l'immeuble", "En été, le train est la façon la plus simple de venir"],
        ["clock", "Arrivée à partir de 15 h", "Le départ se fait avant 11 h"],
      ],
      agendaLead: "Quelques classiques de l'été à Blankenberge.",
      agenda: [
        ["juin", "Les plus longues soirées", "Les bars de plage sont ouverts et il fait clair jusque tard. Juin, c'est l'été sans la grande foule.", "Tout le mois"],
        ["juil", "Bénédiction de la mer", "Une vieille tradition de la côte, au cours de laquelle la mer est bénie.", "En juillet"],
        ["août", "Corso fleuri", "Le cortège de fleurs traverse la ville, traditionnellement le dernier dimanche d'août.", "Dernier dimanche"],
      ],
      extraTitle: "À faire aussi en été", extraSub: "Pour petits et grands",
      extras: [
        ["bike", "Lustige Velodroom", "Une piste en bois et les vélos les plus farfelus. Un classique de la digue depuis des générations."],
        ["pin", "La côte en tram", "Montez sur la place et visitez Le Coq (De Haan), Ostende ou Knokke-Heist."],
        ["fish", "Sea Life", "Plus de cinquante aquariums, des manchots, des loutres et des otaries. Bien aussi quand il pleut."],
      ],
    },
  },

  // ---------------------------------------------------------------- herfst
  autumn: {
    key: "autumn", name: "Automne", edition: "Autumn", when: "cet automne", inThe: "en automne", months: "septembre · octobre · novembre",
    // Beschrijving voor zoekmachines.
    desc: "L'automne à la mer : trois appartements chaleureux au centre de Blankenberge, au-dessus de la gare et à deux pas de la plage. Prendre l'air au coucher du soleil et rentrer au chaud.",
    tagline: "Prendre l'air au coucher du soleil, une plage déserte et rentrer au chaud.",
    scene: "kust-autumn.svg", sceneAlt: "Illustration de la plage de Blankenberge au coucher du soleil en automne, avec un promeneur et un chien",
    garland: "warm", particles: "leaves",
    title: "Seafox Autumn | L'automne à la mer à Blankenberge",
    hero: {
      eyebrow: "Seafox Autumn · Blankenberge",
      h1: "L'automne à la mer.<br><em>Le grand air</em> du soir.",
      lead: "Trois appartements chaleureux au cœur de Blankenberge. La plage est à nouveau large et déserte, le ciel se colore et, jusqu'en octobre, on nage encore sur le toit.",
    },
    section: {
      eyebrow: "Cet automne",
      h2: "La plage est de nouveau <em class=\"gold\">à vous</em>.",
      lead: "De septembre à novembre, la côte retrouve son calme. C'est le temps des longues promenades, des grands ciels et d'un appartement bien chaud où rentrer.",
      cards: [
        ["wave", "Prendre l'air sur la plage", "À marée basse, marchez jusqu'au Pier et regardez le soleil plonger dans la mer. La plage est presque à vous."],
        ["bird", "Les oiseaux migrateurs", "Dans l'Uitkerkse Polder, juste à la sortie de la ville, les oiseaux migrateurs et les oies font halte en automne. Partez du centre d'accueil."],
        ["pool", "L'arrière-saison sur le toit", "La piscine chauffée sur le toit reste ouverte jusqu'en octobre, en journée et si le temps le permet."],
      ],
      freeTitle: "Encore libre cet automne", more: "Tout sur l'automne",
    },
    apts: { h2: "Rentrer au chaud<br>après une journée <em>au grand vent</em>.", lead: "Chaque appartement a son propre caractère. Tous les trois se trouvent dans le même immeuble, à quelques minutes à pied de la plage." },
    pool: {
      h2: "Nager jusqu'<em>en automne</em>.",
      lead: "Au quatrième étage se trouve une piscine chauffée, avec des transats et une vue vers la côte. Elle reste ouverte jusqu'en octobre, en journée et si le temps le permet. Ensuite, elle ferme jusqu'en avril.",
      chips: [["sun", "Ouverte jusqu'en octobre"], ["pool", "Chauffée"], ["key", "Emportez votre clé"]],
    },
    step4: "Plage, digue et ville. Le départ se fait avant 11 h.",
    cta: { eyebrow: "Vacances de Toussaint ou escapade d'un week-end ?", h2: "Prenez l'air <em class=\"gold\">à la mer</em>." },
    footer: "Trois appartements chaleureux au cœur de Blankenberge, à quelques minutes à pied d'une plage qui, en automne, est de nouveau à vous.",
    chip: ["wave", "Plage accessible à pied"],
    nav: { sfeer: "En images", seizoen: "L'automne à la mer" },
    sfeer: {
      title: "L'automne à Blankenberge en images | Seafox Autumn",
      h1: "L'automne <em>en images</em>.",
      lead: "Blankenberge de septembre à novembre : une lumière rasante, de grands ciels et une plage déserte.",
      doenH2: "À faire <em class=\"gold\">en automne</em>.",
      doen: [
        ["wave", "Cerf-volant sur une plage déserte", "Du vent et de la place à volonté.", "vliegeren"],
        ["moon", "Chercher la lumière du soir", "Chaque soir différente.", "licht"],
        ["beach", "Marcher jusqu'au Pier", "Jusqu'au bout, et retour.", "wandelen"],
        ["wave", "Prendre l'air sur l'estacade", "Avec les vagues sous vos pieds.", "staketsel"],
        ["bike", "À vélo le long du canal", "Direction les polders.", "vaart"],
        ["train", "Une journée à Bruges", "Le train part au pied de l'immeuble.", "trein"],
      ],
      ook: [["pool", "L'arrière-saison à la piscine sur le toit, jusqu'en octobre"], ["bird", "Oiseaux migrateurs dans l'Uitkerkse Polder"], ["fish", "Sea Life quand il pleut"], ["mug", "Se réchauffer sur la digue"]],
    },
    page: {
      title: "L'automne à Blankenberge | Seafox Autumn",
      eyebrow: "L'automne à la mer",
      h1: "De grands ciels, <em>une plage déserte</em>.",
      lead: "De septembre à novembre, la côte retrouve son calme. Voici ce que nous ferions nous-mêmes.",
      split: { eyebrow: "Depuis Seafox", h2: "Du vent à <em>la chaleur</em>.", lead: "Seafox est à quelques minutes à pied de la plage. Après votre promenade, vous voilà vite à l'intérieur, chauffage allumé et boisson chaude à la main." },
      facts: [
        ["pool", "Piscine sur le toit ouverte jusqu'en octobre", "En journée, si le temps le permet"],
        ["dog", "Les chiens sont les bienvenus", "Mais pas sur les canapés ni sur les lits"],
        ["clock", "Arrivée à partir de 15 h", "Plus tôt sur demande, si le planning le permet"],
      ],
      agendaLead: "Quelques rendez-vous de l'automne.",
      agenda: [
        ["sept", "L'arrière-saison", "La foule est partie, la mer est encore à sa température la plus douce et la piscine sur le toit est toujours ouverte.", "Tout le mois"],
        ["oct", "Dernières semaines de baignade", "La piscine sur le toit ferme en octobre et rouvre en avril.", "Jusqu'en octobre"],
        ["nov", "Vacances de Toussaint", "Une semaine au grand air autour du 1er novembre. Le calendrier ci-dessous montre ce qui est encore libre.", "Autour du 1er novembre"],
        ["nov", "La place devient un village d'hiver", "Fin novembre, Winterpret s'installe sur la place devant la porte, avec une patinoire et un marché de Noël.", "Fin novembre"],
      ],
      extraTitle: "À faire aussi en automne", extraSub: "Prendre l'air et se réchauffer",
      extras: [
        ["mug", "Se réchauffer après la plage", "Après votre promenade, réchauffez-vous dans l'un des établissements de la digue ou des rues commerçantes toutes proches."],
        ["fish", "À l'abri quand il pleut", "Sea Life et le Centre Belle Époque sont de belles sorties quand il fait trop mauvais dehors. Tous les deux accessibles à pied."],
        ["train", "Une journée à Bruges", "Le train pour Bruges part au pied de l'immeuble. En automne, la ville est plus calme et au moins aussi belle."],
      ],
    },
  },

  // ---------------------------------------------------------------- winter
  // "pret" zijn de teksten zolang Winterpret op het plein staat; daarbuiten gelden de gewone winterteksten.
  winter: {
    key: "winter", name: "Hiver", edition: "Winter", when: "cet hiver", inThe: "en hiver", months: "décembre · janvier · février",
    // Beschrijving voor zoekmachines.
    desc: "L'hiver à la mer : trois appartements chaleureux au centre de Blankenberge, au-dessus de la gare et à deux pas de la plage. Réservez en direct.",
    tagline: "Des lumières sur le Pier, une plage déserte et rentrer au chaud.",
    taglinePret: "Patinoire et marché de Noël sur la place devant la porte.",
    scene: "kust-winter.svg", sceneAlt: "Illustration de la plage de Blankenberge sous la neige au clair de lune, avec des lumières sur le Pier",
    garland: "lights", particles: "snow",
    title: "Seafox Winter | L'hiver à la mer à Blankenberge",
    titlePret: "Seafox Winter | Patinoire et marché de Noël devant la porte à Blankenberge",
    hero: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "L'hiver à la mer.<br>Rentrer <em>au chaud</em>.",
      lead: "Trois appartements chaleureux au cœur de Blankenberge. Dehors, une plage déserte et des lumières sur le Pier ; dedans, le chauffage allumé.",
    },
    heroPret: {
      eyebrow: "Seafox Winter · Blankenberge",
      h1: "L'hiver à la mer.<br><em>Patiner</em> devant la porte.",
      lead: "Trois appartements chaleureux au cœur de Blankenberge. Cet hiver, la patinoire et le marché de Noël s'installent sur la place où se trouve Seafox.",
      img: "winter.svg", alt: "Illustration d'une patinoire et d'un marché de Noël le soir",
    },
    section: {
      eyebrow: "Cet hiver",
      h2: "La côte au plus <em class=\"gold\">calme</em>.",
      lead: "En hiver, Blankenberge est presque à vous. Prendre l'air sur la plage, se réchauffer en ville et rentrer au chaud.",
      cards: [
        ["beach", "Prendre l'air sur la plage", "En hiver, la plage est presque à vous. Marchez jusqu'au Pier, puis réchauffez-vous dans l'un des établissements de la digue."],
        ["fish", "À l'abri par mauvais temps", "Sea Life et le Centre Belle Époque sont de belles sorties quand il fait trop mauvais dehors. Tous les deux accessibles à pied."],
        ["train", "Une journée à Bruges", "Le train pour Bruges part au pied de l'immeuble. En hiver, l'ambiance y est particulièrement belle."],
      ],
      freeTitle: "Encore libre cet hiver", more: "Tout sur l'hiver",
    },
    sectionPret: {
      eyebrow: "Cet hiver",
      h2: "La place devant la porte<br>devient un <em class=\"gold\">village d'hiver</em>.",
      lead: "Du {range}, Winterpret Blankenberge s'installe sur la place Koning Leopold III. Vous sortez de l'immeuble et vous voilà entre les chalets de Noël.",
      cards: [
        ["skate", "Patinoire couverte", "Une piste d'environ 650 m², couverte : on patine donc aussi quand il pleut. Les patins se louent sur place."],
        ["gift", "Marché de Noël", "Des chalets de Noël remplis de gourmandises et de cadeaux, une tour à vin chaud et une sphère LED géante qui attire tous les regards."],
        ["mug", "Bar d'hiver", "On s'y réchauffe avec une boisson chaude, avec vue sur les patineurs. Le week-end, il y a des concerts."],
      ],
      freeTitle: "Encore libre cet hiver", more: "Programme et infos pratiques",
    },
    apts: { h2: "Rentrer au chaud<br>après une journée <em>à la mer</em>.", lead: "Chaque appartement a son propre caractère. Tous les trois se trouvent dans le même immeuble, à quelques minutes à pied de la plage." },
    aptsPret: { h2: "Rentrer au chaud<br>après une journée <em>à la mer</em>.", lead: "Chaque appartement a son propre caractère. Tous les trois se trouvent dans le même immeuble, sur la place de la patinoire." },
    pool: {
      h2: "En avril, le <em>toit</em> rouvre.",
      lead: "En hiver, la piscine chauffée sur le toit est fermée. D'avril à octobre, on y fait à nouveau des longueurs au-dessus de la ville, avec vue vers la côte.",
      chips: [["snow", "Fermée en hiver"], ["sun", "Ouverte d'avril à octobre"]],
      last: true,
    },
    step4: "Plage, digue et ville. Le départ se fait avant 11 h.",
    step4Pret: "Plage, ville et patinoire. Le départ se fait avant 11 h.",
    cta: { eyebrow: "Envie d'un week-end d'hiver ?", h2: "Vivez l'hiver <em class=\"gold\">à la mer</em>." },
    ctaPret: { eyebrow: "Vacances de Noël ou week-end d'hiver ?", h2: "Vivez l'hiver <em class=\"gold\">à la mer</em>." },
    footer: "Trois appartements chaleureux au cœur de Blankenberge, à quelques minutes à pied de la plage.",
    footerPret: "Trois appartements chaleureux au cœur de Blankenberge, avec la patinoire et le marché de Noël sur la place devant la porte.",
    chip: null,
    nav: { sfeer: "En images", seizoen: "L'hiver à la mer" },
    navPret: { sfeer: "En images", seizoen: "Winterpret" },
    sfeer: {
      title: "L'hiver à Blankenberge en images | Seafox Winter",
      h1: "L'hiver <em>en images</em>.",
      lead: "Blankenberge de décembre à février : une lumière limpide, une plage silencieuse et des lumières en ville.",
      doenH2: "À faire <em class=\"gold\">en hiver</em>.",
      doen: [
        ["skate", "Patiner devant la porte", "Winterpret sur la place.", "illus:winter.svg", "pret"],
        ["beach", "Balade d'hiver sur la plage", "La plage pour vous.", "strand"],
        ["wave", "Prendre l'air sur l'estacade", "Grand bol d'air garanti.", "staketsel"],
        ["bird", "Direction les polders", "Roseaux, eau et oies.", "polder"],
        ["fish", "Sea Life quand il fait mauvais", "Accessible à pied.", "sealife"],
        ["star", "Carnaval", "En février.", "carnaval"],
        ["pin", "Jusqu'au feu du port", "Une promenade le long du port.", "haven", "gewoon"],
      ],
      ook: [["mug", "Se réchauffer sur la digue"], ["train", "Une journée à Bruges en train"], ["pin", "La côte en tram"]],
    },
    page: {
      title: "L'hiver à Blankenberge | Seafox Winter",
      eyebrow: "L'hiver à la mer",
      h1: "Des plages silencieuses, <em>des chambres bien chaudes</em>.",
      lead: "De décembre à février, la côte est au plus calme. Voici ce que nous ferions nous-mêmes.",
      split: { eyebrow: "Depuis Seafox", h2: "Du froid à <em>la chaleur</em>.", lead: "Seafox est à quelques minutes à pied de la plage et juste au-dessus de la gare. Après votre promenade, vous voilà vite à l'intérieur." },
      facts: [
        ["snow", "Piscine sur le toit fermée", "Elle rouvre en avril"],
        ["train", "La gare au pied de l'immeuble", "En hiver aussi, on arrive sans voiture jusque devant la porte"],
        ["clock", "Arrivée à partir de 15 h", "Plus tôt sur demande, si le planning le permet"],
      ],
      agendaLead: "Quelques rendez-vous de l'hiver.",
      agenda: [
        ["déc", "Vacances de Noël", "Deux semaines pour prendre l'air et se réchauffer. Le calendrier ci-dessous montre ce qui est encore libre.", "Fin décembre"],
        ["janv", "Nouvel An à la mer", "Commencez l'année par un grand bol d'air sur la plage.", "1er janvier"],
        ["févr", "Vacances de carnaval", "Une semaine d'évasion en février, quand les jours rallongent déjà.", "En février"],
      ],
      extraTitle: "À faire aussi en hiver", extraSub: "Prendre l'air et se réchauffer",
      extras: [
        ["mug", "Se réchauffer après la plage", "Après votre promenade, réchauffez-vous dans l'un des établissements de la digue ou des rues commerçantes toutes proches."],
        ["star", "Centre Belle Époque", "Trois villas restaurées racontent l'histoire de Blankenberge vers 1900."],
        ["pin", "La côte en tram", "Montez sur la place et visitez Le Coq (De Haan) ou Ostende, même en hiver."],
      ],
    },
  },
};

export { AGENDA_NOTE };
