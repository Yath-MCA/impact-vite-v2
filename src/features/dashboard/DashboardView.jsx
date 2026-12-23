import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  API_CONFIG,
  DEFAULT_COLLECTIONS,
  DEFAULT_COLLECTION_IGNORE,
  GLOBAL_DATE_COLUMN,
  GLOBAL_DATE_COLUMN_ISO,
  GLOBAL_IGNORE,
  STORAGE_KEY_GLOBAL_IGNORE,
  STORAGE_KEY_IGNORE,
} from '../../config/gridConfig';
import {
  fetchCollectionDocs,
  fetchRuntimeGridDefaults,
} from '../../api/contentApi';
import { GridSchemaEngine } from '../../core/GridSchemaEngine';
import ErrorBoundary from '../../components/ErrorBoundary';
import DashboardShell from '../../components/layout/DashboardShell';
import DynamicMongoGrid from '../../components/data-grid/DynamicMongoGrid';
import ColumnConfigDrawer from '../../components/data-grid/ColumnConfigDrawer';
import { SAMPLE_DOCS } from './data/sampleDocs';

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function DashboardView() {
  const [collectionName, setCollectionName] = useState(
    API_CONFIG.DEFAULT_COLLECTION
  );
  const [method, setMethod] = useState('GET');
  const [useSampleData, setUseSampleData] = useState(false);

  const [rowData, setRowData] = useState([]);
  const [colDefs, setColDefs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quickFilter, setQuickFilter] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [dateIsoCols, setDateIsoCols] = useState(GLOBAL_DATE_COLUMN_ISO);
  const [dateCols, setDateCols] = useState(GLOBAL_DATE_COLUMN);
  const [globalIgnore, setGlobalIgnore] = useState(() =>
    loadJson(STORAGE_KEY_GLOBAL_IGNORE, GLOBAL_IGNORE)
  );
  const [ignoreByCollection, setIgnoreByCollection] = useState(() =>
    loadJson(STORAGE_KEY_IGNORE, DEFAULT_COLLECTION_IGNORE)
  );

  // Load runtime defaults from public/config/grid-defaults.json (via BASE_URL)
  useEffect(() => {
    let active = true;
    fetchRuntimeGridDefaults()
      .then((cfg) => {
        if (!active) return;
        if (Array.isArray(cfg.global_date_column_iso)) {
          setDateIsoCols(cfg.global_date_column_iso);
        }
        if (Array.isArray(cfg.global_date_column)) {
          setDateCols(cfg.global_date_column);
        }
        // Only seed localStorage values if user has not customized them yet
        if (!localStorage.getItem(STORAGE_KEY_GLOBAL_IGNORE) && Array.isArray(cfg.global_ignore)) {
          setGlobalIgnore(Array.from(new Set(cfg.global_ignore)));
        }
        if (!localStorage.getItem(STORAGE_KEY_IGNORE) && cfg.collection_ignore) {
          setIgnoreByCollection(cfg.collection_ignore);
        }
      })
      .catch(() => {
        // Fallback silently to compiled gridConfig.js defaults
      });
    return () => {
      active = false;
    };
  }, []);

  const schemaEngine = useMemo(
    () =>
      new GridSchemaEngine({
        globalIgnore,
        globalDateIso: dateIsoCols,
        globalDateCols: dateCols,
        autoDetectIsoSuffix: true,
      }),
    [globalIgnore, dateIsoCols, dateCols]
  );

  const collectionIgnore = useMemo(
    () => ignoreByCollection[collectionName] || [],
    [ignoreByCollection, collectionName]
  );

  const allKeys = useMemo(
    () => schemaEngine.extractUniqueKeys(rowData),
    [schemaEngine, rowData]
  );

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY_IGNORE,
      JSON.stringify(ignoreByCollection)
    );
  }, [ignoreByCollection]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY_GLOBAL_IGNORE,
      JSON.stringify(globalIgnore)
    );
  }, [globalIgnore]);

  // Automatically rebuild & call setColDefs whenever rows or ignore config change
  useEffect(() => {
    setColDefs(schemaEngine.buildColDefs(rowData, collectionIgnore));
  }, [schemaEngine, rowData, collectionIgnore]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleLoad = useCallback(
    async (targetCollection = collectionName) => {
      const name = targetCollection.trim();
      if (!name) return;
      setLoading(true);
      setError('');

      try {
        if (useSampleData) {
          const docs = SAMPLE_DOCS[name] || [];
          setRowData(docs);
          if (!docs.length) {
            setError(
              `No local sample docs for "${name}". Switch off Sample Data to call your backend.`
            );
          }
        } else {
          const docs = await fetchCollectionDocs(name, { method });
          setRowData(docs);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch documents.');
        setRowData([]);
      } finally {
        setLoading(false);
      }
    },
    [collectionName, method, useSampleData]
  );

  useEffect(() => {
    handleLoad(collectionName);
  }, [useSampleData]);

  const toggleCollectionIgnore = (field) => {
    setIgnoreByCollection((prev) => {
      const current = prev[collectionName] || [];
      const next = current.includes(field)
        ? current.filter((k) => k !== field)
        : [...current, field].sort((a, b) => a.localeCompare(b));
      return { ...prev, [collectionName]: next };
    });
  };

  const toggleGlobalIgnore = (field) => {
    setGlobalIgnore((prev) =>
      prev.includes(field)
        ? prev.filter((k) => k !== field)
        : [...prev, field].sort((a, b) => a.localeCompare(b))
    );
  };

  const resetCollection = () => {
    setIgnoreByCollection((prev) => ({
      ...prev,
      [collectionName]: DEFAULT_COLLECTION_IGNORE[collectionName] || [],
    }));
    showToast(`Reset ignore rules for ${collectionName}`);
  };

  const copyKeysJson = async () => {
    const payload = { [collectionName]: allKeys };
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    showToast('Copied unique keys JSON to clipboard');
  };

  const exportConfigJson = () => {
    const config = {
      global_ignore: globalIgnore,
      global_date_column_iso: dateIsoCols,
      global_date_column: dateCols,
      collection_ignore: ignoreByCollection,
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grid-ignore-config-${collectionName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell
      rowCount={rowData.length}
      keyCount={allKeys.length}
      colCount={colDefs.length}
    >
      <section className="toolbar">
        <div className="toolbar-group">
          <label htmlFor="collectionInput" className="label">
            Collection
          </label>
          <input
            id="collectionInput"
            list="preset-collections"
            className="input"
            value={collectionName}
            onChange={(e) => setCollectionName(e.target.value)}
            placeholder="e.g. rShareandinvite"
          />
          <datalist id="preset-collections">
            {DEFAULT_COLLECTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>

          <select
            className="select"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            title="HTTP method for getdocs"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>

          <button
            className="btn btn-primary"
            onClick={() => handleLoad(collectionName)}
            disabled={loading}
          >
            {loading ? 'Fetching...' : 'Fetch Docs'}
          </button>
        </div>

        <div className="toolbar-group">
          <label className="toggle">
            <input
              type="checkbox"
              checked={useSampleData}
              onChange={(e) => setUseSampleData(e.target.checked)}
            />
            <span>Use Sample Data</span>
          </label>

          <input
            type="text"
            className="input"
            placeholder="Quick filter rows..."
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
          />

          <button className="btn" onClick={() => setDrawerOpen((v) => !v)}>
            {drawerOpen ? 'Hide Columns' : 'Configure Columns'}
          </button>
        </div>
      </section>

      {toast && <div className="toast">{toast}</div>}

      {error && (
        <div className="alert alert-error">
          <div>
            <strong>Error:</strong> {error}
          </div>
          {!useSampleData && (
            <button
              className="btn btn-inline"
              onClick={() => setUseSampleData(true)}
            >
              Switch to Sample Data
            </button>
          )}
        </div>
      )}

      <ErrorBoundary name="Column Config Drawer">
        <ColumnConfigDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          collectionName={collectionName}
          allKeys={allKeys}
          schemaEngine={schemaEngine}
          globalIgnore={globalIgnore}
          collectionIgnore={collectionIgnore}
          onToggleCollectionIgnore={toggleCollectionIgnore}
          onToggleGlobalIgnore={toggleGlobalIgnore}
          onResetCollection={resetCollection}
          onExportConfig={exportConfigJson}
          onCopyKeys={copyKeysJson}
        />
      </ErrorBoundary>

      <main className="main-content">
        <ErrorBoundary name="Dynamic Mongo Grid">
          <DynamicMongoGrid
            rowData={rowData}
            colDefs={colDefs}
            quickFilter={quickFilter}
          />
        </ErrorBoundary>
      </main>
    </DashboardShell>
  );
}
