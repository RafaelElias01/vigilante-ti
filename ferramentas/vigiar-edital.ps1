# Roda o vigia e mostra um aviso na tela se achar pista de edital (codigo 2)
# ou se o vigia nao enxergou alguma fonte (codigo 3) ou quebrou (outro codigo). Repassa o codigo do node.
$raiz = Split-Path -Parent $PSScriptRoot
Set-Location $raiz
# Sem isto o fetch do Node ignora HTTPS_PROXY (rede com proxy corporativo).
if (-not $env:NODE_USE_ENV_PROXY) { $env:NODE_USE_ENV_PROXY = '1' }
node "$PSScriptRoot\vigiar-edital.mjs"
$codigo = $LASTEXITCODE
if ($codigo -ne 0) { Add-Type -AssemblyName System.Windows.Forms }
if ($codigo -eq 2) {
  # O node grava em UTF-8; sem -Encoding UTF8 o Windows PowerShell 5.1 le como ANSI e quebra os acentos.
  $txt = Get-Content "$raiz\ALERTA-EDITAL.txt" -Raw -Encoding UTF8
  [System.Windows.Forms.MessageBox]::Show($txt, 'PGE/RS: possivel edital publicado') | Out-Null
} elseif ($codigo -eq 3) {
  $log = Get-Content "$PSScriptRoot\vigia.log" -Encoding UTF8 | Select-Object -Last 1
  [System.Windows.Forms.MessageBox]::Show("O vigia nao conseguiu ler alguma fonte hoje:`n`n$log", 'PGE/RS: vigia com falha') | Out-Null
} elseif ($codigo -ne 0) {
  [System.Windows.Forms.MessageBox]::Show("O vigia parou com erro (codigo $codigo). Rode no terminal para ver: node ferramentas\vigiar-edital.mjs", 'PGE/RS: vigia quebrou') | Out-Null
}
exit $codigo
