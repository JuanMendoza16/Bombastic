param([switch]$Force)

$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

git fetch origin
$local = git rev-parse HEAD
$remote = git rev-parse '@{u}' 2>$null

if (-not $Force -and $remote -and $local -eq $remote) {
  Write-Host "[Bombastic] Ya está actualizado ($local)."
  exit 0
}

Write-Host "[Bombastic] Actualizando desde GitHub..."
git pull --ff-only
npm install
npm run build
pm2 restart bombastic
Write-Host "[Bombastic] Actualización completada."
