<?php
// Ontvangt een aanvraag van het formulier op de pagina van een appartement.
// Bewaart ze in de database, mailt Wim (met een link om te bevestigen) en mailt de gast een ontvangstbewijs.
// Staat "automatisch prijs sturen" aan in /beheer/, dan krijgt de gast meteen een prijsvoorstel volgens Wims prijsregels.
require __DIR__ . '/_start.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_antwoord(['ok' => false, 'fout' => 'methode'], 405);
}
// Alleen JSON: een formulier op een andere website kan dat niet zomaar insturen.
if (!str_starts_with(strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? '')), 'application/json')) {
    json_antwoord(['ok' => false, 'fout' => 'formaat'], 415);
}
$in = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($in)) {
    json_antwoord(['ok' => false, 'fout' => 'formaat'], 400);
}

$s = fn(string $k, int $max) => trim(mb_substr(str_replace("\0", '', (string) ($in[$k] ?? '')), 0, $max));
$apt = $s('apt', 10);
$arr = $s('arr', 10);
$dep = $s('dep', 10);
$volw = (int) ($in['adults'] ?? 0);
$kind = (int) ($in['kids'] ?? 0);
$hond = !empty($in['dog']) ? 1 : 0;
$naam = preg_replace('/[\r\n\t]+/', ' ', $s('name', 120));
$email = $s('email', 160);
$tel = preg_replace('/[^0-9+()\/. -]/', '', $s('phone', 40));
$bericht = $s('msg', 3000);
// Zakelijke boeking (factuur): naam van het bedrijf, btw-nummer en adres.
$bedrijf = preg_replace('/[\r\n\t]+/', ' ', $s('company', 200));
$btw = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $s('vat', 40)));
$adres = $s('address', 400);
$taal = in_array($in['lang'] ?? '', ['nl', 'fr', 'en', 'de'], true) ? $in['lang'] : 'en';

// Een veld dat mensen niet zien: vult een robot het in, dan doen we alsof het gelukt is.
if ($s('website', 200) !== '') {
    json_antwoord(['ok' => true, 'status' => 'nieuw']);
}

$apts = appartementen();
if (!isset($apts[$apt]) || !is_iso($arr) || !is_iso($dep) || $dep <= $arr || $arr < vandaag()) {
    json_antwoord(['ok' => false, 'fout' => 'data'], 422);
}
if (nachten($arr, $dep) > 60 || $arr > date('Y-m-d', strtotime('+2 years'))) {
    json_antwoord(['ok' => false, 'fout' => 'data'], 422);
}
if ($volw < 1 || $kind < 0 || $volw + $kind > (int) $apts[$apt]['guests']) {
    json_antwoord(['ok' => false, 'fout' => 'gasten'], 422);
}
if ($naam === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_antwoord(['ok' => false, 'fout' => 'naam'], 422);
}
if ($bedrijf !== '' && $adres === '') {
    json_antwoord(['ok' => false, 'fout' => 'bedrijf'], 422);
}

// Niet meer dan 5 aanvragen per uur van hetzelfde adres, en 40 per dag in totaal.
$ip = ip_hash();
$st = db()->prepare('SELECT COUNT(*) FROM aanvragen WHERE ip_hash = ? AND aangemaakt > ?');
$st->execute([$ip, date('c', time() - 3600)]);
$perIp = (int) $st->fetchColumn();
$st = db()->prepare('SELECT COUNT(*) FROM aanvragen WHERE aangemaakt > ?');
$st->execute([date('c', time() - 86400)]);
if ($perIp >= 5 || (int) $st->fetchColumn() >= 40) {
    json_antwoord(['ok' => false, 'fout' => 'teveel'], 429);
}

sync_als_nodig();
if (!is_vrij($apt, $arr, $dep)) {
    json_antwoord(['ok' => false, 'fout' => 'bezet'], 409);
}

db()->prepare('INSERT INTO aanvragen (appartement, aankomst, vertrek, volwassenen, kinderen, hond, naam, email, telefoon, bericht, taal, status, aangemaakt, ip_hash, bedrijf, btw, adres)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([$apt, $arr, $dep, $volw, $kind, $hond, $naam, $email, $tel, $bericht, $taal, 'nieuw', nu(), $ip, $bedrijf ?: null, $btw ?: null, $bedrijf !== '' ? $adres : null]);
$a = aanvraag((int) db()->lastInsertId());

// Automatisch een prijs sturen, maar alleen als de prijsregels elke nacht kennen.
if (betaal_instellingen()['auto_offerte'] === 'ja') {
    $p = bereken_prijs($a);
    if (!$p['onvolledig'] && stuur_offerte($a, $p['lijnen']) === null) {
        mail_aan_wim(aanvraag((int) $a['id']), true);
        json_antwoord(['ok' => true, 'status' => 'offerte']);
    }
}

stuur_mail($a['email'], gast_tekst($a, 'ontvangen_onderwerp'), gast_tekst($a, 'ontvangen'), melding_email());
mail_aan_wim($a, false);
json_antwoord(['ok' => true, 'status' => 'nieuw']);
