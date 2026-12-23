@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0uat_build.ps1" -BuildMode prod -Domain PROD -CleanAfter
exit /b %ERRORLEVEL%
