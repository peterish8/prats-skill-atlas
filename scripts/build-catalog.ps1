[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$builder = Join-Path $PSScriptRoot 'build_atlas.py'
& python $builder build
if ($LASTEXITCODE -ne 0) { throw "Shared Atlas build failed with exit code $LASTEXITCODE" }