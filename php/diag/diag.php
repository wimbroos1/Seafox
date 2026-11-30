<?php
// Tijdelijke controle op OVH: wordt geüpload, één keer opgevraagd en meteen weer gewist.
// Toont geen namen of volledige e-mailadressen (de logboeken van GitHub zijn openbaar).
declare(strict_types=1);
require __DIR__ . '/_start.php';
header('Content-Type: text/plain; charset=UTF-8');
$mask = fn(string $e): string => preg_replace('/^(.).*(@.*)$/', '$1***$2', $e);
echo "mail_test: " . var_export((bool) cfg('mail_test'), true) . "\n";
echo "afzender: " . afzender_email() . "\n";
echo "melding naar: " . $mask(melding_email()) . "\n";
echo "sendmail_path: " . ini_get('sendmail_path') . "\n";
echo "mail() bestaat: " . (function_exists('mail') ? 'ja' : 'nee') . "\n";
echo "laatste_sync: " . instelling('laatste_sync') . "  laatste_poging: " . instelling('laatste_poging') . "\n";
$r = db()->query("SELECT status, COUNT(*) n FROM aanvragen GROUP BY status")->fetchAll();
echo "aanvragen per status: " . json_encode($r) . "\n";
foreach (db()->query("SELECT id, status, aangemaakt, taal, email FROM aanvragen ORDER BY id DESC LIMIT 5")->fetchAll() as $a) {
    echo "  #{$a['id']} {$a['status']} {$a['aangemaakt']} {$a['taal']} " . $mask($a['email']) . "\n";
}
$f = data_dir() . '/mail.log';
echo "mail.log: " . (is_file($f) ? filesize($f) . ' bytes' : 'geen') . "\n";
error_clear_last();
$ok = stuur_mail(melding_email(), 'Seafox testmail ' . date('H:i'), "Hallo Wim,\n\nDit is een testmail van de website seafox.be.\nKomt hij aan, dan werkt het versturen van mails.\n");
echo "testmail naar melding-adres: " . ($ok ? 'mail() gaf true' : 'mail() gaf FALSE') . "\n";
echo "laatste fout: " . json_encode(error_get_last()) . "\n";
