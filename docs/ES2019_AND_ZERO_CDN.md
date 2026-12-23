# ES2019 Support, Third-Party Plugins & Zero-CDN Strategy

This document specifies the exact browser compatibility floor, syntax/polyfill add-ons, third-party plugin hosting locations, and zero-CDN enforcement rules for `cms-frontend`.

---

## 1. Supported OS & Browser Matrix (ES2019 Target)

| Operating System | Minimum OS Version | Supported Browsers & Floor |
| :--- | :--- | :--- |
| **Windows** | Windows 8.1+ | Chrome 72+, Firefox 66+, Edge 80+ |
| **macOS** | macOS 10.15 (Catalina)+ | Chrome 72+, Firefox 66+, Safari 14.1+ |
| **Linux** | Ubuntu 18.04 LTS+ | Chrome 72+, Firefox 66+ |

### `.browserslistrc`
```text
chrome >= 72
firefox >= 66
edge >= 80
safari >= 14.1
```

---

## 2. ES2019 Build Pipeline & Polyfill Add-On

Because React 19, React Router v7, Axios, and modern libraries may use ES2020+ syntax or runtime globals, Vite enforces down-leveling and local polyfill injection in `vite.config.js`:

- **`build.target`**: `['es2019', 'chrome72', 'firefox66', 'edge80', 'safari14.1']`
- **`build.cssTarget`**: `['chrome72', 'firefox66', 'edge80', 'safari14.1']`
- **`@vitejs/plugin-legacy`**:
  - `modernTargets: ['chrome >= 72', 'firefox >= 66', 'edge >= 80', 'safari >= 14.1']`
  - `modernPolyfills: true` (bundles only required polyfills locally — **zero CDN calls**)
  - `renderLegacyChunks: false` (all target browsers natively support `<script type="module">`)

### Key Polyfills & Safe Coding Guidance
| Feature / API | Native in Chrome 72 / FF 66 / Safari 14.1? | Guidance |
| :--- | :--- | :--- |
| ES Modules (`type="module"`) | Yes | Safe natively. |
| `Object.fromEntries`, `Array.flat`, `Array.flatMap` | Yes (ES2019) | Safe natively. |
| Optional chaining (`?.`), Nullish coalescing (`??`) | No (ES2020) | Transpiled automatically by Vite/esbuild. |
| `Promise.allSettled`, `globalThis` | No (ES2020) | Polyfilled locally by `@vitejs/plugin-legacy`. |
| `Object.hasOwn`, `Array.prototype.at`, `structuredClone` | No (ES2022) | Avoid directly in `src/core/` or rely on verified `@vitejs/plugin-legacy` polyfill output. |
| CSS `:has()`, `@layer`, CSS Nesting, `color-mix()` | No | **Do not use.** Stick to standard CSS Modules + Tailwind v3.4. |
| Native `<ViewTransition />` API | No (Chrome 111+ / Safari 18+) | Progressive enhancement only; core UI must work without it. |
| **MongoDB 3.6 Shell (`mongo.exe`)** | **ES5 only** | Scripts in `scripts/` must use `var`, `function`, and plain objects only. |

---

## 3. Complete Third-Party Plugin Matrix (Zero-CDN)

Every plugin is either **bundled into `dist/` from `node_modules` by Vite** or **self-hosted locally inside `public/vendor/`**. No external CDN URLs are allowed.

| Plugin / Library | Version / Pin Policy | Hosting Location | Role in CMS | Compatibility & Zero-CDN Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Axios** | `^1.7.9` | `node_modules` (Vite bundle) | HTTP client & interceptors | Included in `optimizeDeps`; paired with `PayloadManager.js`. |
| **AG Grid (Community / Enterprise)** | **Pin `^30.x` or `^31.x`** | `node_modules` (Vite bundle) | `DynamicDataGrid` (Dashboard & Validate) | Do **not** upgrade to `v32+` for Chrome 72+ support. Register Enterprise license locally in `main.jsx`. |
| **CKEditor 4.x.x** | Self-hosted build | `public/vendor/ckeditor4/` | Primary structured rich-text editor | Set `window.CKEDITOR_BASEPATH = '%BASE_URL%vendor/ckeditor4/';` once in `index.html`. Add `"use no memo"` in React wrapper. |
| **Tiptap** | Optional npm add-on | `node_modules` (Vite bundle) | Modern headless/block editing | Add `@tiptap/react` & `@tiptap/starter-kit` to `optimizeDeps` when enabled; verify build in Chrome 72 / FF 66. |
| **Summernote Lite** | `summernote-lite` | `public/vendor/summernote/` | Lightweight inline HTML editor | **Use Lite build** (not `summernote-bs5`) to avoid Bootstrap 5 vs. Tailwind v3 Preflight clashes. Keep local `font/` directory. |
| **jQuery** | `3.7.1` | `public/vendor/jquery/` | Peer dependency for Summernote Lite | Loaded via `%BASE_URL%vendor/jquery/jquery-3.7.1.min.js` before Summernote Lite. |
| **Tailwind CSS** | **Pin `^3.4.x`** | `node_modules` + PostCSS | Utility CSS across layouts & dialogs | Do **not** use Tailwind v4 (requires Chrome 111+ / Safari 16.4+ CSS cascade layers). |
| **React Router** | `^7.x` (Library Mode) | `node_modules` (Vite bundle) | SPA routing & role guards | Always use `<BrowserRouter basename={import.meta.env.BASE_URL}>`; smoke-test production bundle on minimum browsers. |
| **SweetAlert2** | Optional npm add-on | `node_modules` (Vite bundle) | Confirmation modals & alerts | Wrap inside `src/core/NotificationManager.js`. |
| **Tippy.js** | Optional npm add-on | `node_modules` (Vite bundle) | Toolbar & badge tooltips | Wrap inside `src/core/NotificationManager.js`. |
| **Mustache** | Optional npm / local UMD | `node_modules` | HTML/XML export templating | Prefer npm install over UMD script tags so Vite hashes and bundles cleanly. |
| **Moment.js** (or `dayjs`) | Optional npm | `node_modules` | Timestamps & auto-save display | Prefer npm install; `dayjs` is smaller if Moment.js isn't required. |
| **Google reCAPTCHA** | Optional npm add-on | `node_modules` (`react-google-recaptcha`) | Bot protection on `/login` | **Online-only:** Must remain gated by `VITE_ENABLE_RECAPTCHA=true`. Disabled by default for offline/air-gapped builds. |
| **Microsoft Clarity** | Optional npm add-on | `node_modules` (`@microsoft/clarity`) | Telemetry on `/` | **Online-only:** Must remain gated by `VITE_CLARITY_PROJECT_ID`. Skipped when blank. |

---

## 4. Zero-CDN Verification Checklist (Before Release)

1. Search the repo for `http://` and `https://` in `index.html`, `src/`, and `public/config/` — confirm zero external CDN `<script>`, `<link>`, font, or image URLs remain.
2. Run `npm run build` and verify all vendor assets exist under `dist/vendor/` and `dist/config/`.
3. Open DevTools **Network** tab on an offline/throttled profile and confirm:
   - Zero failed requests to external domains.
   - All `/vendor/` and `/config/` paths resolve under the active Tomcat sub-path (e.g., `/cms/vendor/...`, `/cms/config/...`).
   - Font icons (Summernote Lite) load locally without 404s.
4. Smoke-test the built `dist/` bundle in the oldest supported Chromium/Firefox build available.

---

## 5. Tomcat Sub-Path Deployment

The same build supports `/react-app/` and `/vite/` under Tomcat ROOT. Vite uses relative asset paths, while React Router detects the active folder at runtime.

`BrowserRouter` requires Tomcat fallback routing for direct navigation and refreshes, for example `/vite/validate?key=xxxxx`. Exclude `/api/*`, `/impactapinew/*`, `/IMPACT/*`, and existing `/assets/*` and `/config/*` files from the fallback.

See [`DEPLOYMENT.md`](DEPLOYMENT.md) for the deployment paths, rewrite boundaries, and build commands.
