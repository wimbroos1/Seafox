<?php
// Eenvoudige opmaak voor de beheerpagina's (alleen voor Wim, in het Nederlands).
declare(strict_types=1);

function beheer_koppen(): void
{
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow');
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
    header('Referrer-Policy: no-referrer');
}

function pagina(string $titel, string $inhoud): never
{
    beheer_koppen();
    echo '<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex, nofollow"><title>' . h($titel) . ' · Seafox beheer</title><style>'
        . ':root{color-scheme:dark;--bg:#081e2b;--card:#0f2d3e;--line:#1d4459;--txt:#e8f1f5;--dim:#9db6c3;--aqua:#5fd4d0;--rood:#ff9c7d;--goud:#e8c27a}'
        . 'body{margin:0;background:var(--bg);color:var(--txt);font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}'
        . 'main{max-width:900px;margin:0 auto;padding:24px 16px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:32px 0 10px}'
        . '.dim{color:var(--dim)}.kaart{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:10px 0}'
        . 'table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:8px 6px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--dim);font-weight:600;font-size:14px}'
        . 'button,.knop{display:inline-block;background:var(--aqua);color:#062430;border:0;border-radius:999px;padding:9px 18px;font:600 15px system-ui,sans-serif;cursor:pointer;text-decoration:none;margin:4px 6px 4px 0}'
        . 'button.neen{background:transparent;color:var(--rood);border:1px solid var(--rood)}button.stil{background:transparent;color:var(--txt);border:1px solid var(--line)}'
        . 'input,select{background:#06202d;color:var(--txt);border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;margin:4px 8px 4px 0}'
        . 'form.inline{display:inline}.ok{color:var(--aqua)}.fout{color:var(--rood)}.label{display:inline-block;font-size:13px;padding:1px 9px;border-radius:999px;border:1px solid var(--line)}'
        . 'a{color:var(--aqua)}pre{white-space:pre-wrap;font:inherit;margin:6px 0}'
        . '</style></head><body><main>' . $inhoud . '</main></body></html>';
    exit;
}

function aanvraag_html(array $a): string
{
    $apts = appartementen();
    $naam = $apts[$a['appartement']]['name'] ?? $a['appartement'];
    $n = nachten($a['aankomst'], $a['vertrek']);
    return '<div class="kaart"><b>' . h($naam) . '</b> · ' . h(datum_nl($a['aankomst'])) . ' tot ' . h(datum_nl($a['vertrek'])) . " ($n nachten)<br>"
        . h($a['naam']) . ' · <a href="mailto:' . h($a['email']) . '">' . h($a['email']) . '</a>' . ($a['telefoon'] ? ' · ' . h($a['telefoon']) : '') . '<br>'
        . "<span class=\"dim\">{$a['volwassenen']} volwassenen, {$a['kinderen']} kinderen" . ($a['hond'] ? ', met hond' : '') . ' · taal ' . strtoupper(h($a['taal'])) . '</span>'
        . ($a['bericht'] !== '' ? '<pre>' . h($a['bericht']) . '</pre>' : '') . '</div>';
}
