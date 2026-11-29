<?php
// Laadt de gedeelde code uit de map seafox-prive, die naast www staat en niet via het web bereikbaar is.
declare(strict_types=1);
require (getenv('SEAFOX_PRIVE') ?: dirname(__DIR__, 2) . '/seafox-prive') . '/lib.php';
