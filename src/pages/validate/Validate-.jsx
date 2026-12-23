import React from 'react';
import DashboardShell from '../../components/layout/DashboardShell';
import MongoCollectionBoard from '../../features/dashboard/MongoCollectionBoard';
import styles from './Validate.module.css';

export default function Validate() {
  return (
    <DashboardShell
      title="Validation Queue"
      subtitle="Reuses DynamicDataGrid + GridSchemaEngine"
      statusText="Role-guarded validation workspace"
    >
      <div className={styles.wrap}>
        <MongoCollectionBoard defaultSample />
      </div>
    </DashboardShell>
  );
}
