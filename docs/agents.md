# AGENTS.md — Mandatory Rules for All AI Coding Agents

Every AI coding agent (Copilot, Cursor, Gemini, Claude, Windsurf, etc.) working inside `cms-frontend` **must** follow these rules without exception.

---

## 1. Architecture & Code Organization Rules
1. **Follow the folder structure in [`project_stcture.md`](./project_stcture.md).**
   - Every top-level route lives in `src/pages/<name>/` with `index.js`, `<Name>.jsx`, `page.config.js`, and `<Name>.module.css`.
   - Shared UI grids go in `src/components/data-grid/` (never duplicate AG Grid setups inside feature pages).
   - Pure business logic, engines, and parsers belong in `src/core/` as framework-agnostic ES6 classes.
2. **Use `DashboardShell` for authenticated workspaces** (`Dashboard`, `Validate`, `Editor`, `ReadOnly`). Keep `Landing` and `Login` on `StaticHeader` + `StaticFooter` only.
3. **Wrap risky surfaces in `ErrorBoundary.jsx`** (root app, `DynamicDataGrid`, `ColumnConfigDrawer`, `EditorCanvas`, and lazy `DialogRegistry`).
4. **Always use `apiClient` / `impactApiClient` + `PayloadManager`** from `src/api/`. Do **not** introduce raw `fetch` or ad-hoc `axios.create()` calls for backend Java APIs. (Native `fetch` is permitted only for local static runtime configs under `${import.meta.env.BASE_URL}config/`.)
5. **Respect Vite proxy paths.** Never hardcode `http://localhost:8080` inside `src/`. Use `VITE_API_BASE_URL` (`/api`) and `VITE_IMPACT_API_URL` (`/impactapinew`).
6. **Sub-path safety is mandatory.** Never hardcode `/vendor/` or `/config/` or use relative `./vendor/` paths. Always use `%BASE_URL%` in `index.html` and `import.meta.env.BASE_URL` in JS/TS. Always keep `<BrowserRouter basename={import.meta.env.BASE_URL}>`.
7. **In `vite.config.js`, always read env vars with `loadEnv(mode, process.cwd(), '')`** — never rely on `process.env.VITE_*`.

---

## 2. ES2019 Support & Browser Floor Rules (Mandatory Add-On)

All code authored or generated for this repository must run cleanly on the minimum ES2019 browser matrix defined in `.browserslistrc`:
- **Windows 8.1+:** Chrome 72+, Firefox 66+, Edge 80+
- **macOS 10.15+ (Catalina):** Chrome 72+, Firefox 66+, Safari 14.1+
- **Linux (Ubuntu 18.04+):** Chrome 72+, Firefox 66+

### Hard Rules for Agents
1. **Syntax & target lock:** Never remove or relax `build.target`, `build.cssTarget`, or `@vitejs/plugin-legacy` (`modernTargets`, `modernPolyfills: true`, `renderLegacyChunks: false`) in `vite.config.js` or `.browserslistrc`.
2. **Avoid unsupported runtime APIs without verified polyfill coverage:**
   - Be careful with `Object.hasOwn`, `Array.prototype.at`, `String.prototype.replaceAll`, `structuredClone`, `Promise.allSettled`, `Array.prototype.findLast`, and `BigInt` — prefer ES2019 equivalents (`Object.prototype.hasOwnProperty.call`, `arr[arr.length - 1]`, `.replace(/.../g, ...)`) inside `src/core/` and `scripts/`.
3. **Tailwind CSS locked to v3.4 (`^3.4.x`):** Do **not** upgrade to Tailwind v4 (v4 requires CSS cascade layers unsupported in Chrome 72 / Safari 14.1).
4. **AG Grid locked to `^30.x` or `^31.x`:** Do **not** upgrade to AG Grid `v32+` while Chrome 72+ is required.
5. **CSS compatibility:** Do **not** use `:has()`, CSS nesting, `@layer`, `container queries`, or `color-mix()` in authored CSS/modules without PostCSS fallback.
6. **React 19.3 Compiler & hooks guardrails:**
   - Keep `"use no memo"` at the top of legacy ref-mutating components (e.g., `EditorCanvas.jsx` wrapping CKEditor 4 / Summernote Lite).
   - Treat `<ViewTransition />` strictly as progressive enhancement (native API requires Chrome 111+ / Safari 18+).
   - When using `<Activity />` for multi-editor tabs, gate all global keyboard listeners (`Esc`, `Ctrl+Z`, `Ctrl+S`) on the active tab.
   - Always include idempotent `destroy()` cleanup in `EditorEngine.js` for React StrictMode double-mount safety.
7. **Always verify `scripts/` for MongoDB 3.6:** Any script executed via `C:\Program Files\MongoDB\Server\3.6\bin\mongo.exe` **must be pure ES5** (`var`, `function`, plain `{}` maps — no `const`/`let`, `Set`, `Object.entries`, arrow functions, or template literals).

---

## 3. Third-Party Plugins & Zero-CDN Rules (Mandatory)

1. **ZERO external CDNs:** Never add `<script src="https://...">`, `<link href="https://...">`, Google Fonts CDN URLs, or unbundled remote icons anywhere in `index.html`, CSS, or JSX.
2. **All legacy/static plugins must live in `public/vendor/`:**
   - `public/vendor/ckeditor4/` (with sibling `plugins/`, `skins/`, `lang/`)
   - `public/vendor/jquery/jquery-3.7.1.min.js`
   - `public/vendor/summernote/summernote-lite.min.js`, `summernote-lite.min.css`, and local `font/`
3. **Set `window.CKEDITOR_BASEPATH = '%BASE_URL%vendor/ckeditor4/';` once in `index.html`** *before* loading `ckeditor.js`. Do not overwrite it in `main.jsx`.
4. **Always use Summernote Lite (`summernote-lite`)** — never switch back to `summernote-bs5` (clashes with Tailwind v3 Preflight).
5. **Online-only SDKs must be feature-flagged:**
   - Google reCAPTCHA (`react-google-recaptcha`) must stay gated behind `FEATURE_FLAGS.ENABLE_RECAPTCHA`.
   - Microsoft Clarity (`@microsoft/clarity`) must stay gated behind `FEATURE_FLAGS.CLARITY_PROJECT_ID`.
   - Neither SDK may fire network requests when disabled or offline.
6. **Check `THIRD_PARTY_PLUGINS.md`** before adding any new npm package or vendor script. New dependencies must either transpile to ES2019 via Vite or be self-hosted locally.

---

## 4. Security & Data Rules
1. **No real secrets in `VITE_*` env vars:** Everything prefixed `VITE_` is compiled into public browser JS. Keep `VITE_API_SECRET_KEY` strictly for non-sensitive client/app identifiers.
2. **Client-side XML configs are UX only:** `public/config/role-permissions.xml` and `workflow-rules.xml` never replace server-side Java RBAC or workflow enforcement.
3. **Server-side HTML sanitization:** Treat all HTML from CKEditor 4, Tiptap, and Summernote Lite as untrusted; sanitize in Java before persisting to MongoDB or displaying in `ReadOnly.jsx`.
4. **MongoDB 3.6 server compatibility:** Do not introduce MongoDB 5.2+ aggregation operators (such as `$sortArray`). Perform dynamic key sorting in Java or client-side in `GridSchemaEngine.js`.
