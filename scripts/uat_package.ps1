[CmdletBinding()]
param(
    [switch]$SkipUpload
)

$ErrorActionPreference = 'Stop'
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$PackageJsonPath = Join-Path $ProjectRoot 'package.json'
$DistFolder = Join-Path $ProjectRoot 'dist'
$BuildFolder = Join-Path $ProjectRoot 'build'

function Format-ByteSize([long]$Bytes) {
    if ($Bytes -ge 1GB) { return '{0:N2} GiB' -f ($Bytes / 1GB) }
    if ($Bytes -ge 1MB) { return '{0:N2} MiB' -f ($Bytes / 1MB) }
    if ($Bytes -ge 1KB) { return '{0:N2} KiB' -f ($Bytes / 1KB) }
    return "$Bytes B"
}

function New-FastZip([string]$SourceFolder, [string]$DestinationZip) {
    $sevenZip = Join-Path $env:ProgramFiles '7-Zip\7z.exe'
    if (-not (Test-Path -LiteralPath $sevenZip -PathType Leaf)) {
        throw "7-Zip was not found at $sevenZip."
    }

    Push-Location -LiteralPath $SourceFolder
    try {
        & $sevenZip a -tzip $DestinationZip '*' '-mx=1' '-mmt=on' '-bsp1'
        if ($LASTEXITCODE -ne 0) {
            throw "7-Zip failed with exit code $LASTEXITCODE."
        }
    }
    finally {
        Pop-Location
    }
}

function Remove-OldPackages([string]$Folder, [int]$RetainCount = 4) {
    $packages = @(Get-ChildItem -LiteralPath $Folder -Filter '*.zip' -File |
        Sort-Object LastWriteTime -Descending)

    $packages | Select-Object -Skip $RetainCount | Remove-Item -Force
}

function Upload-Sftp([string]$ZipPath) {
    $winscpAssembly = 'C:\Program Files (x86)\WinSCP\WinSCPnet.dll'
    if (-not (Test-Path -LiteralPath $winscpAssembly -PathType Leaf)) {
        throw "WinSCP .NET assembly was not found at $winscpAssembly."
    }

    $hostName = if ($env:IMPACT_UAT_SFTP_HOST) { $env:IMPACT_UAT_SFTP_HOST } else { 'sftp.newgen.co' }
    $userName = $env:IMPACT_UAT_SFTP_USER
    $password = $env:IMPACT_UAT_SFTP_PASSWORD
    if ([string]::IsNullOrWhiteSpace($userName) -or [string]::IsNullOrWhiteSpace($password)) {
        throw 'Set IMPACT_UAT_SFTP_USER and IMPACT_UAT_SFTP_PASSWORD before uploading.'
    }

    Add-Type -Path $winscpAssembly
    $options = New-Object WinSCP.SessionOptions -Property @{
        Protocol = [WinSCP.Protocol]::Sftp
        HostName = $hostName
        UserName = $userName
        Password = $password
        GiveUpSecurityAndAcceptAnySshHostKey = $true
    }
    $session = New-Object WinSCP.Session
    $session.ExecutablePath = 'C:\Program Files (x86)\WinSCP\WinSCP.exe'

    try {
        $session.Open($options)
        $result = $session.PutFiles($ZipPath, '/home/SFTP_DATA/impact-uat/UAT_CODE/in/')
        $result.Check()
        Write-Host "[SFTP] Uploaded $([IO.Path]::GetFileName($ZipPath))."
    }
    finally {
        $session.Dispose()
    }
}

if (-not (Test-Path -LiteralPath $PackageJsonPath -PathType Leaf)) {
    throw "package.json was not found at $PackageJsonPath."
}
if (-not (Test-Path -LiteralPath $DistFolder -PathType Container)) {
    throw "dist folder was not found at $DistFolder. Run the build first."
}

$package = Get-Content -LiteralPath $PackageJsonPath -Raw | ConvertFrom-Json
$version = [string]$package.version
if ([string]::IsNullOrWhiteSpace($version)) { throw 'package.json version is empty.' }

New-Item -ItemType Directory -Path $BuildFolder -Force | Out-Null
$domain = if ($env:IMPACT_UAT_DOMAIN) { $env:IMPACT_UAT_DOMAIN } else { 'UAT' }
$timestamp = Get-Date -Format 'yyyy_MM_dd_HH_mm_ss'
$zipPath = Join-Path $BuildFolder "${timestamp}_${version}-${domain}.zip"

$files = @(Get-ChildItem -LiteralPath $DistFolder -Recurse -File -Force)
$bytes = [long](($files | Measure-Object -Property Length -Sum).Sum)
Write-Host "[PACKAGE] Version: $version | Files: $($files.Count) | Size: $(Format-ByteSize $bytes)"

New-FastZip -SourceFolder $DistFolder -DestinationZip $zipPath
Write-Host "[ZIP] Created $zipPath"
Remove-OldPackages -Folder $BuildFolder

if ($SkipUpload) {
    Write-Host '[SFTP] Skipped by -SkipUpload.'
}
else {
    Upload-Sftp -ZipPath $zipPath
}
