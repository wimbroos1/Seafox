<?php
// Seafox: prijsvoorstellen (offertes), betalingen en facturatiegegevens.
//
// Verloop van een aanvraag (kolom status in de tabel aanvragen):
//   nieuw        de gast heeft het formulier verstuurd
//   offerte      Wim heeft een prijs voorgesteld; de nachten zijn als "optie" vastgehouden tot geldig_tot
//   bevestigd    de gast heeft de prijs aanvaard (of Wim bevestigde zonder prijs)
//   afgewezen    de gast heeft de prijs niet aanvaard
//   verlopen     de gast heeft niet op tijd geantwoord; de nachten zijn weer vrij
//   geweigerd    Wim heeft de aanvraag geweigerd
//   geannuleerd  de boeking is achteraf geschrapt
//
// Bedragen staan overal in eurocent (gehele getallen), zodat er nooit afrondingsfouten zijn.
declare(strict_types=1);

const LIJN_SOORTEN = ['verblijf', 'schoonmaak', 'hond', 'taks', 'korting'];

// ---------------------------------------------------------------- instellingen (in de database, nooit in de repo)

function json_instelling(string $sleutel, array $standaard): array
{
    $v = json_decode((string) instelling($sleutel, '{}'), true);
    return array_replace_recursive($standaard, is_array($v) ? $v : []);
}

function betaal_instellingen(): array
{
    return json_instelling('betaling', [
        'houder' => '',          // op naam van
        'iban' => '',
        'bic' => '',
        'voorschot_pct' => 10,   // voorschot in procent van het totaal
        'voorschot_dagen' => 3,  // voorschot betalen binnen zoveel dagen na het aanvaarden
        'saldo_dagen' => 2,      // de rest ten laatste zoveel dagen voor aankomst
        'geldig_dagen' => 3,     // zo lang kan de gast een prijsvoorstel aanvaarden (en houden we de nachten vast)
        'airbnb_korting' => 20,  // zoveel procent onder de Airbnb-prijs
        'auto_offerte' => 'nee', // ja: elke aanvraag voor een vrije periode krijgt meteen de berekende prijs
        'factuur_btw' => '',     // btw op facturen in OnFact: 'vrij' (niet btw-plichtig), '6' of '21'; leeg = nog niet gekozen
    ]);
}

function prijs_instellingen(): array
{
    $apts = [];
    foreach (apt_ids() as $id) {
        $apts[$id] = ['week' => 0, 'weekend' => 0, 'schoonmaak' => 0];
    }
    $p = json_instelling('prijzen', ['apts' => $apts, 'hond' => 0, 'taks' => 0, 'seizoenen' => []]);
    $p['seizoenen'] = array_values(array_filter((array) $p['seizoenen'], fn($s) => is_iso($s['van'] ?? '') && is_iso($s['tot'] ?? '')));
    return $p;
}

function iban_ok(string $iban): bool
{
    $iban = strtoupper(preg_replace('/\s+/', '', $iban));
    if (!preg_match('/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/', $iban)) {
        return false;
    }
    $num = '';
    foreach (str_split(substr($iban, 4) . substr($iban, 0, 4)) as $c) {
        $num .= ctype_alpha($c) ? (string) (ord($c) - 55) : $c;
    }
    $rest = 0;
    foreach (str_split($num, 7) as $deel) {
        $rest = (int) (($rest . $deel) % 97);
    }
    return $rest === 1;
}

function iban_mooi(string $iban): string
{
    return trim(chunk_split(strtoupper(preg_replace('/\s+/', '', $iban)), 4, ' '));
}

// "1.234,50", "1234.5", "€ 80" -> eurocent. Leeg of onleesbaar -> null.
function lees_euro(string $s): ?int
{
    $s = trim(str_replace(['€', ' ', "\u{a0}"], '', $s));
    if ($s === '') {
        return null;
    }
    if (preg_match('/^-?\d{1,3}(\.\d{3})+(,\d{1,2})?$/', $s)) {      // 1.234,50
        $s = str_replace(['.', ','], ['', '.'], $s);
    } elseif (preg_match('/^-?\d{1,3}(,\d{3})+(\.\d{1,2})?$/', $s)) { // 1,234.50
        $s = str_replace(',', '', $s);
    } else {
        $s = str_replace(',', '.', $s);
    }
    if (!is_numeric($s)) {
        return null;
    }
    return (int) round((float) $s * 100);
}

// Voor invulvelden in het beheer: 1234.5 euro -> "1234,50".
function euro_veld(int $cent): string
{
    return number_format($cent / 100, 2, ',', '');
}

function euro(int $cent, string $taal = 'nl'): string
{
    $neg = $cent < 0 ? '-' : '';
    $cent = abs($cent);
    $heel = intdiv($cent, 100);
    $dec = str_pad((string) ($cent % 100), 2, '0', STR_PAD_LEFT);
    return match ($taal) {
        'en' => '€' . $neg . number_format($heel, 0, '.', ',') . '.' . $dec,
        'fr' => $neg . number_format($heel, 0, ',', "\u{202f}") . ',' . $dec . "\u{a0}€",
        'de' => $neg . number_format($heel, 0, ',', '.') . ',' . $dec . "\u{a0}€",
        default => '€ ' . $neg . number_format($heel, 0, ',', '.') . ',' . $dec,
    };
}

// ---------------------------------------------------------------- prijs berekenen

// De nachtprijs volgens Wims eigen prijsregels: eerst een seizoen (periode) met een prijs voor dit appartement,
// anders de weekendprijs (nachten van vrijdag en zaterdag) of de weekprijs.
function nachtprijs(string $apt, string $nacht, ?array $p = null): int
{
    $p ??= prijs_instellingen();
    foreach ($p['seizoenen'] as $s) {
        $prijs = (int) ($s['prijzen'][$apt] ?? 0);
        if ($prijs > 0 && $nacht >= $s['van'] && $nacht <= $s['tot']) {
            return $prijs;
        }
    }
    $r = $p['apts'][$apt] ?? ['week' => 0, 'weekend' => 0];
    $weekend = in_array((int) date('N', strtotime($nacht . ' 12:00')), [5, 6], true);
    return (int) (($weekend && (int) $r['weekend'] > 0) ? $r['weekend'] : $r['week']);
}

// Stelt de lijnen van een prijsvoorstel voor. Met $airbnbNacht (gemiddelde nachtprijs die Wim in zijn
// Airbnb-agenda ziet) wordt het verblijf die prijs min de ingestelde korting.
function bereken_prijs(array $a, ?int $airbnbNacht = null): array
{
    $p = prijs_instellingen();
    $n = nachten($a['aankomst'], $a['vertrek']);
    $ontbreekt = false;
    if ($airbnbNacht !== null && $airbnbNacht > 0) {
        $korting = (int) betaal_instellingen()['airbnb_korting'];
        $verblijf = (int) round($airbnbNacht * $n * (100 - $korting) / 100);
    } else {
        $verblijf = 0;
        for ($d = $a['aankomst']; $d < $a['vertrek']; $d = date('Y-m-d', strtotime($d . ' 12:00 +1 day'))) {
            $prijs = nachtprijs($a['appartement'], $d, $p);
            $ontbreekt = $ontbreekt || $prijs <= 0;
            $verblijf += $prijs;
        }
    }
    return [
        'lijnen' => [
            'verblijf' => $verblijf,
            'schoonmaak' => (int) ($p['apts'][$a['appartement']]['schoonmaak'] ?? 0),
            'hond' => !empty($a['hond']) ? (int) $p['hond'] : 0,
            'taks' => (int) $p['taks'] * (int) $a['volwassenen'] * $n,
            'korting' => 0,
        ],
        'onvolledig' => $ontbreekt,
    ];
}

function totaal(array $lijnen): int
{
    return array_sum(array_map('intval', $lijnen));
}

// ---------------------------------------------------------------- betaalplan en mededeling

// Belgische gestructureerde mededeling (+++123/4567/89012+++) op basis van het nummer van de aanvraag.
function ogm(int $id): string
{
    $basis = str_pad((string) (100000 + $id), 10, '0', STR_PAD_LEFT);
    $check = (int) ($basis % 97);
    $check = $check === 0 ? 97 : $check;
    $s = $basis . str_pad((string) $check, 2, '0', STR_PAD_LEFT);
    return '+++' . substr($s, 0, 3) . '/' . substr($s, 3, 4) . '/' . substr($s, 7, 5) . '+++';
}

// Voorschot en saldo met hun uiterste dag. Is de aankomst zo dichtbij dat het saldo eerder of tegelijk met
// het voorschot vervalt, dan wordt het één betaling van het volledige bedrag.
function betaalplan(array $a, ?string $aanvaard = null): array
{
    $b = betaal_instellingen();
    $totaal = (int) $a['totaal'];
    $vanaf = substr($aanvaard ?? $a['aanvaard_op'] ?? vandaag(), 0, 10);
    $voorschotTegen = date('Y-m-d', strtotime($vanaf . ' 12:00 +' . (int) $b['voorschot_dagen'] . ' days'));
    $saldoTegen = date('Y-m-d', strtotime($a['aankomst'] . ' 12:00 -' . (int) $b['saldo_dagen'] . ' days'));
    if ($saldoTegen <= $voorschotTegen) {
        return ['eenmalig' => true, 'totaal' => $totaal, 'tegen' => max($saldoTegen, $vanaf)];
    }
    $voorschot = (int) round($totaal * (int) $b['voorschot_pct'] / 100);
    return [
        'eenmalig' => false, 'totaal' => $totaal,
        'voorschot' => $voorschot, 'voorschot_tegen' => $voorschotTegen,
        'saldo' => $totaal - $voorschot, 'saldo_tegen' => $saldoTegen,
    ];
}

function is_bedrijf(array $a): bool
{
    return trim((string) ($a['bedrijf'] ?? '')) !== '';
}

// ---------------------------------------------------------------- het prijsvoorstel

function offerte_code(int $id): string
{
    return substr(hash_hmac('sha256', "offerte:$id", geheime_sleutel()), 0, 32);
}

function offerte_link(array $a): string
{
    return basis_url() . '/aanbod/?id=' . $a['id'] . '&t=' . offerte_code((int) $a['id']);
}

function lijnen_van(array $a): array
{
    $l = json_decode((string) ($a['prijs'] ?? ''), true);
    return is_array($l) ? array_intersect_key($l, array_flip(LIJN_SOORTEN)) : [];
}

function haal_optie_weg(int $aanvraagId): void
{
    db()->prepare("DELETE FROM boekingen WHERE aanvraag_id = ? AND bron = 'optie'")->execute([$aanvraagId]);
}

// Verstuurt (of vernieuwt) een prijsvoorstel. Houdt de nachten vast als optie, zodat ook Airbnb ze
// meteen als bezet ziet. Geeft een foutmelding terug, of null als het gelukt is.
function stuur_offerte(array $a, array $lijnen): ?string
{
    if (!in_array($a['status'], ['nieuw', 'offerte'], true)) {
        return 'Deze aanvraag is al afgehandeld.';
    }
    $lijnen = array_map('intval', array_intersect_key($lijnen + array_fill_keys(LIJN_SOORTEN, 0), array_flip(LIJN_SOORTEN)));
    $lijnen['korting'] = -abs($lijnen['korting']);
    $totaal = totaal($lijnen);
    if ($totaal <= 0) {
        return 'Het totaal moet meer dan 0 euro zijn.';
    }
    if (!is_bedrijf($a) && !iban_ok(betaal_instellingen()['iban'])) {
        return 'Vul eerst je rekeningnummer in bij Instellingen: de gast krijgt het na het aanvaarden.';
    }
    $pdo = db();
    haal_optie_weg((int) $a['id']);
    if (!is_vrij($a['appartement'], $a['aankomst'], $a['vertrek'])) {
        return 'Deze periode is intussen bezet (bijvoorbeeld via Airbnb).';
    }
    $dagen = (int) betaal_instellingen()['geldig_dagen'];
    $geldig = date('c', strtotime('+' . max(1, $dagen) . ' days'));
    $pdo->prepare('INSERT INTO boekingen (appartement, aankomst, vertrek, bron, aanvraag_id, notitie, aangemaakt) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$a['appartement'], $a['aankomst'], $a['vertrek'], 'optie', $a['id'], mb_substr('Optie: ' . $a['naam'], 0, 200), nu()]);
    $pdo->prepare("UPDATE aanvragen SET status = 'offerte', prijs = ?, totaal = ?, offerte_op = ?, geldig_tot = ?, behandeld = ? WHERE id = ?")
        ->execute([json_encode($lijnen), $totaal, nu(), $geldig, nu(), $a['id']]);
    $a = aanvraag((int) $a['id']);
    stuur_mail($a['email'], gast_tekst($a, 'offerte_onderwerp'), gast_tekst($a, 'offerte'), melding_email());
    return null;
}

function offerte_verlopen(array $a): bool
{
    return $a['status'] === 'offerte' && $a['geldig_tot'] && strtotime($a['geldig_tot']) < time();
}

// De gast aanvaardt. Geeft false als het voorstel intussen verlopen of ingetrokken is.
function aanvaard_offerte(array $a): bool
{
    if ($a['status'] === 'bevestigd') {
        return true;
    }
    if ($a['status'] !== 'offerte' || offerte_verlopen($a)) {
        return false;
    }
    $plan = betaalplan($a, vandaag());
    $pdo = db();
    $pdo->prepare("UPDATE boekingen SET bron = 'aanvraag', notitie = ? WHERE aanvraag_id = ? AND bron = 'optie'")
        ->execute([mb_substr($a['naam'], 0, 200), $a['id']]);
    $pdo->prepare("UPDATE aanvragen SET status = 'bevestigd', aanvaard_op = ?, voorschot = ?, voorschot_tegen = ?, saldo_tegen = ? WHERE id = ?")
        ->execute([nu(), $plan['eenmalig'] ? 0 : $plan['voorschot'], $plan['eenmalig'] ? null : $plan['voorschot_tegen'], $plan['eenmalig'] ? $plan['tegen'] : $plan['saldo_tegen'], $a['id']]);
    $a = aanvraag((int) $a['id']);
    $soort = is_bedrijf($a) ? 'aanvaard_bedrijf' : 'aanvaard_prive';
    stuur_mail($a['email'], gast_tekst($a, 'aanvaard_onderwerp'), gast_tekst($a, $soort), melding_email());
    mail_wim_aanvaard($a);
    toegang_voor_aanvraag($a);
    return true;
}

function wijs_offerte_af(array $a): void
{
    if ($a['status'] !== 'offerte') {
        return;
    }
    haal_optie_weg((int) $a['id']);
    db()->prepare("UPDATE aanvragen SET status = 'afgewezen', behandeld = ? WHERE id = ?")->execute([nu(), $a['id']]);
    stuur_mail(melding_email(), 'Prijsvoorstel niet aanvaard: ' . $a['naam'], "Hallo Wim,\n\n{$a['naam']} heeft het prijsvoorstel voor "
        . apt_naam($a['appartement']) . ' van ' . datum_nl($a['aankomst']) . ' tot ' . datum_nl($a['vertrek'])
        . " niet aanvaard. De nachten zijn weer vrij.\n\nAntwoord je op deze mail, dan gaat je antwoord naar de gast.\n", $a['email']);
}

// Wim trekt een voorstel in (bijvoorbeeld om een andere prijs te sturen kan hij het ook gewoon opnieuw versturen).
function trek_offerte_in(array $a): void
{
    if ($a['status'] !== 'offerte') {
        return;
    }
    haal_optie_weg((int) $a['id']);
    db()->prepare("UPDATE aanvragen SET status = 'geweigerd', behandeld = ? WHERE id = ?")->execute([nu(), $a['id']]);
    stuur_mail($a['email'], gast_tekst($a, 'geweigerd_onderwerp'), gast_tekst($a, 'geweigerd'), melding_email());
}

// Verlopen voorstellen: nachten weer vrij, Wim krijgt een mail. Draait bij elke synchronisatie.
function verloop_offertes(): void
{
    $st = db()->prepare("SELECT * FROM aanvragen WHERE status = 'offerte' AND geldig_tot < ?");
    $st->execute([nu()]);
    foreach ($st->fetchAll() as $a) {
        haal_optie_weg((int) $a['id']);
        db()->prepare("UPDATE aanvragen SET status = 'verlopen', behandeld = ? WHERE id = ?")->execute([nu(), $a['id']]);
        stuur_mail(melding_email(), 'Prijsvoorstel verlopen: ' . $a['naam'], "Hallo Wim,\n\n{$a['naam']} heeft het prijsvoorstel voor "
            . apt_naam($a['appartement']) . ' van ' . datum_nl($a['aankomst']) . ' tot ' . datum_nl($a['vertrek'])
            . " niet op tijd aanvaard. De nachten zijn weer vrij op de site en voor Airbnb.\n\n"
            . "Wil je de gast toch nog een kans geven? Antwoord op deze mail of stuur het voorstel opnieuw vanuit het beheer.\n", $a['email']);
    }
}

function apt_naam(string $id): string
{
    return appartementen()[$id]['name'] ?? $id;
}

function mail_wim_aanvaard(array $a): void
{
    $lijnen = [
        'Hallo Wim,',
        '',
        "{$a['naam']} heeft je prijsvoorstel aanvaard. De boeking is bevestigd.",
        '',
        'Appartement: ' . apt_naam($a['appartement']),
        'Periode: ' . datum_nl($a['aankomst']) . ' tot ' . datum_nl($a['vertrek']),
        'Totaal: ' . euro((int) $a['totaal']),
        '',
    ];
    if (is_bedrijf($a)) {
        array_push($lijnen, 'Dit is een ZAKELIJKE boeking: maak de factuur in OnFact' . (onfact_ingesteld() ? ' met de knop in het beheer (link hieronder).' : '.'), '', 'Bedrijf: ' . $a['bedrijf'], 'Btw-nummer: ' . ($a['btw'] ?: '-'), "Adres:\n" . $a['adres'], 'E-mail: ' . $a['email'], '');
    } else {
        $plan = betaalplan($a);
        $lijnen[] = 'De gast kreeg de betaalinstructies met mededeling ' . ogm((int) $a['id']) . ':';
        if ($plan['eenmalig']) {
            $lijnen[] = '- volledig bedrag ' . euro($plan['totaal']) . ' uiterlijk ' . datum_nl($plan['tegen']);
        } else {
            $lijnen[] = '- voorschot ' . euro($plan['voorschot']) . ' uiterlijk ' . datum_nl($plan['voorschot_tegen']);
            $lijnen[] = '- saldo ' . euro($plan['saldo']) . ' uiterlijk ' . datum_nl($plan['saldo_tegen']);
        }
        $lijnen[] = '';
        $lijnen[] = 'Komt het geld binnen, duid het dan aan in het beheer.';
    }
    $lijnen[] = basis_url() . '/beheer/?dossier=' . $a['id'];
    stuur_mail(melding_email(), 'Aanvaard: ' . apt_naam($a['appartement']) . ', ' . datum_nl($a['aankomst']), implode("\n", $lijnen), $a['email']);
}

// ---------------------------------------------------------------- teksten voor de gast (vier talen)

function offerte_teksten(): array
{
    return [
        'nl' => [
            'lijn' => ['verblijf' => fn($n) => "Verblijf, $n nachten", 'schoonmaak' => 'Eindschoonmaak', 'hond' => 'Hond', 'taks' => 'Toeristenbelasting', 'korting' => 'Korting'],
            'totaal' => 'Totaal',
            'offerte_onderwerp' => 'Je prijsvoorstel van Seafox',
            'offerte' => fn($d) => "Beste {$d['naam']},\n\nBedankt voor je aanvraag. Het appartement is vrij en we houden het voor je vast tot {$d['geldig']}.\n\n"
                . $d['samen'] . "\n" . $d['prijs'] . "\n" . $d['voorwaarden'] . "\n\nAanvaard je dit voorstel? Klik dan op deze link en bevestig:\n{$d['link']}\n\n"
                . "Pas na je aanvaarding is je verblijf geboekt. Vragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'voorwaarden_prive' => fn($d) => "Betaling per overschrijving: na je aanvaarding betaal je {$d['pct']}% voorschot, de rest ten laatste {$d['saldo_dagen']} dagen voor je aankomst. Je krijgt het rekeningnummer en de mededeling in de bevestiging.",
            'voorwaarden_bedrijf' => fn($d) => "Je boekt voor {$d['bedrijf']}. Na je aanvaarding krijg je een factuur.",
            'aanvaard_onderwerp' => 'Je verblijf bij Seafox is geboekt',
            'aanvaard_prive' => fn($d) => "Beste {$d['naam']},\n\nBedankt! Je verblijf is geboekt.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nBetaal per overschrijving:\n\nOp naam van: {$d['houder']}\nRekening (IBAN): {$d['iban']}\n" . ($d['bic'] ? "BIC: {$d['bic']}\n" : '') . "Mededeling: {$d['ogm']}\n\n" . $d['plan']
                . "\nGebruik altijd deze mededeling, dan zien we meteen dat de betaling van jou komt.\nVragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'aanvaard_bedrijf' => fn($d) => "Beste {$d['naam']},\n\nBedankt! Het verblijf is geboekt voor {$d['bedrijf']}.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nJe krijgt van ons een factuur per e-mail.\nVragen? Antwoord gewoon op deze mail.\n\nTot binnenkort in Blankenberge,\nSeafox\n",
            'plan_eenmalig' => fn($d) => "Bedrag: {$d['totaal']}, uiterlijk {$d['tegen']}.\n",
            'plan_twee' => fn($d) => "1. Voorschot: {$d['voorschot']}, uiterlijk {$d['voorschot_tegen']}.\n2. Saldo: {$d['saldo']}, uiterlijk {$d['saldo_tegen']}.\n",
            // De pagina waar de gast het voorstel aanvaardt
            'p_titel' => 'Je prijsvoorstel',
            'p_intro' => fn($d) => "Beste {$d['naam']}, dit is ons voorstel voor je verblijf. We houden het appartement voor je vast tot {$d['geldig']}.",
            'p_akkoord' => 'Ik ga akkoord met deze prijs en de betalingsvoorwaarden.',
            'p_aanvaard' => 'Aanvaarden en boeken',
            'p_afwijzen' => 'Liever niet',
            'p_afwijzen_zeker' => 'Wil je het voorstel echt niet aanvaarden? De nachten komen dan weer vrij.',
            'p_afwijzen_ja' => 'Ja, niet aanvaarden',
            'p_vink' => 'Vink eerst aan dat je akkoord gaat.',
            'p_geboekt' => 'Je verblijf is geboekt. De bevestiging met alle details staat in je mailbox.',
            'p_afgewezen' => 'Je hebt dit voorstel niet aanvaard. Bedankt om het te laten weten.',
            'p_verlopen' => 'Dit voorstel is verlopen. Antwoord op onze mail of vraag een nieuwe periode aan op seafox.be.',
            'p_weg' => 'Dit voorstel is niet meer geldig. Neem gerust contact met ons op.',
        ],
        'fr' => [
            'lijn' => ['verblijf' => fn($n) => "Séjour, $n nuits", 'schoonmaak' => 'Nettoyage final', 'hond' => 'Chien', 'taks' => 'Taxe de séjour', 'korting' => 'Réduction'],
            'totaal' => 'Total',
            'offerte_onderwerp' => 'Votre proposition de prix de Seafox',
            'offerte' => fn($d) => "Bonjour {$d['naam']},\n\nMerci pour votre demande. L'appartement est libre et nous vous le réservons jusqu'au {$d['geldig']}.\n\n"
                . $d['samen'] . "\n" . $d['prijs'] . "\n" . $d['voorwaarden'] . "\n\nVous acceptez cette proposition ? Cliquez sur ce lien et confirmez :\n{$d['link']}\n\n"
                . "Votre séjour n'est réservé qu'après votre acceptation. Une question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'voorwaarden_prive' => fn($d) => "Paiement par virement : après votre acceptation, vous versez un acompte de {$d['pct']} %, le solde au plus tard {$d['saldo_dagen']} jours avant votre arrivée. Vous recevrez le numéro de compte et la communication dans la confirmation.",
            'voorwaarden_bedrijf' => fn($d) => "Vous réservez pour {$d['bedrijf']}. Après votre acceptation, vous recevrez une facture.",
            'aanvaard_onderwerp' => 'Votre séjour chez Seafox est réservé',
            'aanvaard_prive' => fn($d) => "Bonjour {$d['naam']},\n\nMerci ! Votre séjour est réservé.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nVeuillez payer par virement :\n\nBénéficiaire : {$d['houder']}\nCompte (IBAN) : {$d['iban']}\n" . ($d['bic'] ? "BIC : {$d['bic']}\n" : '') . "Communication : {$d['ogm']}\n\n" . $d['plan']
                . "\nUtilisez toujours cette communication, nous verrons ainsi tout de suite que le paiement vient de vous.\nUne question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'aanvaard_bedrijf' => fn($d) => "Bonjour {$d['naam']},\n\nMerci ! Le séjour est réservé pour {$d['bedrijf']}.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nVous recevrez notre facture par e-mail.\nUne question ? Répondez simplement à cet e-mail.\n\nÀ bientôt à Blankenberge,\nSeafox\n",
            'plan_eenmalig' => fn($d) => "Montant : {$d['totaal']}, au plus tard le {$d['tegen']}.\n",
            'plan_twee' => fn($d) => "1. Acompte : {$d['voorschot']}, au plus tard le {$d['voorschot_tegen']}.\n2. Solde : {$d['saldo']}, au plus tard le {$d['saldo_tegen']}.\n",
            'p_titel' => 'Votre proposition de prix',
            'p_intro' => fn($d) => "Bonjour {$d['naam']}, voici notre proposition pour votre séjour. Nous vous réservons l'appartement jusqu'au {$d['geldig']}.",
            'p_akkoord' => "J'accepte ce prix et les conditions de paiement.",
            'p_aanvaard' => 'Accepter et réserver',
            'p_afwijzen' => 'Non merci',
            'p_afwijzen_zeker' => 'Vous ne souhaitez vraiment pas accepter la proposition ? Les nuits seront alors libérées.',
            'p_afwijzen_ja' => 'Oui, ne pas accepter',
            'p_vink' => "Cochez d'abord que vous êtes d'accord.",
            'p_geboekt' => 'Votre séjour est réservé. La confirmation avec tous les détails se trouve dans votre boîte mail.',
            'p_afgewezen' => "Vous n'avez pas accepté cette proposition. Merci de nous l'avoir fait savoir.",
            'p_verlopen' => "Cette proposition a expiré. Répondez à notre e-mail ou demandez une nouvelle période sur seafox.be.",
            'p_weg' => "Cette proposition n'est plus valable. N'hésitez pas à nous contacter.",
        ],
        'en' => [
            'lijn' => ['verblijf' => fn($n) => "Stay, $n nights", 'schoonmaak' => 'Final cleaning', 'hond' => 'Dog', 'taks' => 'Tourist tax', 'korting' => 'Discount'],
            'totaal' => 'Total',
            'offerte_onderwerp' => 'Your price proposal from Seafox',
            'offerte' => fn($d) => "Dear {$d['naam']},\n\nThank you for your request. The apartment is available and we are holding it for you until {$d['geldig']}.\n\n"
                . $d['samen'] . "\n" . $d['prijs'] . "\n" . $d['voorwaarden'] . "\n\nHappy with this proposal? Click this link and confirm:\n{$d['link']}\n\n"
                . "Your stay is only booked once you accept. Any questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'voorwaarden_prive' => fn($d) => "Payment by bank transfer: after accepting you pay a {$d['pct']}% deposit, and the rest no later than {$d['saldo_dagen']} days before arrival. You will receive the account number and payment reference in the confirmation.",
            'voorwaarden_bedrijf' => fn($d) => "You are booking for {$d['bedrijf']}. After accepting you will receive an invoice.",
            'aanvaard_onderwerp' => 'Your stay at Seafox is booked',
            'aanvaard_prive' => fn($d) => "Dear {$d['naam']},\n\nThank you! Your stay is booked.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nPlease pay by bank transfer:\n\nAccount holder: {$d['houder']}\nAccount (IBAN): {$d['iban']}\n" . ($d['bic'] ? "BIC: {$d['bic']}\n" : '') . "Reference: {$d['ogm']}\n\n" . $d['plan']
                . "\nAlways use this reference so we can see straight away that the payment is yours.\nAny questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'aanvaard_bedrijf' => fn($d) => "Dear {$d['naam']},\n\nThank you! The stay is booked for {$d['bedrijf']}.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nWe will send you an invoice by email.\nAny questions? Simply reply to this email.\n\nSee you soon in Blankenberge,\nSeafox\n",
            'plan_eenmalig' => fn($d) => "Amount: {$d['totaal']}, by {$d['tegen']}.\n",
            'plan_twee' => fn($d) => "1. Deposit: {$d['voorschot']}, by {$d['voorschot_tegen']}.\n2. Balance: {$d['saldo']}, by {$d['saldo_tegen']}.\n",
            'p_titel' => 'Your price proposal',
            'p_intro' => fn($d) => "Dear {$d['naam']}, here is our proposal for your stay. We are holding the apartment for you until {$d['geldig']}.",
            'p_akkoord' => 'I agree to this price and the payment terms.',
            'p_aanvaard' => 'Accept and book',
            'p_afwijzen' => 'No thanks',
            'p_afwijzen_zeker' => 'Are you sure you do not want to accept? The nights will then be released.',
            'p_afwijzen_ja' => 'Yes, do not accept',
            'p_vink' => 'Please tick the box to agree first.',
            'p_geboekt' => 'Your stay is booked. The confirmation with all the details is in your inbox.',
            'p_afgewezen' => 'You have not accepted this proposal. Thank you for letting us know.',
            'p_verlopen' => 'This proposal has expired. Reply to our email or request new dates on seafox.be.',
            'p_weg' => 'This proposal is no longer valid. Feel free to contact us.',
        ],
        'de' => [
            'lijn' => ['verblijf' => fn($n) => "Aufenthalt, $n Nächte", 'schoonmaak' => 'Endreinigung', 'hond' => 'Hund', 'taks' => 'Kurtaxe', 'korting' => 'Rabatt'],
            'totaal' => 'Gesamt',
            'offerte_onderwerp' => 'Ihr Preisangebot von Seafox',
            'offerte' => fn($d) => "Guten Tag {$d['naam']},\n\nvielen Dank für Ihre Anfrage. Das Apartment ist frei und wir halten es bis {$d['geldig']} für Sie frei.\n\n"
                . $d['samen'] . "\n" . $d['prijs'] . "\n" . $d['voorwaarden'] . "\n\nSind Sie mit dem Angebot einverstanden? Klicken Sie auf diesen Link und bestätigen Sie:\n{$d['link']}\n\n"
                . "Erst nach Ihrer Annahme ist Ihr Aufenthalt gebucht. Fragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'voorwaarden_prive' => fn($d) => "Zahlung per Überweisung: Nach der Annahme zahlen Sie {$d['pct']} % Anzahlung, den Rest spätestens {$d['saldo_dagen']} Tage vor der Anreise. Kontonummer und Verwendungszweck erhalten Sie mit der Bestätigung.",
            'voorwaarden_bedrijf' => fn($d) => "Sie buchen für {$d['bedrijf']}. Nach der Annahme erhalten Sie eine Rechnung.",
            'aanvaard_onderwerp' => 'Ihr Aufenthalt bei Seafox ist gebucht',
            'aanvaard_prive' => fn($d) => "Guten Tag {$d['naam']},\n\nvielen Dank! Ihr Aufenthalt ist gebucht.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nBitte zahlen Sie per Überweisung:\n\nEmpfänger: {$d['houder']}\nKonto (IBAN): {$d['iban']}\n" . ($d['bic'] ? "BIC: {$d['bic']}\n" : '') . "Verwendungszweck: {$d['ogm']}\n\n" . $d['plan']
                . "\nBitte verwenden Sie immer diesen Verwendungszweck, damit wir Ihre Zahlung sofort zuordnen können.\nFragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'aanvaard_bedrijf' => fn($d) => "Guten Tag {$d['naam']},\n\nvielen Dank! Der Aufenthalt ist für {$d['bedrijf']} gebucht.\n\n" . $d['samen'] . "\n" . $d['prijs']
                . "\nSie erhalten unsere Rechnung per E-Mail.\nFragen? Antworten Sie einfach auf diese E-Mail.\n\nBis bald in Blankenberge,\nSeafox\n",
            'plan_eenmalig' => fn($d) => "Betrag: {$d['totaal']}, spätestens am {$d['tegen']}.\n",
            'plan_twee' => fn($d) => "1. Anzahlung: {$d['voorschot']}, spätestens am {$d['voorschot_tegen']}.\n2. Restbetrag: {$d['saldo']}, spätestens am {$d['saldo_tegen']}.\n",
            'p_titel' => 'Ihr Preisangebot',
            'p_intro' => fn($d) => "Guten Tag {$d['naam']}, hier ist unser Angebot für Ihren Aufenthalt. Wir halten das Apartment bis {$d['geldig']} für Sie frei.",
            'p_akkoord' => 'Ich bin mit diesem Preis und den Zahlungsbedingungen einverstanden.',
            'p_aanvaard' => 'Annehmen und buchen',
            'p_afwijzen' => 'Lieber nicht',
            'p_afwijzen_zeker' => 'Möchten Sie das Angebot wirklich nicht annehmen? Die Nächte werden dann wieder freigegeben.',
            'p_afwijzen_ja' => 'Ja, nicht annehmen',
            'p_vink' => 'Bitte bestätigen Sie zuerst mit dem Häkchen.',
            'p_geboekt' => 'Ihr Aufenthalt ist gebucht. Die Bestätigung mit allen Details finden Sie in Ihrem Postfach.',
            'p_afgewezen' => 'Sie haben dieses Angebot nicht angenommen. Danke für Ihre Rückmeldung.',
            'p_verlopen' => 'Dieses Angebot ist abgelaufen. Antworten Sie auf unsere E-Mail oder fragen Sie auf seafox.be neue Daten an.',
            'p_weg' => 'Dieses Angebot ist nicht mehr gültig. Melden Sie sich gerne bei uns.',
        ],
    ];
}

// De prijsopbouw als tekst voor een mail, in de taal van de gast.
function prijs_tekst(array $a, string $taal): string
{
    $T = offerte_teksten()[$taal];
    $n = nachten($a['aankomst'], $a['vertrek']);
    $out = '';
    $dp = $taal === 'fr' ? ' : ' : ': ';
    foreach (lijnen_van($a) as $soort => $cent) {
        if ((int) $cent === 0) {
            continue;
        }
        $label = $soort === 'verblijf' ? $T['lijn']['verblijf']($n) : $T['lijn'][$soort];
        $out .= $label . $dp . euro((int) $cent, $taal) . "\n";
    }
    return $out . $T['totaal'] . $dp . euro((int) $a['totaal'], $taal) . "\n";
}
