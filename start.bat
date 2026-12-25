@echo off
REM Starter Maaleteknikk-laereren. Dobbeltklikk denne filen.
cd /d "%~dp0app"
if not exist node_modules (
  echo Installerer pakker forste gang ...
  call npm install
)
if not exist .env copy .env.example .env >nul
npm start
pause
