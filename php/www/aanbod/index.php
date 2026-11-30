<?php
// De pagina waar een gast het prijsvoorstel bekijkt en aanvaardt (link uit de mail), in de taal van de gast.
// De link opent eerst deze pagina; pas de knop doet het echt. Zo kan een virusscanner die links vooraf opent
// nooit per ongeluk een voorstel aanvaarden.
declare(strict_types=1);
require dirname(__DIR__) . '/api/_start.php';
require SEAFOX_PRIVE . '/pagina.php';

$id = (int) ($_REQUEST['id'] ?? 0);
$code = (string) ($_REQUEST['t'] ?? '');
$a = $id ? aanvraag($id) : null;
if (!$a || !hash_equals(offerte_code($id), $code) || empty($a['totaal'])) {
    http_response_code(404);
    pagina('Seafox', '<h1>Seafox</h1><p class="dim">This link does not work. · Deze link werkt niet. · Ce lien ne fonctionne pas. · Dieser Link funktioniert nicht.</p>', 'en', '');
}
$taal = in_array($a['taal'], ['nl', 'fr', 'en', 'de'], true) ? $a['taal'] : 'en';
$T = offerte_teksten()[$taal];
verloop_offertes();
$a = aanvraag($id);

$melding = '';
$vraagZeker = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $actie = (string) ($_POST['actie'] ?? '');
    if ($actie === 'aanvaard') {
        if (empty($_POST['akkoord'])) {
            $melding = '<p class="fout">' . h($T['p_vink']) . '</p>';
        } elseif (!aanvaard_offerte($a)) {
            $a = aanvraag($id);
        }
    } elseif ($actie === 'afwijzen') {
        $vraagZeker = true;
    } elseif ($actie === 'afwijzen_ja') {
        wijs_offerte_af($a);
    }
    $a = aanvraag($id);
}

$d = ['naam' => $a['naam'], 'geldig' => $a['geldig_tot'] ? gast_datum(substr($a['geldig_tot'], 0, 10), $taal) : ''];
$apt = appartementen()[$a['appartement']] ?? ['name' => $a['appartement'], 'subtitle' => ''];
$samen = nl2br(h(gast_teksten_samen()[$taal]([
    'apt' => $apt['name'] . (($apt['subtitle'] ?? '') !== '' ? ' (' . $apt['subtitle'] . ')' : ''),
    'aankomst' => gast_datum($a['aankomst'], $taal), 'vertrek' => gast_datum($a['vertrek'], $taal), 'n' => nachten($a['aankomst'], $a['vertrek']),
])));
$verborgen = '<input type="hidden" name="id" value="' . $id . '"><input type="hidden" name="t" value="' . h($code) . '">';

$html = '<h1>' . h($T['p_titel']) . '</h1>';
if ($a['status'] === 'offerte') {
    $b = betaal_instellingen();
    $voorwaarden = $T[is_bedrijf($a) ? 'voorwaarden_bedrijf' : 'voorwaarden_prive'](['pct' => (int) $b['voorschot_pct'], 'saldo_dagen' => (int) $b['saldo_dagen'], 'bedrijf' => (string) $a['bedrijf']]);
    $html .= '<p>' . h($T['p_intro']($d)) . '</p>' . $melding
        . '<div class="kaart"><p>' . $samen . '</p>' . prijs_html($a, $taal) . '<p class="dim">' . h($voorwaarden) . '</p></div>';
    if ($vraagZeker) {
        $html .= '<div class="kaart"><p>' . h($T['p_afwijzen_zeker']) . '</p><form method="post">' . $verborgen
            . '<button class="neen" name="actie" value="afwijzen_ja">' . h($T['p_afwijzen_ja']) . '</button><button class="stil" name="actie" value="terug">←</button></form></div>';
    } else {
        $html .= '<form method="post">' . $verborgen
            . '<label class="vink"><input type="checkbox" name="akkoord" value="1"><span>' . h($T['p_akkoord']) . '</span></label>'
            . '<button name="actie" value="aanvaard">' . h($T['p_aanvaard']) . '</button>'
            . '<button class="stil" name="actie" value="afwijzen">' . h($T['p_afwijzen']) . '</button></form>';
    }
} elseif ($a['status'] === 'bevestigd') {
    $html .= '<p class="ok">' . h($T['p_geboekt']) . '</p><div class="kaart"><p>' . $samen . '</p>' . prijs_html($a, $taal) . '</div>';
} elseif ($a['status'] === 'afgewezen') {
    $html .= '<p>' . h($T['p_afgewezen']) . '</p>';
} elseif ($a['status'] === 'verlopen') {
    $html .= '<p>' . h($T['p_verlopen']) . '</p>';
} else {
    $html .= '<p>' . h($T['p_weg']) . '</p>';
}
$html .= '<p class="dim">Seafox · <a href="mailto:' . h(site_email()) . '">' . h(site_email()) . '</a> · <a href="https://seafox.be">seafox.be</a></p>';
pagina($T['p_titel'], $html, $taal, ' · Seafox');
