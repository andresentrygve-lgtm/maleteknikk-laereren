@echo off
REM Oppdaterer Maaleteknikk-laereren. Stopp appen (Ctrl+C) foerst. Noekkel og fremgang beholdes.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0verktoy\oppdater.ps1"
pause
