// Maakt de pagina's van de vier seizoensedities aan: spring/, summer/, autumn/ en winter/.
// Elke pagina is een dun omhulsel; de inhoud komt uit assets/pages/*.js en de teksten uit assets/i18n/<taal>/.
// De titel en beschrijving hieronder zijn de Nederlandse basis; de pagina zet ze daarna in de taal van de bezoeker.
// Alleen opnieuw uitvoeren als er een pagina of een seizoen bijkomt:  node scripts/make-season-pages.mjs
import { mkdir, writeFile } from "node:fs/promises";

const seasons = {
  spring: { edition: "Spring", nl: "Lente", line: "Lente aan zee in Blankenberge", desc: "Lente aan zee: drie lichte appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Vanaf april is het dakzwembad open." },
  summer: { edition: "Summer", nl: "Zomer", line: "Appartementen met dakzwembad aan zee in Blankenberge", desc: "Drie vakantieappartementen in het centrum van Blankenberge, boven het station en vlak bij het strand, met een verwarmd zwembad op het dak. Boek rechtstreeks." },
  autumn: { edition: "Autumn", nl: "Herfst", line: "Herfst aan zee in Blankenberge", desc: "Herfst aan zee: drie warme appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Uitwaaien bij zonsondergang en warm thuiskomen." },
  winter: { edition: "Winter", nl: "Winter", line: "Winter aan zee in Blankenberge", desc: "Winter aan zee: drie warme appartementen in het centrum van Blankenberge, boven het station en vlak bij het strand. Boek rechtstreeks." },
};

// Beveiliging: de browser laadt alleen bestanden van seafox.be zelf (geen scripts van andere sites).
// Zet je ooit iets van een andere site op de pagina (een kaart, een video), dan moet die site hier bij.
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; upgrade-insecure-requests";

const pages = {
  "index.html": ["home", (s) => `Seafox ${s.edition} | ${s.line}`],
  "appartement.html": ["appartement", (s) => `Appartement | Seafox ${s.edition}`],
  "sfeer.html": ["sfeer", (s) => `${s.nl}beelden uit Blankenberge | Seafox ${s.edition}`],
  "omgeving.html": ["omgeving", (s) => `Omgeving | Seafox ${s.edition}`],
  "seizoen.html": ["seizoen", (s) => `${s.nl} in Blankenberge | Seafox ${s.edition}`],
  "praktisch.html": ["praktisch", (s) => `Praktische info | Seafox ${s.edition}`],
};

for (const [key, s] of Object.entries(seasons)) {
  await mkdir(new URL(`../${key}/`, import.meta.url), { recursive: true });
  for (const [file, [module, title]] of Object.entries(pages)) {
    const html = `<!doctype html>
<html lang="nl" data-season="${key}">
<head>
  <title>${title(s)}</title>
  <meta name="description" content="${s.desc}">
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#081e2b">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/fonts/fonts.css">
  <link rel="stylesheet" href="../assets/style.css">
</head>
<body>
  <header id="site-header"></header>
  <footer id="site-footer"></footer>
  <noscript><p style="padding:120px 28px">Deze website heeft JavaScript nodig. Ce site a besoin de JavaScript. This website needs JavaScript. Diese Website benötigt JavaScript. info@seafox.be</p></noscript>
  <script type="module" src="../assets/pages/${module}.js"></script>
</body>
</html>
`;
    await writeFile(new URL(`../${key}/${file}`, import.meta.url), html);
  }
}
console.log("Klaar: 4 seizoenen, 6 pagina's elk.");
