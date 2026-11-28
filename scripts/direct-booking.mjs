// Voegt een rechtstreekse boeking toe aan data/direct-bookings.json, of haalt er een weg.
// Wordt gestart door de workflow "Rechtstreekse boeking toevoegen of verwijderen".
// Er komen alleen data in het bestand, nooit namen of andere gegevens van gasten: deze repo is openbaar.
//
// Gebruik: node scripts/direct-booking.mjs <toevoegen|verwijderen> <appartement> <aankomst> <vertrek>
// Data mogen als 12-07-2027, 12/7/2027 of 2027-07-12.

import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const root = new URL("..", import.meta.url);
const read = async (p, fallback) => {
  try { return JSON.parse(await readFile(new URL(p, root), "utf8")); }
  catch (err) { if (fallback !== undefined) return fallback; throw err; }
};

const pad = (n) => String(n).padStart(2, "0");
export const todayIso = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Brussels" }).format(new Date());
const nl = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("nl-BE", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Leest een datum zoals mensen hem typen en geeft 2027-07-12 terug.
export function parseDate(input) {
  const v = String(input ?? "").trim();
  let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  let y, mo, d;
  if (m) [y, mo, d] = [m[1], m[2], m[3]].map(Number);
  else if ((m = v.match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4})$/))) [d, mo, y] = [m[1], m[2], m[3]].map(Number);
  else throw new Error(`"${v}" is geen datum die ik begrijp. Schrijf hem als dag-maand-jaar, bijvoorbeeld 12-07-2027.`);
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) throw new Error(`De datum "${v}" bestaat niet.`);
  return `${y}-${pad(mo)}-${pad(d)}`;
}

// Twee periodes overlappen als de ene begint voor de andere eindigt. De dag van vertrek is weer vrij.
const overlaps = (a, b) => a.start < b.end && b.start < a.end;

// Past de lijst aan en geeft de nieuwe lijst en een zin voor het verslag terug. Gooit een fout als het niet kan.
export function apply({ action, id, start, end }, direct, availability, today = todayIso()) {
  if (!(id in direct)) throw new Error(`Appartement ${id} bestaat niet.`);
  if (end <= start) throw new Error(`Het vertrek (${nl(end)}) moet na de aankomst (${nl(start)}) liggen.`);
  const list = direct[id];
  const label = `Seafox ${id}, van ${nl(start)} tot ${nl(end)}`;

  if (action === "verwijderen") {
    const i = list.findIndex((b) => b.start === start && b.end === end);
    if (i < 0) {
      const known = list.length ? list.map((b) => `van ${nl(b.start)} tot ${nl(b.end)}`).join("; ") : "geen";
      throw new Error(`Er staat geen rechtstreekse boeking voor ${label}. Wat er wel staat voor ${id}: ${known}.`);
    }
    return { direct: { ...direct, [id]: list.filter((_, j) => j !== i) }, message: `Verwijderd: ${label}.` };
  }

  if (action !== "toevoegen") throw new Error(`Onbekende actie "${action}".`);
  if (end <= today) throw new Error(`Deze periode ligt in het verleden (${label}). Klopt het jaar?`);
  if ((Date.parse(end) - Date.parse(start)) / 864e5 > 60) throw new Error(`Deze periode is langer dan 60 nachten (${label}). Klopt het jaar?`);
  const taken = [
    ...list.map((b) => ({ ...b, source: "direct" })),
    ...(availability?.apartments?.[id] ?? []).filter((b) => b.source === "airbnb"),
  ].find((b) => overlaps(b, { start, end }));
  if (taken) {
    const where = taken.source === "airbnb" ? "in de agenda van Airbnb" : "als rechtstreekse boeking";
    throw new Error(`Niet toegevoegd: ${label} overlapt met een periode die al bezet is ${where} (van ${nl(taken.start)} tot ${nl(taken.end)}).`);
  }
  const next = [...list, { start, end }].sort((a, b) => a.start.localeCompare(b.start));
  return { direct: { ...direct, [id]: next }, message: `Toegevoegd: ${label}. Airbnb neemt dit over bij de volgende verversing van de gekoppelde agenda (om de drie uur).` };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [action, id, rawStart, rawEnd] = process.argv.slice(2);
  const report = async (text) => {
    console.log(text);
    if (process.env.GITHUB_STEP_SUMMARY) await writeFile(process.env.GITHUB_STEP_SUMMARY, text + "\n", { flag: "a" });
  };
  try {
    const direct = await read("data/direct-bookings.json");
    const availability = await read("data/availability.json", {});
    const result = apply({ action, id, start: parseDate(rawStart), end: parseDate(rawEnd) }, direct, availability);
    await writeFile(new URL("data/direct-bookings.json", root), JSON.stringify(result.direct, null, 2) + "\n");
    await report(`### Gelukt\n${result.message}`);
  } catch (err) {
    await report(`### Niet gelukt\n${err.message}`);
    process.exitCode = 1;
  }
}
