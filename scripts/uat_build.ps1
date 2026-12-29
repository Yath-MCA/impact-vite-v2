[CmdletBinding()]
param(
    [ValidateSet('local', 'uat', 'prod')][string]$BuildMode = 'uat',
    [string]$Domain,
    [switch]$SkipUpload,
    [switch]$CleanAfter
)

$ErrorActionPreference = 'Stop'
$ProjectRoot = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $ProjectRoot
try {
    if ([string]::IsNullOrWhiteSpace($Domain)) { $Domain = $BuildMode.ToUpperInvariant() }
    $env:IMPACT_UAT_DOMAIN = $Domain

    if (Test-Path -LiteralPath (Join-Path $ProjectRoot 'dist')) {
        Remove-Item -LiteralPath (Join-Path $ProjectRoot 'dist') -Recurse -Force
    }

    Write-Host '[VERSION] Incrementing patch version...'
    npm version patch --no-git-tag-version
    if ($LASTEXITCODE -ne 0) {
        throw 'Automatic patch version increment failed.'
    }

    $buildScript = "build:$BuildMode"
    Write-Host "[BUILD] Running $buildScript..."
    npm run $buildScript
    if ($LASTEXITCODE -ne 0) {
        throw "npm run $buildScript failed with exit code $LASTEXITCODE."
    }

    if ($SkipUpload) {
        & (Join-Path $PSScriptRoot 'uat_package.ps1') -SkipUpload
    } else {
        & (Join-Path $PSScriptRoot 'uat_package.ps1')
    }
    if ($LASTEXITCODE -ne 0) {
        throw "Packaging failed with exit code $LASTEXITCODE."
    }

    if ($CleanAfter -and (Test-Path -LiteralPath (Join-Path $ProjectRoot 'dist'))) {
        Remove-Item -LiteralPath (Join-Path $ProjectRoot 'dist') -Recurse -Force
        Write-Host '[CLEANUP] Removed dist after packaging/upload.'
    }
}
finally {
    Pop-Location
}
