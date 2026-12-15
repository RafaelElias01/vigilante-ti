# Roda o vigia e, se achar pista de edital, mostra um aviso na tela.
$raiz = Split-Path -Parent $PSScriptRoot
Set-Location $raiz
node "$PSScriptRoot\vigiar-edital.mjs"
if ($LASTEXITCODE -eq 2) {
  Add-Type -AssemblyName System.Windows.Forms
  $txt = Get-Content "$raiz\ALERTA-EDITAL.txt" -Raw
  [System.Windows.Forms.MessageBox]::Show($txt, 'PGE/RS: possivel edital publicado') | Out-Null
}
