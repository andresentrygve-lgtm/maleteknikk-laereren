#!/bin/bash
# Oppdaterer Måleteknikk-læreren (Mac). Stopp appen først. Nøkkelen (app/.env) og fremgangen (app/data) beholdes.
set -e
cd "$(dirname "$0")"
REPO=$(node -p 'require("./app/versjon.json").repo')
BRANCH=$(node -p 'require("./app/versjon.json").branch || "main"')
OLD=$(node -p 'require("./app/versjon.json").versjon')
[ -z "$REPO" ] && { echo "Oppdatering er ikke satt opp i denne kopien."; exit 1; }
echo "Du har versjon $OLD. Henter nyeste fra github.com/$REPO ..."
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
curl -fsSL "https://codeload.github.com/$REPO/zip/refs/heads/$BRANCH" -o "$TMP/ny.zip"
unzip -q "$TMP/ny.zip" -d "$TMP"
SRC=$(find "$TMP" -mindepth 1 -maxdepth 1 -type d | head -1)
# kopier alt nytt oppå (ingenting slettes; data, node_modules og .env røres ikke)
(cd "$SRC" && tar cf - --exclude './app/data' --exclude './app/node_modules' --exclude './.git' --exclude './app/.env' .) | tar xf -
(cd app && npm install --omit=dev --no-audit --no-fund)
echo ""
echo "Ferdig! Oppdatert fra $OLD til $(node -p 'require("./app/versjon.json").versjon'). Start appen igjen med start.command."
