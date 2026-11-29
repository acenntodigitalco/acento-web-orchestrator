<#
.SYNOPSIS
  Instalador Windows para Acento Web Orchestrator (Acento Digital by Elkin De Ávila).
  Envoltorio fino que delega toda la lógica a install.mjs (Node.js >= 18).
.EXAMPLE
  .\install.ps1
  .\install.ps1 -Mode full -Target "C:\ruta\a\tu-proyecto"
  .\install.ps1 -Mode profile -Profile astro -Target "C:\ruta\a\tu-proyecto"
  .\install.ps1 -Mode full -Target "C:\ruta\a\tu-proyecto" -DryRun
  .\install.ps1 -Mode full -Target "C:\ruta\a\tu-proyecto" -Force
#>
[CmdletBinding(PositionalBinding = $false)]
param(
  [string]$Mode = "",
  [string]$Profile = "",
  [string]$Target = "",
  [switch]$Force,
  [switch]$DryRun,
  [switch]$Help,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$RemainingArgs = @()
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  [Console]::Error.WriteLine("Error: se requiere Node.js >= 18 para ejecutar este instalador.")
  [Console]::Error.WriteLine("Descárgalo en: https://nodejs.org")
  exit 1
}

$nodeVersionRaw = (& node -p "process.versions.node.split('.')[0]" 2>$null)
$nodeMajor = 0
[void][int]::TryParse(($nodeVersionRaw | Out-String).Trim(), [ref]$nodeMajor)
if ($nodeMajor -lt 18) {
  $fullVer = (& node -v 2>$null)
  [Console]::Error.WriteLine("Error: se detectó Node.js $fullVer, pero se requiere Node.js >= 18.")
  [Console]::Error.WriteLine("Actualízalo en: https://nodejs.org")
  exit 1
}

$nodeArgs = @((Join-Path $ScriptDir "install.mjs"))
if ($Help) { $nodeArgs += "--help" }
if ($Mode) { $nodeArgs += "--mode=$Mode" }
if ($Profile) { $nodeArgs += "--profile=$Profile" }
if ($Target) { $nodeArgs += "--target=$Target" }
if ($Force) { $nodeArgs += "--force" }
if ($DryRun) { $nodeArgs += "--dry-run" }
if ($RemainingArgs.Count -gt 0) { $nodeArgs += $RemainingArgs }

& node @nodeArgs
exit $LASTEXITCODE
