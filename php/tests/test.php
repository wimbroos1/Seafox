<?php
// Lokale test van de PHP-versie tegen de ingebouwde PHP-server. Start via php/tests/run.sh.
declare(strict_types=1);
$T = $argv[1];
$B = 'http://127.0.0.1:8099';
$jar = "$T/cookies.txt";
$fails = 0;

function req(string $method, string $url, ?string $body = null, array $headers = [], ?string $jar = null): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CUSTOMREQUEST => $method, CURLOPT_HTTPHEADER => $headers, CURLOPT_HEADER => false]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
    if ($jar) { curl_setopt($ch, CURLOPT_COOKIEJAR, $jar); curl_setopt($ch, CURLOPT_COOKIEFILE, $jar); }
    $out = (string) curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    return [$code, $out];
}
function check(string $naam, bool $ok, string $extra = ''): void
{
    global $fails;
    echo ($ok ? "ok   " : "FOUT ") . $naam . ($ok || $extra === '' ? '' : "  -> $extra") . "\n";
    if (!$ok) $fails++;
}
function aanvraag(array $over = []): array
{
    global $B;
    $d = array_merge(['apt' => '207', 'arr' => '2027-09-10', 'dep' => '2027-09-12', 'adults' => 2, 'kids' => 0, 'dog' => false,
        'name' => 'Test Gast', 'email' => 'gast@example.com', 'phone' => '+32 470 00 00 00', 'msg' => "Hallo\nwij komen graag", 'lang' => 'fr', 'website' => ''], $over);
    [$c, $o] = req('POST', "$B/api/aanvraag.php", json_encode($d), ['Content-Type: application/json']);
    return [$c, json_decode($o, true) ?? ['raw' => $o]];
}
$mails = fn() => is_file("$T/data/mail.log") ? (string) file_get_contents("$T/data/mail.log") : '';

[$c, $o] = req('GET', "$B/api/status.php");
$s = json_decode($o, true);
check('status werkt met SQLite', $c === 200 && ($s['database'] ?? '') === 'sqlite', $o);

[$c, $o] = req('GET', "$B/data/availability.json");
$av = json_decode($o, true);
check('beschikbaarheid in hetzelfde formaat', $c === 200 && isset($av['apartments']['207'], $av['apartments']['301'], $av['apartments']['303']), $o);
check('Airbnb-periode van 207 opgehaald', in_array(['start' => '2027-08-01', 'end' => '2027-08-05', 'source' => 'airbnb'], $av['apartments']['207'] ?? [], true), $o);
check('oude rechtstreekse boekingen van 303 overgenomen', count(array_filter($av['apartments']['303'] ?? [], fn($b) => $b['source'] === 'direct')) === 2, $o);

[$c, $o] = req('GET', "$B/ical/303.ics");
check('ical 303 bevat de overgenomen boekingen', $c === 200 && substr_count($o, 'BEGIN:VEVENT') === 2 && str_contains($o, 'DTSTART;VALUE=DATE:20270604'), $o);
[$c, $o] = req('GET', "$B/ical/207.ics");
check('ical 207 bevat geen Airbnb-boekingen', $c === 200 && !str_contains($o, 'BEGIN:VEVENT'), $o);
[$c] = req('GET', "$B/api/ical.php?id=999");
check('onbekend appartement geeft 404', $c === 404);

[$c, $j] = aanvraag(['arr' => '2027-08-02', 'dep' => '2027-08-04']);
check('aanvraag in Airbnb-periode geweigerd', $c === 409 && ($j['fout'] ?? '') === 'bezet', json_encode($j));
[$c, $j] = aanvraag(['adults' => 3]);
check('te veel gasten geweigerd', $c === 422 && ($j['fout'] ?? '') === 'gasten', json_encode($j));
[$c, $j] = aanvraag(['arr' => '2020-01-01', 'dep' => '2020-01-03']);
check('datum in het verleden geweigerd', $c === 422, json_encode($j));
[$c, $j] = aanvraag(['email' => 'geen-adres']);
check('ongeldig e-mailadres geweigerd', $c === 422 && ($j['fout'] ?? '') === 'naam', json_encode($j));
[$c] = req('GET', "$B/api/aanvraag.php");
check('GET op het formulier geweigerd', $c === 405);
[$c] = req('POST', "$B/api/aanvraag.php", 'apt=207', ['Content-Type: application/x-www-form-urlencoded']);
check('gewoon formulier van elders geweigerd', $c === 415);
[$c, $j] = aanvraag(['website' => 'http://spam']);
check('robot (verborgen veld) krijgt ok maar niets bewaard', $c === 200 && $mails() === '', $mails());

[$c, $j] = aanvraag();
check('geldige aanvraag ontvangen', $c === 200 && ($j['status'] ?? '') === 'nieuw', json_encode($j));
$m = $mails();
check('gast krijgt ontvangstbewijs in het Frans', str_contains($m, 'AAN: gast@example.com') && str_contains($m, 'Votre demande chez Seafox a bien été reçue'), $m);
check('Wim krijgt mail met link', str_contains($m, 'AAN: info@seafox.be') && str_contains($m, 'Reply-To: gast@example.com'), $m);
preg_match('#https?://[^\s]+/api/beheer\.php\?id=(\d+)&t=([0-9a-f]+)#', $m, $lm);
check('link in de mail gevonden', (bool) $lm, $m);
$id = $lm[1] ?? '0';
$code = $lm[2] ?? '';

$form = ['Content-Type: application/x-www-form-urlencoded'];
$db = new PDO('sqlite:' . "$T/data/seafox.sqlite");
$status = function (int $id) use ($db) { return $db->query("SELECT status FROM aanvragen WHERE id = $id")->fetchColumn(); };
$laatsteLink = function () use ($mails) { preg_match_all('#https?://[^\s]+/aanbod/\?id=(\d+)&t=([0-9a-f]+)#', $mails(), $m); return [end($m[1]) ?: '0', end($m[2]) ?: '']; };

[$c, $o] = req('GET', "$B/api/beheer.php?id=$id&t=$code");
check('link zonder prijsregels verwijst naar het beheer', $c === 200 && str_contains($o, 'Prijs voorstellen in het beheer') && str_contains($o, 'nog vrij'), $o);
[$c] = req('GET', "$B/api/beheer.php?id=$id&t=0000");
check('link met verkeerde code werkt niet', $c === 404);
[$c, $o] = req('GET', "$B/ical/207.ics");
check('nog geen prijs: niet in de agenda voor Airbnb', !str_contains($o, '20270910'));

// Beheer: aanmelden, instellingen en prijzen
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('beheer vraagt wachtwoord', $c === 200 && str_contains($o, 'Wachtwoord'));
[$c, $o] = req('POST', "$B/beheer/", 'wachtwoord=fout', $form, $jar);
check('fout wachtwoord geweigerd', str_contains($o, 'klopt niet'));
req('POST', "$B/beheer/", 'wachtwoord=test123', $form, $jar);
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('aangemeld in beheer', str_contains($o, 'Nieuwe aanvragen') && str_contains($o, 'Test Gast'), substr($o, 0, 400));
check('beheer herinnert aan het rekeningnummer', str_contains($o, 'vul je rekeningnummer in'));
preg_match('/name="csrf" value="([0-9a-f]+)"/', $o, $cm);
$csrf = $cm[1] ?? '';
$post = fn(array $d, string $q = '') => req('POST', "$B/beheer/$q", http_build_query(['csrf' => $csrf] + $d), $form, $jar);
[$c] = req('POST', "$B/beheer/", http_build_query(['csrf' => 'fout', 'actie' => 'auto', 'waarde' => 'ja']), $form, $jar);
check('actie zonder geldige csrf geweigerd', $c === 400);

[$c, $o] = $post(['actie' => 'offerte', 'id' => $id, 'l_verblijf' => '200'], "?dossier=$id");
check('zonder rekeningnummer geen voorstel aan private gast', str_contains($o, 'Vul eerst je rekeningnummer in'), $o);
$inst = ['actie' => 'instellingen', 'houder' => 'W. Test', 'bic' => 'BPOTBEB1', 'voorschot_pct' => 10, 'voorschot_dagen' => 3, 'saldo_dagen' => 2, 'geldig_dagen' => 3, 'airbnb_korting' => 20];
[$c, $o] = $post($inst + ['iban' => 'BE00 1234 5678 9012'], '?p=instellingen');
check('fout rekeningnummer geweigerd', str_contains($o, 'klopt niet'), $o);
[$c, $o] = $post($inst + ['iban' => 'be68 5390 0754 7034'], '?p=instellingen');
check('rekeningnummer opgeslagen', str_contains($o, 'Instellingen opgeslagen') && str_contains($o, 'BE68539007547034'), $o);
[$c, $o] = $post(['actie' => 'prijzen', 'week_207' => '100', 'weekend_207' => '120', 'schoonmaak_207' => '50', 'week_301' => '130', 'weekend_301' => '150', 'schoonmaak_301' => '60',
    'week_303' => '130', 'weekend_303' => '150', 'schoonmaak_303' => '60', 'hond' => '20', 'taks' => '2,50',
    's_naam' => 'Kerst', 's_van' => '2027-12-20', 's_tot' => '2028-01-02', 's_207' => '180', 's_301' => '', 's_303' => '210'], '?p=prijzen');
check('prijzen en seizoen opgeslagen', str_contains($o, 'Prijzen opgeslagen') && str_contains($o, 'Kerst') && str_contains($o, '€ 210,00'), $o);

// Prijs via de link uit de mail: 2 weekendnachten 240 + schoonmaak 50 + taks 2 x 2 x 2,50 = 300
[$c, $o] = req('GET', "$B/api/beheer.php?id=$id&t=$code");
check('link toont de berekende prijs', str_contains($o, 'Berekende prijs') && str_contains($o, '€ 300,00'), $o);
[$c, $o] = req('POST', "$B/api/beheer.php", http_build_query(['id' => $id, 't' => $code, 'actie' => 'offerte']), $form);
check('prijsvoorstel versturen via de link', $c === 200 && str_contains($o, 'Prijsvoorstel verstuurd'), $o);
$m = $mails();
check('gast krijgt het voorstel in het Frans', str_contains($m, 'Votre proposition de prix de Seafox') && str_contains($m, "Total : 300,00\u{a0}€") && str_contains($m, 'acompte de 10 %'), $m);
[$oid, $ocode] = $laatsteLink();
check('voorstel bevat de link om te aanvaarden', $oid === $id, $m);
[$c, $o] = req('GET', "$B/ical/207.ics");
check('nachten vastgehouden in de agenda voor Airbnb', str_contains($o, 'DTSTART;VALUE=DATE:20270910'), $o);
[$c, $j] = aanvraag(['arr' => '2027-09-11', 'dep' => '2027-09-14']);
check('overlap met een vastgehouden voorstel geweigerd', $c === 409, json_encode($j));

// De gast aanvaardt
[$c, $o] = req('GET', "$B/aanbod/?id=$oid&t=$ocode");
check('pagina voor de gast in het Frans', $c === 200 && str_contains($o, 'lang="fr"') && str_contains($o, 'Accepter et réserver') && str_contains($o, '300,00'), $o);
[$c] = req('GET', "$B/aanbod/?id=$oid&t=0000");
check('pagina met verkeerde code werkt niet', $c === 404);
[$c, $o] = req('POST', "$B/aanbod/", http_build_query(['id' => $oid, 't' => $ocode, 'actie' => 'aanvaard']), $form);
check('aanvaarden zonder vinkje kan niet', str_contains($o, 'Cochez d&#039;abord') && $status((int) $id) === 'offerte', $o);
[$c, $o] = req('POST', "$B/aanbod/", http_build_query(['id' => $oid, 't' => $ocode, 'actie' => 'aanvaard', 'akkoord' => '1']), $form);
check('gast aanvaardt', str_contains($o, 'Votre séjour est réservé') && $status((int) $id) === 'bevestigd', $o);
$m = $mails();
check('gast krijgt betaalinstructies', str_contains($m, 'Compte (IBAN) : BE68 5390 0754 7034') && str_contains($m, 'BIC : BPOTBEB1') && preg_match('#Communication : \+\+\+\d{3}/\d{4}/\d{5}\+\+\+#', $m)
    && str_contains($m, "Acompte : 30,00\u{a0}€") && str_contains($m, "Solde : 270,00\u{a0}€"), $m);
check('Wim krijgt een mail dat het aanvaard is', str_contains($m, 'heeft je prijsvoorstel aanvaard'), $m);
[$c, $o] = req('GET', "$B/ical/207.ics");
check('geboekt: blijft in de agenda voor Airbnb', substr_count($o, 'DTSTART;VALUE=DATE:20270910') === 1, $o);
[$c, $o] = req('GET', "$B/data/availability.json");
check('geboekt: bezet op de site', str_contains($o, '"start":"2027-09-10","end":"2027-09-12","source":"direct"'), $o);
[$c, $j] = aanvraag(['arr' => '2027-09-12', 'dep' => '2027-09-14']);
check('aankomen op de vertrekdag van een ander mag', $c === 200, json_encode($j));

// Betaling opvolgen
[$c, $o] = req('GET', "$B/beheer/?dossier=$id", null, [], $jar);
check('dossier toont voorschot en saldo', str_contains($o, 'Voorschot <b>€ 30,00</b>') && str_contains($o, 'Saldo <b>€ 270,00</b>'), $o);
[$c, $o] = $post(['actie' => 'betaald', 'id' => $id, 'veld' => 'voorschot_ontvangen', 'waarde' => 'ja'], "?dossier=$id");
check('voorschot ontvangen aanduiden', str_contains($o, 'ontvangen op'), $o);
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('overzicht toont de boeking met betaalstatus', str_contains($o, 'Komende boekingen') && str_contains($o, 'voorschot ✓'), $o);

// Airbnb-prijs min 20% in het beheer (aanvraag van 2 nachten in 207 van hierboven)
$id2 = $db->query("SELECT MAX(id) FROM aanvragen")->fetchColumn();
[$c, $o] = $post(['actie' => 'airbnb', 'id' => $id2, 'airbnb' => '150'], "?dossier=$id2");
check('Airbnb-prijs min 20%: 2 x 150 x 0,8 = 240', str_contains($o, 'name="l_verblijf" value="240,00"'), $o);
[$c, $o] = $post(['actie' => 'offerte', 'id' => $id2, 'l_verblijf' => '240', 'l_schoonmaak' => '50', 'l_hond' => '0', 'l_taks' => '10', 'l_korting' => '25'], "?dossier=$id2");
check('aangepast voorstel met korting verstuurd', str_contains($o, 'Prijsvoorstel verstuurd'), $o);
check('korting in de mail', str_contains($mails(), "Réduction : -25,00\u{a0}€") && str_contains($mails(), "Total : 275,00\u{a0}€"), $mails());
[$oid2, $ocode2] = $laatsteLink();
req('POST', "$B/aanbod/", http_build_query(['id' => $oid2, 't' => $ocode2, 'actie' => 'afwijzen_ja']), $form);
check('gast wijst af: nachten weer vrij', $status((int) $id2) === 'afgewezen' && str_contains($mails(), 'niet aanvaard'));

// Zakelijke aanvraag, met automatisch prijs sturen
[$c, $j] = aanvraag(['apt' => '301', 'arr' => '2027-10-01', 'dep' => '2027-10-04', 'lang' => 'en', 'adults' => 2, 'company' => 'Test BV', 'vat' => 'BE 0123.456.789', 'address' => '']);
check('zakelijk zonder adres geweigerd', $c === 422 && ($j['fout'] ?? '') === 'bedrijf', json_encode($j));
$post(['actie' => 'auto', 'waarde' => 'ja']);
[$c, $j] = aanvraag(['apt' => '301', 'arr' => '2027-10-01', 'dep' => '2027-10-04', 'lang' => 'en', 'adults' => 2, 'dog' => true, 'company' => 'Test BV', 'vat' => 'BE 0123.456.789', 'address' => "Kerkstraat 1\n8370 Blankenberge"]);
check('automatisch prijs gestuurd', $c === 200 && ($j['status'] ?? '') === 'offerte', json_encode($j));
// 150 (vr) + 150 (za) + 130 (zo) + 60 schoonmaak + 20 hond + 2 x 3 x 2,50 = 525
check('Engels voorstel voor het bedrijf', str_contains($mails(), 'Your price proposal from Seafox') && str_contains($mails(), 'Total: €525.00') && str_contains($mails(), 'You are booking for Test BV'), $mails());
check('Wim ziet dat het zakelijk is', str_contains($mails(), 'ZAKELIJK (factuur nodig)') && str_contains($mails(), 'BE0123456789'), $mails());
[$oid3, $ocode3] = $laatsteLink();
req('POST', "$B/aanbod/", http_build_query(['id' => $oid3, 't' => $ocode3, 'actie' => 'aanvaard', 'akkoord' => '1']), $form);
check('bedrijf krijgt geen rekeningnummer maar een factuur', str_contains($mails(), 'We will send you an invoice by email') && str_contains($mails(), 'maak de factuur in OnFact'), $mails());
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('overzicht: factuur nog te maken', str_contains($o, 'factuur maken'), $o);
[$c, $o] = $post(['actie' => 'onfact', 'id' => $oid3], "?dossier=$oid3");
check('OnFact: eerst btw-tarief kiezen', str_contains($o, 'Kies eerst bij Instellingen welk btw-tarief'), $o);
$post($inst + ['iban' => 'BE68539007547034', 'factuur_btw' => '6'], '?p=instellingen');
[$c, $o] = $post(['actie' => 'onfact', 'id' => $oid3], "?dossier=$oid3");
check('OnFact: factuur gemaakt', str_contains($o, 'Factuur F2027-0001 staat in OnFact'), $o);
$v = json_decode(explode("\n", trim((string) @file_get_contents("$T/onfact.log")))[0] ?? '', true) ?? [];
$bd = $v['body'] ?? [];
check('OnFact: sleutel, bedrijf en klant zoeken of aanmaken', ($v['sleutel'] ?? '') === 'sleutel-test' && ($v['uuid'] ?? '') === 'uuid-test' && ($v['acties'] ?? '') === 'FIND-OR-CREATE-CUSTOMER', json_encode($v));
check('OnFact: adres opgesplitst', ($bd['customer_name'] ?? '') === 'Test BV' && ($bd['customer_street'] ?? '') === 'Kerkstraat' && ($bd['customer_streetnumber'] ?? '') === '1'
    && ($bd['customer_citycode'] ?? '') === '8370' && ($bd['customer_city'] ?? '') === 'Blankenberge' && ($bd['customer_vat'] ?? '') === 'BE0123456789' && ($bd['country_id'] ?? '') === 'BEL', json_encode($bd));
$prijzen = array_column($bd['invoice_lines'] ?? [], 'price');
$btw = array_column($bd['invoice_lines'] ?? [], 'vat');
check('OnFact: lijnen incl. btw, samen 525 euro, taks zonder btw', ($bd['vattype'] ?? '') === 'incl' && abs(array_sum($prijzen) - 525) < 0.001 && $btw === [6, 6, 6, 0], json_encode($bd['invoice_lines'] ?? []));
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('factuurnummer in het overzicht', str_contains($o, 'factuur F2027-0001'), $o);
[$c, $o] = $post(['actie' => 'onfact', 'id' => $oid3], "?dossier=$oid3");
check('OnFact: geen tweede factuur voor dezelfde boeking', substr_count(trim((string) file_get_contents("$T/onfact.log")), "\n") === 1, (string) file_get_contents("$T/onfact.log"));

// Een voorstel dat verloopt
[$c, $j] = aanvraag(['apt' => '303', 'arr' => '2027-11-05', 'dep' => '2027-11-07', 'lang' => 'de', 'adults' => 3, 'kids' => 1]);
check('Duits voorstel automatisch verstuurd', ($j['status'] ?? '') === 'offerte' && str_contains($mails(), 'Ihr Preisangebot von Seafox'), json_encode($j));
$id4 = (int) $db->query("SELECT MAX(id) FROM aanvragen")->fetchColumn();
$db->exec("UPDATE aanvragen SET geldig_tot = '2020-01-01T00:00:00+01:00' WHERE id = $id4");
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('verlopen voorstel: status verlopen en Wim verwittigd', $status($id4) === 'verlopen' && str_contains($mails(), 'Prijsvoorstel verlopen'));
[$c, $o] = req('GET', "$B/ical/303.ics");
check('verlopen voorstel: nachten weer vrij voor Airbnb', !str_contains($o, '20271105'), $o);
[$oid4, $ocode4] = $laatsteLink();
[$c, $o] = req('GET', "$B/aanbod/?id=$id4&t=" . $ocode4);
check('gast ziet dat het voorstel verlopen is', str_contains($o, 'abgelaufen'), $o);
$post(['actie' => 'auto', 'waarde' => 'nee']);

[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'toevoegen', 'apt' => '303', 'arr' => '2027-12-20', 'dep' => '2027-12-27', 'notitie' => 'Familie']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('nachten blokkeren in beheer', str_contains($o, 'Toegevoegd'), $o);
[$c, $o] = req('GET', "$B/ical/303.ics");
check('geblokkeerde nachten in de agenda voor Airbnb', str_contains($o, '20271220'));
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'toevoegen', 'apt' => '303', 'arr' => '2027-12-22', 'dep' => '2027-12-24']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('dubbel blokkeren geweigerd', str_contains($o, 'al een nacht bezet'));
preg_match_all('/value="schrap">(?:(?!<\/form>).)*name="boeking" value="(\d+)"/', $o, $sm);
$laatste = max($sm[1] ?: [0]);
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'schrap', 'boeking' => $laatste]), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('boeking schrappen', str_contains($o, 'Geschrapt'));
[$c, $o] = req('GET', "$B/ical/303.ics");
check('geschrapte nachten weg uit de agenda', !str_contains($o, '20271220'), $o);
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'sync']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('nu synchroniseren toont verslag (301 mislukt, 303 geen link)', str_contains($o, 'MISLUKT') && str_contains($o, 'geen Airbnb-link'), $o);

[$c] = req('GET', "$B/api/_start.php");
check('interne bestanden afgeschermd', $c === 403);

// Cron
exec('php ' . escapeshellarg(getenv('SEAFOX_PRIVE') . '/cron-sync.php'), $out, $rc);
check('geplande taak draait', $rc === 0 && str_contains(implode("\n", $out), '207: 1 periodes'), implode("\n", $out));

echo $fails ? "\n$fails test(s) mislukt\n" : "\nAlles in orde\n";
exit($fails ? 1 : 0);
