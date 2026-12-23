# Enterprise CMS Web Application (React + Vite + Java + MongoDB)

A modular, role-driven Content Management System (CMS) built with **React + Vite** on the frontend and **Java + MongoDB** on the backend. Designed for complex multi-stage editorial workflows, XML-driven configurations, multi-editor support (CKEditor 4, Tiptap, Summernote), and zero-CDN self-hosted third-party plugins.

---

## 1. Complete Project Folder Structure

```text
cms-frontend/
├── public/
│   ├── config/                         # Runtime XML configs (editable post-build without recompiling)
│   │   ├── workflow-rules.xml          # Defines workflow states, transitions, and role permissions
│   │   ├── role-permissions.xml        # Maps UI capabilities and route access per user role
│   │   └── editor-menus.xml            # Configures toolbar actions and custom dialog triggers
│   └── vendor/                         # Self-hosted legacy & static-path plugins (NO CDN)
│       ├── ckeditor4/                  # Full CKEditor 4.x.x build (requires sibling skins/plugins/lang)
│       │   ├── ckeditor.js
│       │   ├── config.js
│       │   ├── plugins/
│       │   └── skins/
│       ├── jquery/
│       │   └── jquery-3.7.1.min.js     # Loaded globally before Summernote
│       └── summernote/
│           ├── summernote-bs5.min.js
│           ├── summernote-bs5.min.css
│           └── font/                   # Local summernote icon fonts (avoids font 404s)
│
├── src/
│   ├── api/                            # Java backend & XML config API clients
│   │   ├── client.js                   # Base Axios instance (JWT/session headers, error interceptors)
│   │   ├── authApi.js                  # Login, logout, user role/session endpoints
│   │   ├── contentApi.js               # MongoDB document CRUD & video tour metadata
│   │   ├── workflowApi.js              # Complex state transitions & validation actions
│   │   └── xmlConfigApi.js             # Fetches XML config files from Java API or /public/config
│   │
│   ├── assets/                         # Bundled styles, icons, and local UMD fallbacks
│   │   ├── images/                     # Logos, empty-state illustrations, video tour thumbnails
│   │   ├── styles/
│   │   │   ├── tailwind.css            # @import "tailwindcss"; (compiled locally by Vite)
│   │   │   ├── ag-grid-custom.css      # AG Grid Enterprise theme overrides
│   │   │   └── vendor-overrides.css    # SweetAlert2, Tippy.js, and Summernote styling overrides
│   │   └── vendor/                     # Local offline UMD scripts (if avoiding npm for specific utils)
│   │       ├── mustache.min.js
│   │       └── moment.min.js
│   │
│   ├── components/
│   │   ├── ui/                         # Generic shared UI elements (buttons, badges, spinners)
│   │   └── layout/                     # Static & dynamic header/footer architecture
│   │       ├── StaticHeader.jsx        # Global app branding, user profile menu, logout
│   │       ├── StaticFooter.jsx        # Global copyright, app version, support links
│   │       ├── DynamicHeader.jsx       # Role-based nav tabs, breadcrumbs, document action buttons
│   │       ├── DynamicFooter.jsx       # Workflow status badge, auto-save timer, document lock info
│   │       └── DashboardShell.jsx      # Master layout wrapper combining static + dynamic slots
│   │
│   ├── config/                         # App constants & environment mappings
│   │   ├── roles.js                    # Role constants (ADMIN, EDITOR, VALIDATOR, VIEWER)
│   │   ├── workflowStates.js           # Mirrors Java workflow states (DRAFT, IN_REVIEW, APPROVED, PUBLISHED)
│   │   └── vendorLicenses.js           # Local AG Grid Enterprise license key loader
│   │
│   ├── context/                        # Global React Context providers
│   │   ├── AuthContext.jsx             # Current authenticated user, role, and session state
│   │   └── XmlConfigContext.jsx        # Holds parsed XML configuration tree globally
│   │
│   ├── core/                           # Reusable ES6 Class Modules (Framework-agnostic logic)
│   │   ├── EditorEngine.js             # Unified wrapper class for CKEditor 4, Tiptap, and Summernote
│   │   ├── ContentLoader.js            # Chunked MongoDB document & video tour asset loader
│   │   ├── WorkflowEngine.js           # Evaluates allowed transitions against parsed XML rules
│   │   ├── XmlConfigParser.js          # Parses XML strings/files into normalized JS objects/Maps
│   │   ├── TemplateRenderer.js         # Mustache template compiler & Moment.js date formatter
│   │   └── NotificationManager.js      # Centralized SweetAlert2 modals & Tippy.js tooltip controller
│   │
│   ├── features/                       # Domain-isolated business logic & complex views
│   │   ├── auth/                       # Login form components, Google reCAPTCHA wrapper, token logic
│   │   ├── dashboard/                  # Role-specific dashboard views & AG Grid data tables
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── EditorDashboard.jsx
│   │   │   └── ValidatorDashboard.jsx
│   │   ├── editor/                     # Editor workspace, hooks, and 20+ custom dialogs
│   │   │   ├── components/
│   │   │   │   ├── EditorToolbar.jsx   # Dynamic toolbar driven by editor-menus.xml
│   │   │   │   ├── EditorCanvas.jsx    # Switches between CKEditor 4, Tiptap, and Summernote
│   │   │   │   └── BlockRenderer.jsx
│   │   │   ├── dialogs/                # All 20+ custom dialog components
│   │   │   │   ├── base/
│   │   │   │   │   └── BaseEditorDialog.jsx   # Shared modal wrapper (Esc key, backdrop, ARIA)
│   │   │   │   ├── MediaPickerDialog.jsx
│   │   │   │   ├── VideoMarkerDialog.jsx
│   │   │   │   ├── TableInsertDialog.jsx
│   │   │   │   ├── VersionDiffDialog.jsx
│   │   │   │   ├── CitationDialog.jsx
│   │   │   │   ├── MetadataDialog.jsx
│   │   │   │   ├── ... (remaining 14+ custom dialogs)
│   │   │   │   └── DialogRegistry.jsx         # Lazy-loaded registry managing all 20+ dialogs
│   │   │   └── hooks/
│   │   │       └── useEditorCore.js           # Bridges src/core/ ES6 classes with React lifecycle
│   │   ├── validation/                 # Reviewer queue (AG Grid), approval/rejection tools, audit logs
│   │   └── videoTour/                  # Interactive video tour player & timestamp step builder
│   │
│   ├── hooks/                          # Shared app-level hooks (useAuth, useXmlConfig, useRole)
│   │
│   ├── pages/                          # All 6 top-level route pages (1-to-1 with URLs)
│   │   ├── LandingPage.jsx             # Public entry page & interactive video tour showcase
│   │   ├── LoginPage.jsx               # Authentication screen (StaticHeader/Footer + reCAPTCHA)
│   │   ├── DashboardPage.jsx           # Role switchboard (wraps role view in DashboardShell)
│   │   ├── ValidatePage.jsx            # Validation workspace (uses DashboardShell)
│   │   ├── EditorPage.jsx              # Full read-write editor + 20+ DialogRegistry + DashboardShell
│   │   └── ReadOnlyPage.jsx            # Locked view (reuses EditorCanvas in readOnly mode)
│   │
│   ├── routes/                         # Routing & role/workflow access control
│   │   ├── AppRoutes.jsx               # Defines /, /login, /dashboard, /validate, /editor, /readonly
│   │   ├── ProtectedRoute.jsx          # Redirects unauthenticated users to /login
│   │   └── RoleGuard.jsx               # Enforces role + workflow state rules from XML config
│   │
│   ├── utils/                          # Pure helper functions
│   │   └── xmlHelpers.js               # Native DOMParser & XPath/attribute helper utilities
│   │
│   ├── App.jsx                         # Root providers (AuthContext, XmlConfigContext, Router)
│   └── main.jsx                        # Vite entry point (registers AG Grid Enterprise license)
│
├── .env.development                    # VITE_API_BASE_URL, VITE_AG_GRID_LICENSE, etc.
├── index.html                          # Loads local /vendor/ scripts (jQuery, Summernote, CKEditor 4)
├── package.json
└── vite.config.js                      # Java backend proxy & relative base path config
```

---

## 2. Core Architectural Pillars

### A. Six Top-Level Route Pages (`src/pages/`)
1. **`LandingPage.jsx`**: Public entry point showcasing CMS capabilities and an embedded interactive Video Tour. Initializes Microsoft Clarity telemetry.
2. **`LoginPage.jsx`**: Authentication gateway protected by Google reCAPTCHA. Renders outside `DashboardShell` using only `StaticHeader` and `StaticFooter`.
3. **`DashboardPage.jsx`**: Role-aware traffic controller. Reads the authenticated user's role from `AuthContext` and renders `AdminDashboard`, `EditorDashboard`, or `ValidatorDashboard` inside `DashboardShell`.
4. **`ValidatePage.jsx`**: Dedicated workspace for reviewers/validators featuring an AG Grid queue, diff inspection, comment threads, and workflow approval/rejection actions.
5. **`EditorPage.jsx`**: Full read-write authoring environment supporting CKEditor 4, Tiptap, and Summernote alongside the lazy-loaded `DialogRegistry` (20+ dialogs).
6. **`ReadOnlyPage.jsx`**: Locked document view for published or in-review items. Reuses `EditorCanvas` with `readOnly={true}` so zero layout code is duplicated.

### B. Static & Dynamic Dashboard Shell (`src/components/layout/`)
* **`StaticHeader` & `StaticFooter`**: Render consistent global branding, user profile controls, copyright, and system version across the application.
* **`DynamicHeader` & `DynamicFooter`**: Adapt dynamically based on the active route, user role, and document workflow state (e.g., rendering workflow action buttons in `DynamicHeader` and live auto-save/lock indicators in `DynamicFooter`).
* **`DashboardShell`**: Orchestrates static and dynamic slots cleanly around page content.

### C. Reusable ES6 Class Modules (`src/core/`)
Business logic is encapsulated in framework-agnostic ES6 classes instantiated via `useRef` inside custom hooks (`useEditorCore.js`). This keeps complex DOM manipulation, workflow rules, and XML parsing testable and reusable across `EditorPage`, `ReadOnlyPage`, and `ValidatePage`.

### D. Centralized Dialog Registry (`src/features/editor/dialogs/`)
Instead of mounting 20+ modals directly inside `EditorPage.jsx`, all dialogs extend `BaseEditorDialog.jsx` (handling `Esc` key, backdrop clicks, and ARIA focus traps) and are registered inside `DialogRegistry.jsx` using `React.lazy()` for on-demand code splitting.

### E. XML-Driven Configuration (`public/config/` & `XmlConfigParser.js`)
Workflow states, role permissions, and editor menu layouts are defined in XML files (`workflow-rules.xml`, `role-permissions.xml`, `editor-menus.xml`). `XmlConfigParser.js` uses the browser's native `DOMParser` to parse these files once at startup into normalized JavaScript objects stored in `XmlConfigContext`.

---

## 3. Third-Party Plugins & Zero-CDN Hosting Strategy

All libraries are hosted locally inside `public/vendor/` or bundled via Vite from `node_modules` / `src/assets/vendor/` to eliminate external CDN dependencies.

| Plugin / Library | Hosting Location | Role in CMS | Integration Notes |
| :--- | :--- | :--- | :--- |
| **AG Grid (Paid / Enterprise)** | `node_modules` (Vite bundle) | Role dashboards, validation queues, audit logs | Register license locally in `main.jsx` via `LicenseManager.setLicenseKey()`—no external license calls. |
| **CKEditor 4.x.x** | `public/vendor/ckeditor4/` | Primary structured rich-text & custom dialog editor | Set `window.CKEDITOR_BASEPATH = '/vendor/ckeditor4/'` before loading `ckeditor.js` so skins/plugins resolve locally. |
| **Tiptap** | `node_modules` (Vite bundle) | Modern headless/collaborative block editing | Installed via `@tiptap/react` & `@tiptap/starter-kit`; managed via `EditorEngine.js`. |
| **Summernote** | `public/vendor/summernote/` | Lightweight inline & dialog-based HTML editing | Requires local `jquery-3.7.1.min.js` loaded first; keeps `font/` folder local to prevent icon 404s. |
| **jQuery** | `public/vendor/jquery/` | Peer dependency for Summernote & legacy DOM helpers | Loaded in `index.html` prior to `summernote-bs5.min.js`. |
| **Tailwind CSS** | `node_modules` (`src/assets/styles/`) | Utility-first styling across layouts and dialogs | Compiled locally at build time via `@tailwindcss/vite`. |
| **SweetAlert2** | `node_modules` (Vite bundle) | Workflow confirmation prompts & validation alerts | Wrapped inside `src/core/NotificationManager.js`. |
| **Tippy.js** | `node_modules` (Vite bundle) | Interactive tooltips for toolbar icons & workflow badges | Managed centrally in `NotificationManager.js`. |
| **Mustache** | `node_modules` or `src/assets/vendor/` | Dynamic HTML snippet & XML export templating | Used inside `src/core/TemplateRenderer.js`. |
| **Moment.js** | `node_modules` or `src/assets/vendor/` | Audit log timestamps, auto-save timers, scheduling | Used inside `src/core/TemplateRenderer.js`. |
| **Google reCAPTCHA** | `node_modules` (`react-google-recaptcha`) | Bot protection on `LoginPage.jsx` | Lazy-mounted only on `/login` so authenticated workspace pages make zero external calls. |
| **Microsoft Clarity** | `node_modules` (`@microsoft/clarity`) | User session telemetry & heatmaps on `LandingPage.jsx` | Initialized via `Clarity.init()` in JS instead of an inline CDN `<script>` tag. |

---

## 4. Local Setup & Java Backend Integration

### Environment Variables (`.env.development`)
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_AG_GRID_LICENSE=YOUR_ENTERPRISE_LICENSE_KEY
VITE_RECAPTCHA_SITE_KEY=YOUR_SITE_KEY
VITE_CLARITY_PROJECT_ID=YOUR_CLARITY_ID
```

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './', // Ensures /vendor/ and /config/ paths work even if deployed under a Java Tomcat sub-path
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
```

### Installation & Running Locally
```bash
# 1. Install bundled dependencies
npm install

# 2. Verify local legacy assets exist in public/vendor/
#    - public/vendor/ckeditor4/ckeditor.js
#    - public/vendor/jquery/jquery-3.7.1.min.js
#    - public/vendor/summernote/summernote-bs5.min.js

# 3. Start Vite dev server (proxies /api requests to Java backend on :8080)
npm run dev

# 4. Build self-contained production bundle
npm run build
```
