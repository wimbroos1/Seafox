#!/usr/bin/env bash
# Bouwt de map dist/ voor OVH:
#   dist/www          de website (statische pagina's + php/www) -> map www op OVH
#   dist/prive        de servercode (php/prive)                  -> map seafox-prive op OVH (niet via het web bereikbaar)
#   dist/.ovhconfig   kiest de PHP-versie                         -> hoofdmap op OVH
# config.php komt er pas bij in de deploy, uit de GitHub-secrets (php/maak-config.php).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist/www dist/prive
tar -cf - \
  --exclude './.git' --exclude './.github' --exclude './dist' --exclude './php' --exclude './scripts' \
  --exclude './kandidaten' --exclude './node_modules' --exclude './ical' --exclude './robot' \
  --exclude './data/availability.json' --exclude '*.md' --exclude './CNAME' --exclude './.nojekyll' --exclude './.gitignore' \
  . | tar -xf - -C dist/www
cp -R php/www/. dist/www/
cp -R php/prive/. dist/prive/
cp php/ovhconfig dist/.ovhconfig
echo "dist/www: $(find dist/www -type f | wc -l) bestanden, dist/prive: $(find dist/prive -type f | wc -l) bestanden"
