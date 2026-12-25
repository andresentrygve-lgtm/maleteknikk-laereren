#!/bin/bash
# Starter Måleteknikk-læreren (Mac). Dobbeltklikk, eller kjør i Terminal.
cd "$(dirname "$0")/app"
[ -d node_modules ] || { echo "Installerer pakker første gang ..."; npm install --omit=dev --no-audit --no-fund; }
[ -f .env ] || cp .env.example .env
npm start
