<?php
// De link uit de mail aan Wim: de berekende prijs versturen, of weigeren. Een andere prijs maak je in het beheer.
// De link opent eerst deze pagina; pas de knop doet het echt. Zo kan een virusscanner die links
// in mails vooraf opent nooit per ongeluk een aanvraag bevestigen.
require __DIR__ . '/_start.php';
require SEAFOX_PRIVE . '/pagina.php';

$id = (int) ($_REQUEST['id'] ?? 0);
$code = (string) ($_REQUEST['t'] ?? '');
$a = $id ? aanvraag($id) : null;
if (!$a || !hash_equals(aanvraag_code($id), $code)) {
    http_response_code(404);
    pagina('Niet gevonden', '<h1>Deze link werkt niet</h1><p class="dim">Kijk in het <a href="../beheer/">beheer</a>.</p>');
}

$melding = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $actie = $_POST['actie'] ?? '';
    if ($actie === 'offerte') {
        $p = bereken_prijs($a);
        $fout = $p['onvolledig'] ? 'Je prijsregels kennen niet elke nacht van deze periode. Maak het voorstel in het beheer.' : stuur_offerte($a, $p['lijnen']);
        $melding = $fout === null
            ? '<p class="ok">Prijsvoorstel verstuurd. De nachten zijn vastgehouden tot de gast antwoordt.</p>'
            : '<p class="fout">Niet verstuurd: ' . h($fout) . '</p>';
    } elseif ($actie === 'weiger') {
        weiger($a);
        $melding = '<p class="ok">Geweigerd. De gast krijgt een vriendelijke mail.</p>';
    }
    $a = aanvraag($id);
}

$status = status_nl($a['status']);
$knoppen = '';
$dossier = '../beheer/?dossier=' . $id;
if ($a['status'] === 'nieuw') {
    $vrij = is_vrij($a['appartement'], $a['aankomst'], $a['vertrek']);
    $p = bereken_prijs($a);
    $knoppen = ($vrij ? '<p class="ok">De periode is nog vrij.</p>' : '<p class="fout">Let op: deze periode is intussen bezet.</p>');
    if ($p['onvolledig'] || totaal($p['lijnen']) <= 0) {
        $knoppen .= '<p class="dim">Je prijsregels kennen niet elke nacht van deze periode. Maak het voorstel in het beheer.</p>'
            . '<a class="knop" href="' . h($dossier) . '">Prijs voorstellen in het beheer</a>';
    } else {
        $a2 = $a + [];
        $a2['prijs'] = json_encode($p['lijnen']);
        $a2['totaal'] = totaal($p['lijnen']);
        $knoppen .= '<h2>Berekende prijs</h2><div class="kaart">' . prijs_html($a2) . '</div>'
            . '<form method="post"><input type="hidden" name="id" value="' . $id . '"><input type="hidden" name="t" value="' . h($code) . '">'
            . '<button name="actie" value="offerte">Dit voorstel versturen</button></form>'
            . '<p class="dim">Andere prijs, bijvoorbeeld 20% onder je Airbnb-prijs? <a href="' . h($dossier) . '">Aanpassen in het beheer</a>.</p>';
    }
    $knoppen .= '<form method="post"><input type="hidden" name="id" value="' . $id . '"><input type="hidden" name="t" value="' . h($code) . '">'
        . '<button class="neen" name="actie" value="weiger">Weigeren</button></form>';
} elseif (!empty($a['totaal'])) {
    $knoppen = '<div class="kaart">' . prijs_html($a) . '</div>';
}
pagina('Aanvraag', "<h1>Aanvraag</h1><p><span class=\"label\">" . h($status) . "</span></p>$melding" . aanvraag_html($a) . $knoppen
    . '<p class="dim">Alle aanvragen en boekingen: <a href="../beheer/">beheer</a>.</p>');
