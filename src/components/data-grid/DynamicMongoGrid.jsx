import React, { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';

/**
 * Shared dynamic AG Grid component reusable across DashboardPage & ValidatePage.
 */
export default function DynamicMongoGrid({ rowData, colDefs, quickFilter }) {
  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  return (
    <div className="tw-grid-wrapper tw-ag-theme-quartz">
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        quickFilterText={quickFilter}
        pagination
        paginationPageSize={25}
        paginationPageSizeSelector={[10, 25, 50, 100]}
        animateRows
      />
    </div>
  );
}
