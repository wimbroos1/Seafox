<?php
// Geplande taak op OVH (elk uur): haalt de Airbnb-agenda's op.
// In de OVH-klantenzone: Hosting > Geplande taken - Cron > toevoegen, script: seafox-prive/cron-sync.php
declare(strict_types=1);
require __DIR__ . '/lib.php';
foreach (synchroniseer() as $apt => $uitkomst) {
    echo "$apt: " . (is_string($uitkomst) ? $uitkomst : 'bezig') . "\n";
}
