<?php
// Seafox: koppeling met OnFact, Wims facturatieprogramma. Maakt een factuur voor een zakelijke boeking.
// API: https://onfact.stoplight.io (POST /v1/invoices.json). De sleutel en de bedrijfs-UUID komen uit de
// GitHub-secrets ONFACT_API_KEY en ONFACT_COMPANY_UUID (via config.php), nooit uit de repo.
declare(strict_types=1);

function onfact_ingesteld(): bool
{
    $o = (array) cfg('onfact', []);
    return trim((string) ($o['sleutel'] ?? '')) !== '' && trim((string) ($o['uuid'] ?? '')) !== '';
}

function onfact_verzoek(string $methode, string $pad, ?array $body = null, array $koppen = []): array
{
    $o = (array) cfg('onfact', []);
    $ch = curl_init(rtrim((string) ($o['url'] ?? 'https://api5.onfact.be/v1'), '/') . $pad);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $methode,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_HTTPHEADER => array_merge([
            'Accept: application/json',
            'Content-Type: application/json',
            'X-SESSION-KEY: ' . trim((string) $o['sleutel']),
            'X-COMPANY-UUID: ' . trim((string) $o['uuid']),
        ], $koppen),
    ]);
    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE));
    }
    $uit = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $fout = curl_error($ch);
    curl_close($ch);
    if ($uit === false) {
        throw new RuntimeException('OnFact is niet bereikbaar (' . $fout . ').');
    }
    $json = json_decode((string) $uit, true);
    if ($code >= 400 || !is_array($json)) {
        $uitleg = [401 => 'de API-sleutel klopt niet', 403 => 'geen toegang: kijk de Company UUID na', 429 => 'te veel verzoeken, probeer het zo opnieuw'][$code] ?? '';
        $bericht = is_array($json) ? (string) ($json['message'] ?? $json['error'] ?? json_encode($json, JSON_UNESCAPED_UNICODE)) : mb_substr((string) $uit, 0, 200);
        throw new RuntimeException("OnFact antwoordde met fout $code" . ($uitleg ? " ($uitleg)" : '') . ': ' . $bericht);
    }
    return $json;
}

// Het vrije adresveld ("Kerkstraat 1\n8370 Blankenberge") opsplitsen in straat, postcode en gemeente.
function splits_adres(string $adres): array
{
    $lijnen = array_values(array_filter(array_map('trim', preg_split('/[\r\n,]+/', $adres))));
    $uit = ['straat' => '', 'nummer' => '', 'postcode' => '', 'gemeente' => ''];
    foreach ($lijnen as $i => $l) {
        if ($uit['postcode'] === '' && preg_match('/^(?:[A-Z]{1,2}-)?(\d{4}\s?[A-Z]{2}(?=\s)|\d{4,5})\s+(.+)$/u', $l, $m)) {
            $uit['postcode'] = $m[1];
            $uit['gemeente'] = $m[2];
            unset($lijnen[$i]);
        }
    }
    $straat = (string) (array_values($lijnen)[0] ?? '');
    if (preg_match('/^(.*?\D)\s+(\d+\S*(?:\s*(?:bus|bte|b)\s*\S+)?)$/iu', $straat, $m)) {
        $uit['straat'] = trim($m[1]);
        $uit['nummer'] = trim($m[2]);
    } else {
        $uit['straat'] = $straat;
    }
    return $uit;
}

function land_uit_btw(string $btw): string
{
    $map = ['BE' => 'BEL', 'NL' => 'NLD', 'FR' => 'FRA', 'DE' => 'DEU', 'LU' => 'LUX', 'GB' => 'GBR', 'XI' => 'GBR', 'IT' => 'ITA', 'ES' => 'ESP', 'AT' => 'AUT'];
    return $map[strtoupper(substr($btw, 0, 2))] ?? 'BEL';
}

// Maakt de factuur in OnFact. Geeft het factuurnummer terug (of het OnFact-nummer van het document).
function maak_onfact_factuur(array $a): string
{
    if (!onfact_ingesteld()) {
        throw new RuntimeException('OnFact is nog niet gekoppeld: zet de GitHub-secrets ONFACT_API_KEY en ONFACT_COMPANY_UUID.');
    }
    if (!is_bedrijf($a) || $a['status'] !== 'bevestigd' || empty($a['totaal'])) {
        throw new RuntimeException('Alleen voor een geboekte zakelijke boeking met een prijs.');
    }
    $tarief = (string) betaal_instellingen()['factuur_btw'];
    if ($tarief === '') {
        throw new RuntimeException('Kies eerst bij Instellingen welk btw-tarief op je facturen moet.');
    }
    $btw = $tarief === 'vrij' ? 0 : (int) $tarief;
    $taal = in_array($a['taal'], ['nl', 'fr', 'en', 'de'], true) ? $a['taal'] : 'en';
    $T = offerte_teksten()[$taal];
    $n = nachten($a['aankomst'], $a['vertrek']);
    $periode = gast_datum($a['aankomst'], $taal) . ' - ' . gast_datum($a['vertrek'], $taal);
    $lijnen = [];
    foreach (lijnen_van($a) as $soort => $cent) {
        if ((int) $cent === 0) {
            continue;
        }
        $lijnen[] = [
            'quantity' => 1,
            'name' => ($soort === 'verblijf' ? $T['lijn']['verblijf']($n) . ' · ' . apt_naam($a['appartement']) : $T['lijn'][$soort]),
            'text' => $soort === 'verblijf' ? h($periode) : '',
            'price' => round((int) $cent / 100, 2),
            'vat' => $soort === 'taks' ? 0 : $btw, // toeristenbelasting is geen btw-plichtige dienst
        ];
    }
    $adres = splits_adres((string) $a['adres']);
    $body = [
        'customer_name' => (string) $a['bedrijf'],
        'customer_attn' => (string) $a['naam'],
        'customer_street' => $adres['straat'],
        'customer_streetnumber' => $adres['nummer'],
        'customer_citycode' => $adres['postcode'],
        'customer_city' => $adres['gemeente'],
        'customer_vat' => (string) ($a['btw'] ?? ''),
        'customer_email' => (string) $a['email'],
        'country_id' => land_uit_btw((string) ($a['btw'] ?? '')),
        'vattype' => 'incl',
        'eid' => 'seafox-' . $a['id'],
        'nota' => 'Seafox-boeking ' . $a['id'] . ': ' . apt_naam($a['appartement']) . ', ' . $a['aankomst'] . ' tot ' . $a['vertrek'],
        'invoice_lines' => $lijnen,
    ];
    if ($tarief === 'vrij') {
        $body['vat_exception'] = 'NA';
    }
    $ant = onfact_verzoek('POST', '/invoices.json', $body, ['X-ACTIONS: FIND-OR-CREATE-CUSTOMER']);
    $id = (int) ($ant['id'] ?? 0);
    if ($id <= 0) {
        throw new RuntimeException('OnFact gaf geen factuurnummer terug.');
    }
    $nummer = '';
    try {
        $f = onfact_verzoek('GET', "/invoices/$id.json");
        $nummer = (string) ($f['number_formatted'] ?? $f['formatted_number'] ?? $f['number'] ?? '');
    } catch (Throwable) {
        // De factuur bestaat; het nummer is alleen ter info.
    }
    $label = $nummer !== '' ? $nummer : "OnFact-document $id";
    db()->prepare('UPDATE aanvragen SET factuur = ? WHERE id = ?')->execute([mb_substr($label, 0, 100), $a['id']]);
    return $label;
}
