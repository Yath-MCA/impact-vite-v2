import React from 'react';
import DashboardShell from '../../components/layout/DashboardShell';
import MongoCollectionBoard from '../../features/dashboard/MongoCollectionBoard';
import { API_CONFIG } from '../../config/gridConfig';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  return (
    <DashboardShell
      title="MongoDB Collection Dashboard"
      subtitle={`Endpoint: ${API_CONFIG.GET_DOCS_URL}`}
      statusText="Dynamic AG Grid active (MongoDB 3.6 client-side key sort)"
    >
      <div className={styles.wrap}>
        <MongoCollectionBoard defaultSample />
      </div>
    </DashboardShell>
  );
}
