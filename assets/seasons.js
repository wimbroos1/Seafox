// De vier seizoensedities. De namen en teksten staan per taal in assets/i18n/<taal>/seasons.js.
export { SEASONS, AGENDA_NOTE } from "./i18n.js";

export const ORDER = ["spring", "summer", "autumn", "winter"];

// Kiest de juiste tekstvariant: in de winter bestaat er een versie voor zolang Winterpret loopt.
export const pick = (S, key, pret) => (pret && S[key + "Pret"]) || S[key];
