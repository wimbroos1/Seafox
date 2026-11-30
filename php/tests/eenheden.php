<?php
// Rekenhulpjes van de PHP-versie, zonder webserver. Start via php/tests/run.sh.
declare(strict_types=1);
$fails = 0;
function check(string $naam, bool $ok, string $extra = ''): void
{
    global $fails;
    echo ($ok ? "ok   " : "FOUT ") . $naam . ($ok || $extra === '' ? '' : "  -> $extra") . "\n";
    if (!$ok) $fails++;
}
require getenv('SEAFOX_PRIVE') . '/lib.php';
$o = ogm(42);
$cijfers = preg_replace('/\D/', '', $o);
check('gestructureerde mededeling klopt (modulo 97)', strlen($cijfers) === 12 && ((int) substr($cijfers, 0, 10) % 97 ?: 97) === (int) substr($cijfers, 10), $o);
check('IBAN-controle', iban_ok('BE68 5390 0754 7034') && iban_ok('NL91ABNA0417164300') && !iban_ok('BE68 5390 0754 7035'));
check('bedragen lezen', lees_euro('1.234,50') === 123450 && lees_euro('1234.5') === 123450 && lees_euro('€ 80') === 8000 && lees_euro('') === null && lees_euro('abc') === null);
check('euro in vier talen', euro(123450) === '€ 1.234,50' && euro(123450, 'en') === '€1,234.50' && euro(123450, 'de') === "1.234,50\u{a0}€");
$kort = betaalplan(['totaal' => 50000, 'aankomst' => date('Y-m-d', strtotime('+3 days')), 'aanvaard_op' => null], vandaag());
check('aankomst binnen enkele dagen: alles in één keer', $kort['eenmalig'] && $kort['totaal'] === 50000, json_encode($kort));
$lang = betaalplan(['totaal' => 50000, 'aankomst' => date('Y-m-d', strtotime('+40 days')), 'aanvaard_op' => null], vandaag());
check('later: 10% voorschot en saldo 2 dagen voor aankomst', !$lang['eenmalig'] && $lang['voorschot'] === 5000 && $lang['saldo'] === 45000 && $lang['saldo_tegen'] === date('Y-m-d', strtotime('+38 days')), json_encode($lang));
$sleutels = fn($t) => array_keys($t);
$OT = offerte_teksten();
check('teksten van het prijsvoorstel in vier talen volledig', $sleutels($OT['nl']) === $sleutels($OT['fr']) && $sleutels($OT['nl']) === $sleutels($OT['en']) && $sleutels($OT['nl']) === $sleutels($OT['de']));

$ad = splits_adres("Rue de la Loi 16 bte 2\n1000 Bruxelles");
check('adres splitsen', $ad === ['straat' => 'Rue de la Loi', 'nummer' => '16 bte 2', 'postcode' => '1000', 'gemeente' => 'Bruxelles'], json_encode($ad));
$ad = splits_adres('Hoofdstraat 5, 1234 AB Amsterdam');
check('adres splitsen (Nederland)', $ad['straat'] === 'Hoofdstraat' && $ad['nummer'] === '5' && $ad['postcode'] === '1234 AB' && $ad['gemeente'] === 'Amsterdam', json_encode($ad));
check('land uit btw-nummer', land_uit_btw('NL123') === 'NLD' && land_uit_btw('') === 'BEL');
echo $fails ? "\n$fails test(s) mislukt\n" : "\nRekenhulpjes in orde\n";
exit($fails ? 1 : 0);
