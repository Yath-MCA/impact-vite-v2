# UAT Build and Packaging

The UAT scripts build the frontend, create a versioned ZIP from `dist`, retain the newest four packages, and upload the package to the configured SFTP location.

## Script locations

```text
scripts\uat_build.bat
scripts\uat_build.ps1
scripts\uat_package.ps1
```

Run the commands from the project root:

```powershell
cd C:\_IMPACT\tomcat\webapps\impact_vite_new
```

## Configure the upload environment

Set the domain and SFTP credentials in the current PowerShell session:

```powershell
$env:IMPACT_UAT_DOMAIN = "product-uat.company.co"
$env:IMPACT_UAT_SFTP_HOST = "sftp.newgen.co"
$env:IMPACT_UAT_SFTP_USER = "impact-uat"
$env:IMPACT_UAT_SFTP_PASSWORD = "<password>"
```

The password is read only from the environment and is not stored in the repository.

## Build, package, and upload

Domain entry points:

```bat
scripts\build-local.bat
scripts\build-uat.bat
scripts\build-prod.bat
```

`build-local.bat` skips upload. `build-uat.bat` and `build-prod.bat` upload using the configured SFTP settings and existing remote UAT path.

From PowerShell:

```powershell
.\scripts\uat_build.ps1
```

From Command Prompt or PowerShell:

```bat
scripts\uat_build.bat
```

The command runs `npm run build:uat`, creates a ZIP, and uploads it to:

```text
/home/SFTP_DATA/impact-uat/UAT_CODE/in/
```

## Package without uploading

Use this mode for local verification:

```powershell
.\scripts\uat_build.ps1 -SkipUpload
```

The ZIP is written to:

```text
build\YYYY_MM_DD_HH_mm_ss_<version>-<domain>.zip
```

Example:

```text
build\2026_12_23_15_20_10_1.0.0-UAT.zip
```

## Domain examples

For UAT:

```powershell
$env:IMPACT_UAT_DOMAIN = "product-uat.company.co"
```

For development:

```powershell
$env:IMPACT_UAT_DOMAIN = "product-dev.company.co"
```

For production packaging, use the production domain label only after confirming the upload destination and credentials:

```powershell
$env:IMPACT_UAT_DOMAIN = "product.company.co"
```

The current scripts use the UAT SFTP destination. A production SFTP destination should be added as a separate, explicitly selected configuration before production upload is enabled.

## Deployment checks

After deployment, verify the application under the intended context path:

```text
/react-app/validate?key=xxxxx
/vite/validate?key=xxxxx
```

Also verify the XML configuration files:

```text
/react-app/config/workflow-rules.xml
/react-app/config/role-permissions.xml
/react-app/config/editor-menus.xml
```

The `/IMPACT/*`, `/api/*`, and `/impactapinew/*` paths must continue to be handled by their existing Tomcat mappings.

## Troubleshooting

- If `npm run build:uat` fails, fix the build error before packaging.
- If 7-Zip is missing, install it at `C:\Program Files\7-Zip\7z.exe`.
- If WinSCP is missing, install it with the .NET assembly at `C:\Program Files (x86)\WinSCP\WinSCPnet.dll`.
- If upload credentials are missing, set `IMPACT_UAT_SFTP_USER` and `IMPACT_UAT_SFTP_PASSWORD`.
- If the browser loads old assets, deploy the new ZIP and clear the browser cache.
