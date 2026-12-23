import React, { useMemo, useState } from 'react';

export default function ColumnConfigDrawer({
  isOpen,
  onClose,
  collectionName,
  allKeys,
  schemaEngine,
  globalIgnore,
  collectionIgnore,
  onToggleCollectionIgnore,
  onToggleGlobalIgnore,
  onResetCollection,
  onExportConfig,
  onCopyKeys,
}) {
  const [search, setSearch] = useState('');

  const filteredKeys = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? allKeys.filter((k) => k.toLowerCase().includes(q)) : allKeys;
  }, [allKeys, search]);

  if (!isOpen) return null;

  const globalSet = new Set(globalIgnore);
  const collSet = new Set(collectionIgnore);
  const visibleCount = allKeys.filter(
    (k) => !globalSet.has(k) && !collSet.has(k)
  ).length;

  return (
    <div className="tw-rounded-lg tw-border tw-border-slate-200 tw-bg-white tw-p-4 tw-shadow-sm">
      <div className="tw-mb-3 tw-flex tw-flex-wrap tw-items-start tw-justify-between tw-gap-2">
        <div>
          <h3 className="tw-text-sm tw-font-semibold tw-text-slate-900">
            Column Ignore Rules — {collectionName}
          </h3>
          <p className="tw-text-xs tw-text-slate-500">
            {visibleCount} of {allKeys.length} unique keys visible (sorted A→Z).
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="tw-rounded tw-border tw-border-slate-200 tw-px-2.5 tw-py-1 tw-text-xs tw-hover:bg-slate-50"
        >
          Close
        </button>
      </div>

      <div className="tw-mb-3 tw-flex tw-flex-wrap tw-gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search keys (e.g. titleinfo, timeiso)..."
          className="tw-min-w-[220px] tw-flex-1 tw-rounded tw-border tw-border-slate-300 tw-px-2.5 tw-py-1.5 tw-text-xs"
        />
        <button
          type="button"
          onClick={onCopyKeys}
          className="tw-rounded tw-border tw-border-slate-300 tw-bg-white tw-px-2.5 tw-py-1.5 tw-text-xs tw-hover:bg-slate-50"
        >
          Copy Keys JSON
        </button>
        <button
          type="button"
          onClick={onExportConfig}
          className="tw-rounded tw-border tw-border-slate-300 tw-bg-white tw-px-2.5 tw-py-1.5 tw-text-xs tw-hover:bg-slate-50"
        >
          Export Config
        </button>
        <button
          type="button"
          onClick={onResetCollection}
          className="tw-rounded tw-border tw-border-red-200 tw-bg-white tw-px-2.5 tw-py-1.5 tw-text-xs tw-text-red-600 tw-hover:bg-red-50"
        >
          Reset
        </button>
      </div>

      <div className="tw-grid tw-max-h-48 tw-grid-cols-1 tw-gap-2 tw-overflow-y-auto tw-sm:grid-cols-2 tw-lg:grid-cols-3">
        {filteredKeys.map((field) => {
          const isGlobal = globalSet.has(field);
          const isIgnored = collSet.has(field);
          const isDate = schemaEngine.isDateField(field);
          return (
            <div
              key={field}
              className={`tw-flex tw-items-center tw-justify-between tw-gap-2 tw-rounded tw-border tw-px-2 tw-py-1.5 tw-text-xs ${
                isGlobal || isIgnored
                  ? 'tw-border-slate-200 tw-bg-slate-50 tw-opacity-75'
                  : 'tw-border-slate-200 tw-bg-white'
              }`}
            >
              <label className="tw-flex tw-cursor-pointer tw-items-center tw-gap-1.5 tw-overflow-hidden">
                <input
                  type="checkbox"
                  checked={!isGlobal && !isIgnored}
                  disabled={isGlobal}
                  onChange={() => onToggleCollectionIgnore(field)}
                />
                <span className="tw-truncate" title={field}>
                  {field}
                </span>
              </label>
              <div className="tw-flex tw-shrink-0 tw-items-center tw-gap-1">
                {isDate && (
                  <span className="tw-rounded tw-bg-emerald-50 tw-px-1.5 tw-py-0.5 tw-text-[10px] tw-font-medium tw-text-emerald-700">
                    date
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onToggleGlobalIgnore(field)}
                  className={`tw-rounded tw-border tw-px-1.5 tw-py-0.5 tw-text-[10px] ${
                    isGlobal
                      ? 'tw-border-amber-300 tw-bg-amber-50 tw-text-amber-800'
                      : 'tw-border-slate-200 tw-bg-slate-50 tw-text-slate-600'
                  }`}
                >
                  {isGlobal ? 'global' : '+global'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
