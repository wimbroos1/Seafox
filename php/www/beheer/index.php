<?php
// Beheer voor Wim: aanvragen bevestigen, eigen boekingen toevoegen of schrappen, Airbnb-synchronisatie.
// Beveiligd met het wachtwoord uit de GitHub-secret SEAFOX_BEHEER_WACHTWOORD.
declare(strict_types=1);
require dirname(__DIR__) . '/api/_start.php';
require SEAFOX_PRIVE . '/pagina.php';

$https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https' || ($_SERVER['SERVER_PORT'] ?? '') === '443';
session_name('seafox_beheer');
session_set_cookie_params(['lifetime' => 0, 'path' => '/beheer/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

$hash = (string) cfg('beheer_wachtwoord_hash');
if ($hash === '') {
    pagina('Beheer', '<h1>Beheer</h1><p class="fout">Er is nog geen wachtwoord ingesteld. Zet de GitHub-secret SEAFOX_BEHEER_WACHTWOORD en zet de website opnieuw online.</p>');
}

// ---------- aanmelden ----------
if (empty($_SESSION['ok'])) {
    $fout = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['wachtwoord'])) {
        $f = json_decode(instelling('login_fouten', '{}'), true) ?: [];
        if (($f['n'] ?? 0) >= 10 && ($f['t'] ?? 0) > time() - 900) {
            $fout = 'Te veel foute pogingen. Probeer het over een kwartier opnieuw.';
        } elseif (password_verify((string) $_POST['wachtwoord'], $hash)) {
            session_regenerate_id(true);
            $_SESSION['ok'] = true;
            $_SESSION['csrf'] = bin2hex(random_bytes(16));
            zet_instelling('login_fouten', '{}');
            header('Location: ./');
            exit;
        } else {
            sleep(1);
            $n = (($f['t'] ?? 0) > time() - 900) ? ($f['n'] ?? 0) + 1 : 1;
            zet_instelling('login_fouten', json_encode(['n' => $n, 't' => time()]));
            $fout = 'Dat wachtwoord klopt niet.';
        }
    }
    pagina('Aanmelden', '<h1>Seafox beheer</h1><form method="post" class="kaart"><label>Wachtwoord<br><input type="password" name="wachtwoord" autocomplete="current-password" autofocus required></label><button>Aanmelden</button>'
        . ($fout ? '<p class="fout">' . h($fout) . '</p>' : '') . '</form>');
}

// ---------- acties ----------
$melding = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf'] ?? '', (string) ($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        pagina('Fout', '<p class="fout">Deze pagina was verlopen. <a href="./">Opnieuw laden</a>.</p>');
    }
    $actie = (string) ($_POST['actie'] ?? '');
    $apts = appartementen();
    switch ($actie) {
        case 'afmelden':
            $_SESSION = [];
            session_destroy();
            header('Location: ./');
            exit;
        case 'auto':
            zet_instelling('auto_bevestigen', ($_POST['waarde'] ?? '') === 'ja' ? 'ja' : 'nee');
            $melding = '<p class="ok">Opgeslagen.</p>';
            break;
        case 'bevestig':
        case 'weiger':
            $a = aanvraag((int) ($_POST['id'] ?? 0));
            if ($a && $actie === 'bevestig') {
                $melding = bevestig($a) ? '<p class="ok">Bevestigd. De gast krijgt een mail.</p>' : '<p class="fout">Niet bevestigd: deze periode is intussen bezet.</p>';
            } elseif ($a) {
                weiger($a);
                $melding = '<p class="ok">Geweigerd. De gast krijgt een mail.</p>';
            }
            break;
        case 'schrap':
            $st = db()->prepare('SELECT * FROM boekingen WHERE id = ?');
            $st->execute([(int) ($_POST['id'] ?? 0)]);
            if ($b = $st->fetch()) {
                db()->prepare('DELETE FROM boekingen WHERE id = ?')->execute([$b['id']]);
                if ($b['aanvraag_id']) {
                    db()->prepare("UPDATE aanvragen SET status = 'geannuleerd', behandeld = ? WHERE id = ?")->execute([nu(), $b['aanvraag_id']]);
                }
                $melding = '<p class="ok">Geschrapt. De nachten zijn weer vrij op de site, en ten laatste na een paar uur ook op Airbnb. De gast krijgt hierover geen automatische mail.</p>';
            }
            break;
        case 'toevoegen':
            $apt = (string) ($_POST['apt'] ?? '');
            $arr = (string) ($_POST['arr'] ?? '');
            $dep = (string) ($_POST['dep'] ?? '');
            $notitie = mb_substr(trim((string) ($_POST['notitie'] ?? '')), 0, 200);
            if (!isset($apts[$apt]) || !is_iso($arr) || !is_iso($dep) || $dep <= $arr) {
                $melding = '<p class="fout">Kies een appartement en een geldige aankomst- en vertrekdag.</p>';
            } elseif (!is_vrij($apt, $arr, $dep)) {
                $melding = '<p class="fout">Niet toegevoegd: in die periode is al een nacht bezet.</p>';
            } else {
                db()->prepare('INSERT INTO boekingen (appartement, aankomst, vertrek, bron, aanvraag_id, notitie, aangemaakt) VALUES (?, ?, ?, ?, NULL, ?, ?)')
                    ->execute([$apt, $arr, $dep, 'manueel', $notitie, nu()]);
                $melding = '<p class="ok">Toegevoegd. De nachten zijn meteen bezet op de site, en ten laatste na een paar uur ook op Airbnb.</p>';
            }
            break;
        case 'sync':
            $v = synchroniseer();
            $melding = '<p class="ok">Gesynchroniseerd.</p><ul>' . implode('', array_map(fn($k, $x) => '<li>' . h((string) $k) . ': ' . h((string) $x) . '</li>', array_keys($v), $v)) . '</ul>';
            break;
    }
}

// ---------- overzicht ----------
$csrf = '<input type="hidden" name="csrf" value="' . h($_SESSION['csrf']) . '">';
$knop = fn(string $actie, string $tekst, int $id = 0, string $cls = '') =>
    '<form method="post" class="inline">' . $csrf . '<input type="hidden" name="actie" value="' . $actie . '"><input type="hidden" name="id" value="' . $id . '"><button class="' . $cls . '">' . h($tekst) . '</button></form>';
$apts = appartementen();
$aptNaam = fn($id) => h($apts[$id]['name'] ?? $id);

$nieuw = db()->query("SELECT * FROM aanvragen WHERE status = 'nieuw' ORDER BY aankomst")->fetchAll();
$html = '<h1>Seafox beheer</h1><p class="dim">Aangemeld. ' . $knop('afmelden', 'Afmelden', 0, 'stil') . '</p>' . $melding;

$html .= '<h2>Nieuwe aanvragen</h2>';
if (!$nieuw) {
    $html .= '<p class="dim">Geen aanvragen die op jouw antwoord wachten.</p>';
}
foreach ($nieuw as $a) {
    $vrij = is_vrij($a['appartement'], $a['aankomst'], $a['vertrek']);
    $html .= aanvraag_html($a) . ($vrij ? '' : '<p class="fout">Deze periode is intussen bezet.</p>')
        . $knop('bevestig', 'Bevestigen', (int) $a['id']) . $knop('weiger', 'Weigeren', (int) $a['id'], 'neen');
}

$auto = instelling('auto_bevestigen') === 'ja';
$html .= '<h2>Automatisch bevestigen</h2><div class="kaart"><p>' . ($auto
        ? '<b class="ok">Aan.</b> Een aanvraag voor een vrije periode wordt meteen een boeking. De gast krijgt meteen de bevestiging en jij een mail.'
        : '<b>Uit.</b> Elke aanvraag wacht tot jij ze bevestigt (in de mail of hier).')
    . '</p><form method="post">' . $csrf . '<input type="hidden" name="actie" value="auto"><input type="hidden" name="waarde" value="' . ($auto ? 'nee' : 'ja') . '"><button class="stil">' . ($auto ? 'Zet uit' : 'Zet aan') . '</button></form></div>';

$html .= '<h2>Eigen boekingen</h2><p class="dim">Deze nachten staan in de agenda die Airbnb leest (zie onderaan). Boekingen via Airbnb staan hier niet: die beheer je in Airbnb.</p>';
$boekingen = db()->prepare('SELECT * FROM boekingen WHERE vertrek >= ? ORDER BY aankomst');
$boekingen->execute([vandaag()]);
$rijen = '';
foreach ($boekingen as $b) {
    $bron = ['aanvraag' => 'via de site', 'manueel' => 'zelf toegevoegd', 'import' => 'van de vorige site'][$b['bron']] ?? $b['bron'];
    $rijen .= '<tr><td>' . $aptNaam($b['appartement']) . '</td><td>' . h(datum_nl($b['aankomst'])) . '</td><td>' . h(datum_nl($b['vertrek'])) . '</td><td>' . h($b['notitie']) . ' <span class="dim">(' . h($bron) . ')</span></td><td>'
        . $knop('schrap', 'Schrappen', (int) $b['id'], 'neen') . '</td></tr>';
}
$html .= $rijen ? "<table><tr><th>Appartement</th><th>Aankomst</th><th>Vertrek</th><th>Notitie</th><th></th></tr>$rijen</table>" : '<p class="dim">Geen komende eigen boekingen.</p>';

$opties = implode('', array_map(fn($id) => '<option value="' . h((string) $id) . '">' . $aptNaam($id) . '</option>', apt_ids()));
$html .= '<h2>Nachten blokkeren</h2><form method="post" class="kaart">' . $csrf . '<input type="hidden" name="actie" value="toevoegen">'
    . 'Voor een boeking die je via telefoon of mail kreeg, of om zelf te blokkeren.<br>'
    . '<select name="apt">' . $opties . '</select><label>Aankomst <input type="date" name="arr" required></label><label>Vertrek <input type="date" name="dep" required></label><br>'
    . '<input name="notitie" placeholder="Notitie (bv. naam gast)" maxlength="200" size="34"><button>Toevoegen</button></form>';

$verslag = json_decode(instelling('sync_verslag', '{}'), true) ?: [];
$laatste = instelling('laatste_sync');
$html .= '<h2>Agenda van Airbnb</h2><div class="kaart"><p>Laatst gelukt: ' . ($laatste ? h(date('d-m-Y H:i', strtotime($laatste))) : '<span class="fout">nog nooit</span>') . '</p><ul>'
    . implode('', array_map(fn($k, $v) => '<li>' . $aptNaam((string) $k) . ': <span class="' . (str_starts_with((string) $v, 'MISLUKT') ? 'fout' : 'dim') . '">' . h((string) $v) . '</span></li>', array_keys($verslag), $verslag))
    . '</ul><form method="post">' . $csrf . '<input type="hidden" name="actie" value="sync"><button class="stil">Nu synchroniseren</button></form>'
    . '<p class="dim">Links voor Airbnb (Agenda, Beschikbaarheid, Agenda\'s koppelen):<br>'
    . implode('<br>', array_map(fn($id) => $aptNaam($id) . ': ' . h(basis_url() . "/ical/$id.ics"), apt_ids())) . '</p></div>';

$recent = db()->query("SELECT * FROM aanvragen WHERE status <> 'nieuw' ORDER BY id DESC LIMIT 15")->fetchAll();
if ($recent) {
    $html .= '<h2>Laatst behandelde aanvragen</h2><table><tr><th>Appartement</th><th>Periode</th><th>Gast</th><th>Status</th></tr>';
    foreach ($recent as $a) {
        $html .= '<tr><td>' . $aptNaam($a['appartement']) . '</td><td>' . h($a['aankomst']) . ' tot ' . h($a['vertrek']) . '</td><td>' . h($a['naam']) . '</td><td>' . h($a['status']) . '</td></tr>';
    }
    $html .= '</table>';
}
pagina('Overzicht', $html);
