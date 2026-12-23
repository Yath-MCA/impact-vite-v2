import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchCollectionDocs, fetchRuntimeGridDefaults } from '../../api/contentApi';
import {
  API_CONFIG,
  DEFAULT_COLLECTION_IGNORE,
  GLOBAL_DATE_COLUMN,
  GLOBAL_DATE_COLUMN_ISO,
  GLOBAL_IGNORE,
} from '../../config/gridConfig';
import { GridSchemaEngine } from '../../core/GridSchemaEngine';

export const fetchCollection = createAsyncThunk(
  'gridConfig/fetchCollection',
  async ({ collectionName, method = 'GET' }) => {
    const docs = await fetchCollectionDocs(collectionName, { method });
    const engine = new GridSchemaEngine();
    return {
      collectionName,
      rows: docs,
      allKeys: engine.extractUniqueKeys(docs),
    };
  }
);

export const loadRuntimeGridDefaults = createAsyncThunk(
  'gridConfig/loadRuntimeGridDefaults',
  async () => fetchRuntimeGridDefaults()
);

const initialState = {
  activeCollection: API_CONFIG.DEFAULT_COLLECTION,
  rowsByCollection: {},
  allKeysByCollection: {},
  globalIgnore: GLOBAL_IGNORE,
  ignoreByCollection: DEFAULT_COLLECTION_IGNORE,
  dateIsoCols: GLOBAL_DATE_COLUMN_ISO,
  dateCols: GLOBAL_DATE_COLUMN,
  quickFilter: '',
  loading: false,
  error: '',
};

const gridConfigSlice = createSlice({
  name: 'gridConfig',
  initialState,
  reducers: {
    setActiveCollection(state, action) {
      state.activeCollection = action.payload;
    },
    setQuickFilter(state, action) {
      state.quickFilter = action.payload;
    },
    setCollectionRows(state, action) {
      const { collectionName, rows } = action.payload;
      const engine = new GridSchemaEngine();
      state.rowsByCollection[collectionName] = rows;
      state.allKeysByCollection[collectionName] = engine.extractUniqueKeys(rows);
      state.error = '';
    },
    setGridError(state, action) {
      state.error = action.payload;
    },
    toggleCollectionIgnore(state, action) {
      const { collectionName, field } = action.payload;
      const curr = state.ignoreByCollection[collectionName] || [];
      state.ignoreByCollection[collectionName] = curr.includes(field)
        ? curr.filter((k) => k !== field)
        : [...curr, field].sort((a, b) => a.localeCompare(b));
    },
    toggleGlobalIgnore(state, action) {
      const field = action.payload;
      state.globalIgnore = state.globalIgnore.includes(field)
        ? state.globalIgnore.filter((k) => k !== field)
        : [...state.globalIgnore, field].sort((a, b) => a.localeCompare(b));
    },
    resetCollectionIgnore(state, action) {
      const collectionName = action.payload;
      state.ignoreByCollection[collectionName] =
        DEFAULT_COLLECTION_IGNORE[collectionName] || [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCollection.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchCollection.fulfilled, (state, action) => {
        const { collectionName, rows, allKeys } = action.payload;
        state.loading = false;
        state.activeCollection = collectionName;
        state.rowsByCollection[collectionName] = rows;
        state.allKeysByCollection[collectionName] = allKeys;
      })
      .addCase(fetchCollection.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Failed to fetch collection docs.';
      })
      .addCase(loadRuntimeGridDefaults.fulfilled, (state, action) => {
        const cfg = action.payload || {};
        if (Array.isArray(cfg.global_date_column_iso)) {
          state.dateIsoCols = cfg.global_date_column_iso;
        }
        if (Array.isArray(cfg.global_date_column)) {
          state.dateCols = cfg.global_date_column;
        }
        if (Array.isArray(cfg.global_ignore)) {
          state.globalIgnore = Array.from(new Set(cfg.global_ignore));
        }
        if (cfg.collection_ignore && typeof cfg.collection_ignore === 'object') {
          state.ignoreByCollection = {
            ...state.ignoreByCollection,
            ...cfg.collection_ignore,
          };
        }
      });
  },
});

export const {
  setActiveCollection,
  setQuickFilter,
  setCollectionRows,
  setGridError,
  toggleCollectionIgnore,
  toggleGlobalIgnore,
  resetCollectionIgnore,
} = gridConfigSlice.actions;

export default gridConfigSlice.reducer;
