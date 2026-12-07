<?php
// Seafox: de digitale sleutel. Gasten openen het sleutelkluisje met de app Master Lock Vault Enterprise,
// zodat elke opening op naam in de historiek van het kluisje komt.
//
// Per boeking zijn er in het portaal van Master Lock twee handelingen nodig: de gast uitnodigen (per e-mail)
// en op het kluisje van het appartement een toegangsvenster zetten van aankomst tot vertrek. Master Lock heeft
// daar geen koppeling voor. Daarom doet een robot (robot/sleutelrobot.mjs, elk kwartier gestart door GitHub)
// die twee handelingen in het portaal. Deze code houdt de wachtrij bij (tabel toegang, kolom status):
//
//   wacht        de gegevens van de gast zijn er; Wim moet nog goedkeuren (alleen als "goedkeuring" aan staat)
//   klaar        goedgekeurd; de robot pakt dit op zodra de aankomst dichtbij genoeg is
//   gedaan       de robot heeft de gast uitgenodigd en het venster gezet
//   mislukt      de robot kreeg het drie keer niet voor elkaar; Wim doet het zelf of laat het opnieuw proberen
//   geweigerd    Wim heeft de aanvraag geweigerd
//   geannuleerd  de boeking is verdwenen of geschrapt voor de toegang was aangemaakt
//   verlopen     het verblijf was voorbij voor de toegang was aangemaakt
//
// Gasten van Airbnb geven hun e-mailadres zelf op (pagina /sleutel/), want Airbnb geeft het niet door. Ze bewijzen
// wie ze zijn met de bevestigingscode van Airbnb en de laatste 4 cijfers van hun telefoonnummer: die twee staan
// in de agenda die Airbnb ons doorgeeft. Gasten die via seafox.be boeken hoeven niets te doen.
declare(strict_types=1);

const TOEGANG_MAX_POGINGEN = 3;

// ---------------------------------------------------------------- instellingen en tabellen

function sleutel_instellingen(): array
{
    $sloten = [];
    foreach (apt_ids() as $id) {
        $sloten[$id] = "Seafox $id";
    }
    return json_instelling('sleutel', [
        'actief' => 'nee',        // nee: alles hieronder staat uit (geen pagina voor gasten, geen taken voor de robot)
        'goedkeuring' => 'ja',    // ja: Wim keurt elke toegang goed via een knop in een mail; nee: meteen naar de robot
        'start_uur' => '15:00',   // de toegang begint op de dag van aankomst om dit uur
        'einde_uur' => '11:30',   // en stopt op de dag van vertrek om dit uur (een halfuur speling na het uitchecken)
        'dagen_vooraf' => 6,      // de uitnodiging vertrekt ten vroegste zoveel dagen voor aankomst (het tijdelijke wachtwoord van Master Lock is een week geldig)
        'org' => 'Seafox',        // de naam van de organisatie in Vault Enterprise (de gast heeft die nodig om aan te melden)
        'sloten' => $sloten,      // per appartement de naam van het kluisje in Vault Enterprise
    ]);
}

function maak_sleutel_tabellen(PDO $pdo, string $id, string $extra, bool $mysql): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS toegang (
        id $id,
        appartement VARCHAR(10) NOT NULL,
        aankomst CHAR(10) NOT NULL,
        vertrek CHAR(10) NOT NULL,
        bron VARCHAR(20) NOT NULL,
        referentie VARCHAR(40) NOT NULL,
        voornaam VARCHAR(100) NOT NULL,
        achternaam VARCHAR(100) NOT NULL,
        email VARCHAR(200) NOT NULL,
        taal VARCHAR(5) NOT NULL,
        status VARCHAR(20) NOT NULL,
        start VARCHAR(16) NOT NULL,
        einde VARCHAR(16) NOT NULL,
        pogingen INT NOT NULL,
        fout TEXT NULL,
        gemeld VARCHAR(25) NULL,
        aangemaakt VARCHAR(25) NOT NULL,
        behandeld VARCHAR(25) NULL,
        ip_hash VARCHAR(64) NOT NULL
    )$extra");
    $pdo->exec("CREATE TABLE IF NOT EXISTS toegang_pogingen (
        ip_hash VARCHAR(64) NOT NULL,
        tijd VARCHAR(25) NOT NULL
    )$extra");

    // De agenda van Airbnb bevat per boeking de bevestigingscode en de laatste 4 cijfers van het telefoonnummer.
    $bestaand = $mysql
        ? array_column($pdo->query('SHOW COLUMNS FROM airbnb')->fetchAll(PDO::FETCH_ASSOC), 'Field')
        : array_column($pdo->query('PRAGMA table_info(airbnb)')->fetchAll(PDO::FETCH_ASSOC), 'name');
    foreach (['code' => 'VARCHAR(20) NULL', 'tel4' => 'VARCHAR(4) NULL'] as $kolom => $type) {
        if (!in_array($kolom, $bestaand, true)) {
            $pdo->exec("ALTER TABLE airbnb ADD COLUMN $kolom $type");
        }
    }
}

// ---------------------------------------------------------------- hulpjes

// Plaatselijke tijd (Brussel) als "2027-08-01T15:00". Zo vergelijken we tijdstippen gewoon als tekst.
function nu_lokaal(?int $t = null): string
{
    return date('Y-m-d\TH:i', $t ?? time());
}

function geldig_uur(string $v, string $standaard): string
{
    return preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $v) ? $v : $standaard;
}

// Het toegangsvenster van een verblijf: [start, einde].
function toegang_venster(string $aankomst, string $vertrek): array
{
    $s = sleutel_instellingen();
    return [
        $aankomst . 'T' . geldig_uur((string) $s['start_uur'], '15:00'),
        $vertrek . 'T' . geldig_uur((string) $s['einde_uur'], '11:30'),
    ];
}

function toegang(int $id): ?array
{
    $st = db()->prepare('SELECT * FROM toegang WHERE id = ?');
    $st->execute([$id]);
    return $st->fetch() ?: null;
}

// De laatste toegang voor een boeking (bron 'airbnb' met de bevestigingscode, of bron 'site' met 'A' + het nummer van de aanvraag).
function toegang_bij(string $bron, string $referentie): ?array
{
    $st = db()->prepare('SELECT * FROM toegang WHERE bron = ? AND referentie = ? ORDER BY id DESC LIMIT 1');
    $st->execute([$bron, $referentie]);
    return $st->fetch() ?: null;
}

// Een code voor de link in de mail aan Wim: wie de code niet heeft, kan niets goedkeuren.
function toegang_code(int $id): string
{
    return substr(hash_hmac('sha256', "toegang:$id", geheime_sleutel()), 0, 32);
}

function toegang_status_nl(string $s): string
{
    return [
        'wacht' => 'Wacht op jouw goedkeuring', 'klaar' => 'Goedgekeurd, wacht op de robot', 'gedaan' => 'Toegang aangemaakt',
        'mislukt' => 'Robot mislukt: zelf doen', 'geweigerd' => 'Geweigerd', 'geannuleerd' => 'Boeking weg', 'verlopen' => 'Te laat: verblijf voorbij',
    ][$s] ?? $s;
}

// "2027-08-01T15:00" voor een mens: "zondag 1 augustus 2027 om 15:00".
function venster_tekst(string $dt, string $taal = 'nl'): string
{
    $om = ['nl' => 'om', 'fr' => 'à', 'en' => 'at', 'de' => 'um'][$taal] ?? 'at';
    $dag = $taal === 'nl' ? datum_nl(substr($dt, 0, 10)) : gast_datum(substr($dt, 0, 10), $taal);
    return $dag . " $om " . substr($dt, 11, 5);
}

function sleutel_taal(?string $taal): string
{
    return in_array($taal, ['nl', 'fr', 'en', 'de'], true) ? $taal : 'en';
}

function sleutel_actief(): bool
{
    return sleutel_instellingen()['actief'] === 'ja';
}

// De taal van de bezoeker: ?lang=fr in de link, anders de taal van de browser, anders Engels.
function bezoeker_taal(): string
{
    $t = strtolower((string) ($_POST['lang'] ?? $_GET['lang'] ?? ''));
    if (in_array($t, ['nl', 'fr', 'en', 'de'], true)) {
        return $t;
    }
    foreach (explode(',', strtolower((string) ($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? ''))) as $deel) {
        $k = substr(trim($deel), 0, 2);
        if (in_array($k, ['nl', 'fr', 'en', 'de'], true)) {
            return $k;
        }
    }
    return 'en';
}

// ---------------------------------------------------------------- Airbnb: de gast herkennen

// Zoekt de boeking bij een bevestigingscode van Airbnb en controleert de laatste 4 cijfers van het telefoonnummer.
function zoek_airbnb(string $code, string $tel4): ?array
{
    $code = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $code));
    $tel4 = preg_replace('/\D/', '', $tel4);
    if (strlen($code) < 6 || strlen($tel4) !== 4) {
        return null;
    }
    $st = db()->prepare('SELECT appartement, aankomst, vertrek, code, tel4 FROM airbnb WHERE code = ? AND vertrek >= ? ORDER BY aankomst LIMIT 1');
    $st->execute([$code, vandaag()]);
    $r = $st->fetch();
    if (!$r || !is_string($r['tel4']) || !hash_equals($r['tel4'], $tel4)) {
        return null;
    }
    return $r;
}

// Niet meer dan 8 foute pogingen per uur van hetzelfde adres en 80 per uur in totaal: raden heeft dan geen zin.
function sleutel_te_veel_pogingen(): bool
{
    $pdo = db();
    $pdo->prepare('DELETE FROM toegang_pogingen WHERE tijd < ?')->execute([date('c', time() - 86400)]);
    $sinds = date('c', time() - 3600);
    $st = $pdo->prepare('SELECT COUNT(*) FROM toegang_pogingen WHERE ip_hash = ? AND tijd > ?');
    $st->execute([ip_hash(), $sinds]);
    $eigen = (int) $st->fetchColumn();
    $st = $pdo->prepare('SELECT COUNT(*) FROM toegang_pogingen WHERE tijd > ?');
    $st->execute([$sinds]);
    return $eigen >= 8 || (int) $st->fetchColumn() >= 80;
}

function sleutel_foute_poging(): void
{
    db()->prepare('INSERT INTO toegang_pogingen (ip_hash, tijd) VALUES (?, ?)')->execute([ip_hash(), nu()]);
}

// ---------------------------------------------------------------- een toegang aanmaken, goedkeuren, weigeren

// $d: appartement, aankomst, vertrek, bron, referentie, voornaam, achternaam, email, taal.
function maak_toegang(array $d): array
{
    [$start, $einde] = toegang_venster($d['aankomst'], $d['vertrek']);
    $goedkeuring = sleutel_instellingen()['goedkeuring'] === 'ja';
    db()->prepare('INSERT INTO toegang (appartement, aankomst, vertrek, bron, referentie, voornaam, achternaam, email, taal, status, start, einde, pogingen, aangemaakt, ip_hash)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)')
        ->execute([
            $d['appartement'], $d['aankomst'], $d['vertrek'], $d['bron'], $d['referentie'],
            mb_substr($d['voornaam'], 0, 100), mb_substr($d['achternaam'], 0, 100), mb_substr($d['email'], 0, 200), sleutel_taal($d['taal'] ?? ''),
            $goedkeuring ? 'wacht' : 'klaar', $start, $einde, nu(), $d['ip_hash'] ?? '',
        ]);
    $t = toegang((int) db()->lastInsertId());
    if ($goedkeuring) {
        mail_wim_toegang($t);
    }
    return $t;
}

function mail_wim_toegang(array $t): void
{
    $link = basis_url() . '/api/toegang.php?id=' . $t['id'] . '&t=' . toegang_code((int) $t['id']);
    $bron = $t['bron'] === 'airbnb' ? "Airbnb (bevestigingscode {$t['referentie']})" : 'rechtstreekse boeking via seafox.be';
    stuur_mail(
        melding_email(),
        'Sleutel goedkeuren: ' . apt_naam($t['appartement']) . ', ' . datum_nl($t['aankomst']) . ' tot ' . datum_nl($t['vertrek']),
        "Hallo Wim,\n\nEen gast vraagt toegang tot het sleutelkluisje.\n\n"
        . 'Appartement: ' . apt_naam($t['appartement']) . "\n"
        . 'Toegang van: ' . venster_tekst($t['start']) . "\n"
        . 'Toegang tot: ' . venster_tekst($t['einde']) . "\n"
        . "Gast: {$t['voornaam']} {$t['achternaam']}\n"
        . "E-mail: {$t['email']}\n"
        . "Boeking: $bron\n\n"
        . "Goedkeuren of weigeren:\n$link\n\n"
        . "Na je goedkeuring nodigt de robot de gast uit in Master Lock Vault Enterprise en zet hij het venster op het kluisje.\n"
        . "Liever zonder goedkeuring werken? Dat stel je in bij " . basis_url() . "/beheer/?p=sleutels\n"
    );
}

function keur_toegang_goed(array $t): bool
{
    if ($t['status'] !== 'wacht') {
        return in_array($t['status'], ['klaar', 'gedaan'], true);
    }
    db()->prepare("UPDATE toegang SET status = 'klaar', behandeld = ? WHERE id = ?")->execute([nu(), $t['id']]);
    return true;
}

function weiger_toegang(array $t): void
{
    if (in_array($t['status'], ['wacht', 'klaar', 'mislukt'], true)) {
        db()->prepare("UPDATE toegang SET status = 'geweigerd', behandeld = ? WHERE id = ?")->execute([nu(), $t['id']]);
    }
}

// Wim heeft de twee handelingen zelf gedaan in het portaal, of de robot is klaar: de gast krijgt de uitleg.
function toegang_gedaan(array $t): void
{
    db()->prepare("UPDATE toegang SET status = 'gedaan', behandeld = ?, fout = NULL WHERE id = ?")->execute([nu(), $t['id']]);
    $t = toegang((int) $t['id']);
    stuur_mail($t['email'], sleutel_tekst($t, 'mail_klaar_onderwerp'), sleutel_tekst($t, 'mail_klaar'), melding_email());
}

// ---------------------------------------------------------------- rechtstreekse boekingen via seafox.be

// Bij het bevestigen van een boeking via de site: de toegang klaarzetten met de gegevens die de gast al gaf.
// Mag nooit een bevestiging tegenhouden, vandaar de try.
function toegang_voor_aanvraag(array $a): void
{
    try {
        if (!sleutel_actief()) {
            return;
        }
        $ref = 'A' . (int) $a['id'];
        $oud = toegang_bij('site', $ref);
        if ($oud && !in_array($oud['status'], ['geannuleerd', 'geweigerd', 'verlopen'], true)) {
            return;
        }
        $delen = preg_split('/\s+/', trim((string) $a['naam']), 2);
        maak_toegang([
            'appartement' => $a['appartement'], 'aankomst' => $a['aankomst'], 'vertrek' => $a['vertrek'],
            'bron' => 'site', 'referentie' => $ref,
            'voornaam' => $delen[0] ?: '-', 'achternaam' => $delen[1] ?? '-',
            'email' => $a['email'], 'taal' => $a['taal'],
        ]);
    } catch (Throwable $e) {
        zet_instelling('sleutel_fout', nu() . ' ' . $e->getMessage());
    }
}

// Een boeking via de site is geschrapt.
function toegang_geschrapt(int $aanvraagId): void
{
    $t = toegang_bij('site', 'A' . $aanvraagId);
    if ($t) {
        toegang_boeking_weg($t);
    }
}

function toegang_boeking_weg(array $t): void
{
    if (in_array($t['status'], ['wacht', 'klaar', 'mislukt'], true)) {
        db()->prepare("UPDATE toegang SET status = 'geannuleerd', behandeld = ? WHERE id = ?")->execute([nu(), $t['id']]);
    } elseif ($t['status'] === 'gedaan' && !$t['gemeld'] && $t['einde'] > nu_lokaal()) {
        db()->prepare('UPDATE toegang SET gemeld = ? WHERE id = ?')->execute([nu(), $t['id']]);
        stuur_mail(
            melding_email(),
            'Sleutel: toegang nog in te trekken voor ' . apt_naam($t['appartement']),
            "Hallo Wim,\n\nDe boeking van {$t['voornaam']} {$t['achternaam']} ({$t['email']}) voor " . apt_naam($t['appartement'])
            . ' van ' . datum_nl($t['aankomst']) . ' tot ' . datum_nl($t['vertrek']) . " is verdwenen of gewijzigd,\n"
            . "maar de toegang tot het sleutelkluisje was al aangemaakt.\n\n"
            . "Kijk dit na in Master Lock Vault Enterprise: Locks > het kluisje > Access > Individual User Access.\n"
            . "Verwijder daar de toegang van deze gast, of pas het venster aan als alleen de data veranderd zijn.\n"
            . "De robot doet dit niet zelf. Je krijgt deze mail maar één keer.\n"
        );
    }
}

// Na elke synchronisatie met Airbnb: is een boeking waarvoor toegang gevraagd is verdwenen of verschoven?
// $verslag is het verslag van synchroniseer(): een appartement waarvan het ophalen mislukte slaan we over.
function toegang_bewaken(array $verslag): void
{
    $st = db()->prepare("SELECT * FROM toegang WHERE bron = 'airbnb' AND status IN ('wacht', 'klaar', 'mislukt', 'gedaan') AND einde > ?");
    $st->execute([nu_lokaal()]);
    foreach ($st->fetchAll() as $t) {
        $uitkomst = (string) ($verslag[$t['appartement']] ?? '');
        if ($uitkomst === '' || str_starts_with($uitkomst, 'MISLUKT') || str_starts_with($uitkomst, 'geen ')) {
            continue;
        }
        $zoek = db()->prepare('SELECT appartement, aankomst, vertrek FROM airbnb WHERE code = ? LIMIT 1');
        $zoek->execute([$t['referentie']]);
        $b = $zoek->fetch();
        if ($b && $b['appartement'] === $t['appartement'] && $b['aankomst'] === $t['aankomst'] && $b['vertrek'] === $t['vertrek']) {
            continue;
        }
        if ($b && $t['status'] !== 'gedaan') {
            // De data zijn veranderd voor de toegang was aangemaakt: gewoon de nieuwe data gebruiken.
            [$start, $einde] = toegang_venster($b['aankomst'], $b['vertrek']);
            db()->prepare('UPDATE toegang SET appartement = ?, aankomst = ?, vertrek = ?, start = ?, einde = ? WHERE id = ?')
                ->execute([$b['appartement'], $b['aankomst'], $b['vertrek'], $start, $einde, $t['id']]);
            continue;
        }
        toegang_boeking_weg($t);
    }
}

// ---------------------------------------------------------------- de robot

// Wat de robot nu moet doen: goedgekeurde toegangen waarvan de aankomst dichtbij genoeg is.
function robot_taken(): array
{
    $s = sleutel_instellingen();
    if ($s['actief'] !== 'ja') {
        return [];
    }
    $nu = nu_lokaal();
    db()->prepare("UPDATE toegang SET status = 'verlopen', behandeld = ? WHERE status IN ('wacht', 'klaar') AND einde <= ?")->execute([nu(), $nu]);
    $dagen = max(1, min(7, (int) $s['dagen_vooraf']));
    $st = db()->prepare("SELECT * FROM toegang WHERE status = 'klaar' AND start <= ? AND einde > ? ORDER BY start LIMIT 10");
    $st->execute([nu_lokaal(time() + $dagen * 86400), $nu]);
    $uit = [];
    foreach ($st as $t) {
        $slot = trim((string) ($s['sloten'][$t['appartement']] ?? ''));
        if ($slot === '') {
            continue;
        }
        $uit[] = [
            'id' => (int) $t['id'], 'email' => $t['email'], 'voornaam' => $t['voornaam'], 'achternaam' => $t['achternaam'],
            'slot' => $slot, 'start' => max($t['start'], $nu), 'einde' => $t['einde'],
        ];
    }
    return $uit;
}

// De robot meldt hoe een taak afliep. Na drie mislukte pogingen stopt hij en krijgt Wim een mail.
function robot_resultaat(int $id, bool $ok, string $fout): array
{
    $t = toegang($id);
    if (!$t || $t['status'] !== 'klaar') {
        return ['ok' => false, 'fout' => 'onbekend'];
    }
    if ($ok) {
        toegang_gedaan($t);
        return ['ok' => true, 'status' => 'gedaan'];
    }
    $n = (int) $t['pogingen'] + 1;
    $fout = mb_substr(trim($fout) ?: 'onbekende fout', 0, 500);
    $status = $n >= TOEGANG_MAX_POGINGEN ? 'mislukt' : 'klaar';
    db()->prepare('UPDATE toegang SET status = ?, pogingen = ?, fout = ?, behandeld = ? WHERE id = ?')->execute([$status, $n, $fout, nu(), $id]);
    if ($status === 'mislukt') {
        stuur_mail(
            melding_email(),
            'Sleutel: de robot kreeg de toegang niet aangemaakt voor ' . apt_naam($t['appartement']),
            "Hallo Wim,\n\nDe robot heeft drie keer geprobeerd om de toegang aan te maken en het lukte niet.\n\n"
            . 'Appartement: ' . apt_naam($t['appartement']) . "\n"
            . 'Toegang van: ' . venster_tekst($t['start']) . "\n"
            . 'Toegang tot: ' . venster_tekst($t['einde']) . "\n"
            . "Gast: {$t['voornaam']} {$t['achternaam']}, {$t['email']}\n\n"
            . "Wat er misging: $fout\n\n"
            . "Doe het zelf in Master Lock Vault Enterprise (Users > Add a new User, daarna Locks > het kluisje > Access >\n"
            . "Individual User Access > Add Individual Access) en klik daarna in het beheer op 'Zelf gedaan', of laat de robot\n"
            . "het opnieuw proberen: " . basis_url() . "/beheer/?p=sleutels\n"
        );
    }
    return ['ok' => true, 'status' => $status];
}

// Een algemeen probleem van de robot (bijvoorbeeld: aanmelden in het portaal lukt niet). Hoogstens één mail per zes uur.
function robot_melding(string $fout): void
{
    $fout = mb_substr(trim($fout) ?: 'onbekende fout', 0, 500);
    zet_instelling('robot_fout', nu() . ' ' . $fout);
    $gemeld = instelling('robot_gemeld');
    if ($gemeld && strtotime($gemeld) > time() - 6 * 3600) {
        return;
    }
    zet_instelling('robot_gemeld', nu());
    stuur_mail(
        melding_email(),
        'Sleutel: de robot kan zijn werk niet doen',
        "Hallo Wim,\n\nDe robot die de toegang tot de sleutelkluisjes aanmaakt, meldt een probleem:\n\n$fout\n\n"
        . "Zolang dit duurt, worden er geen gasten uitgenodigd. Wat wacht, zie je op " . basis_url() . "/beheer/?p=sleutels\n"
        . "en kan je daar zelf afhandelen. Je krijgt deze mail hoogstens één keer per zes uur.\n"
    );
}

// De robot hoort elk kwartier langs te komen. Wacht er al drie uur werk en liet hij niets horen, dan krijgt Wim een mail.
function bewaak_robot(): void
{
    if ((string) cfg('robot_sleutel') === '') {
        return;
    }
    $laatst = instelling('robot_laatst');
    if ($laatst && strtotime($laatst) > time() - 3 * 3600) {
        return;
    }
    $st = db()->prepare("SELECT COUNT(*) FROM toegang WHERE status = 'klaar' AND start <= ? AND einde > ? AND COALESCE(behandeld, aangemaakt) < ?");
    $st->execute([nu_lokaal(time() + 86400), nu_lokaal(), date('c', time() - 3 * 3600)]);
    if ((int) $st->fetchColumn() > 0) {
        robot_melding('De robot is al meer dan drie uur niet langsgekomen terwijl er een gast binnen de dag aankomt. '
            . 'Kijk op GitHub bij Actions > "Sleutelrobot" of die nog loopt.');
    }
}

// ---------------------------------------------------------------- teksten voor de gast (vier talen)

function sleutel_tekst(array $t, string $soort): string
{
    $taal = sleutel_taal($t['taal'] ?? '');
    $apts = appartementen();
    $apt = $apts[$t['appartement']] ?? ['name' => $t['appartement'], 'subtitle' => ''];
    $d = [
        'voornaam' => $t['voornaam'],
        'apt' => $apt['name'] . (($apt['subtitle'] ?? '') !== '' ? ' (' . $apt['subtitle'] . ')' : ''),
        'start' => venster_tekst($t['start'], $taal),
        'einde' => venster_tekst($t['einde'], $taal),
        'email' => $t['email'],
        'org' => (string) sleutel_instellingen()['org'],
        'dagen' => max(1, min(7, (int) sleutel_instellingen()['dagen_vooraf'])),
    ];
    $x = sleutel_teksten()[$taal][$soort];
    return is_callable($x) ? $x($d) : $x;
}

function sleutel_teksten(): array
{
    return [
        'nl' => [
            'p_titel' => 'Je digitale sleutel',
            'p_intro' => 'Je opent het sleutelkluisje van je appartement met je smartphone. Vul je gegevens in, dan maken wij je toegang klaar voor de duur van je verblijf.',
            'p_code' => 'Bevestigingscode van Airbnb',
            'p_code_hulp' => 'Begint met HM en staat in je boekingsbevestiging van Airbnb.',
            'p_tel4' => 'Laatste 4 cijfers van je telefoonnummer',
            'p_tel4_hulp' => 'Het nummer van je Airbnb-account.',
            'p_voornaam' => 'Voornaam',
            'p_achternaam' => 'Achternaam',
            'p_email' => 'E-mailadres',
            'p_email_hulp' => 'Naar dit adres stuurt Master Lock je uitnodiging met een tijdelijk wachtwoord.',
            'p_knop' => 'Toegang aanvragen',
            'p_fout_onbekend' => 'We vinden geen boeking met deze code en deze cijfers. Kijk ze nog eens na, of mail ons.',
            'p_fout_velden' => 'Vul alle velden in, met een geldig e-mailadres.',
            'p_fout_teveel' => 'Te veel pogingen. Probeer het over een uur opnieuw, of mail ons.',
            'p_ontvangen' => 'Bedankt, we hebben je gegevens goed ontvangen.',
            'p_al_klaar' => 'Voor deze boeking is de toegang al aangemaakt. Kijk in je mailbox naar de uitnodiging van Master Lock. Wil je een ander e-mailadres gebruiken, mail ons dan.',
            'p_gesloten' => 'Voor deze boeking kunnen we hier niets meer aanpassen. Mail ons, dan helpen we je verder.',
            'p_hoe' => 'Zo werkt het',
            'p_stappen' => fn($d) => [
                "Ten vroegste {$d['dagen']} dagen voor je aankomst krijg je een e-mail van Master Lock met een tijdelijk wachtwoord.",
                'Installeer de app "Master Lock Vault Enterprise" (niet "Vault Home").',
                "Meld je aan met de organisatie {$d['org']}, je e-mailadres en het tijdelijke wachtwoord.",
                'Zet bluetooth en locatie aan, ga bij het sleutelkluisje staan en open het in de app.',
            ],
            'p_contact' => 'Vragen?',
            'mail_ontvangen_onderwerp' => 'Seafox: je digitale sleutel is aangevraagd',
            'mail_ontvangen' => fn($d) => "Beste {$d['voornaam']},\n\nWe hebben je gegevens goed ontvangen. Je opent het sleutelkluisje van {$d['apt']} met je smartphone.\n\n"
                . "Je toegang loopt van {$d['start']}\ntot {$d['einde']}.\n\n"
                . "Ten vroegste {$d['dagen']} dagen voor je aankomst krijg je twee mails: een van Master Lock met een tijdelijk wachtwoord, en een van ons met de uitleg stap voor stap.\n"
                . "Je hoeft nu nog niets te doen.\n\nVragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'mail_klaar_onderwerp' => 'Seafox: je digitale sleutel is klaar',
            'mail_klaar' => fn($d) => "Beste {$d['voornaam']},\n\nJe digitale sleutel voor {$d['apt']} is klaar.\n\n"
                . "Geldig van {$d['start']}\ntot {$d['einde']}.\n\n"
                . "Zo werkt het:\n"
                . "1. Je krijgt een e-mail van Master Lock met een tijdelijk wachtwoord. Kijk ook bij ongewenste mail. Had je al een account van een vorig verblijf, dan gebruik je je eigen wachtwoord.\n"
                . "2. Installeer de app \"Master Lock Vault Enterprise\" (niet \"Vault Home\").\n"
                . "3. Meld je aan met organisatie: {$d['org']}, e-mail: {$d['email']} en het tijdelijke wachtwoord. Daarna kies je zelf een nieuw wachtwoord.\n"
                . "4. Zet bluetooth en locatie aan op je telefoon en zorg dat je mobiel internet hebt.\n"
                . "5. Ga bij het sleutelkluisje staan, open de app en tik op het kluisje om het te openen.\n\n"
                . "Leg de sleutel bij je vertrek terug in het kluisje en druk het dicht.\n\n"
                . "Lukt het niet? Antwoord op deze mail, dan helpen we je meteen.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
        ],
        'fr' => [
            'p_titel' => 'Votre clé numérique',
            'p_intro' => "Vous ouvrez la boîte à clés de votre appartement avec votre smartphone. Remplissez vos coordonnées et nous préparons votre accès pour la durée de votre séjour.",
            'p_code' => 'Code de confirmation Airbnb',
            'p_code_hulp' => 'Il commence par HM et figure dans votre confirmation de réservation Airbnb.',
            'p_tel4' => 'Les 4 derniers chiffres de votre numéro de téléphone',
            'p_tel4_hulp' => 'Le numéro de votre compte Airbnb.',
            'p_voornaam' => 'Prénom',
            'p_achternaam' => 'Nom',
            'p_email' => 'Adresse e-mail',
            'p_email_hulp' => 'Master Lock envoie à cette adresse votre invitation avec un mot de passe temporaire.',
            'p_knop' => "Demander l'accès",
            'p_fout_onbekend' => 'Nous ne trouvons pas de réservation avec ce code et ces chiffres. Vérifiez-les ou écrivez-nous.',
            'p_fout_velden' => 'Remplissez tous les champs, avec une adresse e-mail valide.',
            'p_fout_teveel' => 'Trop de tentatives. Réessayez dans une heure ou écrivez-nous.',
            'p_ontvangen' => 'Merci, nous avons bien reçu vos coordonnées.',
            'p_al_klaar' => "L'accès pour cette réservation est déjà créé. Cherchez l'invitation de Master Lock dans votre boîte mail. Pour utiliser une autre adresse e-mail, écrivez-nous.",
            'p_gesloten' => 'Nous ne pouvons plus rien modifier ici pour cette réservation. Écrivez-nous et nous vous aiderons.',
            'p_hoe' => 'Comment ça marche',
            'p_stappen' => fn($d) => [
                "Au plus tôt {$d['dagen']} jours avant votre arrivée, vous recevez un e-mail de Master Lock avec un mot de passe temporaire.",
                "Installez l'application « Master Lock Vault Enterprise » (pas « Vault Home »).",
                "Connectez-vous avec l'organisation {$d['org']}, votre adresse e-mail et le mot de passe temporaire.",
                "Activez le Bluetooth et la localisation, placez-vous près de la boîte à clés et ouvrez-la dans l'application.",
            ],
            'p_contact' => 'Une question ?',
            'mail_ontvangen_onderwerp' => 'Seafox : votre clé numérique est demandée',
            'mail_ontvangen' => fn($d) => "Bonjour {$d['voornaam']},\n\nNous avons bien reçu vos coordonnées. Vous ouvrez la boîte à clés de {$d['apt']} avec votre smartphone.\n\n"
                . "Votre accès est valable du {$d['start']}\nau {$d['einde']}.\n\n"
                . "Au plus tôt {$d['dagen']} jours avant votre arrivée, vous recevez deux e-mails : un de Master Lock avec un mot de passe temporaire, et un de notre part avec les étapes à suivre.\n"
                . "Vous n'avez rien à faire pour l'instant.\n\nUne question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'mail_klaar_onderwerp' => 'Seafox : votre clé numérique est prête',
            'mail_klaar' => fn($d) => "Bonjour {$d['voornaam']},\n\nVotre clé numérique pour {$d['apt']} est prête.\n\n"
                . "Valable du {$d['start']}\nau {$d['einde']}.\n\n"
                . "Comment faire :\n"
                . "1. Vous recevez un e-mail de Master Lock avec un mot de passe temporaire. Vérifiez aussi vos courriers indésirables. Si vous avez déjà un compte d'un séjour précédent, utilisez votre propre mot de passe.\n"
                . "2. Installez l'application « Master Lock Vault Enterprise » (pas « Vault Home »).\n"
                . "3. Connectez-vous avec l'organisation : {$d['org']}, l'e-mail : {$d['email']} et le mot de passe temporaire. Vous choisissez ensuite votre propre mot de passe.\n"
                . "4. Activez le Bluetooth et la localisation sur votre téléphone et assurez-vous d'avoir une connexion internet mobile.\n"
                . "5. Placez-vous près de la boîte à clés, ouvrez l'application et touchez la boîte pour l'ouvrir.\n\n"
                . "À votre départ, remettez la clé dans la boîte et refermez-la.\n\n"
                . "Un souci ? Répondez à cet e-mail et nous vous aidons tout de suite.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
        ],
        'en' => [
            'p_titel' => 'Your digital key',
            'p_intro' => 'You open the key box of your apartment with your smartphone. Fill in your details and we will set up your access for the length of your stay.',
            'p_code' => 'Airbnb confirmation code',
            'p_code_hulp' => 'It starts with HM and is in your Airbnb booking confirmation.',
            'p_tel4' => 'Last 4 digits of your phone number',
            'p_tel4_hulp' => 'The number of your Airbnb account.',
            'p_voornaam' => 'First name',
            'p_achternaam' => 'Last name',
            'p_email' => 'Email address',
            'p_email_hulp' => 'Master Lock sends your invitation with a temporary password to this address.',
            'p_knop' => 'Request access',
            'p_fout_onbekend' => 'We cannot find a booking with this code and these digits. Please check them, or email us.',
            'p_fout_velden' => 'Please fill in all fields, with a valid email address.',
            'p_fout_teveel' => 'Too many attempts. Please try again in an hour, or email us.',
            'p_ontvangen' => 'Thank you, we have received your details.',
            'p_al_klaar' => 'Access for this booking has already been set up. Look for the invitation from Master Lock in your mailbox. To use a different email address, please email us.',
            'p_gesloten' => 'We cannot change anything here for this booking any more. Email us and we will help you.',
            'p_hoe' => 'How it works',
            'p_stappen' => fn($d) => [
                "At the earliest {$d['dagen']} days before you arrive, you get an email from Master Lock with a temporary password.",
                'Install the app "Master Lock Vault Enterprise" (not "Vault Home").',
                "Sign in with the organisation {$d['org']}, your email address and the temporary password.",
                'Turn on Bluetooth and location, stand next to the key box and open it in the app.',
            ],
            'p_contact' => 'Questions?',
            'mail_ontvangen_onderwerp' => 'Seafox: your digital key has been requested',
            'mail_ontvangen' => fn($d) => "Dear {$d['voornaam']},\n\nWe have received your details. You open the key box of {$d['apt']} with your smartphone.\n\n"
                . "Your access runs from {$d['start']}\nuntil {$d['einde']}.\n\n"
                . "At the earliest {$d['dagen']} days before you arrive, you get two emails: one from Master Lock with a temporary password, and one from us with the steps to follow.\n"
                . "There is nothing you need to do right now.\n\nAny questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'mail_klaar_onderwerp' => 'Seafox: your digital key is ready',
            'mail_klaar' => fn($d) => "Dear {$d['voornaam']},\n\nYour digital key for {$d['apt']} is ready.\n\n"
                . "Valid from {$d['start']}\nuntil {$d['einde']}.\n\n"
                . "How it works:\n"
                . "1. You get an email from Master Lock with a temporary password. Check your junk mail too. If you already have an account from an earlier stay, use your own password.\n"
                . "2. Install the app \"Master Lock Vault Enterprise\" (not \"Vault Home\").\n"
                . "3. Sign in with organisation: {$d['org']}, email: {$d['email']} and the temporary password. You then choose a new password of your own.\n"
                . "4. Turn on Bluetooth and location on your phone and make sure you have mobile internet.\n"
                . "5. Stand next to the key box, open the app and tap the key box to open it.\n\n"
                . "When you leave, put the key back in the box and push it shut.\n\n"
                . "Not working? Reply to this email and we will help you right away.\n\nSee you soon in Blankenberge,\nSeafox\n",
        ],
        'de' => [
            'p_titel' => 'Ihr digitaler Schlüssel',
            'p_intro' => 'Sie öffnen den Schlüsseltresor Ihres Apartments mit Ihrem Smartphone. Tragen Sie Ihre Daten ein, dann richten wir Ihren Zugang für die Dauer Ihres Aufenthalts ein.',
            'p_code' => 'Bestätigungscode von Airbnb',
            'p_code_hulp' => 'Er beginnt mit HM und steht in Ihrer Buchungsbestätigung von Airbnb.',
            'p_tel4' => 'Die letzten 4 Ziffern Ihrer Telefonnummer',
            'p_tel4_hulp' => 'Die Nummer Ihres Airbnb-Kontos.',
            'p_voornaam' => 'Vorname',
            'p_achternaam' => 'Nachname',
            'p_email' => 'E-Mail-Adresse',
            'p_email_hulp' => 'An diese Adresse schickt Master Lock Ihre Einladung mit einem vorläufigen Passwort.',
            'p_knop' => 'Zugang anfragen',
            'p_fout_onbekend' => 'Wir finden keine Buchung mit diesem Code und diesen Ziffern. Bitte prüfen Sie sie oder schreiben Sie uns.',
            'p_fout_velden' => 'Bitte füllen Sie alle Felder aus, mit einer gültigen E-Mail-Adresse.',
            'p_fout_teveel' => 'Zu viele Versuche. Bitte versuchen Sie es in einer Stunde erneut oder schreiben Sie uns.',
            'p_ontvangen' => 'Vielen Dank, wir haben Ihre Daten erhalten.',
            'p_al_klaar' => 'Der Zugang für diese Buchung ist bereits eingerichtet. Suchen Sie die Einladung von Master Lock in Ihrem Postfach. Möchten Sie eine andere E-Mail-Adresse verwenden, schreiben Sie uns bitte.',
            'p_gesloten' => 'Für diese Buchung können wir hier nichts mehr ändern. Schreiben Sie uns, dann helfen wir Ihnen weiter.',
            'p_hoe' => 'So funktioniert es',
            'p_stappen' => fn($d) => [
                "Frühestens {$d['dagen']} Tage vor Ihrer Anreise erhalten Sie eine E-Mail von Master Lock mit einem vorläufigen Passwort.",
                'Installieren Sie die App „Master Lock Vault Enterprise“ (nicht „Vault Home“).',
                "Melden Sie sich mit der Organisation {$d['org']}, Ihrer E-Mail-Adresse und dem vorläufigen Passwort an.",
                'Schalten Sie Bluetooth und Standort ein, stellen Sie sich neben den Schlüsseltresor und öffnen Sie ihn in der App.',
            ],
            'p_contact' => 'Fragen?',
            'mail_ontvangen_onderwerp' => 'Seafox: Ihr digitaler Schlüssel ist angefragt',
            'mail_ontvangen' => fn($d) => "Guten Tag {$d['voornaam']},\n\nwir haben Ihre Daten erhalten. Sie öffnen den Schlüsseltresor von {$d['apt']} mit Ihrem Smartphone.\n\n"
                . "Ihr Zugang gilt von {$d['start']}\nbis {$d['einde']}.\n\n"
                . "Frühestens {$d['dagen']} Tage vor Ihrer Anreise erhalten Sie zwei E-Mails: eine von Master Lock mit einem vorläufigen Passwort und eine von uns mit den einzelnen Schritten.\n"
                . "Sie müssen jetzt noch nichts tun.\n\nFragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'mail_klaar_onderwerp' => 'Seafox: Ihr digitaler Schlüssel ist bereit',
            'mail_klaar' => fn($d) => "Guten Tag {$d['voornaam']},\n\nIhr digitaler Schlüssel für {$d['apt']} ist bereit.\n\n"
                . "Gültig von {$d['start']}\nbis {$d['einde']}.\n\n"
                . "So funktioniert es:\n"
                . "1. Sie erhalten eine E-Mail von Master Lock mit einem vorläufigen Passwort. Sehen Sie auch im Spam-Ordner nach. Haben Sie bereits ein Konto von einem früheren Aufenthalt, verwenden Sie Ihr eigenes Passwort.\n"
                . "2. Installieren Sie die App „Master Lock Vault Enterprise“ (nicht „Vault Home“).\n"
                . "3. Melden Sie sich an mit Organisation: {$d['org']}, E-Mail: {$d['email']} und dem vorläufigen Passwort. Danach wählen Sie ein eigenes Passwort.\n"
                . "4. Schalten Sie Bluetooth und Standort auf Ihrem Telefon ein und sorgen Sie für mobiles Internet.\n"
                . "5. Stellen Sie sich neben den Schlüsseltresor, öffnen Sie die App und tippen Sie auf den Tresor, um ihn zu öffnen.\n\n"
                . "Legen Sie den Schlüssel bei der Abreise zurück in den Tresor und drücken Sie ihn zu.\n\n"
                . "Klappt es nicht? Antworten Sie auf diese E-Mail, wir helfen Ihnen sofort.\n\nBis bald in Blankenberge,\nSeafox\n",
        ],
    ];
}
