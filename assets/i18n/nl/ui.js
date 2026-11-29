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
    // Score uit data/apartments.json: "4,69 uit 5 (83 reviews)", eventueel gevolgd door ", Gastenfavoriet op Airbnb".
    rating: (score, count, favourite) => `${score} uit 5 (${count} reviews)${favourite ? ", Gastenfavoriet op Airbnb" : ""}`,
    free: {
      none: "Geen vrije nachten in de agenda",
      down: "De agenda is nu even niet bereikbaar. Bekijk de beschikbaarheid op de pagina van elk appartement.",
      range: (from, to) => `<b>${from}</b> tot <b>${to}</b>`,
      more: (n) => `En nog ${n} vrije periode${n > 1 ? "s" : ""} in de kalender`,
      view: "Bekijk het appartement",
      updated: (when) => `Agenda laatst bijgewerkt: ${when}. Vertrekken kan ook op een dag waarop een volgende gast aankomt.`,
    },
  },
};
