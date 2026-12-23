# Tomcat Deployment

## Frontend locations

Deploy the built `dist` contents into either folder inside the ROOT web application:

```text
webapps\ROOT\react-app\
webapps\ROOT\vite\
```

The same build supports both locations. Vite uses relative asset paths, and the router detects the active deployment folder at runtime.

## BrowserRouter fallback

Tomcat must forward unknown frontend routes to the matching `index.html`:

```text
/vite/validate?key=xxxxx       -> /vite/index.html
/react-app/validate?key=xxxxx -> /react-app/index.html
```

Exclude these paths from the SPA fallback:

```text
/api/*
/impactapinew/*
/IMPACT/*
/vite/assets/*
/vite/config/*
/react-app/assets/*
/react-app/config/*
```

Keep the existing bucket mapping:

```xml
<Context path="/IMPACT" docBase="D:/IMPACT/" />
```

## Build commands

Run from the project root:

```bat
scripts\build-local.bat
scripts\build-uat.bat
scripts\build-prod.bat
```

Local creates a ZIP without uploading. UAT and Prod use the configured SFTP flow. Packages are written to `build\` with names such as:

```text
2026_12_23_16_06_03_1.0.0-UAT.zip
```

See [`how_to_run.md`](how_to_run.md) for environment variables and troubleshooting.
