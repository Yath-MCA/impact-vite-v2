export const BASE_URL = import.meta.env.BASE_URL || '/';

export const API_CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  DOCS_API_BASE_URL: import.meta.env.VITE_DOCS_API_BASE_URL || '/impactapinew',
  GET_DOCS_URL:
    import.meta.env.VITE_BACKEND_API_GET_DOCS || '/impactapinew/getdocs',
  DEFAULT_COLLECTION:
    import.meta.env.VITE_DEFAULT_COLLECTION || 'rShareandinvite',
};

export const RUNTIME_GRID_CONFIG_URL = `${BASE_URL}config/grid-defaults.json`;

export const GLOBAL_IGNORE = ['uid', 'time_u', 'id', '_v', '_sb', 'apikey'];
export const GLOBAL_DATE_COLUMN_ISO = ['timeiso_c', 'timeiso_u'];
export const GLOBAL_DATE_COLUMN = ['timeiso'];
export const DEFAULT_COLLECTION_IGNORE = { rShareandinvite: [] };
export const DEFAULT_COLLECTIONS = ['rShareandinvite'];

export const STORAGE_KEY_IGNORE = 'cms_v3_collection_ignore';
export const STORAGE_KEY_GLOBAL_IGNORE = 'cms_v3_global_ignore';
