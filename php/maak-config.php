<?php
// Maakt seafox-prive/config.php uit de GitHub-secrets, tijdens de deploy. Toont zelf nooit een geheim.
// Gebruik: php php/maak-config.php > dist/prive/config.php
declare(strict_types=1);
$env = fn(string $k) => trim((string) getenv($k));
$ww = $env('SEAFOX_BEHEER_WACHTWOORD');
$cfg = [
    'airbnb_ical' => array_filter([
        '207' => $env('AIRBNB_ICAL_207'),
        '301' => $env('AIRBNB_ICAL_301'),
        '303' => $env('AIRBNB_ICAL_303'),
    ]),
    'beheer_wachtwoord_hash' => $ww === '' ? '' : password_hash($ww, PASSWORD_DEFAULT),
    'melding_email' => $env('SEAFOX_MELDING_EMAIL'),
    'smtp' => ['host' => 'ssl0.ovh.net', 'poort' => 465, 'gebruiker' => '', 'wachtwoord' => $env('SEAFOX_SMTP_WACHTWOORD')],
    'onfact' => ['sleutel' => $env('ONFACT_API_KEY'), 'uuid' => $env('ONFACT_COMPANY_UUID')],
    'robot_sleutel' => $env('SEAFOX_ROBOT_SLEUTEL'),
    'db' => $env('OVH_DB_HOST') === '' ? ['dsn' => '', 'user' => '', 'pass' => ''] : [
        'dsn' => 'mysql:host=' . $env('OVH_DB_HOST') . ';dbname=' . $env('OVH_DB_NAME') . ';charset=utf8mb4',
        'user' => $env('OVH_DB_USER'),
        'pass' => $env('OVH_DB_PASSWORD'),
    ],
];
echo "<?php\n// Automatisch gemaakt door de deploy uit de GitHub-secrets. Niet met de hand aanpassen.\nreturn " . var_export($cfg, true) . ";\n";
fwrite(STDERR, 'config: ' . count($cfg['airbnb_ical']) . " Airbnb-links, wachtwoord " . ($ww === '' ? 'ONTBREEKT' : 'ingesteld') . ', OnFact ' . ($cfg['onfact']['sleutel'] !== '' && $cfg['onfact']['uuid'] !== '' ? 'ingesteld' : 'niet ingesteld') . ', sleutelrobot ' . ($cfg['robot_sleutel'] !== '' ? 'ingesteld' : 'niet ingesteld') . ', mail via ' . ($cfg['smtp']['wachtwoord'] !== '' ? 'mailbox' : 'webserver') . ', database ' . ($cfg['db']['dsn'] ? 'MySQL' : 'SQLite') . "\n");
