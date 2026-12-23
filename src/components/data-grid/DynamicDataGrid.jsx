import React, { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import styles from './DynamicDataGrid.module.css';

export default function DynamicDataGrid({ rowData, colDefs, quickFilter }) {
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
    <div className={`${styles.gridWrap} ag-theme-quartz`}>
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
