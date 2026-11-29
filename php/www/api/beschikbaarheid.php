<?php
// Wordt getoond op het adres /data/availability.json (zie .htaccess): de bezette nachten per appartement,
// in hetzelfde formaat als vroeger op GitHub Pages, zodat de kalenders op de site niets merken.
require __DIR__ . '/_start.php';
sync_als_nodig();
header('Cache-Control: public, max-age=60');
json_antwoord(beschikbaarheid());
