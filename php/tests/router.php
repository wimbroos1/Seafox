<?php
// Alleen voor lokale tests met de ingebouwde PHP-server: doet wat .htaccess op OVH doet.
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('#^/ical/(207|301|303)\.ics$#', $p, $m)) { $_GET['id'] = $m[1]; require __DIR__ . '/../../dist/www/api/ical.php'; return true; }
if ($p === '/data/availability.json') { require __DIR__ . '/../../dist/www/api/beschikbaarheid.php'; return true; }
if (str_starts_with($p, '/api/_') || $p === '/data/direct-bookings.json') { http_response_code(403); return true; }
if ($p === '/beheer/' ) { require __DIR__ . '/../../dist/www/beheer/index.php'; return true; }
if ($p === '/aanbod/' ) { require __DIR__ . '/../../dist/www/aanbod/index.php'; return true; }
if ($p === '/sleutel/' ) { require __DIR__ . '/../../dist/www/sleutel/index.php'; return true; }
return false;
