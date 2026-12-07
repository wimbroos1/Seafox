<?php
// Seafox op OVH: gedeelde code voor het aanvraagformulier, de agenda's en het beheer.
//
// Deze map (seafox-prive) staat op de server NAAST de map www, dus niet bereikbaar via het web.
// Hier staan ook config.php (met de geheime Airbnb-links, aangemaakt door de deploy uit de
// GitHub-secrets) en de map data/ met de database en de geheime sleutel. Die komen nooit in de repo.

declare(strict_types=1);

const SEAFOX_PRIVE = __DIR__;
date_default_timezone_set('Europe/Brussels');
require __DIR__ . '/offerte.php';
require __DIR__ . '/onfact.php';
require __DIR__ . '/sleutel.php';

// ---------------------------------------------------------------- instellingen

function cfg(?string $key = null, mixed $default = null): mixed
{
    static $cfg = null;
    if ($cfg === null) {
        $file = getenv('SEAFOX_CONFIG') ?: SEAFOX_PRIVE . '/config.php';
        $cfg = is_file($file) ? (require $file) : [];
        $cfg += [
            'airbnb_ical' => [],               // ['207' => 'https://www.airbnb.com/calendar/ical/...', ...]
            'beheer_wachtwoord_hash' => '',    // password_hash() van het wachtwoord voor /beheer/
            'melding_email' => '',             // waar Wim de aanvragen krijgt (leeg: e-mail uit data/site.json)
            'afzender_email' => '',            // afzender van de mails (leeg: e-mail uit data/site.json)
            'site_url' => 'https://seafox.be', // adres in de mails als de bezoeker via een onbekend adres kwam
            'www_dir' => dirname(SEAFOX_PRIVE) . '/www',
            'data_dir' => SEAFOX_PRIVE . '/data',
            'db' => ['dsn' => '', 'user' => '', 'pass' => ''], // leeg: SQLite in data_dir
            'mail_test' => false,              // true: mails niet versturen maar in data/mail.log schrijven
            'smtp' => ['host' => 'ssl0.ovh.net', 'poort' => 465, 'gebruiker' => '', 'wachtwoord' => ''], // leeg wachtwoord: mail() van de webserver
            'onfact' => ['sleutel' => '', 'uuid' => '', 'url' => 'https://api5.onfact.be/v1'], // koppeling met OnFact
            'robot_sleutel' => '',             // geheime sleutel waarmee de sleutelrobot zich meldt (leeg: de robot staat uit)
        ];
    }
    return $key === null ? $cfg : ($cfg[$key] ?? $default);
}

function data_dir(): string
{
    $dir = cfg('data_dir');
    if (!is_dir($dir)) {
        mkdir($dir, 0700, true);
        file_put_contents($dir . '/.htaccess', "Require all denied\n");
    }
    return $dir;
}

// De gegevens van de website zelf (appartementen, e-mailadres).
function site_json(string $name): array
{
    static $cache = [];
    if (!isset($cache[$name])) {
        $file = cfg('www_dir') . "/data/$name.json";
        $cache[$name] = is_file($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
    }
    return $cache[$name];
}

function appartementen(): array
{
    $out = [];
    foreach (site_json('apartments') as $a) {
        $out[(string) $a['id']] = $a;
    }
    return $out;
}

// De nummers van de appartementen als tekst ("207"), want PHP maakt van zulke sleutels gehele getallen.
function apt_ids(): array
{
    return array_map('strval', array_keys(appartementen()));
}

function site_email(): string
{
    return site_json('site')['email'] ?? 'info@seafox.be';
}

function melding_email(): string
{
    return cfg('melding_email') ?: site_email();
}

function afzender_email(): string
{
    return cfg('afzender_email') ?: site_email();
}

// Het adres van de site voor links in mails. Alleen bekende adressen, zodat niemand via een
// vervalste Host-kop een valse link in Wims mailbox kan krijgen.
function basis_url(): string
{
    $host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
    $host = preg_replace('/:\d+$/', '', $host);
    $bekend = ['seafox.be', 'www.seafox.be', 'test.seafox.be', 'nieuw.seafox.be'];
    if (in_array($host, $bekend, true) || preg_match('/^[a-z0-9-]+\.cluster\d+\.hosting\.ovh\.net$/', $host)) {
        return 'https://' . $host;
    }
    return rtrim((string) cfg('site_url'), '/');
}

// ---------------------------------------------------------------- database

function db(): PDO
{
    static $pdo = null;
    if ($pdo) {
        return $pdo;
    }
    $c = cfg('db');
    if (!empty($c['dsn'])) {
        $pdo = new PDO($c['dsn'], $c['user'] ?? '', $c['pass'] ?? '');
    } else {
        $pdo = new PDO('sqlite:' . data_dir() . '/seafox.sqlite');
        $pdo->exec('PRAGMA busy_timeout = 5000');
    }
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    maak_tabellen($pdo);
    return $pdo;
}

function maak_tabellen(PDO $pdo): void
{
    $mysql = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
    $id = $mysql ? 'INT AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $extra = $mysql ? ' DEFAULT CHARSET=utf8mb4' : '';
    $pdo->exec("CREATE TABLE IF NOT EXISTS aanvragen (
        id $id,
        appartement VARCHAR(10) NOT NULL,
        aankomst CHAR(10) NOT NULL,
        vertrek CHAR(10) NOT NULL,
        volwassenen INT NOT NULL,
        kinderen INT NOT NULL,
        hond INT NOT NULL,
        naam VARCHAR(200) NOT NULL,
        email VARCHAR(200) NOT NULL,
        telefoon VARCHAR(60) NOT NULL,
        bericht TEXT NOT NULL,
        taal VARCHAR(5) NOT NULL,
        status VARCHAR(20) NOT NULL,
        aangemaakt VARCHAR(25) NOT NULL,
        behandeld VARCHAR(25) NULL,
        ip_hash VARCHAR(64) NOT NULL
    )$extra");
    $pdo->exec("CREATE TABLE IF NOT EXISTS boekingen (
        id $id,
        appartement VARCHAR(10) NOT NULL,
        aankomst CHAR(10) NOT NULL,
        vertrek CHAR(10) NOT NULL,
        bron VARCHAR(20) NOT NULL,
        aanvraag_id INT NULL,
        notitie VARCHAR(200) NOT NULL,
        aangemaakt VARCHAR(25) NOT NULL
    )$extra");
    $pdo->exec("CREATE TABLE IF NOT EXISTS airbnb (
        appartement VARCHAR(10) NOT NULL,
        aankomst CHAR(10) NOT NULL,
        vertrek CHAR(10) NOT NULL
    )$extra");
    $pdo->exec("CREATE TABLE IF NOT EXISTS instellingen (
        sleutel VARCHAR(60) NOT NULL PRIMARY KEY,
        waarde TEXT NOT NULL
    )$extra");

    // Kolommen die er later bij kwamen (prijsvoorstel, betaling, facturatie). Bestaande databases krijgen ze erbij.
    $nieuw = [
        'bedrijf' => 'VARCHAR(200) NULL', 'btw' => 'VARCHAR(40) NULL', 'adres' => 'TEXT NULL',
        'prijs' => 'TEXT NULL', 'totaal' => 'INT NULL', 'offerte_op' => 'VARCHAR(25) NULL', 'geldig_tot' => 'VARCHAR(25) NULL',
        'aanvaard_op' => 'VARCHAR(25) NULL', 'voorschot' => 'INT NULL', 'voorschot_tegen' => 'CHAR(10) NULL', 'saldo_tegen' => 'CHAR(10) NULL',
        'voorschot_ontvangen' => 'VARCHAR(25) NULL', 'saldo_ontvangen' => 'VARCHAR(25) NULL', 'factuur' => 'VARCHAR(100) NULL',
    ];
    $bestaand = $mysql
        ? array_column($pdo->query('SHOW COLUMNS FROM aanvragen')->fetchAll(PDO::FETCH_ASSOC), 'Field')
        : array_column($pdo->query('PRAGMA table_info(aanvragen)')->fetchAll(PDO::FETCH_ASSOC), 'name');
    foreach ($nieuw as $kolom => $type) {
        if (!in_array($kolom, $bestaand, true)) {
            $pdo->exec("ALTER TABLE aanvragen ADD COLUMN $kolom $type");
        }
    }

    maak_sleutel_tabellen($pdo, $id, $extra, $mysql);

    // Eenmalig: de rechtstreekse boekingen die nog in data/direct-bookings.json staan (uit de tijd
    // van GitHub Pages) overnemen, zodat ze in de agenda voor Airbnb blijven staan.
    if (instelling('json_overgenomen', null, $pdo) === null) {
        $json = site_json('direct-bookings');
        $ins = $pdo->prepare('INSERT INTO boekingen (appartement, aankomst, vertrek, bron, aanvraag_id, notitie, aangemaakt) VALUES (?, ?, ?, ?, NULL, ?, ?)');
        foreach ($json as $apt => $lijst) {
            foreach ((array) $lijst as $b) {
                if (is_iso($b['start'] ?? '') && is_iso($b['end'] ?? '')) {
                    $ins->execute([(string) $apt, $b['start'], $b['end'], 'import', 'Overgenomen van de vorige website', nu()]);
                }
            }
        }
        zet_instelling('json_overgenomen', nu(), $pdo);
    }
}

function instelling(string $sleutel, ?string $default = null, ?PDO $pdo = null): ?string
{
    $st = ($pdo ?? db())->prepare('SELECT waarde FROM instellingen WHERE sleutel = ?');
    $st->execute([$sleutel]);
    $v = $st->fetchColumn();
    return $v === false ? $default : (string) $v;
}

function zet_instelling(string $sleutel, string $waarde, ?PDO $pdo = null): void
{
    ($pdo ?? db())->prepare('REPLACE INTO instellingen (sleutel, waarde) VALUES (?, ?)')->execute([$sleutel, $waarde]);
}

// ---------------------------------------------------------------- hulpjes

function nu(): string
{
    return date('c');
}

function vandaag(): string
{
    return date('Y-m-d');
}

function is_iso(string $d): bool
{
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $d, $m)) {
        return false;
    }
    return checkdate((int) $m[2], (int) $m[3], (int) $m[1]);
}

function nachten(string $a, string $d): int
{
    return (int) round((strtotime($d . ' 12:00') - strtotime($a . ' 12:00')) / 86400);
}

function h(?string $s): string
{
    return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
}

function geheime_sleutel(): string
{
    $file = data_dir() . '/sleutel.txt';
    if (!is_file($file)) {
        file_put_contents($file, bin2hex(random_bytes(32)));
        @chmod($file, 0600);
    }
    return trim((string) file_get_contents($file));
}

// Een code voor de link in de mail aan Wim: wie de code niet heeft, kan de aanvraag niet behandelen.
function aanvraag_code(int $id): string
{
    return substr(hash_hmac('sha256', "aanvraag:$id", geheime_sleutel()), 0, 32);
}

function ip_hash(): string
{
    return hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), geheime_sleutel());
}

function json_antwoord(array $data, int $code = 200): never
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// ---------------------------------------------------------------- beschikbaarheid

// Alle bezette periodes van een appartement: Airbnb en eigen boekingen. Een periode [aankomst, vertrek)
// bezet de nachten van aankomst tot de dag voor vertrek.
function bezet(string $apt): array
{
    $out = [];
    $st = db()->prepare('SELECT aankomst, vertrek FROM airbnb WHERE appartement = ?');
    $st->execute([$apt]);
    foreach ($st as $r) {
        $out[] = ['start' => $r['aankomst'], 'end' => $r['vertrek'], 'source' => 'airbnb'];
    }
    $st = db()->prepare('SELECT aankomst, vertrek FROM boekingen WHERE appartement = ?');
    $st->execute([$apt]);
    foreach ($st as $r) {
        $out[] = ['start' => $r['aankomst'], 'end' => $r['vertrek'], 'source' => 'direct'];
    }
    usort($out, fn($a, $b) => strcmp($a['start'], $b['start']));
    return $out;
}

function is_vrij(string $apt, string $aankomst, string $vertrek): bool
{
    foreach (bezet($apt) as $b) {
        if ($b['start'] < $vertrek && $b['end'] > $aankomst) {
            return false;
        }
    }
    return true;
}

function beschikbaarheid(): array
{
    $apts = [];
    foreach (apt_ids() as $id) {
        $apts[$id] = array_values(array_filter(bezet($id), fn($b) => $b['end'] >= date('Y-m-d', strtotime('-30 days'))));
    }
    return ['updated' => instelling('laatste_sync') ?? nu(), 'apartments' => $apts];
}

// ---------------------------------------------------------------- iCal

function lees_ical(string $text): array
{
    $text = preg_replace("/\r?\n[ \t]/", '', $text);
    $events = [];
    $cur = null;
    foreach (preg_split("/\r?\n/", $text) as $line) {
        if ($line === 'BEGIN:VEVENT') {
            $cur = [];
        } elseif ($line === 'END:VEVENT') {
            if (isset($cur['start'], $cur['end']) && $cur['end'] > $cur['start']) {
                $events[] = $cur;
            }
            $cur = null;
        } elseif ($cur !== null && preg_match('/^(DTSTART|DTEND)[^:]*:(\d{4})(\d{2})(\d{2})/', $line, $m)) {
            $cur[$m[1] === 'DTSTART' ? 'start' : 'end'] = "$m[2]-$m[3]-$m[4]";
        } elseif ($cur !== null && str_starts_with($line, 'DESCRIPTION')) {
            // Airbnb zet hier de link naar de reservatie (met de bevestigingscode) en de laatste 4 cijfers van het
            // telefoonnummer van de gast. Daarmee herkent de pagina /sleutel/ een gast.
            if (preg_match('~reservations/details/([A-Za-z0-9]{6,20})~', $line, $m)) {
                $cur['code'] = strtoupper($m[1]);
            }
            if (preg_match('~Last 4 Digits\)\s*:\s*(\d{4})~i', $line, $m)) {
                $cur['tel4'] = $m[1];
            }
        }
    }
    return $events;
}

// De agenda die Airbnb leest: alleen de eigen boekingen (nooit die van Airbnb zelf).
function maak_ical(string $apt): string
{
    $st = db()->prepare('SELECT id, aankomst, vertrek FROM boekingen WHERE appartement = ? AND vertrek >= ? ORDER BY aankomst');
    $st->execute([$apt, date('Y-m-d', strtotime('-30 days'))]);
    $lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Seafox//Beschikbaarheid//NL', 'CALSCALE:GREGORIAN'];
    foreach ($st as $b) {
        $s = str_replace('-', '', $b['aankomst']);
        $e = str_replace('-', '', $b['vertrek']);
        array_push(
            $lines,
            'BEGIN:VEVENT',
            "UID:seafox-$apt-$s-{$b['id']}@seafox.be",
            "DTSTAMP:{$s}T000000Z",
            "DTSTART;VALUE=DATE:$s",
            "DTEND;VALUE=DATE:$e",
            'SUMMARY:Seafox - direct geboekt',
            'END:VEVENT'
        );
    }
    $lines[] = 'END:VCALENDAR';
    return implode("\r\n", $lines) . "\r\n";
}

function haal_url(string $url): string
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 3,
            CURLOPT_TIMEOUT => 20,
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_USERAGENT => 'Seafox-agenda/1.0',
            CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        ]);
        $body = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        if ($body === false || $code !== 200) {
            throw new RuntimeException($err ?: "HTTP $code");
        }
        return (string) $body;
    }
    $ctx = stream_context_create(['http' => ['timeout' => 20, 'user_agent' => 'Seafox-agenda/1.0']]);
    $body = @file_get_contents($url, false, $ctx);
    if ($body === false) {
        throw new RuntimeException('ophalen mislukt');
    }
    return $body;
}

// Haalt de Airbnb-agenda's op. Mislukt er een, dan blijven de vorige gegevens van dat appartement staan,
// zodat de site nooit ten onrechte alles vrij toont.
function synchroniseer(): array
{
    $lock = fopen(data_dir() . '/sync.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
        return ['bezig' => true];
    }
    $verslag = [];
    $fouten = 0;
    $links = cfg('airbnb_ical');
    foreach (apt_ids() as $apt) {
        $url = $links[$apt] ?? '';
        if (!$url) {
            $verslag[$apt] = 'geen Airbnb-link ingesteld';
            continue;
        }
        try {
            $text = haal_url($url);
            if (!str_contains($text, 'BEGIN:VCALENDAR')) {
                throw new RuntimeException('geen agenda ontvangen');
            }
            $events = lees_ical($text);
            $pdo = db();
            $pdo->beginTransaction();
            $pdo->prepare('DELETE FROM airbnb WHERE appartement = ?')->execute([$apt]);
            $ins = $pdo->prepare('INSERT INTO airbnb (appartement, aankomst, vertrek, code, tel4) VALUES (?, ?, ?, ?, ?)');
            foreach ($events as $e) {
                $ins->execute([$apt, $e['start'], $e['end'], $e['code'] ?? null, $e['tel4'] ?? null]);
            }
            $pdo->commit();
            $verslag[$apt] = count($events) . ' periodes van Airbnb';
        } catch (Throwable $e) {
            if (db()->inTransaction()) {
                db()->rollBack();
            }
            $fouten++;
            $verslag[$apt] = 'MISLUKT: ' . $e->getMessage();
        }
    }
    zet_instelling('laatste_poging', nu());
    if ($fouten === 0) {
        zet_instelling('laatste_sync', nu());
    }
    zet_instelling('sync_verslag', json_encode($verslag, JSON_UNESCAPED_UNICODE));
    meld_sync_probleem($fouten > 0);
    verloop_offertes();
    toegang_bewaken($verslag);
    bewaak_robot();
    flock($lock, LOCK_UN);
    return $verslag;
}

// Wim krijgt één mail als de Airbnb-agenda's al zes uur niet meer opgehaald konden worden.
function meld_sync_probleem(bool $mislukt): void
{
    if (!$mislukt) {
        zet_instelling('sync_mislukt_sinds', '');
        zet_instelling('sync_gemeld', '');
        return;
    }
    $sinds = instelling('sync_mislukt_sinds');
    if (!$sinds) {
        zet_instelling('sync_mislukt_sinds', nu());
        return;
    }
    if (strtotime($sinds) > time() - 6 * 3600 || instelling('sync_gemeld')) {
        return;
    }
    zet_instelling('sync_gemeld', nu());
    stuur_mail(
        melding_email(),
        'Seafox: de Airbnb-agenda kan niet opgehaald worden',
        "Hallo Wim,\n\nAl minstens zes uur lukt het niet om de agenda van Airbnb op te halen.\n"
        . "Zolang dat zo is, kent de website de nieuwe Airbnb-boekingen niet.\n\n"
        . "Wat er misging: " . instelling('sync_verslag') . "\n\n"
        . "Kijk op " . basis_url() . "/beheer/ of klik daar op 'Nu synchroniseren'.\n"
        . "Je krijgt deze mail maar één keer, tot het weer werkt.\n"
    );
}

// Zonder geplande taak houdt de site zichzelf toch bij: is de laatste poging ouder dan 70 minuten,
// dan haalt de eerstvolgende bezoeker van de kalender de agenda's op.
function sync_als_nodig(): void
{
    $poging = instelling('laatste_poging');
    if (!$poging || strtotime($poging) < time() - 70 * 60) {
        synchroniseer();
    }
}

// ---------------------------------------------------------------- aanvragen en boekingen

function aanvraag(int $id): ?array
{
    $st = db()->prepare('SELECT * FROM aanvragen WHERE id = ?');
    $st->execute([$id]);
    return $st->fetch() ?: null;
}

// Zet een aanvraag om in een boeking. Geeft false terug als de periode intussen bezet is.
function bevestig(array $a): bool
{
    if ($a['status'] !== 'nieuw') {
        return $a['status'] === 'bevestigd';
    }
    if (!is_vrij($a['appartement'], $a['aankomst'], $a['vertrek'])) {
        return false;
    }
    $pdo = db();
    $pdo->prepare('INSERT INTO boekingen (appartement, aankomst, vertrek, bron, aanvraag_id, notitie, aangemaakt) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$a['appartement'], $a['aankomst'], $a['vertrek'], 'aanvraag', $a['id'], mb_substr($a['naam'], 0, 200), nu()]);
    $pdo->prepare("UPDATE aanvragen SET status = 'bevestigd', behandeld = ? WHERE id = ?")->execute([nu(), $a['id']]);
    $a['status'] = 'bevestigd';
    stuur_mail($a['email'], gast_tekst($a, 'bevestigd_onderwerp'), gast_tekst($a, 'bevestigd'), melding_email());
    toegang_voor_aanvraag($a);
    return true;
}

function weiger(array $a): void
{
    if ($a['status'] !== 'nieuw') {
        return;
    }
    db()->prepare("UPDATE aanvragen SET status = 'geweigerd', behandeld = ? WHERE id = ?")->execute([nu(), $a['id']]);
    stuur_mail($a['email'], gast_tekst($a, 'geweigerd_onderwerp'), gast_tekst($a, 'geweigerd'), melding_email());
}

function mail_aan_wim(array $a, bool $automatisch): void
{
    $apts = appartementen();
    $naam = $apts[$a['appartement']]['name'] ?? $a['appartement'];
    $link = basis_url() . '/api/beheer.php?id=' . $a['id'] . '&t=' . aanvraag_code((int) $a['id']);
    $lijnen = [
        'Hallo Wim,',
        '',
        $automatisch
            ? 'Er is een nieuwe aanvraag binnen. De gast kreeg automatisch een prijsvoorstel van ' . euro((int) $a['totaal']) . ' (berekend met je prijsregels). De nachten zijn vastgehouden tot de gast antwoordt.'
            : 'Er is een nieuwe aanvraag binnen. De gast wacht op je prijsvoorstel.',
        '',
        "Appartement: $naam",
        'Aankomst: ' . datum_nl($a['aankomst']),
        'Vertrek: ' . datum_nl($a['vertrek']) . ' (' . nachten($a['aankomst'], $a['vertrek']) . ' nachten)',
        "Gasten: {$a['volwassenen']} volwassenen, {$a['kinderen']} kinderen" . ($a['hond'] ? ', met hond' : ''),
        '',
        "Naam: {$a['naam']}",
        "E-mail: {$a['email']}",
        'Telefoon: ' . ($a['telefoon'] ?: '-'),
        'Taal: ' . strtoupper($a['taal']),
        is_bedrijf($a) ? "\nZAKELIJK (factuur nodig)\nBedrijf: {$a['bedrijf']}\nBtw-nummer: " . ($a['btw'] ?: '-') . "\nAdres: " . str_replace("\n", ', ', (string) $a['adres']) . "\n" : '',
        $a['bericht'] !== '' ? "Bericht:\n{$a['bericht']}\n" : '',
        $automatisch
            ? "Bekijken of intrekken: " . basis_url() . '/beheer/?dossier=' . $a['id']
            : "Prijs voorstellen of weigeren:\n$link",
        '',
        'Antwoord je op deze mail, dan gaat je antwoord rechtstreeks naar de gast.',
    ];
    $onderwerp = ($automatisch ? 'Nieuwe aanvraag (prijs verstuurd)' : 'Nieuwe aanvraag') . " $naam: " . datum_nl($a['aankomst']) . ' tot ' . datum_nl($a['vertrek']);
    stuur_mail(melding_email(), $onderwerp, implode("\n", $lijnen), $a['email']);
}

function datum_nl(string $iso): string
{
    $dagen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
    $maanden = ['', 'januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
    $t = strtotime($iso . ' 12:00');
    return $dagen[(int) date('w', $t)] . ' ' . (int) date('j', $t) . ' ' . $maanden[(int) date('n', $t)] . ' ' . date('Y', $t);
}

function stuur_mail(string $aan, string $onderwerp, string $tekst, ?string $antwoordAan = null): bool
{
    $van = afzender_email();
    $headers = [
        'From: Seafox <' . $van . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    if ($antwoordAan && filter_var($antwoordAan, FILTER_VALIDATE_EMAIL)) {
        $headers[] = 'Reply-To: ' . $antwoordAan;
    }
    $onderwerp = str_replace(["\r", "\n"], ' ', $onderwerp);
    if (cfg('mail_test')) {
        file_put_contents(data_dir() . '/mail.log', "AAN: $aan\nONDERWERP: $onderwerp\n" . implode("\n", $headers) . "\n\n$tekst\n-----\n", FILE_APPEND);
        return true;
    }
    $onderwerpQ = mb_encode_mimeheader($onderwerp, 'UTF-8', 'Q');
    $smtp = cfg('smtp') + ['host' => 'ssl0.ovh.net', 'poort' => 465, 'gebruiker' => '', 'wachtwoord' => ''];
    if ($smtp['wachtwoord'] !== '') {
        $fout = smtp_stuur($smtp, $van, $aan, $onderwerpQ, $tekst, $headers);
        if ($fout === null) {
            zet_instelling('mail_status', 'ok via mailbox ' . nu());
            return true;
        }
        // Lukt de mailbox niet, dan toch nog via de webserver, zodat er niets verloren gaat.
        zet_instelling('mail_status', 'mailbox mislukt ' . nu() . ': ' . $fout);
    }
    return mail($aan, $onderwerpQ, $tekst, implode("\r\n", $headers), '-f' . $van);
}

// Versturen via de OVH-mailbox (SMTP met SSL), zodat de mail met de DKIM-handtekening van seafox.be vertrekt.
// Geeft null terug als het lukt, anders een korte foutomschrijving (zonder wachtwoord).
function smtp_stuur(array $smtp, string $van, string $aan, string $onderwerp, string $tekst, array $headers): ?string
{
    $s = @stream_socket_client(($smtp['schema'] ?? 'ssl') . '://' . $smtp['host'] . ':' . (int) $smtp['poort'], $nr, $msg, 20);
    if (!$s) {
        return "verbinding: $msg";
    }
    stream_set_timeout($s, 20);
    $lees = function () use ($s): string {
        $r = '';
        while (($l = fgets($s, 1024)) !== false) {
            $r .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') {
                break;
            }
        }
        return $r;
    };
    $stap = function (?string $cmd, string $verwacht) use ($s, $lees): ?string {
        if ($cmd !== null) {
            fwrite($s, $cmd . "\r\n");
        }
        $r = $lees();
        return str_starts_with($r, $verwacht) ? null : (trim(substr($r, 0, 120)) ?: 'geen antwoord');
    };
    $gebruiker = $smtp['gebruiker'] ?: $van;
    $host = parse_url(cfg('site_url'), PHP_URL_HOST) ?: 'seafox.be';
    $body = preg_replace("/\r?\n/", "\r\n", $tekst);
    $body = preg_replace('/^\./m', '..', $body);
    $data = implode("\r\n", array_merge($headers, [
        'To: <' . $aan . '>',
        'Subject: ' . $onderwerp,
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $host . '>',
    ])) . "\r\n\r\n" . $body . "\r\n.";
    $fout = $stap(null, '220')
        ?? $stap('EHLO ' . $host, '250')
        ?? $stap('AUTH LOGIN', '334')
        ?? $stap(base64_encode($gebruiker), '334')
        ?? ($stap(base64_encode($smtp['wachtwoord']), '235') !== null ? 'aanmelden geweigerd (wachtwoord?)' : null)
        ?? $stap('MAIL FROM:<' . $van . '>', '250')
        ?? $stap('RCPT TO:<' . $aan . '>', '25')
        ?? $stap('DATA', '354')
        ?? $stap($data, '250');
    @fwrite($s, "QUIT\r\n");
    fclose($s);
    return $fout;
}

// ---------------------------------------------------------------- mails aan gasten, in hun taal

function gast_tekst(array $a, string $soort): string
{
    $taal = in_array($a['taal'], ['nl', 'fr', 'en', 'de'], true) ? $a['taal'] : 'en';
    $apts = appartementen();
    $apt = $apts[$a['appartement']] ?? ['name' => $a['appartement'], 'subtitle' => ''];
    $fmt = fn(string $iso): string => gast_datum($iso, $taal);
    $d = [
        'naam' => $a['naam'],
        'apt' => $apt['name'] . (($apt['subtitle'] ?? '') !== '' ? ' (' . $apt['subtitle'] . ')' : ''),
        'aankomst' => $fmt($a['aankomst']),
        'vertrek' => $fmt($a['vertrek']),
        'n' => nachten($a['aankomst'], $a['vertrek']),
        'email' => site_email(),
    ];
    $T = gast_teksten()[$taal] + offerte_teksten()[$taal];
    $d['samen'] = gast_teksten_samen()[$taal]($d);
    if (!empty($a['totaal'])) {
        $b = betaal_instellingen();
        $e = fn(int $c) => euro($c, $taal);
        $d += [
            'prijs' => prijs_tekst($a, $taal),
            'link' => offerte_link($a),
            'geldig' => $a['geldig_tot'] ? $fmt(substr($a['geldig_tot'], 0, 10)) : '',
            'pct' => (int) $b['voorschot_pct'],
            'saldo_dagen' => (int) $b['saldo_dagen'],
            'bedrijf' => (string) ($a['bedrijf'] ?? ''),
            'houder' => $b['houder'],
            'iban' => iban_mooi($b['iban']),
            'bic' => strtoupper(trim($b['bic'])),
            'ogm' => ogm((int) $a['id']),
        ];
        $d['voorwaarden'] = $T[is_bedrijf($a) ? 'voorwaarden_bedrijf' : 'voorwaarden_prive']($d);
        $plan = betaalplan($a);
        $d['plan'] = $plan['eenmalig']
            ? $T['plan_eenmalig'](['totaal' => $e($plan['totaal']), 'tegen' => $fmt($plan['tegen'])])
            : $T['plan_twee'](['voorschot' => $e($plan['voorschot']), 'voorschot_tegen' => $fmt($plan['voorschot_tegen']), 'saldo' => $e($plan['saldo']), 'saldo_tegen' => $fmt($plan['saldo_tegen'])]);
    }
    $t = $T[$soort];
    return is_callable($t) ? $t($d) : $t;
}

// Datum voluit in de taal van de gast.
function gast_datum(string $iso, string $taal): string
{
    $locale = ['nl' => 'nl_BE', 'fr' => 'fr_BE', 'en' => 'en_GB', 'de' => 'de_DE'][$taal] ?? 'en_GB';
    if (class_exists('IntlDateFormatter')) {
        $f = new IntlDateFormatter($locale, IntlDateFormatter::FULL, IntlDateFormatter::NONE, 'Europe/Brussels');
        return (string) $f->format(strtotime($iso . ' 12:00'));
    }
    return date('d-m-Y', strtotime($iso));
}

function gast_teksten_samen(): array
{
    return [
        'nl' => fn($d) => "Appartement: {$d['apt']}\nAankomst: {$d['aankomst']} (vanaf 15 uur)\nVertrek: {$d['vertrek']} (tot 11 uur)\nAantal nachten: {$d['n']}\n",
        'fr' => fn($d) => "Appartement : {$d['apt']}\nArrivée : {$d['aankomst']} (à partir de 15 h)\nDépart : {$d['vertrek']} (jusqu'à 11 h)\nNombre de nuits : {$d['n']}\n",
        'en' => fn($d) => "Apartment: {$d['apt']}\nArrival: {$d['aankomst']} (from 3 pm)\nDeparture: {$d['vertrek']} (by 11 am)\nNights: {$d['n']}\n",
        'de' => fn($d) => "Apartment: {$d['apt']}\nAnreise: {$d['aankomst']} (ab 15 Uhr)\nAbreise: {$d['vertrek']} (bis 11 Uhr)\nNächte: {$d['n']}\n",
    ];
}

function gast_teksten(): array
{
    $samen = gast_teksten_samen();
    return [
        'nl' => [
            'ontvangen_onderwerp' => 'Je aanvraag bij Seafox is goed ontvangen',
            'ontvangen' => fn($d) => "Beste {$d['naam']},\n\nBedankt voor je aanvraag. We bekijken ze zo snel mogelijk en je krijgt van ons een prijsvoorstel per e-mail.\nJe aanvraag is nog geen boeking en je betaalt nu niets.\n\n" . $samen['nl']($d) . "\nVragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'bevestigd_onderwerp' => 'Je verblijf bij Seafox is bevestigd',
            'bevestigd' => fn($d) => "Beste {$d['naam']},\n\nGoed nieuws: je verblijf is bevestigd. We houden het appartement voor je vrij.\n\n" . $samen['nl']($d) . "\nOver de betaling en de praktische afspraken nemen we nog persoonlijk contact met je op.\nVragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'geweigerd_onderwerp' => 'Je aanvraag bij Seafox',
            'geweigerd' => fn($d) => "Beste {$d['naam']},\n\nBedankt voor je aanvraag. Helaas kunnen we je verblijf in {$d['apt']} van {$d['aankomst']} tot {$d['vertrek']} niet bevestigen.\nMisschien past een andere periode of een ander appartement wel: kijk op https://seafox.be.\n\nVriendelijke groet,\nSeafox\n",
        ],
        'fr' => [
            'ontvangen_onderwerp' => 'Votre demande chez Seafox a bien été reçue',
            'ontvangen' => fn($d) => "Bonjour {$d['naam']},\n\nMerci pour votre demande. Nous l'examinons au plus vite et vous recevrez notre proposition de prix par e-mail.\nVotre demande n'est pas encore une réservation et vous ne payez rien pour l'instant.\n\n" . $samen['fr']($d) . "\nUne question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'bevestigd_onderwerp' => 'Votre séjour chez Seafox est confirmé',
            'bevestigd' => fn($d) => "Bonjour {$d['naam']},\n\nBonne nouvelle : votre séjour est confirmé. L'appartement vous est réservé.\n\n" . $samen['fr']($d) . "\nNous vous contacterons personnellement pour le paiement et les détails pratiques.\nUne question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'geweigerd_onderwerp' => 'Votre demande chez Seafox',
            'geweigerd' => fn($d) => "Bonjour {$d['naam']},\n\nMerci pour votre demande. Malheureusement, nous ne pouvons pas confirmer votre séjour à {$d['apt']} du {$d['aankomst']} au {$d['vertrek']}.\nUne autre période ou un autre appartement vous conviendra peut-être : rendez-vous sur https://seafox.be.\n\nBien cordialement,\nSeafox\n",
        ],
        'en' => [
            'ontvangen_onderwerp' => 'We have received your request at Seafox',
            'ontvangen' => fn($d) => "Dear {$d['naam']},\n\nThank you for your request. We will look at it as soon as possible and send you a price proposal by email.\nYour request is not a booking yet and you pay nothing now.\n\n" . $samen['en']($d) . "\nAny questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'bevestigd_onderwerp' => 'Your stay at Seafox is confirmed',
            'bevestigd' => fn($d) => "Dear {$d['naam']},\n\nGood news: your stay is confirmed. The apartment is reserved for you.\n\n" . $samen['en']($d) . "\nWe will contact you personally about payment and the practical arrangements.\nAny questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'geweigerd_onderwerp' => 'Your request at Seafox',
            'geweigerd' => fn($d) => "Dear {$d['naam']},\n\nThank you for your request. Unfortunately we cannot confirm your stay in {$d['apt']} from {$d['aankomst']} to {$d['vertrek']}.\nAnother period or another apartment may suit you: have a look at https://seafox.be.\n\nKind regards,\nSeafox\n",
        ],
        'de' => [
            'ontvangen_onderwerp' => 'Ihre Anfrage bei Seafox ist eingegangen',
            'ontvangen' => fn($d) => "Guten Tag {$d['naam']},\n\nvielen Dank für Ihre Anfrage. Wir prüfen sie so schnell wie möglich und senden Ihnen ein Preisangebot per E-Mail.\nIhre Anfrage ist noch keine Buchung und Sie zahlen jetzt nichts.\n\n" . $samen['de']($d) . "\nFragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'bevestigd_onderwerp' => 'Ihr Aufenthalt bei Seafox ist bestätigt',
            'bevestigd' => fn($d) => "Guten Tag {$d['naam']},\n\ngute Nachricht: Ihr Aufenthalt ist bestätigt. Das Apartment ist für Sie reserviert.\n\n" . $samen['de']($d) . "\nWegen der Zahlung und der praktischen Absprachen melden wir uns persönlich bei Ihnen.\nFragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'geweigerd_onderwerp' => 'Ihre Anfrage bei Seafox',
            'geweigerd' => fn($d) => "Guten Tag {$d['naam']},\n\nvielen Dank für Ihre Anfrage. Leider können wir Ihren Aufenthalt in {$d['apt']} vom {$d['aankomst']} bis {$d['vertrek']} nicht bestätigen.\nVielleicht passt ein anderer Zeitraum oder ein anderes Apartment: schauen Sie auf https://seafox.be.\n\nMit freundlichen Grüßen\nSeafox\n",
        ],
    ];
}
