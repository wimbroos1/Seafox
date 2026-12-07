#!/usr/bin/env bash
# Lokale test van de PHP-versie: bash php/tests/run.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
bash scripts/build-ovh.sh >/dev/null
T=$(mktemp -d)
mkdir -p "$T/fix"
printf 'BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nDTSTART;VALUE=DATE:20270801\r\nDTEND;VALUE=DATE:20270805\r\nSUMMARY:Reserved\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n' > "$T/fix/207.ics"
cat > "$T/config.php" <<PHP
<?php return ['airbnb_ical' => ['207' => 'http://127.0.0.1:8098/207.ics', '301' => 'http://127.0.0.1:8098/bestaat-niet.ics'],
 'beheer_wachtwoord_hash' => password_hash('test123', PASSWORD_DEFAULT), 'mail_test' => true,
 'onfact' => ['sleutel' => 'sleutel-test', 'uuid' => 'uuid-test', 'url' => 'http://127.0.0.1:8097'],
 'www_dir' => '$PWD/dist/www', 'data_dir' => '$T/data'];
PHP
export ONFACT_LOG="$T/onfact.log"
export SEAFOX_CONFIG="$T/config.php" SEAFOX_PRIVE="$PWD/dist/prive"
php -S 127.0.0.1:8098 -t "$T/fix" >/dev/null 2>&1 & F=$!
php -S 127.0.0.1:8099 -t dist/www php/tests/router.php >"$T/server.log" 2>&1 & S=$!
php -S 127.0.0.1:8097 php/tests/onfact-nep.php >/dev/null 2>&1 & O=$!
trap 'kill $F $S $O' EXIT
sleep 1
echo "TESTMAP=$T"
php php/tests/eenheden.php
php php/tests/test.php "$T"

# Tweede ronde: de digitale sleutel, met een eigen server, agenda en gegevens.
mkdir -p "$T/fix2" "$T/data2"
echo 'BEGIN:VCALENDAR' > "$T/fix2/207.ics"; echo 'BEGIN:VCALENDAR' > "$T/fix2/301.ics"
cat > "$T/config2.php" <<PHP
<?php return ['airbnb_ical' => ['207' => 'http://127.0.0.1:8095/207.ics', '301' => 'http://127.0.0.1:8095/301.ics'],
 'beheer_wachtwoord_hash' => password_hash('test123', PASSWORD_DEFAULT), 'mail_test' => true, 'robot_sleutel' => 'robot-test',
 'www_dir' => '$PWD/dist/www', 'data_dir' => '$T/data2'];
PHP
php -S 127.0.0.1:8095 -t "$T/fix2" >/dev/null 2>&1 & F2=$!
SEAFOX_CONFIG="$T/config2.php" php -S 127.0.0.1:8096 -t dist/www php/tests/router.php >"$T/server2.log" 2>&1 & S2=$!
trap 'kill $F $S $O $F2 $S2 2>/dev/null' EXIT
sleep 1
SEAFOX_CONFIG="$T/config2.php" php php/tests/sleutel.php "$T"
