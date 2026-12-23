# Project Folder Structure (`cms-frontend`)

Detailed reference for every directory and key file in the `cms-frontend` v5 architecture.

```
cms-frontend/
├── public/
│   ├── config/                          # Runtime configs (editable post-build, fetched via import.meta.env.BASE_URL)
│   │   ├── workflow-rules.xml           # Workflow states, transitions, and role permissions
│   │   ├── role-permissions.xml         # UI capability & route access mapping per role
│   │   ├── editor-menus.xml             # Toolbar actions & custom dialog triggers
│   │   └── grid-defaults.json           # Runtime default ignore/date column config for AG Grid
│   └── vendor/                          # Self-hosted legacy & static-path plugins (NO CDN)
│       ├── README.txt                   # Instructions for copying local vendor binaries
│       ├── ckeditor4/                   # Full CKEditor 4.x.x build (ckeditor.js, plugins/, skins/, lang/)
│       ├── jquery/                      # jquery-3.7.1.min.js (loaded before Summernote Lite)
│       └── summernote/                  # summernote-lite.min.js, summernote-lite.min.css, font/
│
├── scripts/
│   └── extract_mongo36.js               # Pure ES5 schema/count extractor for MongoDB 3.6 mongo.exe
│
├── docs/
│   ├── FOLDER_STRUCTURE.md              # This file — complete annotated tree
│   └── ES2019_AND_ZERO_CDN.md           # ES2019 add-on matrix, polyfills, third-party plugins, zero-CDN rules
│
├── src/
│   ├── api/                             # Java backend & XML config API clients (Axios + PayloadManager)
│   │   ├── client.js                    # Dual Axios instances: apiClient (/api) & impactApiClient (/impactapinew)
│   │   ├── PayloadManager.js            # Standardized request envelope, metadata, requestId & client key header
│   │   ├── authApi.js                   # Login / logout endpoints (via apiClient + PayloadManager)
│   │   ├── contentApi.js                # MongoDB /getdocs fetch + runtime grid-defaults.json loader
│   │   ├── workflowApi.js               # Workflow state transition endpoint (via apiClient + PayloadManager)
│   │   └── xmlConfigApi.js              # Loads XML configs prefixed with import.meta.env.BASE_URL
│   │
│   ├── assets/
│   │   └── styles/
│   │       ├── tailwind.css             # Tailwind CSS v3.4 directives (@tailwind base/components/utilities)
│   │       ├── ag-grid-custom.css       # AG Grid v30/v31 theme overrides
│   │       └── vendor-overrides.css     # Overrides for SweetAlert2, Tippy.js, and Summernote Lite
│   │
│   ├── components/
│   │   ├── ErrorBoundary.jsx            # Shared React ErrorBoundary recovery fallback
│   │   ├── data-grid/                   # Shared AG Grid module reused across Dashboard & Validate
│   │   │   ├── DynamicDataGrid.jsx      # Reusable AG Grid wrapper component
│   │   │   ├── DynamicDataGrid.module.css
│   │   │   └── ColumnConfigDrawer.jsx   # UI-friendly ignore-field toggles, search, JSON copy/export
│   │   └── layout/                      # Static + dynamic shell slots
│   │       ├── StaticHeader.jsx         # Global branding, route nav, user profile & logout
│   │       ├── StaticFooter.jsx         # Global app metadata & active BASE_URL indicator
│   │       ├── DynamicHeader.jsx        # Contextual page title, subtitle, and action buttons
│   │       ├── DynamicFooter.jsx        # Contextual status bar
│   │       └── DashboardShell.jsx       # Master layout wrapper combining static + dynamic slots
│   │
│   ├── config/
│   │   ├── roles.js                     # Role constants (ADMIN, EDITOR, VALIDATOR, VIEWER)
│   │   ├── workflowStates.js            # Workflow state constants (DRAFT, IN_REVIEW, APPROVED, PUBLISHED)
│   │   ├── featureFlags.js              # Offline-safe toggles for reCAPTCHA & Clarity
│   │   ├── vendorLicenses.js            # Local AG Grid Enterprise license registration hook
│   │   └── gridConfig.js                # API URLs, GLOBAL_IGNORE, GLOBAL_DATE_COLUMN_ISO, GLOBAL_DATE_COLUMN
│   │
│   ├── context/
│   │   ├── AuthContext.jsx              # Authenticated user, role & session provider
│   │   └── XmlConfigContext.jsx         # Parsed XML config tree loaded once at startup
│   │
│   ├── core/                            # Framework-agnostic ES6 classes (ES2019-safe)
│   │   ├── GridSchemaEngine.js          # Recursive dot-notation extraction, ascending sort, colDefs builder
│   │   ├── XmlConfigParser.js           # Native DOMParser wrapper converting XML into JS trees
│   │   ├── WorkflowEngine.js            # Evaluates allowed state transitions against parsed XML
│   │   ├── EditorEngine.js              # Unified CKEditor 4 / Tiptap / Summernote Lite wrapper w/ destroy() guards
│   │   └── NotificationManager.js       # Centralized alert/toast manager (ready for SweetAlert2 & Tippy.js)
│   │
│   ├── features/
│   │   ├── dashboard/
│   │   │   ├── MongoCollectionBoard.jsx # Orchestrates getdocs, Sample Data toggle, ColumnConfigDrawer, DynamicDataGrid
│   │   │   └── data/sampleDocs.js       # Offline rShareandinvite sample document
│   │   └── editor/
│   │       ├── components/
│   │       │   └── EditorCanvas.jsx     # Legacy-ref wrapper ("use no memo"), reused by Editor & ReadOnly
│   │       └── dialogs/
│   │           └── DialogRegistry.jsx   # Lazy-loaded Suspense host for 20+ custom editor dialogs
│   │
│   ├── hooks/
│   │   ├── useAuth.js                   # AuthContext consumer hook
│   │   ├── useXmlConfig.js              # XmlConfigContext consumer hook
│   │   └── useRole.js                   # Current user role helper
│   │
│   ├── pages/                           # Folder-per-page routes (1-to-1 with URLs)
│   │   ├── landing/                     # Public entry route (/)
│   │   ├── login/                       # Authentication screen (/login)
│   │   ├── dashboard/                   # MongoDB dynamic AG Grid dashboard (/dashboard)
│   │   ├── validate/                    # Validation queue reusing DynamicDataGrid (/validate)
│   │   ├── editor/                      # Read-write authoring workspace (/editor)
│   │   └── readonly/                    # Locked preview reusing EditorCanvas readOnly (/readonly)
│   │       ├── index.js                 # Barrel export (default + page.config)
│   │       ├── <Name>.jsx               # Page UI component
│   │       ├── page.config.js           # Route path, title, allowedRoles, layout metadata
│   │       └── <Name>.module.css        # Scoped CSS module
│   │
│   ├── redux/                           # Centralized Redux Toolkit state management
│   │   ├── store.js                     # configureStore() combining all domain slices & middleware
│   │   ├── rootReducer.js               # combineReducers() mapping feature slices
│   │   ├── hooks.js                     # Shared app hooks / selectors wrapper
│   │   └── slices/
│   │       ├── authSlice.js             # User profile, role, session & login state
│   │       ├── gridConfigSlice.js       # Active collection, ignore rules, & column preferences
│   │       ├── editorSlice.js           # Active editor mode (CKEditor 4 / Tiptap / Summernote Lite), dirty/lock state
│   │       ├── workflowSlice.js         # Current document workflow state & pending transitions
│   │       └── uiSlice.js               # Global loading flags, active dialog ID, toast/modal state
│   │
│   ├── routes/
│   │   ├── AppRoutes.jsx                # React Router v7 BrowserRouter basename={import.meta.env.BASE_URL}
│   │   ├── ProtectedRoute.jsx           # Redirects unauthenticated users to /login
│   │   └── RoleGuard.jsx                # Role-based access check reading allowedRoles
│   │
│   ├── utils/
│   │   └── xmlHelpers.js                # Native DOMParser & attribute helper functions
│   │
│   ├── App.jsx                          # Root ErrorBoundary + Redux Provider + AuthProvider + XmlConfigProvider + AppRoutes
│   └── main.jsx                         # Entry point: imports styles, registers AG Grid license, mounts React
│
├── .browserslistrc                      # ES2019 browser matrix floor
├── .env.development                     # Dev base path, relative proxy URLs, feature flags
├── .env.production                      # Production Tomcat sub-path & API paths
├── .env.example                         # Clean env template for onboarding
├── .gitignore
├── AGENTS.md                            # Mandatory rules for all AI coding agents
├── readme.md                            # Setup, architecture, deployment, and troubleshooting guide
├── index.html                           # Sub-path safe %BASE_URL% vendor script placeholders
├── package.json                         # Pinned React 19, Router v7, Axios, AG Grid v31, Tailwind v3.4
├── postcss.config.js                    # Tailwind CSS v3.4 + Autoprefixer
├── tailwind.config.js                   # Tailwind content paths
└── vite.config.js                       # loadEnv base path, React Compiler, ES2019 legacy plugin, Java proxies


```