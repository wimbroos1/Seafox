<?php
// Lokale test van de digitale sleutel (pagina /sleutel/, goedkeuren, wachtrij voor de robot). Start via php/tests/run.sh.
// Draait tegen een eigen server (poort 8096) met eigen gegevens, los van php/tests/test.php.
declare(strict_types=1);
date_default_timezone_set('Europe/Brussels');
$T = $argv[1];
$B = 'http://127.0.0.1:8096';
$jar = "$T/cookies2.txt";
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
    echo ($ok ? "ok   " : "FOUT ") . $naam . ($ok || $extra === '' ? '' : "  -> " . substr($extra, 0, 1500)) . "\n";
    if (!$ok) $fails++;
}

// ---------- de agenda's die "Airbnb" doorgeeft ----------
$dag = fn(int $n) => date('Y-m-d', strtotime("+$n days"));
$kort = fn(string $iso) => str_replace('-', '', $iso);
// Een boeking zoals Airbnb ze doorgeeft: de beschrijving is over twee regels gevouwen, met de code en de 4 cijfers.
$boeking = fn(string $van, string $tot, string $code, string $tel) => "BEGIN:VEVENT\r\nDTEND;VALUE=DATE:{$kort($tot)}\r\nDTSTART;VALUE=DATE:{$kort($van)}\r\nUID:$code@airbnb.com\r\n"
    . "DESCRIPTION:Reservation URL: https://www.airbnb.com/hosting/reservations/\r\n details/$code\\nPhone Number (Last 4 Digits): $tel\r\nSUMMARY:Reserved\r\nEND:VEVENT\r\n";
$blok = fn(string $van, string $tot) => "BEGIN:VEVENT\r\nDTEND;VALUE=DATE:{$kort($tot)}\r\nDTSTART;VALUE=DATE:{$kort($van)}\r\nUID:blok-$van@airbnb.com\r\nSUMMARY:Airbnb (Not available)\r\nEND:VEVENT\r\n";
$agenda = fn(string ...$e) => "BEGIN:VCALENDAR\r\nVERSION:2.0\r\n" . implode('', $e) . "END:VCALENDAR\r\n";
$schrijf = fn(string $apt, string $ics) => file_put_contents("$T/fix2/$apt.ics", $ics);
$schrijf('207', $agenda(
    $boeking($dag(2), $dag(5), 'HMSLEUTEL01', '1234'),
    $boeking('2031-08-01', '2031-08-05', 'HMVERWEG02', '5678'),
    $boeking($dag(5), $dag(8), 'HMZONDER03', '9999'),
    $blok($dag(10), $dag(12)),
));
$schrijf('301', $agenda($boeking($dag(1), $dag(3), 'HMDRIEEEN1', '4321')));

$mails = fn() => is_file("$T/data2/mail.log") ? (string) file_get_contents("$T/data2/mail.log") : '';
$nieuweMails = function () use ($mails) { static $vorige = 0; $m = $mails(); $n = substr($m, $vorige); $vorige = strlen($m); return $n; };
$form = ['Content-Type: application/x-www-form-urlencoded'];
$robot = fn(string $methode, string $actie, ?array $body = null, string $sleutel = 'robot-test') =>
    (function () use ($B, $methode, $actie, $body, $sleutel) {
        [$c, $o] = req($methode, "$B/api/robot.php?actie=$actie", $body === null ? null : json_encode($body), array_merge(['Content-Type: application/json'], $sleutel === '' ? [] : ["X-Seafox-Robot: $sleutel"]));
        return [$c, json_decode($o, true) ?? ['raw' => $o]];
    })();
$vraag = fn(array $d, array $kop = []) => req('POST', "$B/sleutel/", http_build_query($d + ['lang' => 'nl', 'website' => '']), array_merge($form, $kop));
$gast = ['code' => 'HMSLEUTEL01', 'tel4' => '1234', 'voornaam' => 'Ana', 'achternaam' => 'Peeters', 'email' => 'ana@example.com'];

// ---------- alles staat uit tot Wim het aanzet ----------
[$c, $o] = req('GET', "$B/sleutel/");
check('pagina voor gasten bestaat niet zolang de sleutel uit staat', $c === 404, $o);
[$c, $j] = $robot('GET', 'taken', null, '');
check('robot zonder sleutel geweigerd', $c === 403, json_encode($j));
[$c, $j] = $robot('GET', 'taken', null, 'fout');
check('robot met foute sleutel geweigerd', $c === 403, json_encode($j));
[$c, $j] = $robot('GET', 'taken');
check('robot met juiste sleutel: uit, dus geen taken', $c === 200 && ($j['actief'] ?? null) === false && ($j['taken'] ?? null) === [], json_encode($j));

// ---------- beheer: aanzetten ----------
req('POST', "$B/beheer/", 'wachtwoord=test123', $form, $jar);
[$c, $o] = req('GET', "$B/beheer/?p=sleutels", null, [], $jar);
check('beheer toont het scherm Sleutels (uit)', str_contains($o, 'Digitale sleutel') && str_contains($o, '<b>Uit.</b>'), $o);
preg_match('/name="csrf" value="([0-9a-f]+)"/', $o, $cm);
$csrf = $cm[1] ?? '';
$post = fn(array $d, string $q = '?p=sleutels') => req('POST', "$B/beheer/$q", http_build_query(['csrf' => $csrf] + $d), $form, $jar);
$inst = ['actie' => 'sleutel_instellingen', 'actief' => 'ja', 'goedkeuring' => 'ja', 'start_uur' => '15:00', 'einde_uur' => '11:30', 'dagen_vooraf' => 6, 'org' => 'Seafox',
    'slot_207' => 'Seafox 207', 'slot_301' => 'Seafox 301', 'slot_303' => ''];
[$c, $o] = $post($inst);
check('sleutel aangezet in het beheer', str_contains($o, 'opgeslagen') && str_contains($o, '<b class="ok">Aan.</b>'), $o);
check('beheer ziet dat de robot al langskwam', str_contains($o, 'laatst langsgekomen'), $o);

// ---------- de pagina voor gasten ----------
[$c, $o] = req('GET', "$B/sleutel/?lang=de");
check('pagina in het Duits', $c === 200 && str_contains($o, 'lang="de"') && str_contains($o, 'Ihr digitaler Schlüssel') && str_contains($o, 'Organisation Seafox'), $o);
[$c, $o] = req('GET', "$B/sleutel/?code=hmsleutel01", null, ['Accept-Language: fr-BE,fr;q=0.9,en;q=0.5']);
check('taal van de browser (Frans) en code uit de link ingevuld', str_contains($o, 'Votre clé numérique') && str_contains($o, 'value="HMSLEUTEL01"'), $o);

req('GET', "$B/data/availability.json"); // haalt de agenda's op
$db = new PDO('sqlite:' . "$T/data2/seafox.sqlite");
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$rij = fn(string $ref) => $db->query("SELECT * FROM toegang WHERE referentie = " . $db->quote($ref) . " ORDER BY id DESC LIMIT 1")->fetch() ?: [];
$ab = $db->query("SELECT code, tel4 FROM airbnb WHERE appartement = '207' ORDER BY aankomst")->fetchAll();
check('agenda van Airbnb: code en 4 cijfers gelezen, ook uit een gevouwen regel', in_array(['code' => 'HMSLEUTEL01', 'tel4' => '1234'], $ab, true) && in_array(['code' => 'HMVERWEG02', 'tel4' => '5678'], $ab, true), json_encode($ab));
check('geblokkeerde nachten hebben geen code', in_array(['code' => null, 'tel4' => null], $ab, true) && count($ab) === 4, json_encode($ab));

[$c, $o] = $vraag(['tel4' => '0000'] + $gast);
check('verkeerde cijfers: geen toegang, zelfde melding als een onbekende code', str_contains($o, 'We vinden geen boeking') && !$rij('HMSLEUTEL01'), $o);
[$c, $o2] = $vraag(['code' => 'HMBESTAATNIET'] + $gast);
check('onbekende code geweigerd', str_contains($o2, 'We vinden geen boeking'), $o2);
[$c, $o] = $vraag(['email' => 'geen-adres'] + $gast);
check('ongeldig e-mailadres geweigerd', str_contains($o, 'Vul alle velden in') && !$rij('HMSLEUTEL01'), $o);
[$c, $o] = $vraag(['website' => 'http://spam'] + $gast);
check('robot (verborgen veld) krijgt ok maar niets bewaard', str_contains($o, 'Bedankt') && !$rij('HMSLEUTEL01') && $mails() === '', $o);

$nieuweMails();
[$c, $o] = $vraag(['code' => ' hm-sleutel01 '] + $gast);
$t = $rij('HMSLEUTEL01');
check('geldige aanvraag ontvangen', $c === 200 && str_contains($o, 'Bedankt') && ($t['status'] ?? '') === 'wacht' && $t['appartement'] === '207' && $t['email'] === 'ana@example.com', $o . json_encode($t));
check('venster van aankomst 15:00 tot vertrek 11:30', ($t['start'] ?? '') === $dag(2) . 'T15:00' && ($t['einde'] ?? '') === $dag(5) . 'T11:30', json_encode($t));
$m = $nieuweMails();
check('gast krijgt een ontvangstbewijs', str_contains($m, 'AAN: ana@example.com') && str_contains($m, 'je digitale sleutel is aangevraagd') && str_contains($m, 'Seafox 207'), $m);
check('Wim krijgt een mail met een link om goed te keuren', str_contains($m, 'AAN: info@seafox.be') && str_contains($m, 'Sleutel goedkeuren: Seafox 207') && str_contains($m, 'bevestigingscode HMSLEUTEL01'), $m);
preg_match('#https?://[^\s]+/api/toegang\.php\?id=(\d+)&t=([0-9a-f]+)#', $m, $lm);
check('link in de mail gevonden', (bool) $lm, $m);
$id = (int) ($lm[1] ?? 0);
$code = $lm[2] ?? '';

[$c, $j] = $robot('GET', 'taken');
check('zonder goedkeuring nog geen taak voor de robot', ($j['actief'] ?? null) === true && ($j['taken'] ?? null) === [] && ($j['sloten'] ?? null) === ['Seafox 207', 'Seafox 301'], json_encode($j));

// ---------- Wim keurt goed ----------
[$c, $o] = req('GET', "$B/api/toegang.php?id=$id&t=0000");
check('link met verkeerde code werkt niet', $c === 404);
[$c, $o] = req('GET', "$B/api/toegang.php?id=$id&t=$code");
check('de link alleen openen doet nog niets', $c === 200 && str_contains($o, 'Toegang geven') && str_contains($o, 'Ana Peeters') && $rij('HMSLEUTEL01')['status'] === 'wacht', $o);
[$c, $o] = req('POST', "$B/api/toegang.php", http_build_query(['id' => $id, 't' => $code, 'actie' => 'goed']), $form);
check('goedkeuren via de knop', str_contains($o, 'Goedgekeurd') && $rij('HMSLEUTEL01')['status'] === 'klaar', $o);

[$c, $j] = $robot('GET', 'taken');
$taak = $j['taken'][0] ?? [];
check('de robot krijgt de taak met gast, kluisje en venster', count($j['taken'] ?? []) === 1 && $taak === ['id' => $id, 'email' => 'ana@example.com', 'voornaam' => 'Ana', 'achternaam' => 'Peeters', 'slot' => 'Seafox 207', 'start' => $dag(2) . 'T15:00', 'einde' => $dag(5) . 'T11:30'], json_encode($j));

// ---------- de robot meldt het resultaat ----------
$nieuweMails();
$robot('POST', 'resultaat', ['id' => $id, 'ok' => false, 'fout' => 'uitnodigen: venster bleef open']);
[$c, $j] = $robot('POST', 'resultaat', ['id' => $id, 'ok' => false, 'fout' => 'uitnodigen: venster bleef open']);
$t = $rij('HMSLEUTEL01');
check('twee keer mislukt: de robot mag nog eens proberen', ($j['status'] ?? '') === 'klaar' && (int) $t['pogingen'] === 2 && $nieuweMails() === '', json_encode($j) . json_encode($t));
[$c, $j] = $robot('POST', 'resultaat', ['id' => $id, 'ok' => false, 'fout' => 'uitnodigen: venster bleef open']);
$m = $nieuweMails();
check('derde keer mislukt: Wim krijgt een mail', ($j['status'] ?? '') === 'mislukt' && $rij('HMSLEUTEL01')['status'] === 'mislukt' && str_contains($m, 'AAN: info@seafox.be') && str_contains($m, 'venster bleef open'), json_encode($j) . $m);
[$c, $j] = $robot('GET', 'taken');
check('mislukte taak komt niet meer terug', ($j['taken'] ?? null) === [], json_encode($j));
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('overzicht herinnert aan de mislukte sleutel', str_contains($o, 'kreeg de robot niet gedaan'), $o);
[$c, $o] = $post(['actie' => 'sleutel_opnieuw', 'id' => $id]);
check('opnieuw laten proberen in het beheer', str_contains($o, 'probeert het opnieuw') && $rij('HMSLEUTEL01')['status'] === 'klaar', $o);
[$c, $j] = $robot('POST', 'resultaat', ['id' => $id, 'ok' => true]);
$m = $nieuweMails();
check('gelukt: status gedaan en de gast krijgt de uitleg', ($j['status'] ?? '') === 'gedaan' && $rij('HMSLEUTEL01')['status'] === 'gedaan' && str_contains($m, 'AAN: ana@example.com')
    && str_contains($m, 'je digitale sleutel is klaar') && str_contains($m, 'organisatie: Seafox, e-mail: ana@example.com') && str_contains($m, 'Master Lock Vault Enterprise'), json_encode($j) . $m);
[$c, $j] = $robot('POST', 'resultaat', ['id' => $id, 'ok' => true]);
check('een tweede melding voor dezelfde taak verandert niets', ($j['ok'] ?? null) === false && $nieuweMails() === '', json_encode($j));
[$c, $o] = $vraag($gast);
check('dezelfde gast opnieuw: toegang bestaat al', str_contains($o, 'al aangemaakt') && $nieuweMails() === '', $o);

// ---------- te vroeg: de uitnodiging van Master Lock is maar een week geldig ----------
[$c, $o] = $vraag(['code' => 'HMVERWEG02', 'tel4' => '5678', 'voornaam' => 'Bo', 'achternaam' => 'Verweg', 'email' => 'bo@example.com', 'lang' => 'en']);
$t2 = $rij('HMVERWEG02');
check('aanvraag in het Engels voor een verblijf ver weg', str_contains($o, 'we have received your details') && ($t2['taal'] ?? '') === 'en' && str_contains($mails(), 'your digital key has been requested'), $o);
$post(['actie' => 'sleutel_goed', 'id' => $t2['id']]);
[$c, $j] = $robot('GET', 'taken');
check('goedgekeurd maar ver weg: de robot wacht nog', $rij('HMVERWEG02')['status'] === 'klaar' && ($j['taken'] ?? null) === [], json_encode($j));
[$c, $o] = $vraag(['code' => 'HMVERWEG02', 'tel4' => '5678', 'voornaam' => 'Bo', 'achternaam' => 'Verweg', 'email' => 'bo2@example.com', 'lang' => 'en']);
check('ander e-mailadres opgeven: bijgewerkt en opnieuw ter goedkeuring', $rij('HMVERWEG02')['email'] === 'bo2@example.com' && $rij('HMVERWEG02')['status'] === 'wacht' && (int) $rij('HMVERWEG02')['id'] === (int) $t2['id'], json_encode($rij('HMVERWEG02')));
$post(['actie' => 'sleutel_goed', 'id' => $t2['id']]);

// ---------- de boeking verschuift of verdwijnt bij Airbnb ----------
$schrijf('207', $agenda(
    $boeking($dag(2), $dag(5), 'HMSLEUTEL01', '1234'),
    $boeking('2031-08-02', '2031-08-06', 'HMVERWEG02', '5678'),
    $boeking($dag(5), $dag(8), 'HMZONDER03', '9999'),
));
$post(['actie' => 'sync'], '');
$t2 = $rij('HMVERWEG02');
check('data gewijzigd voor de toegang bestond: het venster schuift mee', $t2['aankomst'] === '2031-08-02' && $t2['start'] === '2031-08-02T15:00' && $t2['einde'] === '2031-08-06T11:30' && $t2['status'] === 'klaar', json_encode($t2));
$schrijf('207', $agenda($boeking($dag(5), $dag(8), 'HMZONDER03', '9999')));
$nieuweMails();
$post(['actie' => 'sync'], '');
$m = $nieuweMails();
check('boeking weg voor de toegang bestond: geannuleerd', $rij('HMVERWEG02')['status'] === 'geannuleerd', json_encode($rij('HMVERWEG02')));
check('boeking weg na het aanmaken: Wim krijgt één mail om de toegang in te trekken', $rij('HMSLEUTEL01')['status'] === 'gedaan' && substr_count($m, 'toegang nog in te trekken') === 1 && str_contains($m, 'ana@example.com'), $m);
$post(['actie' => 'sync'], '');
check('bij de volgende synchronisatie geen tweede mail', $nieuweMails() === '');
[$c, $o] = req('GET', "$B/beheer/?p=sleutels", null, [], $jar);
check('beheer toont de waarschuwing bij die gast', str_contains($o, 'boeking gewijzigd of weg'), $o);

// ---------- zonder goedkeuring: meteen naar de robot ----------
$post(['goedkeuring' => 'nee'] + $inst);
$nieuweMails();
[$c, $o] = $vraag(['code' => 'HMZONDER03', 'tel4' => '9999', 'voornaam' => 'Cas', 'achternaam' => 'Zonder', 'email' => 'cas@example.com']);
$m = $nieuweMails();
[$c, $j] = $robot('GET', 'taken');
check('zonder goedkeuring: meteen een taak, geen mail aan Wim', $rij('HMZONDER03')['status'] === 'klaar' && !str_contains($m, 'Sleutel goedkeuren') && count($j['taken'] ?? []) === 1 && $j['taken'][0]['slot'] === 'Seafox 207', json_encode($j) . $m);
$post($inst);

// ---------- een boeking via seafox.be komt er vanzelf bij ----------
[$c, $o] = req('POST', "$B/api/aanvraag.php", json_encode(['apt' => '301', 'arr' => $dag(20), 'dep' => $dag(22), 'adults' => 2, 'kids' => 0, 'dog' => false,
    'name' => 'Dirk De Site', 'email' => 'dirk@example.com', 'phone' => '', 'msg' => '', 'lang' => 'fr', 'website' => '']), ['Content-Type: application/json']);
$aid = (int) $db->query('SELECT MAX(id) FROM aanvragen')->fetchColumn();
[$c, $o] = $post(['actie' => 'bevestig', 'id' => $aid], "?dossier=$aid");
$ts = $rij("A$aid");
check('boeking via de site bevestigd: toegang staat klaar ter goedkeuring', str_contains($o, 'Bevestigd') && ($ts['status'] ?? '') === 'wacht' && $ts['bron'] === 'site' && $ts['voornaam'] === 'Dirk' && $ts['achternaam'] === 'De Site'
    && $ts['email'] === 'dirk@example.com' && $ts['taal'] === 'fr' && $ts['start'] === $dag(20) . 'T15:00', $o . json_encode($ts));
$bid = (int) $db->query("SELECT id FROM boekingen WHERE aanvraag_id = $aid")->fetchColumn();
$post(['actie' => 'schrap', 'boeking' => $bid], '');
check('boeking via de site geschrapt: toegang geannuleerd', $rij("A$aid")['status'] === 'geannuleerd', json_encode($rij("A$aid")));

// ---------- zelf een gast toevoegen ----------
[$c, $o] = $post(['actie' => 'sleutel_toevoegen', 'apt' => '301', 'arr' => $dag(1), 'dep' => $dag(3), 'voornaam' => 'Eva', 'achternaam' => '', 'email' => 'eva@example.com', 'taal' => 'de']);
[$c, $j] = $robot('GET', 'taken');
$eva = array_values(array_filter($j['taken'] ?? [], fn($x) => $x['email'] === 'eva@example.com'))[0] ?? [];
check('zelf toegevoegd: meteen goedgekeurd en bij de robot, voor het kluisje van 301', str_contains($o, 'Toegevoegd en goedgekeurd') && ($eva['slot'] ?? '') === 'Seafox 301' && $eva['achternaam'] === '-', $o . json_encode($j));
$nieuweMails();
[$c, $o] = $post(['actie' => 'sleutel_gedaan', 'id' => $eva['id'] ?? 0]);
check('zelf gedaan in het beheer: de gast krijgt de uitleg in het Duits', str_contains($o, 'Aangeduid als gedaan') && str_contains($nieuweMails(), 'Ihr digitaler Schlüssel ist bereit'), $o);

// ---------- het verblijf is al begonnen: het venster start nu ----------
$db->exec("UPDATE toegang SET start = '" . date('Y-m-d\TH:i', time() - 7200) . "' WHERE referentie = 'HMZONDER03'");
[$c, $j] = $robot('GET', 'taken');
$cas = array_values(array_filter($j['taken'] ?? [], fn($x) => $x['email'] === 'cas@example.com'))[0] ?? [];
check('al begonnen verblijf: de robot zet het begin op nu', abs(strtotime($cas['start'] ?? '2000-01-01') - time()) < 120, json_encode($cas));
$db->exec("UPDATE toegang SET einde = '" . date('Y-m-d\TH:i', time() - 60) . "' WHERE referentie = 'HMZONDER03'");
[$c, $j] = $robot('GET', 'taken');
check('verblijf voorbij: de taak vervalt', $rij('HMZONDER03')['status'] === 'verlopen' && ($j['taken'] ?? null) === [], json_encode($j));

// ---------- een algemeen probleem van de robot ----------
$nieuweMails();
$robot('POST', 'melding', ['fout' => 'aanmelden in het portaal lukt niet']);
$robot('POST', 'melding', ['fout' => 'aanmelden in het portaal lukt niet']);
$m = $nieuweMails();
check('probleem van de robot: één mail aan Wim, niet twee', substr_count($m, 'de robot kan zijn werk niet doen') === 1 && str_contains($m, 'aanmelden in het portaal lukt niet'), $m);
[$c, $o] = req('GET', "$B/beheer/?p=sleutels", null, [], $jar);
check('beheer toont het laatste probleem', str_contains($o, 'Laatste probleem') && str_contains($o, 'aanmelden in het portaal lukt niet'), $o);
$robot('POST', 'gezond', []);
[$c, $o] = req('GET', "$B/beheer/?p=sleutels", null, [], $jar);
check('daarna weer gezond: het probleem is weg', !str_contains($o, 'Laatste probleem'), $o);
[$c, $j] = $robot('POST', 'onzin', []);
check('onbekende actie geweigerd', $c === 400, json_encode($j));

// ---------- raden heeft geen zin ----------
$laatste = 0;
for ($i = 0; $i < 9; $i++) {
    [$laatste, $o] = $vraag(['tel4' => sprintf('%04d', 100 + $i)] + $gast);
}
check('na acht foute pogingen is het even gedaan', $laatste === 429 && str_contains($o, 'Te veel pogingen'), "$laatste $o");
[$c, $o] = $vraag(['code' => 'HMDRIEEEN1', 'tel4' => '4321', 'voornaam' => 'Fien', 'achternaam' => 'Drie', 'email' => 'fien@example.com']);
check('ook een juiste aanvraag van dat adres moet dan wachten', $c === 429 && !$rij('HMDRIEEEN1'), $o);

[$c, $o] = req('GET', "$B/api/status.php");
check('de rest van de site werkt nog', $c === 200 && str_contains($o, '"ok":true'), $o);

echo $fails ? "\n$fails test(s) mislukt\n" : "\nDigitale sleutel in orde\n";
exit($fails ? 1 : 0);
