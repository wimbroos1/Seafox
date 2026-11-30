<?php
// Alleen voor lokale tests: doet alsof het OnFact is. Schrijft elk verzoek in onfact.log.
$log = getenv('ONFACT_LOG');
$pad = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
file_put_contents($log, json_encode(['methode' => $_SERVER['REQUEST_METHOD'], 'pad' => $pad, 'sleutel' => $_SERVER['HTTP_X_SESSION_KEY'] ?? '',
    'uuid' => $_SERVER['HTTP_X_COMPANY_UUID'] ?? '', 'acties' => $_SERVER['HTTP_X_ACTIONS'] ?? '', 'body' => json_decode((string) file_get_contents('php://input'), true)]) . "\n", FILE_APPEND);
header('Content-Type: application/json');
if (($_SERVER['HTTP_X_SESSION_KEY'] ?? '') !== 'sleutel-test') {
    http_response_code(401);
    echo '{"message":"Unauthorized"}';
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST' && $pad === '/invoices.json') {
    http_response_code(201);
    echo '{"id":77,"code":"Created"}';
} elseif ($pad === '/invoices/77.json') {
    echo '{"id":77,"number":1,"number_formatted":"F2027-0001"}';
} else {
    http_response_code(404);
    echo '{"message":"Not found"}';
}
