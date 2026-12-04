[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$builder = Join-Path $PSScriptRoot 'build_atlas.py'
& python $builder validate
if ($LASTEXITCODE -ne 0) { throw "Shared Atlas validation failed with exit code $LASTEXITCODE" }