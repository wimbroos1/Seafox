<?php
// De link uit de mail aan Wim: bevestigen of weigeren van één aanvraag.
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
    if ($actie === 'bevestig') {
        $melding = bevestig($a)
            ? '<p class="ok">Bevestigd. De gast krijgt een mail en de nachten staan in de agenda voor Airbnb.</p>'
            : '<p class="fout">Niet bevestigd: deze periode is intussen bezet (bijvoorbeeld via Airbnb). Weiger de aanvraag of neem contact op met de gast.</p>';
    } elseif ($actie === 'weiger') {
        weiger($a);
        $melding = '<p class="ok">Geweigerd. De gast krijgt een vriendelijke mail.</p>';
    }
    $a = aanvraag($id);
}

$status = ['nieuw' => 'Wacht op jouw antwoord', 'bevestigd' => 'Bevestigd', 'geweigerd' => 'Geweigerd', 'geannuleerd' => 'Geannuleerd'][$a['status']] ?? $a['status'];
$knoppen = '';
if ($a['status'] === 'nieuw') {
    $vrij = is_vrij($a['appartement'], $a['aankomst'], $a['vertrek']);
    $knoppen = ($vrij ? '<p class="ok">De periode is nog vrij.</p>' : '<p class="fout">Let op: deze periode is intussen bezet.</p>')
        . '<form method="post"><input type="hidden" name="id" value="' . $id . '"><input type="hidden" name="t" value="' . h($code) . '">'
        . '<button name="actie" value="bevestig">Bevestigen</button><button class="neen" name="actie" value="weiger">Weigeren</button></form>';
}
pagina('Aanvraag', "<h1>Aanvraag</h1><p><span class=\"label\">" . h($status) . "</span></p>$melding" . aanvraag_html($a) . $knoppen
    . '<p class="dim">Alle aanvragen en boekingen: <a href="../beheer/">beheer</a>.</p>');
