[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
Write-Host 'Runtime folders are generated from the shared skills/ tree; no source move is needed.'
$builder = Join-Path $PSScriptRoot 'build_atlas.py'
& python $builder build
if ($LASTEXITCODE -ne 0) { throw "Shared Atlas build failed with exit code $LASTEXITCODE" }