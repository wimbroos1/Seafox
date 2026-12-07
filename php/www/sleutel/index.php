<?php
// https://seafox.be/sleutel/ : hier vraagt een gast van Airbnb zijn digitale sleutel aan, in zijn eigen taal.
// Airbnb geeft ons het e-mailadres van een gast niet door, en Master Lock heeft dat adres nodig voor de uitnodiging.
// De gast bewijst wie hij is met de bevestigingscode van Airbnb en de laatste 4 cijfers van zijn telefoonnummer.
// Een link als /sleutel/?code=HMABCDEFGH vult de code al in.
declare(strict_types=1);
require dirname(__DIR__) . '/api/_start.php';
require SEAFOX_PRIVE . '/pagina.php';

$taal = bezoeker_taal();
$T = sleutel_teksten()[$taal];
$s = sleutel_instellingen();
$mail = '<a href="mailto:' . h(site_email()) . '">' . h(site_email()) . '</a>';
$voet = '<p class="dim">' . h($T['p_contact']) . ' ' . $mail . ' · <a href="https://seafox.be">seafox.be</a></p>';

if ($s['actief'] !== 'ja') {
    http_response_code(404);
    pagina($T['p_titel'], '<h1>' . h($T['p_titel']) . '</h1><p class="dim">Not available yet. · Nog niet beschikbaar. · Pas encore disponible. · Noch nicht verfügbar.</p>' . $voet, $taal, ' · Seafox');
}

$d = ['org' => (string) $s['org'], 'dagen' => max(1, min(7, (int) $s['dagen_vooraf']))];
$stappen = '<h2>' . h($T['p_hoe']) . '</h2><ol>' . implode('', array_map(fn($x) => '<li>' . h($x) . '</li>', $T['p_stappen']($d))) . '</ol>';
$veld = fn(string $k, int $max) => trim(mb_substr(str_replace("\0", '', (string) ($_POST[$k] ?? '')), 0, $max));
$w = [
    'code' => strtoupper(preg_replace('/[^A-Za-z0-9]/', '', mb_substr((string) ($_POST['code'] ?? $_GET['code'] ?? ''), 0, 30))),
    'tel4' => preg_replace('/\D/', '', $veld('tel4', 10)),
    'voornaam' => preg_replace('/[\r\n\t]+/', ' ', $veld('voornaam', 100)),
    'achternaam' => preg_replace('/[\r\n\t]+/', ' ', $veld('achternaam', 100)),
    'email' => $veld('email', 160),
];
$fout = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $klaar = fn(string $tekst) => pagina($T['p_titel'], '<h1>' . h($T['p_titel']) . '</h1><p class="ok">' . h($tekst) . '</p>' . $stappen . $voet, $taal, ' · Seafox');
    // Een veld dat mensen niet zien: vult een robot het in, dan doen we alsof het gelukt is.
    if ($veld('website', 200) !== '') {
        $klaar($T['p_ontvangen']);
    }
    if (sleutel_te_veel_pogingen()) {
        http_response_code(429);
        $fout = $T['p_fout_teveel'];
    } elseif (strlen($w['code']) < 6 || strlen($w['tel4']) !== 4 || $w['voornaam'] === '' || $w['achternaam'] === '' || !filter_var($w['email'], FILTER_VALIDATE_EMAIL)) {
        $fout = $T['p_fout_velden'];
    } else {
        sync_als_nodig(); // een boeking van zonet moet ook gevonden worden
        $b = zoek_airbnb($w['code'], $w['tel4']);
        if (!$b) {
            sleutel_foute_poging();
            $fout = $T['p_fout_onbekend'];
        } else {
            $oud = toegang_bij('airbnb', $b['code']);
            if ($oud && $oud['status'] === 'gedaan') {
                $klaar($T['p_al_klaar']);
            }
            if ($oud && in_array($oud['status'], ['mislukt', 'geweigerd'], true)) {
                $klaar($T['p_gesloten']);
            }
            if ($oud && in_array($oud['status'], ['wacht', 'klaar'], true)) {
                // Dezelfde gast vult het opnieuw in (bijvoorbeeld een tikfout in het adres): de gegevens bijwerken.
                $anders = strcasecmp($oud['email'], $w['email']) !== 0;
                db()->prepare('UPDATE toegang SET voornaam = ?, achternaam = ?, email = ?, taal = ?' . ($anders && $s['goedkeuring'] === 'ja' ? ", status = 'wacht'" : '') . ' WHERE id = ?')
                    ->execute([$w['voornaam'], $w['achternaam'], $w['email'], $taal, $oud['id']]);
                $t = toegang((int) $oud['id']);
                if ($anders && $t['status'] === 'wacht') {
                    mail_wim_toegang($t);
                }
            } else {
                $t = maak_toegang([
                    'appartement' => $b['appartement'], 'aankomst' => $b['aankomst'], 'vertrek' => $b['vertrek'],
                    'bron' => 'airbnb', 'referentie' => $b['code'],
                    'voornaam' => $w['voornaam'], 'achternaam' => $w['achternaam'], 'email' => $w['email'], 'taal' => $taal, 'ip_hash' => ip_hash(),
                ]);
            }
            stuur_mail($t['email'], sleutel_tekst($t, 'mail_ontvangen_onderwerp'), sleutel_tekst($t, 'mail_ontvangen'), melding_email());
            $klaar($T['p_ontvangen']);
        }
    }
}

$in = fn(string $naam, string $label, string $hulp, string $extra) => '<p><label>' . h($label) . '<br><input name="' . $naam . '" value="' . h($w[$naam]) . '" required ' . $extra . '></label>'
    . ($hulp !== '' ? '<br><span class="dim">' . h($hulp) . '</span>' : '') . '</p>';
$talen = implode(' · ', array_map(fn($k) => $k === $taal ? '<b>' . strtoupper($k) . '</b>' : '<a href="?lang=' . $k . ($w['code'] !== '' ? '&amp;code=' . h($w['code']) : '') . '">' . strtoupper($k) . '</a>', ['nl', 'fr', 'en', 'de']));

$html = '<p class="dim">' . $talen . '</p><h1>' . h($T['p_titel']) . '</h1><p>' . h($T['p_intro']) . '</p>'
    . ($fout !== '' ? '<p class="fout">' . h($fout) . '</p>' : '')
    . '<form method="post" class="kaart"><input type="hidden" name="lang" value="' . h($taal) . '">'
    . $in('code', $T['p_code'], $T['p_code_hulp'], 'maxlength="20" size="16" autocapitalize="characters" autocomplete="off" spellcheck="false"')
    . $in('tel4', $T['p_tel4'], $T['p_tel4_hulp'], 'maxlength="4" size="6" inputmode="numeric" autocomplete="off"')
    . $in('voornaam', $T['p_voornaam'], '', 'maxlength="100" size="24" autocomplete="given-name"')
    . $in('achternaam', $T['p_achternaam'], '', 'maxlength="100" size="24" autocomplete="family-name"')
    . $in('email', $T['p_email'], $T['p_email_hulp'], 'type="email" maxlength="160" size="34" autocomplete="email"')
    . '<div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>'
    . '<button>' . h($T['p_knop']) . '</button></form>' . $stappen . $voet;
pagina($T['p_titel'], $html, $taal, ' · Seafox');
