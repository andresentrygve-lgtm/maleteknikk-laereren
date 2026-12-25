# Oppdaterer Maaleteknikk-laereren fra GitHub.
# Bytter ut programfilene, men ROERER IKKE app\.env (noekkelen) eller app\data (fremgangen din).
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$cfg = Get-Content (Join-Path $root "app\versjon.json") -Raw -Encoding UTF8 | ConvertFrom-Json
if (-not $cfg.repo) { Write-Host "Denne kopien har ikke oppdatering satt opp (repo mangler i app\versjon.json)."; exit 1 }
$branch = if ($cfg.branch) { $cfg.branch } else { "main" }
Write-Host "Du har versjon $($cfg.versjon). Henter nyeste fra github.com/$($cfg.repo) ..."

$tmp = Join-Path $env:TEMP ("mt-oppdatering-" + [guid]::NewGuid())
New-Item -ItemType Directory $tmp | Out-Null
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $zip = Join-Path $tmp "ny.zip"
  Invoke-WebRequest "https://codeload.github.com/$($cfg.repo)/zip/refs/heads/$branch" -OutFile $zip -UseBasicParsing
  Expand-Archive $zip -DestinationPath $tmp -Force
  $src = Get-ChildItem $tmp -Directory | Select-Object -First 1
  $ny = Get-Content (Join-Path $src.FullName "app\versjon.json") -Raw -Encoding UTF8 | ConvertFrom-Json

  # Kopier alt nytt oppaa. data, node_modules og .env hoppes over. Ingenting slettes.
  robocopy $src.FullName $root /E /XD data node_modules .git /XF .env db.json /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "Kopieringen feilet (robocopy-kode $LASTEXITCODE)." }

  Write-Host "Installerer pakker ..."
  Push-Location (Join-Path $root "app")
  npm install --omit=dev --no-audit --no-fund
  Pop-Location

  Write-Host ""
  Write-Host "Ferdig! Oppdatert fra $($cfg.versjon) til $($ny.versjon)." -ForegroundColor Green
  foreach ($n in $ny.nytt) { Write-Host "  - $n" }
  Write-Host ""
  Write-Host "Start appen igjen med start.bat. Paa iPaden: last siden paa nytt."
} catch {
  Write-Host "Oppdateringen feilet: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host "Ingenting er slettet. Sjekk nettet og proev igjen, eller last ned zip-filen fra GitHub."
  exit 1
} finally {
  Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}
