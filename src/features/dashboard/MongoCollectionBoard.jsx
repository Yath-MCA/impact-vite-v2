import React, { useCallback, useEffect, useState } from 'react';
import { DEFAULT_COLLECTIONS } from '../../config/gridConfig';
import { useDynamicGrid } from '../../hooks/useDynamicGrid';
import ErrorBoundary from '../../components/ErrorBoundary';
import DynamicDataGrid from '../../components/data-grid/DynamicDataGrid';
import ColumnConfigDrawer from '../../components/data-grid/ColumnConfigDrawer';
import { SAMPLE_DOCS } from './data/sampleDocs';

export default function MongoCollectionBoard({ defaultSample = false }) {
  const [method, setMethod] = useState('GET');
  const [useSampleData, setUseSampleData] = useState(defaultSample);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    collectionName,
    rowData,
    allKeys,
    colDefs,
    globalIgnore,
    collectionIgnore,
    ignoreByCollection,
    dateIsoCols,
    dateCols,
    quickFilter,
    loading,
    error,
    schemaEngine,
    loadDefaults,
    loadCollection,
    setCollection,
    setRows,
    setError,
    setQuickFilter,
    toggleIgnore,
    toggleGlobal,
    resetIgnore,
  } = useDynamicGrid();

  useEffect(() => {
    loadDefaults();
  }, []);

  const handleLoad = useCallback(
    (target = collectionName) => {
      const name = target.trim();
      if (!name) return;
      setCollection(name);

      if (useSampleData) {
        const docs = SAMPLE_DOCS[name] || [];
        setRows(name, docs);
        if (!docs.length) setError(`No sample docs found for "${name}".`);
      } else {
        loadCollection(name, method);
      }
    },
    [collectionName, method, useSampleData]
  );

  useEffect(() => {
    handleLoad(collectionName);
  }, [useSampleData]);

  const copyKeysJson = async () => {
    await navigator.clipboard.writeText(
      JSON.stringify({ [collectionName]: allKeys }, null, 2)
    );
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
    <div className="tw-flex tw-flex-col tw-gap-3">
      <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2 tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-3">
        <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
          <input
            list="cms-collections"
            value={collectionName}
            onChange={(e) => setCollection(e.target.value)}
            placeholder="Collection name"
            className="tw-rounded tw-border tw-border-slate-300 tw-px-2.5 tw-py-1.5 tw-text-sm"
          />
          <datalist id="cms-collections">
            {DEFAULT_COLLECTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="tw-rounded tw-border tw-border-slate-300 tw-px-2 tw-py-1.5 tw-text-sm"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleLoad(collectionName)}
            className="tw-rounded tw-bg-blue-600 tw-px-3 tw-py-1.5 tw-text-sm tw-font-medium tw-text-white tw-hover:bg-blue-700 tw-disabled:opacity-60"
          >
            {loading ? 'Fetching...' : 'Fetch Docs'}
          </button>
          <span className="tw-text-xs tw-text-slate-500">
            {rowData.length} rows · {allKeys.length} unique keys · {colDefs.length} visible
          </span>
        </div>

        <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
          <label className="tw-flex tw-cursor-pointer tw-items-center tw-gap-1.5 tw-text-xs">
            <input
              type="checkbox"
              checked={useSampleData}
              onChange={(e) => setUseSampleData(e.target.checked)}
            />
            Sample Data
          </label>
          <input
            type="text"
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
            placeholder="Quick filter..."
            className="tw-rounded tw-border tw-border-slate-300 tw-px-2.5 tw-py-1.5 tw-text-xs"
          />
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="tw-rounded tw-border tw-border-slate-300 tw-bg-white tw-px-2.5 tw-py-1.5 tw-text-xs tw-hover:bg-slate-50"
          >
            {drawerOpen ? 'Hide Columns' : 'Configure Columns'}
          </button>
        </div>
      </div>

      {error && (
        <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2 tw-rounded-lg tw-border tw-border-red-200 tw-bg-red-50 tw-px-3 tw-py-2 tw-text-xs tw-text-red-800">
          <span>{error}</span>
          {!useSampleData && (
            <button
              type="button"
              onClick={() => setUseSampleData(true)}
              className="tw-rounded tw-border tw-border-red-300 tw-bg-white tw-px-2 tw-py-1 tw-text-xs"
            >
              Use Sample Data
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
          onToggleCollectionIgnore={toggleIgnore}
          onToggleGlobalIgnore={toggleGlobal}
          onResetCollection={resetIgnore}
          onExportConfig={exportConfigJson}
          onCopyKeys={copyKeysJson}
        />
      </ErrorBoundary>

      <ErrorBoundary name="DynamicDataGrid">
        <DynamicDataGrid
          rowData={rowData}
          colDefs={colDefs}
          quickFilter={quickFilter}
        />
      </ErrorBoundary>
    </div>
  );
}
