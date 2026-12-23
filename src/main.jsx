import React from 'react';
import ReactDOM from 'react-dom/client';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import './assets/styles/tailwind.css';
import './assets/styles/ag-grid-custom.css';
import './assets/styles/vendor-overrides.css';
import { registerAgGridLicense } from './config/vendorLicenses';
import App from './App.jsx';

registerAgGridLicense();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
