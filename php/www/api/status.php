<?php
// Kleine controle na de overstap: werkt PHP, de database en de agenda? Toont geen geheime gegevens.
require __DIR__ . '/_start.php';
$ok = true;
$uit = ['php' => PHP_VERSION];
try {
    $uit['database'] = db()->getAttribute(PDO::ATTR_DRIVER_NAME);
    $uit['appartementen'] = array_keys(appartementen());
    $uit['airbnb_links'] = count(array_filter((array) cfg('airbnb_ical')));
    $uit['laatste_sync'] = instelling('laatste_sync');
    $uit['beheer_wachtwoord'] = cfg('beheer_wachtwoord_hash') ? 'ingesteld' : 'ONTBREEKT';
    $uit['mail'] = function_exists('mail') ? 'beschikbaar' : 'ONTBREEKT';
    $uit['mail_via'] = (cfg('smtp')['wachtwoord'] ?? '') !== '' ? 'mailbox' : 'webserver';
    $uit['mail_status'] = instelling('mail_status');
} catch (Throwable $e) {
    $ok = false;
    $uit['fout'] = 'Database werkt niet: ' . $e->getMessage();
}
json_antwoord(['ok' => $ok] + $uit, $ok ? 200 : 500);
