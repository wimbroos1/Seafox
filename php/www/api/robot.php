<?php
// Het aanspreekpunt van de sleutelrobot (robot/sleutelrobot.mjs, gestart door GitHub).
// De robot haalt hier zijn taken op en meldt hoe ze afliepen. Hij bewijst wie hij is met de geheime sleutel
// uit de GitHub-secret SEAFOX_ROBOT_SLEUTEL, in de kop X-Seafox-Robot. Zonder die secret staat dit adres uit.
//
//   GET  ?actie=taken      wat er te doen is: per taak de gast, het kluisje en het venster
//   POST ?actie=resultaat  {"id": 12, "ok": true} of {"id": 12, "ok": false, "fout": "..."}
//   POST ?actie=melding    {"fout": "..."}   een algemeen probleem, bijvoorbeeld aanmelden lukt niet
//   POST ?actie=gezond     de robot kon aanmelden in het portaal: een eerdere melding is opgelost
require __DIR__ . '/_start.php';

$sleutel = (string) cfg('robot_sleutel');
if ($sleutel === '') {
    json_antwoord(['ok' => false, 'fout' => 'uit'], 404);
}
$kreeg = (string) ($_SERVER['HTTP_X_SEAFOX_ROBOT'] ?? '');
if ($kreeg === '' || !hash_equals($sleutel, $kreeg)) {
    usleep(400000);
    json_antwoord(['ok' => false, 'fout' => 'sleutel'], 403);
}
zet_instelling('robot_laatst', nu());

$actie = (string) ($_GET['actie'] ?? '');
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $actie === 'taken') {
    $s = sleutel_instellingen();
    json_antwoord([
        'ok' => true,
        'actief' => $s['actief'] === 'ja',
        'sloten' => array_values(array_unique(array_filter(array_map('trim', array_map('strval', $s['sloten']))))),
        'taken' => robot_taken(),
    ]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_antwoord(['ok' => false, 'fout' => 'methode'], 405);
}
$in = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($in)) {
    json_antwoord(['ok' => false, 'fout' => 'formaat'], 400);
}
switch ($actie) {
    case 'resultaat':
        json_antwoord(robot_resultaat((int) ($in['id'] ?? 0), !empty($in['ok']), (string) ($in['fout'] ?? '')));
    case 'melding':
        robot_melding((string) ($in['fout'] ?? ''));
        json_antwoord(['ok' => true]);
    case 'gezond':
        zet_instelling('robot_fout', '');
        zet_instelling('robot_gemeld', '');
        json_antwoord(['ok' => true]);
}
json_antwoord(['ok' => false, 'fout' => 'actie'], 400);
