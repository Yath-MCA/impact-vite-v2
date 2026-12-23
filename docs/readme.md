# Enterprise CMS Frontend (`cms-frontend`)

A modular, role-driven Content Management System built with **React 19.3 + Vite** on the frontend and **Java (Tomcat) + MongoDB 3.6** on the backend. Designed for multi-stage editorial workflows, XML-driven configuration, multi-editor authoring (CKEditor 4, Tiptap, Summernote Lite), dynamic AG Grid collection views, **strict ES2019 browser compatibility**, and **zero-CDN offline hosting**.

---

## Documentation Index

| File | Purpose |
| :--- | :--- |
| [`agents.md`](./agents.md) | **Mandatory rules for all AI coding agents** (architecture, ES2019 syntax/build floor, zero-CDN, security, MongoDB 3.6) |
| [`project_stcture.md`](./project_stcture.md) | Complete annotated project folder tree and file responsibilities |
| [`third_party_plugins.md`](./third_party_plugins.md) | OS/browser support matrix, ES2019 add-on rules, full third-party plugin matrix, and zero-CDN hosting guide |

---

## Quick Start

### Prerequisites
- Node.js 18+ (20 LTS recommended) and npm 9+
- Java backend running on `http://localhost:8080` (optional — dashboard includes a local **Sample Data** toggle for offline testing)
- MongoDB 3.6+ (for `scripts/extract_mongo36.js` schema discovery)

### 1. Install & Run Locally
```bash
npm install
npm run dev
```
Open **`http://localhost:5173/cms/`**.

> To serve at `/` instead of `/cms/` during local development, change `VITE_BASE_PATH=/` in `.env.development` and restart `npm run dev`.

### 2. Build for Production (Tomcat Sub-Path)
```bash
npm run build
npm run preview
```
Copy the generated `dist/` contents into your Tomcat WAR under `/cms/`.

---

## Environment Variables (`.env.development` / `.env.production`)

| Variable | Default (Dev) | Purpose |
| :--- | :--- | :--- |
| `VITE_BASE_PATH` | `/cms/` | Explicit base path for Vite, `%BASE_URL%`, `import.meta.env.BASE_URL`, and `<BrowserRouter basename>` (trailing slash required). Loaded via `loadEnv()` in `vite.config.js`. |
| `VITE_API_BASE_URL` | `/api` | Relative base URL for `apiClient` (proxied to `http://localhost:8080` in dev to avoid CORS). |
| `VITE_IMPACT_API_URL` | `/impactapinew` | Relative base URL for `impactApiClient` (proxied to `http://localhost:8080` in dev). |
| `VITE_BACKEND_API_GET_DOCS` | `/impactapinew/getdocs` | Endpoint used by `contentApi.js` for dynamic MongoDB collection fetching. |
| `VITE_PROXY_TARGET` | `http://localhost:8080` | Local Java backend target used by Vite's dev proxy. |
| `VITE_DEFAULT_COLLECTION` | `rShareandinvite` | Initial collection selected on the Dashboard. |
| `VITE_API_SECRET_KEY` | *(blank)* | **Non-sensitive** app/client identifier attached by `PayloadManager`. **Never store real signing secrets or passwords in `VITE_*` variables** (all `VITE_*` values are bundled into public browser JS). |
| `VITE_AG_GRID_LICENSE` | *(blank)* | Local AG Grid Enterprise license key (leave blank for Community mode). |
| `VITE_ENABLE_RECAPTCHA` | `false` | Offline-safe gate for Google reCAPTCHA on `/login`. |
| `VITE_RECAPTCHA_SITE_KEY` | *(blank)* | Public reCAPTCHA site key (only used when `VITE_ENABLE_RECAPTCHA=true`). |
| `VITE_CLARITY_PROJECT_ID` | *(blank)* | Optional Microsoft Clarity ID for `/`; skipped when empty or offline. |

---

## Architecture Highlights

### 1. Dual Axios Clients + `PayloadManager` (`src/api/`)
- **`src/api/client.js`** exports:
  - `apiClient` (base URL: `VITE_API_BASE_URL` → `/api`)
  - `impactApiClient` (base URL: `VITE_IMPACT_API_URL` → `/impactapinew`)
  - Both send `withCredentials: true` (for Tomcat `HttpOnly` session cookies), apply a 30s timeout, inject standardized headers via `PayloadManager`, and normalize backend error messages.
- **`src/api/PayloadManager.js`** builds uniform request envelopes across `authApi.js`, `contentApi.js`, and `workflowApi.js`:
  - `meta.timestamp` (ISO-8601), `meta.appVersion`, `meta.role`, `meta.sessionId`, `meta.requestId`
  - Optional `X-Client-Key` header from `VITE_API_SECRET_KEY`
  - Wire live session state with `payloadManager.setSessionProvider(() => ({ role, sessionId }))` inside `AuthContext`.

### 2. Dynamic MongoDB AG Grid (`src/core/GridSchemaEngine.js` + `src/components/data-grid/`)
- Fetches documents from `/impactapinew/getdocs` (supports both `GET ?collection=<name>` and `POST { collection: <name> }`).
- Accepts plain array responses or wrapped `{ data | docs | items | result }` arrays.
- Recursively extracts unique leaf paths in dot notation (`titleinfo.doctitle`, `nextrole.rolename`) and sorts them **ascending A→Z** client-side (**MongoDB 3.6 safe** — no `$sortArray`).
- Automatically applies:
  - `GLOBAL_IGNORE`: `["uid", "time_u", "id", "_v", "_sb", "apikey"]`
  - Per-collection ignore list (`rShareandinvite: []` default, editable in **Configure Columns**, saved in `localStorage`, exportable as JSON for DB storage)
  - `agDateColumnFilter` with midnight comparator for `timeiso_c`, `timeiso_u`, `timeiso`, and `*_iso` columns
  - Array formatting (`emailto`, `allroles`) and MongoDB Extended JSON unwrapping (`$date`, `$numberLong`, `$oid`)

### 3. Folder-Per-Page Routing & Layout Shell
- Six routes under `src/pages/`: `landing`, `login`, `dashboard`, `validate`, `editor`, `readonly`.
- Each folder contains `index.js`, `<Name>.jsx`, `page.config.js`, and `<Name>.module.css`.
- `AppRoutes.jsx` uses **React Router v7 (Library Mode)** with `<BrowserRouter basename={import.meta.env.BASE_URL}>`.
- `DashboardShell.jsx` combines `StaticHeader`, `DynamicHeader`, `DynamicFooter`, and `StaticFooter`.

### 4. Tomcat Sub-Path Deployment & SPA Fallback
To prevent 404 errors when refreshing nested routes like `/cms/editor` or `/cms/validate` in Tomcat:
1. Build with `VITE_BASE_PATH=/cms/`.
2. Copy `dist/` to your WAR under `/cms/`.
3. Configure `WEB-INF/web.xml` to forward non-API, non-asset 404s to `/index.html`:
```xml
<error-page>
  <error-code>404</error-code>
  <location>/index.html</location>
</error-page>
```
*(Ensure `/api/*`, `/impactapinew/*`, and `/vendor/*` are excluded via servlet mapping or filter so API errors are never rewritten to HTML.)*

### 5. MongoDB 3.6 CLI Schema Extractor
Use the ES5-compatible script bundled in `scripts/extract_mongo36.js`. On Windows, **always redirect output outside `C:\Program Files\`** to avoid `Access is denied.`:
```cmd
"C:\Program Files\MongoDB\Server\3.6\bin\mongo.exe" "mongodb://localhost:27017/xmleditor" --quiet scripts\extract_mongo36.js > C:\Users\9104228\Downloads\all_collections_details.json
```

---

## Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| `Access is denied.` running `mongo.exe` | Writing redirected output inside `C:\Program Files\...` | Redirect `>` to `Downloads` or another writable folder. |
| `SyntaxError` in MongoDB 3.6 shell | Using `mongosh`/ES6 syntax (`Set`, `Object.entries`, arrows) | Run `scripts/extract_mongo36.js` with `mongo.exe` (ES5-safe). |
| CORS error calling `localhost:8080` in dev | Absolute URL in `.env.development` bypassed Vite proxy | Keep `VITE_API_BASE_URL=/api` and `VITE_IMPACT_API_URL=/impactapinew`. |
| 404 on `vendor/` or `config/` under `/cms/editor` | Hardcoded `/vendor/` or `./vendor/` path | Use `%BASE_URL%vendor/...` in `index.html` and `import.meta.env.BASE_URL` in JS. |
| Summernote toolbars or modals look broken | Using `summernote-bs5` alongside Tailwind Preflight | Use `summernote-lite.min.js` / `summernote-lite.min.css` only. |
| Duplicate CKEditor toolbar in dev | React StrictMode double-mount without cleanup | Ensure `EditorEngine.destroy()` runs on unmount and wrapper uses `"use no memo"`. |
