<?php
// Wordt getoond op /ical/207.ics, /ical/301.ics en /ical/303.ics (zie .htaccess).
// Airbnb leest dit adres en blokkeert zo de nachten die rechtstreeks geboekt zijn.
require __DIR__ . '/_start.php';
$apt = (string) ($_GET['id'] ?? '');
if (!isset(appartementen()[$apt])) {
    http_response_code(404);
    exit;
}
header('Content-Type: text/calendar; charset=utf-8');
header('Cache-Control: no-cache');
echo maak_ical($apt);
