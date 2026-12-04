[CmdletBinding()]
param(
    [switch]$All,
    [switch]$Claude,
    [switch]$Codex,
    [switch]$Grok,
    [switch]$Antigravity,
    [switch]$Agents,
    [string]$Manifest,
    [string]$Preset,
    [string[]]$Runtime,
    [switch]$DryRun,
    [switch]$Force
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$installer = Join-Path $repoRoot 'scripts\build_atlas.py'
$selected = @()
if ($Claude) { $selected += 'Claude' }
if ($Codex) { $selected += 'Codex' }
if ($Grok) { $selected += 'Grok' }
if ($Antigravity) { $selected += 'Antigravity' }
if ($Agents) { $selected += 'Agents' }
if ($All) { $selected = @() }
if ($Manifest -and ($Preset -or $selected.Count -gt 0 -or $Runtime)) {
    throw 'Use -Manifest by itself.'
}
if ($Preset -and ($Manifest -or $selected.Count -gt 0)) {
    throw 'Use -Preset with -Runtime, not a selection manifest or runtime switches.'
}
$arguments = @('install')
if ($Manifest) { $arguments += @('--manifest', $Manifest) }
if ($Preset) { $arguments += @('--preset', $Preset) }
$targets = if ($Runtime) { $Runtime } else { $selected }
if ($targets.Count -gt 0) { $arguments += '--runtime'; $arguments += $targets }
if ($DryRun) { $arguments += '--dry-run' }
if ($Force) { $arguments += '--force' }
& python $installer @arguments
if ($LASTEXITCODE -ne 0) { throw "Atlas installation failed with exit code $LASTEXITCODE" }