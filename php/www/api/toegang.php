<?php
// De link uit de mail aan Wim: de toegang tot een sleutelkluisje goedkeuren of weigeren.
// De link opent eerst deze pagina; pas de knop doet het echt. Zo kan een virusscanner die links
// in mails vooraf opent nooit per ongeluk iemand toegang geven.
require __DIR__ . '/_start.php';
require SEAFOX_PRIVE . '/pagina.php';

$id = (int) ($_REQUEST['id'] ?? 0);
$code = (string) ($_REQUEST['t'] ?? '');
$t = $id ? toegang($id) : null;
if (!$t || !hash_equals(toegang_code($id), $code)) {
    http_response_code(404);
    pagina('Niet gevonden', '<h1>Deze link werkt niet</h1><p class="dim">Kijk in het <a href="../beheer/?p=sleutels">beheer</a>.</p>');
}

$melding = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $actie = $_POST['actie'] ?? '';
    if ($actie === 'goed') {
        $melding = keur_toegang_goed($t)
            ? '<p class="ok">Goedgekeurd. De robot nodigt de gast uit en zet het venster op het kluisje. Lukt dat niet, dan krijg je een mail.</p>'
            : '<p class="fout">Niet goedgekeurd: deze aanvraag is intussen ' . h(strtolower(toegang_status_nl($t['status']))) . '.</p>';
    } elseif ($actie === 'weiger') {
        weiger_toegang($t);
        $melding = '<p class="ok">Geweigerd. De gast krijgt geen toegang en geen automatische mail.</p>';
    }
    $t = toegang($id);
}

$bron = $t['bron'] === 'airbnb' ? 'Airbnb, bevestigingscode ' . $t['referentie'] : ($t['bron'] === 'site' ? 'rechtstreekse boeking via seafox.be' : 'zelf toegevoegd');
$html = '<h1>Toegang tot het sleutelkluisje</h1><p><span class="label">' . h(toegang_status_nl($t['status'])) . '</span></p>' . $melding
    . '<div class="kaart"><b>' . h(apt_naam($t['appartement'])) . '</b><br>'
    . 'Van ' . h(venster_tekst($t['start'])) . '<br>tot ' . h(venster_tekst($t['einde'])) . '<br>'
    . h($t['voornaam'] . ' ' . $t['achternaam']) . ' · <a href="mailto:' . h($t['email']) . '">' . h($t['email']) . '</a><br>'
    . '<span class="dim">' . h($bron) . '</span></div>';
if ($t['status'] === 'wacht') {
    $verborgen = '<input type="hidden" name="id" value="' . $id . '"><input type="hidden" name="t" value="' . h($code) . '">';
    $html .= '<form method="post">' . $verborgen . '<button name="actie" value="goed">Toegang geven</button>'
        . '<button class="neen" name="actie" value="weiger">Weigeren</button></form>';
}
pagina('Sleutel', $html . '<p class="dim">Alle aanvragen: <a href="../beheer/?p=sleutels">beheer</a>.</p>');
