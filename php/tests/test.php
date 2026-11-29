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

[$c, $o] = req('GET', "$B/api/beheer.php?id=$id&t=$code");
check('link opent pagina met knop Bevestigen (bevestigt nog niet)', $c === 200 && str_contains($o, 'Bevestigen') && str_contains($o, 'nog vrij'), $o);
[$c] = req('GET', "$B/api/beheer.php?id=$id&t=0000");
check('link met verkeerde code werkt niet', $c === 404);
[$c, $o] = req('GET', "$B/ical/207.ics");
check('nog niet bevestigd: niet in de agenda voor Airbnb', !str_contains($o, '20270910'));

[$c, $o] = req('POST', "$B/api/beheer.php", http_build_query(['id' => $id, 't' => $code, 'actie' => 'bevestig']), ['Content-Type: application/x-www-form-urlencoded']);
check('bevestigen via de knop', $c === 200 && str_contains($o, 'Bevestigd'), $o);
check('gast krijgt bevestiging', str_contains($mails(), 'Votre séjour chez Seafox est confirmé'));
[$c, $o] = req('GET', "$B/ical/207.ics");
check('bevestigde boeking staat in de agenda voor Airbnb', str_contains($o, 'DTSTART;VALUE=DATE:20270910') && str_contains($o, 'DTEND;VALUE=DATE:20270912'), $o);
[$c, $o] = req('GET', "$B/data/availability.json");
check('bevestigde boeking is bezet op de site', str_contains($o, '"start":"2027-09-10","end":"2027-09-12","source":"direct"'), $o);
[$c, $j] = aanvraag(['arr' => '2027-09-11', 'dep' => '2027-09-14']);
check('overlappende aanvraag geweigerd', $c === 409, json_encode($j));
[$c, $j] = aanvraag(['arr' => '2027-09-12', 'dep' => '2027-09-14']);
check('aankomen op de vertrekdag van een ander mag', $c === 200, json_encode($j));

// Beheer
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('beheer vraagt wachtwoord', $c === 200 && str_contains($o, 'Wachtwoord'));
[$c, $o] = req('POST', "$B/beheer/", 'wachtwoord=fout', ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('fout wachtwoord geweigerd', str_contains($o, 'klopt niet'));
req('POST', "$B/beheer/", 'wachtwoord=test123', ['Content-Type: application/x-www-form-urlencoded'], $jar);
[$c, $o] = req('GET', "$B/beheer/", null, [], $jar);
check('aangemeld in beheer', str_contains($o, 'Nieuwe aanvragen') && str_contains($o, 'Test Gast'), substr($o, 0, 400));
preg_match('/name="csrf" value="([0-9a-f]+)"/', $o, $cm);
$csrf = $cm[1] ?? '';
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => 'fout', 'actie' => 'auto', 'waarde' => 'ja']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('actie zonder geldige csrf geweigerd', $c === 400);
req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'auto', 'waarde' => 'ja']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
[$c, $j] = aanvraag(['apt' => '301', 'arr' => '2027-10-01', 'dep' => '2027-10-04', 'lang' => 'de', 'adults' => 3, 'kids' => 1]);
check('automatisch bevestigen werkt', $c === 200 && ($j['status'] ?? '') === 'bevestigd', json_encode($j));
check('Duitse bevestiging verstuurd', str_contains($mails(), 'Ihr Aufenthalt bei Seafox ist bestätigt'));
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'toevoegen', 'apt' => '303', 'arr' => '2027-12-20', 'dep' => '2027-12-27', 'notitie' => 'Familie']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('nachten blokkeren in beheer', str_contains($o, 'Toegevoegd'), $o);
[$c, $o] = req('GET', "$B/ical/303.ics");
check('geblokkeerde nachten in de agenda voor Airbnb', str_contains($o, '20271220'));
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'toevoegen', 'apt' => '303', 'arr' => '2027-12-22', 'dep' => '2027-12-24']), ['Content-Type: application/x-www-form-urlencoded'], $jar);
check('dubbel blokkeren geweigerd', str_contains($o, 'al een nacht bezet'));
preg_match_all('/name="actie" value="schrap"><input type="hidden" name="id" value="(\d+)"/', $o, $sm);
$laatste = max($sm[1] ?: [0]);
[$c, $o] = req('POST', "$B/beheer/", http_build_query(['csrf' => $csrf, 'actie' => 'schrap', 'id' => $laatste]), ['Content-Type: application/x-www-form-urlencoded'], $jar);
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
