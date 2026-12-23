@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0uat_build.ps1" -BuildMode local -Domain LOCAL -SkipUpload -CleanAfter
exit /b %ERRORLEVEL%
