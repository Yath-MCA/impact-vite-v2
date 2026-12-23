import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { GridSchemaEngine } from '../core/GridSchemaEngine';
import {
  fetchCollection,
  loadRuntimeGridDefaults,
  resetCollectionIgnore,
  setActiveCollection,
  setCollectionRows,
  setGridError,
  setQuickFilter,
  toggleCollectionIgnore,
  toggleGlobalIgnore,
} from '../redux/slices/gridConfigSlice';

/**
 * Shared dynamic AG Grid hook backed by Redux Toolkit.
 * Only serializable schema/ignore data lives in Redux; colDefs (with valueGetter /
 * valueFormatter / comparator functions) are derived via GridSchemaEngine.
 */
export function useDynamicGrid(collectionOverride) {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s.gridConfig);

  const collectionName = collectionOverride || state.activeCollection;
  const rowData = state.rowsByCollection[collectionName] || [];
  const allKeys = state.allKeysByCollection[collectionName] || [];
  const collectionIgnore = state.ignoreByCollection[collectionName] || [];

  const schemaEngine = useMemo(
    () =>
      new GridSchemaEngine({
        globalIgnore: state.globalIgnore,
        globalDateIso: state.dateIsoCols,
        globalDateCols: state.dateCols,
      }),
    [state.globalIgnore, state.dateIsoCols, state.dateCols]
  );

  const colDefs = useMemo(
    () => schemaEngine.buildColDefs(rowData, collectionIgnore),
    [schemaEngine, rowData, collectionIgnore]
  );

  return {
    collectionName,
    rowData,
    allKeys,
    colDefs,
    globalIgnore: state.globalIgnore,
    collectionIgnore,
    ignoreByCollection: state.ignoreByCollection,
    dateIsoCols: state.dateIsoCols,
    dateCols: state.dateCols,
    quickFilter: state.quickFilter,
    loading: state.loading,
    error: state.error,
    schemaEngine,
    loadDefaults: () => dispatch(loadRuntimeGridDefaults()),
    loadCollection: (name, method = 'GET') =>
      dispatch(fetchCollection({ collectionName: name, method })),
    setCollection: (name) => dispatch(setActiveCollection(name)),
    setRows: (name, rows) =>
      dispatch(setCollectionRows({ collectionName: name, rows })),
    setError: (msg) => dispatch(setGridError(msg)),
    setQuickFilter: (text) => dispatch(setQuickFilter(text)),
    toggleIgnore: (field) =>
      dispatch(toggleCollectionIgnore({ collectionName, field })),
    toggleGlobal: (field) => dispatch(toggleGlobalIgnore(field)),
    resetIgnore: () => dispatch(resetCollectionIgnore(collectionName)),
  };
}
