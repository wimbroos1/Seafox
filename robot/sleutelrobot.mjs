// Sleutelrobot: doet de twee handelingen in het Master Lock Vault Enterprise-portaal die anders met de hand moeten.
//   1. de gast uitnodigen als gebruiker (de gast krijgt een mail van Master Lock)
//   2. op het juiste kluisje een "Individual Access" instellen voor de dagen van het verblijf
// De robot vraagt de taken op bij seafox.be, voert ze uit en meldt het resultaat. Hij verwijdert nooit iets.
//
// Omgevingsvariabelen (komen uit GitHub-secrets, nooit in de code):
//   SEAFOX_ROBOT_SLEUTEL   geheime sleutel voor seafox.be/api/robot.php
//   VAULT_ROBOT_EMAIL / VAULT_ROBOT_PASSWORD   het aparte robot-account in het portaal
// Optioneel: SEAFOX_URL (standaard https://seafox.be), VAULT_URL (standaard https://enterprise.masterlockvault.eu/Seafox),
//   DROOGLOOP=1 (alleen taken tonen, niets doen)
import { chromium } from 'playwright';
import fs from 'node:fs';

const SEAFOX = (process.env.SEAFOX_URL || 'https://seafox.be').replace(/\/$/, '');
const VAULT = (process.env.VAULT_URL || 'https://enterprise.masterlockvault.eu/Seafox').replace(/\/$/, '');
const SLEUTEL = process.env.SEAFOX_ROBOT_SLEUTEL || '';
const MAIL = process.env.VAULT_ROBOT_EMAIL || '';
const WW = process.env.VAULT_ROBOT_PASSWORD || '';
const DROOG = process.env.DROOGLOOP === '1';
const MAP = 'robot-uitvoer';
fs.mkdirSync(MAP, { recursive: true });

if (!SLEUTEL) { console.log('SEAFOX_ROBOT_SLEUTEL ontbreekt: niets te doen.'); process.exit(0); }

async function seafox(methode, actie, body) {
  const r = await fetch(`${SEAFOX}/api/robot.php?actie=${actie}`, {
    method: methode,
    headers: { 'X-Seafox-Robot': SLEUTEL, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`seafox.be gaf ${r.status} op ${actie}`);
  return r.json();
}

const pauze = (ms) => new Promise((r) => setTimeout(r, ms));

async function foto(page, naam) {
  try { await page.screenshot({ path: `${MAP}/${naam}.png`, fullPage: true }); } catch {}
}

async function aanmelden(page) {
  if (!MAIL || !WW) throw new Error('VAULT_ROBOT_EMAIL of VAULT_ROBOT_PASSWORD ontbreekt');
  await page.goto(VAULT, { waitUntil: 'domcontentloaded' });
  await page.locator('input[type="email"], input[name*="mail" i], input[id*="mail" i], input[id*="user" i]').first().fill(MAIL);
  await page.locator('input[type="password"]').first().fill(WW);
  await page.locator('button[type="submit"], input[type="submit"], button:has-text("Log in"), button:has-text("Sign in")').first().click();
  // Ingelogd = het aanmeldscherm is weg en er staat een menu.
  await page.waitForSelector('input[type="password"]', { state: 'detached', timeout: 30000 }).catch(() => {});
  await pauze(2000);
  if (await page.locator('input[type="password"]').count()) throw new Error('aanmelden in het portaal lukt niet');
}

// Gebruiker uitnodigen, tenzij hij al bestaat.
async function nodigUit(page, t) {
  await page.goto(`${VAULT}/#!/users`, { waitUntil: 'domcontentloaded' });
  await pauze(2500);
  const zoek = page.locator('input[type="search"], input[placeholder*="earch" i]').first();
  if (await zoek.count()) { await zoek.fill(t.email); await pauze(1200); }
  if (await page.getByText(t.email, { exact: false }).count()) return 'bestond al';
  await page.locator('button:has-text("Invite"), a:has-text("Invite"), button:has-text("Add User"), a:has-text("Add User")').first().click();
  await page.waitForSelector('#emailAddress', { timeout: 15000 });
  await page.fill('#emailAddress', t.email);
  await page.fill('#firstName', t.voornaam);
  await page.fill('#lastName', t.achternaam);
  await page.click('#modalOkButton');
  await page.waitForSelector('#emailAddress', { state: 'detached', timeout: 20000 });
  await pauze(1500);
  return 'uitgenodigd';
}

// "2026-12-13T15:00" -> { datum: '12/13/2026', uur: '3:00 PM' } (zoals het portaal het toont)
function delen(iso) {
  const [d, u] = iso.split('T');
  const [j, m, dag] = d.split('-');
  let [h, min] = u.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return { datum: `${m}/${dag}/${j}`, uur: `${h}:${String(min).padStart(2, '0')} ${ap}` };
}

async function zetToegang(page, t) {
  await page.goto(`${VAULT}/#!/locks`, { waitUntil: 'domcontentloaded' });
  await pauze(2500);
  await page.getByText(t.slot, { exact: true }).first().click();
  await pauze(2000);
  await page.locator('a:has-text("Access"), li:has-text("Access") a, [role="tab"]:has-text("Access")').first().click();
  await pauze(1500);
  await page.getByText('Add Individual Access').first().click();
  await pauze(1500);
  // Kies de gebruiker in de lijst
  const zoek = page.locator('.modal input[type="search"], .modal input[placeholder*="earch" i]').first();
  if (await zoek.count()) { await zoek.fill(t.email); await pauze(1200); }
  await page.locator(`.modal tr:has-text("${t.email}"), .modal li:has-text("${t.email}")`).first().click();
  await page.locator('#modalOkButton, .modal button:has-text("Next")').first().click();
  await pauze(1200);
  await page.getByText('Within Specific Dates', { exact: false }).first().click();
  const s = delen(t.start), e = delen(t.einde);
  await page.fill('#startTime', s.datum);
  await page.fill('#endTime', e.datum);
  const uren = page.locator('.modal input[type="time"], .modal input[id*="Time" i][id*="hour" i], .modal .timepicker input');
  if (await uren.count() >= 2) { await uren.nth(0).fill(s.uur); await uren.nth(1).fill(e.uur); }
  await foto(page, `venster-${t.id}`);
  await page.click('#modalSaveButton');
  await page.waitForSelector('#modalSaveButton', { state: 'detached', timeout: 20000 });
  await pauze(1500);
}

const nu = await seafox('GET', 'taken');
if (!nu.actief || !nu.taken.length) { console.log('Geen taken.'); await seafox('POST', 'gezond', {}); process.exit(0); }
console.log(`${nu.taken.length} taak/taken: ${nu.taken.map((t) => `${t.slot} ${t.start}–${t.einde}`).join(', ')}`);
if (DROOG) process.exit(0);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, locale: 'en-US' });
const page = await ctx.newPage();
try {
  await aanmelden(page);
} catch (f) {
  await foto(page, 'aanmelden');
  await seafox('POST', 'melding', { fout: String(f.message || f).slice(0, 400) });
  await browser.close();
  console.error(f);
  process.exit(1);
}
await seafox('POST', 'gezond', {});

let mislukt = 0;
for (const t of nu.taken) {
  try {
    const stap = await nodigUit(page, t);
    await zetToegang(page, t);
    await seafox('POST', 'resultaat', { id: t.id, ok: true });
    console.log(`taak ${t.id} klaar (${stap})`);
  } catch (f) {
    mislukt++;
    await foto(page, `fout-${t.id}`);
    await seafox('POST', 'resultaat', { id: t.id, ok: false, fout: String(f.message || f).split('\n')[0].slice(0, 300) });
    console.error(`taak ${t.id} mislukt:`, f.message);
  }
}
await browser.close();
process.exit(mislukt ? 1 : 0);
