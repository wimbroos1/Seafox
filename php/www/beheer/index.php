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
verloop_offertes();
$melding = '';
$apts = appartementen();
$dossierId = (int) ($_GET['dossier'] ?? 0);
$scherm = (string) ($_GET['p'] ?? '');
$invoer = null; // de bedragen uit het formulier van een prijsvoorstel, om na "Berekenen" te tonen

$ok = fn(string $t) => '<p class="ok">' . h($t) . '</p>';
$fout = fn(string $t) => '<p class="fout">' . h($t) . '</p>';
$post = fn(string $k) => trim((string) ($_POST[$k] ?? ''));

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf'] ?? '', (string) ($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        pagina('Fout', '<p class="fout">Deze pagina was verlopen. <a href="./">Opnieuw laden</a>.</p>');
    }
    $actie = (string) ($_POST['actie'] ?? '');
    $a = isset($_POST['id']) ? aanvraag((int) $_POST['id']) : null;
    switch ($actie) {
        case 'afmelden':
            $_SESSION = [];
            session_destroy();
            header('Location: ./');
            exit;
        case 'auto':
            $b = betaal_instellingen();
            $b['auto_offerte'] = $post('waarde') === 'ja' ? 'ja' : 'nee';
            zet_instelling('betaling', json_encode($b));
            $melding = $ok('Opgeslagen.');
            break;
        case 'bevestig':
            if ($a) {
                haal_optie_weg((int) $a['id']);
                if ($a['status'] === 'offerte') {
                    db()->prepare("UPDATE aanvragen SET status = 'nieuw' WHERE id = ?")->execute([$a['id']]);
                    $a = aanvraag((int) $a['id']);
                }
                $melding = bevestig($a) ? $ok('Bevestigd zonder prijs. De gast krijgt een mail; over de betaling spreek je zelf iets af.') : $fout('Niet bevestigd: deze periode is intussen bezet.');
            }
            break;
        case 'weiger':
            if ($a && $a['status'] === 'offerte') {
                trek_offerte_in($a);
                $melding = $ok('Prijsvoorstel ingetrokken. De nachten zijn weer vrij en de gast krijgt een vriendelijke mail.');
            } elseif ($a) {
                weiger($a);
                $melding = $ok('Geweigerd. De gast krijgt een mail.');
            }
            break;
        case 'airbnb':
        case 'regels':
        case 'bereken':
        case 'offerte':
            if (!$a) {
                break;
            }
            $airbnb = lees_euro($post('airbnb'));
            if ($actie === 'airbnb' || $actie === 'regels') {
                // Nieuwe berekening: met de Airbnb-nachtprijs min de korting, of met de eigen prijsregels.
                $invoer = bereken_prijs($a, $actie === 'airbnb' ? $airbnb : null)['lijnen'];
                $invoer['_airbnb'] = $actie === 'airbnb' ? $airbnb : null;
                break;
            }
            if ($actie === 'bereken') {
                // Alleen het totaal herrekenen met de bedragen die Wim intikte.
                $invoer = [];
                foreach (LIJN_SOORTEN as $k) {
                    $v = lees_euro($post("l_$k")) ?? 0;
                    $invoer[$k] = $k === 'korting' ? -abs($v) : $v;
                }
                $invoer['_airbnb'] = $airbnb;
                break;
            }
            $lijnen = [];
            foreach (LIJN_SOORTEN as $k) {
                $lijnen[$k] = lees_euro($post("l_$k")) ?? 0;
            }
            $f = stuur_offerte($a, $lijnen);
            if ($f === null) {
                $melding = $ok('Prijsvoorstel verstuurd. De nachten zijn vastgehouden tot ' . datum_nl(substr((string) aanvraag((int) $a['id'])['geldig_tot'], 0, 10)) . '.');
            } else {
                $melding = $fout('Niet verstuurd: ' . $f);
                $invoer = $lijnen;
            }
            break;
        case 'betaald':
            if ($a && in_array($post('veld'), ['voorschot_ontvangen', 'saldo_ontvangen'], true)) {
                $veld = $post('veld');
                db()->prepare("UPDATE aanvragen SET $veld = ? WHERE id = ?")->execute([$post('waarde') === 'ja' ? nu() : null, $a['id']]);
                $melding = $ok('Opgeslagen.');
            }
            break;
        case 'onfact':
            if ($a && empty($a['factuur'])) {
                try {
                    $melding = $ok('Factuur ' . maak_onfact_factuur($a) . ' staat in OnFact. Kijk ze daar na en verstuur ze naar de klant.');
                } catch (Throwable $e) {
                    $melding = $fout('Niet gelukt: ' . $e->getMessage());
                }
            }
            break;
        case 'factuur':
            if ($a) {
                db()->prepare('UPDATE aanvragen SET factuur = ? WHERE id = ?')->execute([mb_substr($post('factuur'), 0, 100) ?: null, $a['id']]);
                $melding = $ok('Opgeslagen.');
            }
            break;
        case 'schrap':
            $st = db()->prepare('SELECT * FROM boekingen WHERE id = ?');
            $st->execute([(int) ($_POST['boeking'] ?? 0)]);
            if ($b = $st->fetch()) {
                db()->prepare('DELETE FROM boekingen WHERE id = ?')->execute([$b['id']]);
                if ($b['aanvraag_id']) {
                    db()->prepare("UPDATE aanvragen SET status = 'geannuleerd', behandeld = ? WHERE id = ?")->execute([nu(), $b['aanvraag_id']]);
                    toegang_geschrapt((int) $b['aanvraag_id']);
                }
                $melding = $ok('Geschrapt. De nachten zijn weer vrij op de site, en ten laatste na een paar uur ook op Airbnb. De gast krijgt hierover geen automatische mail.');
            }
            break;
        case 'toevoegen':
            $apt = $post('apt');
            $arr = $post('arr');
            $dep = $post('dep');
            $notitie = mb_substr($post('notitie'), 0, 200);
            if (!isset($apts[$apt]) || !is_iso($arr) || !is_iso($dep) || $dep <= $arr) {
                $melding = $fout('Kies een appartement en een geldige aankomst- en vertrekdag.');
            } elseif (!is_vrij($apt, $arr, $dep)) {
                $melding = $fout('Niet toegevoegd: in die periode is al een nacht bezet.');
            } else {
                db()->prepare('INSERT INTO boekingen (appartement, aankomst, vertrek, bron, aanvraag_id, notitie, aangemaakt) VALUES (?, ?, ?, ?, NULL, ?, ?)')
                    ->execute([$apt, $arr, $dep, 'manueel', $notitie, nu()]);
                $melding = $ok('Toegevoegd. De nachten zijn meteen bezet op de site, en ten laatste na een paar uur ook op Airbnb.');
            }
            break;
        case 'sync':
            $v = synchroniseer();
            $melding = $ok('Gesynchroniseerd.') . '<ul>' . implode('', array_map(fn($k, $x) => '<li>' . h((string) $k) . ': ' . h((string) $x) . '</li>', array_keys($v), $v)) . '</ul>';
            break;
        case 'instellingen':
            $b = betaal_instellingen();
            $iban = strtoupper(preg_replace('/\s+/', '', $post('iban')));
            $getal = fn(string $k, int $min, int $max) => max($min, min($max, (int) $post($k)));
            if ($iban !== '' && !iban_ok($iban)) {
                $melding = $fout('Dat rekeningnummer klopt niet. Kijk het nog eens na (bijvoorbeeld BE68 5390 0754 7034).');
                break;
            }
            $b = array_merge($b, [
                'houder' => mb_substr($post('houder'), 0, 120), 'iban' => $iban, 'bic' => strtoupper(mb_substr($post('bic'), 0, 11)),
                'voorschot_pct' => $getal('voorschot_pct', 0, 100), 'voorschot_dagen' => $getal('voorschot_dagen', 1, 30),
                'saldo_dagen' => $getal('saldo_dagen', 0, 60), 'geldig_dagen' => $getal('geldig_dagen', 1, 14),
                'airbnb_korting' => $getal('airbnb_korting', 0, 90),
                'factuur_btw' => in_array($post('factuur_btw'), ['vrij', '6', '21'], true) ? $post('factuur_btw') : '',
            ]);
            zet_instelling('betaling', json_encode($b));
            $melding = $ok('Instellingen opgeslagen.');
            break;
        case 'prijzen':
            $p = prijs_instellingen();
            foreach (apt_ids() as $id) {
                foreach (['week', 'weekend', 'schoonmaak'] as $k) {
                    $p['apts'][$id][$k] = max(0, lees_euro($post("{$k}_$id")) ?? 0);
                }
            }
            $p['hond'] = max(0, lees_euro($post('hond')) ?? 0);
            $p['taks'] = max(0, lees_euro($post('taks')) ?? 0);
            // Een nieuw seizoen (periode met eigen nachtprijzen).
            if (is_iso($post('s_van')) && is_iso($post('s_tot')) && $post('s_tot') >= $post('s_van')) {
                $s = ['naam' => mb_substr($post('s_naam') ?: 'Seizoen', 0, 60), 'van' => $post('s_van'), 'tot' => $post('s_tot'), 'prijzen' => []];
                foreach (apt_ids() as $id) {
                    $s['prijzen'][$id] = max(0, lees_euro($post("s_$id")) ?? 0);
                }
                $p['seizoenen'][] = $s;
                usort($p['seizoenen'], fn($x, $y) => strcmp($x['van'], $y['van']));
            }
            zet_instelling('prijzen', json_encode($p));
            $melding = $ok('Prijzen opgeslagen.');
            break;
        case 'seizoen_weg':
            $p = prijs_instellingen();
            array_splice($p['seizoenen'], (int) $post('nr'), 1);
            zet_instelling('prijzen', json_encode($p));
            $melding = $ok('Periode verwijderd.');
            break;
        case 'sleutel_instellingen':
            $s = sleutel_instellingen();
            $s['actief'] = $post('actief') === 'ja' ? 'ja' : 'nee';
            $s['goedkeuring'] = $post('goedkeuring') === 'nee' ? 'nee' : 'ja';
            $s['start_uur'] = geldig_uur($post('start_uur'), '15:00');
            $s['einde_uur'] = geldig_uur($post('einde_uur'), '11:30');
            $s['dagen_vooraf'] = max(1, min(7, (int) $post('dagen_vooraf')));
            $s['org'] = mb_substr($post('org'), 0, 60) ?: 'Seafox';
            foreach (apt_ids() as $id) {
                $s['sloten'][$id] = mb_substr($post("slot_$id"), 0, 80);
            }
            zet_instelling('sleutel', json_encode($s));
            $melding = $ok('Instellingen van de sleutels opgeslagen.');
            break;
        case 'sleutel_goed':
        case 'sleutel_weiger':
        case 'sleutel_opnieuw':
        case 'sleutel_gedaan':
            $t = toegang((int) ($_POST['id'] ?? 0));
            if (!$t) {
                break;
            }
            if ($actie === 'sleutel_goed') {
                $melding = keur_toegang_goed($t) ? $ok('Goedgekeurd. De robot neemt het over.') : $fout('Deze aanvraag kan niet meer goedgekeurd worden.');
            } elseif ($actie === 'sleutel_weiger') {
                weiger_toegang($t);
                $melding = $ok('Geweigerd. De gast krijgt geen automatische mail.');
            } elseif ($actie === 'sleutel_opnieuw' && $t['status'] === 'mislukt') {
                db()->prepare("UPDATE toegang SET status = 'klaar', pogingen = 0, fout = NULL, behandeld = ? WHERE id = ?")->execute([nu(), $t['id']]);
                $melding = $ok('De robot probeert het opnieuw.');
            } elseif ($actie === 'sleutel_gedaan' && in_array($t['status'], ['wacht', 'klaar', 'mislukt'], true)) {
                toegang_gedaan($t);
                $melding = $ok('Aangeduid als gedaan. De gast krijgt de mail met de uitleg.');
            }
            break;
        case 'sleutel_toevoegen':
            $apt = $post('apt');
            $arr = $post('arr');
            $dep = $post('dep');
            if (!isset($apts[$apt]) || !is_iso($arr) || !is_iso($dep) || $dep <= $arr || $post('voornaam') === '' || !filter_var($post('email'), FILTER_VALIDATE_EMAIL)) {
                $melding = $fout('Kies een appartement, geldige data, een voornaam en een geldig e-mailadres.');
            } else {
                $t = maak_toegang([
                    'appartement' => $apt, 'aankomst' => $arr, 'vertrek' => $dep, 'bron' => 'manueel', 'referentie' => 'M' . time(),
                    'voornaam' => $post('voornaam'), 'achternaam' => $post('achternaam') ?: '-', 'email' => $post('email'), 'taal' => $post('taal'),
                ]);
                keur_toegang_goed($t); // Wim voegt zelf toe: dat is meteen zijn goedkeuring
                $melding = $ok('Toegevoegd en goedgekeurd. De robot neemt het over zodra de aankomst dichtbij genoeg is.');
            }
            break;
    }
}

// ---------- opbouw ----------
$csrf = '<input type="hidden" name="csrf" value="' . h($_SESSION['csrf']) . '">';
$knop = fn(string $actie, string $tekst, int $id = 0, string $cls = '', array $extra = []) =>
    '<form method="post" class="inline">' . $csrf . '<input type="hidden" name="actie" value="' . $actie . '"><input type="hidden" name="id" value="' . $id . '">'
    . implode('', array_map(fn($k, $v) => '<input type="hidden" name="' . h($k) . '" value="' . h((string) $v) . '">', array_keys($extra), $extra))
    . '<button class="' . $cls . '">' . h($tekst) . '</button></form>';
$aptNaam = fn($id) => h($apts[$id]['name'] ?? $id);
$periode = fn(array $a) => h(datum_nl($a['aankomst'])) . ' tot ' . h(datum_nl($a['vertrek'])) . ' (' . nachten($a['aankomst'], $a['vertrek']) . ' n.)';
$kort = fn(?string $iso) => $iso ? h(date('d-m-Y', strtotime(substr($iso, 0, 10)))) : '';
$nav = '<nav class="tabs"><a href="./">Overzicht</a><a href="./?p=prijzen">Prijzen</a><a href="./?p=sleutels">Sleutels</a><a href="./?p=instellingen">Instellingen</a> '
    . $knop('afmelden', 'Afmelden', 0, 'stil') . '</nav>';
$html = '<h1>Seafox beheer</h1>' . $nav . $melding;

// ---------- één dossier: prijs voorstellen, betaling, factuur ----------
if ($dossierId && ($a = aanvraag($dossierId))) {
    $html .= '<p><a href="./">← Overzicht</a></p><h2>' . $aptNaam($a['appartement']) . ' · ' . h($a['naam']) . '</h2>'
        . '<p><span class="label">' . h(status_nl($a['status'])) . '</span>'
        . ($a['status'] === 'offerte' ? ' <span class="dim">geldig tot ' . h(date('d-m-Y H:i', strtotime((string) $a['geldig_tot']))) . '</span>' : '') . '</p>'
        . aanvraag_html($a);

    if (in_array($a['status'], ['nieuw', 'offerte'], true)) {
        $vrij = is_vrij($a['appartement'], $a['aankomst'], $a['vertrek']) || $a['status'] === 'offerte';
        $b = betaal_instellingen();
        $berekend = bereken_prijs($a);
        $l = $invoer ?? ($a['status'] === 'offerte' ? lijnen_van($a) : $berekend['lijnen']);
        $airbnb = $invoer['_airbnb'] ?? null;
        unset($l['_airbnb']);
        $labels = ['verblijf' => 'Verblijf (' . nachten($a['aankomst'], $a['vertrek']) . ' nachten)', 'schoonmaak' => 'Eindschoonmaak', 'hond' => 'Hond', 'taks' => 'Toeristenbelasting', 'korting' => 'Korting'];
        $rijen = '';
        foreach (LIJN_SOORTEN as $k) {
            $rijen .= '<tr><td>' . h($labels[$k]) . '</td><td>€ <input class="bedrag" name="l_' . $k . '" value="' . h(euro_veld(abs((int) ($l[$k] ?? 0)))) . '" inputmode="decimal"></td></tr>';
        }
        $tot = totaal(array_map('intval', array_intersect_key($l, array_flip(LIJN_SOORTEN))));
        $html .= '<h2>' . ($a['status'] === 'offerte' ? 'Prijsvoorstel aanpassen en opnieuw sturen' : 'Prijs voorstellen') . '</h2>'
            . ($vrij ? '' : $fout('Let op: deze periode is intussen bezet.'))
            . ($berekend['onvolledig'] && !$invoer ? '<p class="dim">Je prijsregels kennen niet elke nacht van deze periode. Vul het verblijf zelf in, of stel je <a href="./?p=prijzen">prijzen</a> in.</p>' : '')
            . '<form method="post" class="kaart">' . $csrf . '<input type="hidden" name="id" value="' . (int) $a['id'] . '">'
            . '<p class="rij"><label>Nachtprijs op Airbnb voor deze data (gemiddeld) € <input class="bedrag" name="airbnb" value="' . ($airbnb ? h(euro_veld($airbnb)) : '') . '" inputmode="decimal"></label>'
            . '<button class="stil" name="actie" value="airbnb">Bereken ' . (int) $b['airbnb_korting'] . '% lager</button></p>'
            . '<p class="dim">Kijk in de Airbnb-app bij Agenda welke prijs Airbnb voor deze nachten vraagt. Laat leeg om je eigen prijsregels te gebruiken.</p>'
            . '<table class="prijs">' . $rijen . '<tr class="tot"><td>Totaal</td><td>' . h(euro($tot)) . '</td></tr></table>'
            . '<p class="dim">Pas gerust een bedrag aan en klik op Totaal herrekenen. Korting wordt van het totaal afgetrokken.</p>'
            . '<button class="stil" name="actie" value="bereken">Totaal herrekenen</button><button class="stil" name="actie" value="regels">Terug naar mijn prijsregels</button><br>'
            . '<button name="actie" value="offerte">' . ($a['status'] === 'offerte' ? 'Nieuw voorstel versturen' : 'Prijsvoorstel versturen') . '</button>'
            . '<p class="dim">De gast krijgt een mail in zijn taal met de prijs en een link om te aanvaarden. De nachten blijven ' . (int) $b['geldig_dagen'] . ' dagen vastgehouden.'
            . (is_bedrijf($a) ? ' Zakelijke klant: na het aanvaarden maak je de factuur.' : ' Na het aanvaarden krijgt de gast je rekeningnummer en de betaaldata.') . '</p></form>'
            . $knop('weiger', $a['status'] === 'offerte' ? 'Voorstel intrekken' : 'Weigeren', (int) $a['id'], 'neen')
            . $knop('bevestig', 'Bevestigen zonder prijs', (int) $a['id'], 'stil');
    }

    if (!empty($a['totaal']) && $a['status'] === 'bevestigd') {
        $html .= '<h2>Prijs</h2><div class="kaart">' . prijs_html($a) . '<p class="dim">Aanvaard op ' . $kort($a['aanvaard_op']) . '</p></div>';
        if (is_bedrijf($a)) {
            $html .= '<h2>Factuur</h2><div class="kaart"><p>Voor <b>' . h($a['bedrijf']) . '</b>' . ($a['btw'] ? ' (btw ' . h($a['btw']) . ')' : '') . ', ' . h(euro((int) $a['totaal'])) . '.</p>';
            if ($a['factuur']) {
                $html .= '<p class="ok">Factuur ' . h($a['factuur']) . '</p>';
            } elseif (onfact_ingesteld()) {
                $html .= '<p class="dim">Maakt de factuur in OnFact met de gegevens en de prijs van deze boeking. Je verstuurt ze daarna zelf vanuit OnFact.</p>'
                    . $knop('onfact', 'Factuur maken in OnFact', (int) $a['id']);
            }
            $html .= '<form method="post">' . $csrf . '<input type="hidden" name="actie" value="factuur"><input type="hidden" name="id" value="' . (int) $a['id'] . '">'
                . '<label>' . ($a['factuur'] ? 'Factuurnummer' : 'Of zelf gemaakt? Factuurnummer') . ' <input name="factuur" value="' . h((string) $a['factuur']) . '" maxlength="100"></label><button class="stil">Bewaren</button></form></div>';
        } else {
            $plan = betaalplan($a);
            $html .= '<h2>Betaling</h2><div class="kaart"><p>Mededeling: <b>' . h(ogm((int) $a['id'])) . '</b></p>';
            $regel = function (string $naam, int $bedrag, string $tegen, string $veld) use ($a, $knop, $kort) {
                $ontv = $a[$veld];
                $laat = !$ontv && $tegen < vandaag();
                return '<p class="rij"><span>' . h($naam) . ' <b>' . h(euro($bedrag)) . '</b> uiterlijk ' . $kort($tegen) . '</span>'
                    . ($ontv ? '<span class="ok">ontvangen op ' . $kort($ontv) . '</span>' . $knop('betaald', 'Toch niet', (int) $a['id'], 'stil', ['veld' => $veld, 'waarde' => 'nee'])
                        : ($laat ? '<span class="fout">te laat</span>' : '<span class="dim">nog niet ontvangen</span>') . $knop('betaald', 'Ontvangen', (int) $a['id'], '', ['veld' => $veld, 'waarde' => 'ja']))
                    . '</p>';
            };
            $html .= $plan['eenmalig']
                ? $regel('Volledig bedrag', $plan['totaal'], $plan['tegen'], 'saldo_ontvangen')
                : $regel('Voorschot', $plan['voorschot'], $plan['voorschot_tegen'], 'voorschot_ontvangen') . $regel('Saldo', $plan['saldo'], $plan['saldo_tegen'], 'saldo_ontvangen');
            $html .= '</div>';
        }
    }
    if ($a['status'] === 'bevestigd') {
        $st = db()->prepare("SELECT id FROM boekingen WHERE aanvraag_id = ? AND bron = 'aanvraag'");
        $st->execute([$a['id']]);
        if ($bid = $st->fetchColumn()) {
            $html .= '<h2>Annuleren</h2><p class="dim">Schrapt de boeking: de nachten komen weer vrij. De gast krijgt hierover geen automatische mail.</p>'
                . $knop('schrap', 'Boeking schrappen', (int) $a['id'], 'neen', ['boeking' => $bid]);
        }
    }
    pagina('Dossier', $html);
}

// ---------- prijzen ----------
if ($scherm === 'prijzen') {
    $p = prijs_instellingen();
    $b = betaal_instellingen();
    $veld = fn(string $naam, int $cent) => '€ <input class="bedrag" name="' . h($naam) . '" value="' . ($cent ? h(euro_veld($cent)) : '') . '" inputmode="decimal">';
    $rijen = '';
    foreach (apt_ids() as $id) {
        $r = $p['apts'][$id];
        $rijen .= '<tr><td>' . $aptNaam($id) . '</td><td>' . $veld("week_$id", (int) $r['week']) . '</td><td>' . $veld("weekend_$id", (int) $r['weekend']) . '</td><td>' . $veld("schoonmaak_$id", (int) $r['schoonmaak']) . '</td></tr>';
    }
    $seiz = '';
    foreach ($p['seizoenen'] as $i => $s) {
        $seiz .= '<tr><td>' . h($s['naam']) . '</td><td>' . $kort($s['van']) . ' tot en met ' . $kort($s['tot']) . '</td><td>'
            . implode('<br>', array_map(fn($id) => $aptNaam($id) . ': ' . ((int) ($s['prijzen'][$id] ?? 0) ? h(euro((int) $s['prijzen'][$id])) : '<span class="dim">gewone prijs</span>'), apt_ids()))
            . '</td><td>' . $knop('seizoen_weg', 'Verwijderen', 0, 'neen', ['nr' => $i]) . '</td></tr>';
    }
    $nieuwSeiz = implode('', array_map(fn($id) => '<label>' . $aptNaam($id) . ' ' . $veld("s_$id", 0) . '</label>', apt_ids()));
    $html .= '<h2>Prijzen voor rechtstreekse boekingen</h2>'
        . '<p class="dim">Met deze regels berekent de site de prijs van een aanvraag. Je kan elk voorstel nog aanpassen voor je het verstuurt, '
        . 'of de nachtprijs van Airbnb intikken: dan rekent de site ' . (int) $b['airbnb_korting'] . '% lager (in te stellen bij Instellingen).</p>'
        . '<form method="post">' . $csrf . '<input type="hidden" name="actie" value="prijzen"><div class="kaart"><table class="prijs"><tr><th>Appartement</th><th>Nacht (zo-do)</th><th>Nacht (vr en za)</th><th>Eindschoonmaak</th></tr>' . $rijen . '</table>'
        . '<p class="rij"><label>Hond, per verblijf ' . $veld('hond', (int) $p['hond']) . '</label><label>Toeristenbelasting, per volwassene per nacht ' . $veld('taks', (int) $p['taks']) . '</label></p></div>'
        . '<h2>Seizoenen en drukke periodes</h2><p class="dim">Binnen zo\'n periode geldt deze nachtprijs, ook in het weekend. Laat een appartement leeg voor de gewone prijs.</p>'
        . ($seiz ? '<table>' . $seiz . '</table>' : '<p class="dim">Nog geen periodes.</p>')
        . '<div class="kaart"><b>Periode toevoegen</b><p class="rij"><input name="s_naam" placeholder="Naam (bv. Zomer)" maxlength="60"><label>Van <input type="date" name="s_van"></label><label>Tot en met <input type="date" name="s_tot"></label></p><p class="rij">' . $nieuwSeiz . '</p></div>'
        . '<button>Prijzen opslaan</button></form>';
    pagina('Prijzen', $html);
}

// ---------- sleutels: toegang tot de sleutelkluisjes ----------
if ($scherm === 'sleutels') {
    $s = sleutel_instellingen();
    $actief = $s['actief'] === 'ja';
    $robotAan = (string) cfg('robot_sleutel') !== '';
    $laatst = instelling('robot_laatst');
    $robotFout = (string) instelling('robot_fout', '');
    $html .= '<h2>Digitale sleutel</h2><div class="kaart"><p>' . ($actief
            ? '<b class="ok">Aan.</b> Gasten van Airbnb vragen hun toegang aan op <a href="../sleutel/">' . h(basis_url()) . '/sleutel/</a>. Wie via de site boekt, komt hier vanzelf bij.'
            : '<b>Uit.</b> Er verandert niets voor gasten tot je dit hieronder aanzet.') . '</p>'
        . '<p>Robot: ' . (!$robotAan ? '<span class="fout">nog niet ingesteld</span> (GitHub-secret SEAFOX_ROBOT_SLEUTEL ontbreekt)'
            : ($laatst ? 'laatst langsgekomen op ' . h(date('d-m-Y H:i', strtotime($laatst))) : '<span class="fout">nog nooit langsgekomen</span>'))
        . ($robotFout !== '' ? '<br><span class="fout">Laatste probleem: ' . h($robotFout) . '</span>' : '') . '</p></div>';

    $rij = function (array $t, string $knoppen) use ($aptNaam) {
        $bron = ['airbnb' => 'Airbnb ' . $t['referentie'], 'site' => 'via de site', 'manueel' => 'zelf toegevoegd'][$t['bron']] ?? $t['bron'];
        return '<div class="kaart"><div class="rij"><b>' . $aptNaam($t['appartement']) . '</b><span>' . h(venster_tekst($t['start'])) . ' tot ' . h(venster_tekst($t['einde'])) . '</span></div>'
            . h($t['voornaam'] . ' ' . $t['achternaam']) . ' · <a href="mailto:' . h($t['email']) . '">' . h($t['email']) . '</a> <span class="dim">· ' . h($bron) . '</span>'
            . ($t['fout'] ? '<br><span class="fout">' . h((string) $t['fout']) . '</span>' : '') . '<br>' . $knoppen . '</div>';
    };
    $lijst = function (string $status) {
        $st = db()->prepare('SELECT * FROM toegang WHERE status = ? AND einde > ? ORDER BY start');
        $st->execute([$status, nu_lokaal()]);
        return $st->fetchAll();
    };

    $wacht = $lijst('wacht');
    $html .= '<h2>Wacht op jouw goedkeuring</h2>' . ($wacht ? '' : '<p class="dim">Niets.</p>');
    foreach ($wacht as $t) {
        $html .= $rij($t, $knop('sleutel_goed', 'Toegang geven', (int) $t['id']) . $knop('sleutel_weiger', 'Weigeren', (int) $t['id'], 'neen') . $knop('sleutel_gedaan', 'Zelf gedaan', (int) $t['id'], 'stil'));
    }
    $mislukt = $lijst('mislukt');
    if ($mislukt) {
        $html .= '<h2>De robot kreeg het niet gedaan</h2><p class="dim">Doe het zelf in Vault Enterprise en klik op Zelf gedaan, of laat de robot opnieuw proberen.</p>';
        foreach ($mislukt as $t) {
            $html .= $rij($t, $knop('sleutel_opnieuw', 'Opnieuw proberen', (int) $t['id']) . $knop('sleutel_gedaan', 'Zelf gedaan', (int) $t['id'], 'stil') . $knop('sleutel_weiger', 'Weigeren', (int) $t['id'], 'neen'));
        }
    }
    $klaar = $lijst('klaar');
    if ($klaar) {
        $html .= '<h2>Goedgekeurd, wacht op de robot</h2><p class="dim">De robot nodigt een gast ten vroegste ' . (int) $s['dagen_vooraf'] . ' dagen voor aankomst uit: het tijdelijke wachtwoord van Master Lock is maar een week geldig.</p>';
        foreach ($klaar as $t) {
            $html .= $rij($t, ((int) $t['pogingen'] ? '<span class="dim">al ' . (int) $t['pogingen'] . ' keer geprobeerd</span> ' : '') . $knop('sleutel_gedaan', 'Zelf gedaan', (int) $t['id'], 'stil') . $knop('sleutel_weiger', 'Weigeren', (int) $t['id'], 'neen'));
        }
    }
    $gedaan = $lijst('gedaan');
    $html .= '<h2>Toegang aangemaakt</h2>';
    if (!$gedaan) {
        $html .= '<p class="dim">Nog geen komende verblijven met een digitale sleutel.</p>';
    } else {
        $html .= '<table><tr><th>Appartement</th><th>Van</th><th>Tot</th><th>Gast</th></tr>';
        foreach ($gedaan as $t) {
            $html .= '<tr><td>' . $aptNaam($t['appartement']) . '</td><td>' . h(venster_tekst($t['start'])) . '</td><td>' . h(venster_tekst($t['einde'])) . '</td><td>' . h($t['voornaam'] . ' ' . $t['achternaam']) . '<br><span class="dim">' . h($t['email']) . '</span>'
                . ($t['gemeld'] ? '<br><span class="fout">boeking gewijzigd of weg: kijk de toegang na in Vault Enterprise</span>' : '') . '</td></tr>';
        }
        $html .= '</table>';
    }

    // Controle: geeft Airbnb de bevestigingscode en de 4 cijfers mee? Zonder die twee kan een gast zich niet aanmelden.
    $st = db()->prepare('SELECT COUNT(*) AS n, SUM(CASE WHEN code IS NOT NULL AND tel4 IS NOT NULL THEN 1 ELSE 0 END) AS met FROM airbnb WHERE vertrek >= ?');
    $st->execute([vandaag()]);
    $tel = $st->fetch();
    $html .= '<h2>Wat Airbnb doorgeeft</h2><p class="dim">Van de ' . (int) $tel['n'] . ' komende periodes in de Airbnb-agenda hebben er ' . (int) $tel['met'] . ' een bevestigingscode en de laatste 4 cijfers van het telefoonnummer. '
        . 'Periodes zonder zijn nachten die je zelf in Airbnb geblokkeerd hebt. Staat hier 0 terwijl er wel boekingen zijn, dan leest de site de agenda van Airbnb niet goed: laat het dan weten.</p>';

    $html .= '<h2>Bericht voor je Airbnb-gasten</h2><div class="kaart"><p class="dim">Zet dit als gepland bericht in Airbnb (Berichten > Geplande berichten), bijvoorbeeld meteen na de boeking. Kies in Airbnb zelf de invulvelden voor de voornaam en de bevestigingscode.</p>'
        . '<pre>Dag [voornaam gast],' . "\n\n" . 'Je opent het sleutelkluisje met je smartphone. Vraag je digitale sleutel aan op ' . h(basis_url()) . '/sleutel/' . "\n"
        . 'Je hebt daarvoor je bevestigingscode nodig: [bevestigingscode]' . "\n" . 'en de laatste 4 cijfers van je telefoonnummer.' . "\n\n" . 'Tot binnenkort,' . "\n" . 'Seafox</pre></div>';

    $opties = implode('', array_map(fn($id) => '<option value="' . h((string) $id) . '">' . $aptNaam($id) . '</option>', apt_ids()));
    $html .= '<h2>Zelf een gast toevoegen</h2><form method="post" class="kaart">' . $csrf . '<input type="hidden" name="actie" value="sleutel_toevoegen">'
        . 'Voor een gast die niet via Airbnb of de site boekte, of die het formulier niet invulde.<br>'
        . '<select name="apt">' . $opties . '</select><label>Aankomst <input type="date" name="arr" required></label><label>Vertrek <input type="date" name="dep" required></label><br>'
        . '<input name="voornaam" placeholder="Voornaam" maxlength="100" required><input name="achternaam" placeholder="Achternaam" maxlength="100">'
        . '<input type="email" name="email" placeholder="E-mailadres" maxlength="160" size="30" required>'
        . '<select name="taal"><option value="nl">Nederlands</option><option value="fr">Frans</option><option value="en">Engels</option><option value="de">Duits</option></select><button>Toevoegen</button></form>';

    $keuze = fn(string $naam, string $nu, array $opt) => '<select name="' . $naam . '">' . implode('', array_map(fn($w, $t) => '<option value="' . $w . '"' . ($nu === $w ? ' selected' : '') . '>' . h($t) . '</option>', array_keys($opt), $opt)) . '</select>';
    $html .= '<h2>Instellingen van de sleutels</h2><form method="post" class="kaart">' . $csrf . '<input type="hidden" name="actie" value="sleutel_instellingen">'
        . '<label>Digitale sleutel<br>' . $keuze('actief', (string) $s['actief'], ['nee' => 'Uit', 'ja' => 'Aan']) . '</label><br>'
        . '<label>Elke toegang eerst zelf goedkeuren<br>' . $keuze('goedkeuring', (string) $s['goedkeuring'], ['ja' => 'Ja, ik krijg een mail met een knop', 'nee' => 'Nee, de robot mag meteen']) . '</label><br>'
        . '<label>Toegang begint op de dag van aankomst om<br><input type="time" name="start_uur" value="' . h((string) $s['start_uur']) . '" required></label><br>'
        . '<label>Toegang stopt op de dag van vertrek om<br><input type="time" name="einde_uur" value="' . h((string) $s['einde_uur']) . '" required></label><br>'
        . '<label>Uitnodigen ten vroegste zoveel dagen voor aankomst (1 tot 7)<br><input type="number" name="dagen_vooraf" min="1" max="7" value="' . (int) $s['dagen_vooraf'] . '"></label><br>'
        . '<label>Naam van de organisatie in Vault Enterprise<br><input name="org" value="' . h((string) $s['org']) . '" maxlength="60"></label><br>'
        . '<p class="dim">Naam van het kluisje in Vault Enterprise, per appartement. Precies zoals het daar bij Locks staat. Laat leeg als een appartement nog geen kluisje heeft.</p>'
        . implode('', array_map(fn($id) => '<label>' . $aptNaam($id) . '<br><input name="slot_' . h((string) $id) . '" value="' . h((string) ($s['sloten'][$id] ?? '')) . '" maxlength="80"></label><br>', apt_ids()))
        . '<button>Opslaan</button></form>';
    pagina('Sleutels', $html);
}

// ---------- instellingen ----------
if ($scherm === 'instellingen') {
    $b = betaal_instellingen();
    $in = fn(string $k, string $label, string $extra = '') => '<label>' . h($label) . '<br><input name="' . $k . '" value="' . h((string) $b[$k]) . '" ' . $extra . '></label><br>';
    $html .= '<h2>Betaalgegevens</h2><form method="post" class="kaart">' . $csrf . '<input type="hidden" name="actie" value="instellingen">'
        . '<p class="dim">Private gasten krijgen deze gegevens na het aanvaarden van je prijsvoorstel. Ze staan alleen in de database op de server, niet op GitHub.</p>'
        . $in('houder', 'Op naam van', 'maxlength="120" size="34"') . $in('iban', 'Rekeningnummer (IBAN)', 'size="34" placeholder="BE.. .... .... ...."') . $in('bic', 'BIC (voor gasten uit het buitenland)', 'size="12" maxlength="11"')
        . '<h2>Voorwaarden</h2>'
        . $in('voorschot_pct', 'Voorschot in procent', 'type="number" min="0" max="100"')
        . $in('voorschot_dagen', 'Voorschot betalen binnen zoveel dagen na het aanvaarden', 'type="number" min="1" max="30"')
        . $in('saldo_dagen', 'Rest betalen ten laatste zoveel dagen voor aankomst', 'type="number" min="0" max="60"')
        . $in('geldig_dagen', 'Een prijsvoorstel blijft zoveel dagen geldig (zo lang houden we de nachten vast)', 'type="number" min="1" max="14"')
        . $in('airbnb_korting', 'Zoveel procent onder de Airbnb-prijs', 'type="number" min="0" max="90"')
        . '<h2>Facturen in OnFact</h2><p class="dim">' . (onfact_ingesteld() ? '<span class="ok">OnFact is gekoppeld.</span>' : 'OnFact is nog niet gekoppeld (GitHub-secrets ONFACT_API_KEY en ONFACT_COMPANY_UUID).') . ' De prijzen zijn inclusief btw. Toeristenbelasting gaat altijd zonder btw op de factuur.</p>'
        . '<label>Btw op je facturen<br><select name="factuur_btw">'
        . implode('', array_map(fn($w, $t) => '<option value="' . $w . '"' . ($b['factuur_btw'] === $w ? ' selected' : '') . '>' . h($t) . '</option>', ['', 'vrij', '6', '21'], ['Nog niet gekozen', 'Geen btw (niet btw-plichtig of vrijgesteld)', '6%', '21%']))
        . '</select></label><br>'
        . '<button>Opslaan</button></form>';
    pagina('Instellingen', $html);
}

// ---------- overzicht ----------
$b = betaal_instellingen();
if (!iban_ok($b['iban'])) {
    $html .= '<div class="kaart"><b class="fout">Nog te doen:</b> vul je rekeningnummer in bij <a href="./?p=instellingen">Instellingen</a>, anders kan je geen prijs sturen aan private gasten.</div>';
}
$p = prijs_instellingen();
if (!array_filter(array_column($p['apts'], 'week'))) {
    $html .= '<div class="kaart"><b>Tip:</b> stel bij <a href="./?p=prijzen">Prijzen</a> je nachtprijzen in. Dan staat bij elke aanvraag meteen een berekende prijs klaar.</div>';
}

if (sleutel_actief()) {
    $st = db()->prepare("SELECT status, COUNT(*) AS n FROM toegang WHERE status IN ('wacht', 'mislukt') AND einde > ? GROUP BY status");
    $st->execute([nu_lokaal()]);
    $open = array_column($st->fetchAll(), 'n', 'status');
    if ($open) {
        $html .= '<div class="kaart"><b class="fout">Sleutels:</b> ' . (int) ($open['wacht'] ?? 0) . ' wachten op je goedkeuring, ' . (int) ($open['mislukt'] ?? 0) . ' kreeg de robot niet gedaan. <a href="./?p=sleutels">Bekijken</a></div>';
    }
}

$kaartje = fn(array $a, string $extra = '') => '<div class="kaart"><div class="rij"><b>' . $aptNaam($a['appartement']) . '</b><span>' . $periode($a) . '</span></div>'
    . h($a['naam']) . (is_bedrijf($a) ? ' <span class="tag goud">Zakelijk: ' . h($a['bedrijf']) . '</span>' : '') . ' · <span class="dim">' . $a['volwassenen'] . ' volw., ' . $a['kinderen'] . ' kind.' . ($a['hond'] ? ', hond' : '') . '</span>'
    . $extra . '<br><a class="knop" href="./?dossier=' . (int) $a['id'] . '">Openen</a></div>';

$nieuw = db()->query("SELECT * FROM aanvragen WHERE status = 'nieuw' ORDER BY aankomst")->fetchAll();
$html .= '<h2>Nieuwe aanvragen</h2>';
if (!$nieuw) {
    $html .= '<p class="dim">Geen aanvragen die op jouw prijs wachten.</p>';
}
foreach ($nieuw as $a) {
    $vrij = is_vrij($a['appartement'], $a['aankomst'], $a['vertrek']);
    $html .= $kaartje($a, $vrij ? '' : $fout('Deze periode is intussen bezet.'));
}

$wacht = db()->query("SELECT * FROM aanvragen WHERE status = 'offerte' ORDER BY aankomst")->fetchAll();
if ($wacht) {
    $html .= '<h2>Prijs verstuurd, wacht op de gast</h2>';
    foreach ($wacht as $a) {
        $html .= $kaartje($a, '<br>' . h(euro((int) $a['totaal'])) . ' <span class="dim">· geldig tot ' . h(date('d-m-Y H:i', strtotime((string) $a['geldig_tot']))) . '</span>');
    }
}

$st = db()->prepare("SELECT * FROM aanvragen WHERE status = 'bevestigd' AND vertrek >= ? ORDER BY aankomst");
$st->execute([vandaag()]);
$geboekt = $st->fetchAll();
$html .= '<h2>Komende boekingen via de site</h2>';
if (!$geboekt) {
    $html .= '<p class="dim">Nog geen.</p>';
} else {
    $html .= '<table><tr><th>Appartement</th><th>Periode</th><th>Gast</th><th>Bedrag</th><th>Betaling</th></tr>';
    foreach ($geboekt as $a) {
        if (empty($a['totaal'])) {
            $bet = '<span class="dim">zonder prijs</span>';
        } elseif (is_bedrijf($a)) {
            $bet = $a['factuur'] ? '<span class="ok">factuur ' . h($a['factuur']) . '</span>' : '<span class="fout">factuur maken</span>';
        } else {
            $plan = betaalplan($a);
            $stap = function (string $naam, string $veld, string $tegen) use ($a, $kort) {
                if ($a[$veld]) {
                    return '<span class="ok">' . $naam . ' ✓</span>';
                }
                return '<span class="' . ($tegen < vandaag() ? 'fout' : 'dim') . '">' . $naam . ' tegen ' . $kort($tegen) . '</span>';
            };
            $bet = $plan['eenmalig'] ? $stap('volledig', 'saldo_ontvangen', $plan['tegen'])
                : $stap('voorschot', 'voorschot_ontvangen', $plan['voorschot_tegen']) . '<br>' . $stap('saldo', 'saldo_ontvangen', $plan['saldo_tegen']);
        }
        $html .= '<tr><td>' . $aptNaam($a['appartement']) . '</td><td>' . $kort($a['aankomst']) . ' – ' . $kort($a['vertrek']) . '</td><td><a href="./?dossier=' . (int) $a['id'] . '">' . h($a['naam']) . '</a>'
            . (is_bedrijf($a) ? '<br><span class="tag goud">' . h($a['bedrijf']) . '</span>' : '') . '</td><td>' . (empty($a['totaal']) ? '' : h(euro((int) $a['totaal']))) . '</td><td>' . $bet . '</td></tr>';
    }
    $html .= '</table>';
}

$auto = $b['auto_offerte'] === 'ja';
$html .= '<h2>Automatisch prijs sturen</h2><div class="kaart"><p>' . ($auto
        ? '<b class="ok">Aan.</b> Een aanvraag voor een vrije periode krijgt meteen een prijsvoorstel volgens je prijsregels (als die elke nacht kennen). Jij krijgt een mail en kan het nog intrekken.'
        : '<b>Uit.</b> Elke aanvraag wacht tot jij een prijs voorstelt (via de link in de mail of hier).')
    . '</p>' . $knop('auto', $auto ? 'Zet uit' : 'Zet aan', 0, 'stil', ['waarde' => $auto ? 'nee' : 'ja']) . '</div>';

$html .= '<h2>Agenda voor Airbnb</h2><p class="dim">Deze nachten staan in de agenda die Airbnb leest (zie onderaan). Boekingen via Airbnb staan hier niet: die beheer je in Airbnb.</p>';
$boekingen = db()->prepare('SELECT * FROM boekingen WHERE vertrek >= ? ORDER BY aankomst');
$boekingen->execute([vandaag()]);
$rijen = '';
foreach ($boekingen as $bk) {
    $bron = ['aanvraag' => 'via de site', 'manueel' => 'zelf toegevoegd', 'import' => 'van de vorige site', 'optie' => 'vastgehouden, wacht op de gast'][$bk['bron']] ?? $bk['bron'];
    $rijen .= '<tr><td>' . $aptNaam($bk['appartement']) . '</td><td>' . h(datum_nl($bk['aankomst'])) . '</td><td>' . h(datum_nl($bk['vertrek'])) . '</td><td>' . h($bk['notitie']) . ' <span class="dim">(' . h($bron) . ')</span></td><td>'
        . ($bk['bron'] === 'optie' ? '' : $knop('schrap', 'Schrappen', 0, 'neen', ['boeking' => $bk['id']])) . '</td></tr>';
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
    . '</ul>' . $knop('sync', 'Nu synchroniseren', 0, 'stil')
    . '<p class="dim">Links voor Airbnb (Agenda, Beschikbaarheid, Agenda\'s koppelen):<br>'
    . implode('<br>', array_map(fn($id) => $aptNaam($id) . ': ' . h(basis_url() . "/ical/$id.ics"), apt_ids())) . '</p></div>';

$recent = db()->query("SELECT * FROM aanvragen WHERE status NOT IN ('nieuw', 'offerte') ORDER BY COALESCE(behandeld, aangemaakt) DESC LIMIT 15")->fetchAll();
if ($recent) {
    $html .= '<h2>Laatst behandelde aanvragen</h2><table><tr><th>Appartement</th><th>Periode</th><th>Gast</th><th>Status</th></tr>';
    foreach ($recent as $a) {
        $html .= '<tr><td>' . $aptNaam($a['appartement']) . '</td><td>' . $kort($a['aankomst']) . ' – ' . $kort($a['vertrek']) . '</td><td><a href="./?dossier=' . (int) $a['id'] . '">' . h($a['naam']) . '</a></td><td>' . h(status_nl($a['status'])) . '</td></tr>';
    }
    $html .= '</table>';
}
pagina('Overzicht', $html);
