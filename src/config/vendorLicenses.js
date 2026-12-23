/**
 * Local AG Grid Enterprise license registration hook.
 * Only invoke LicenseManager.setLicenseKey when ag-grid-enterprise is installed
 * and VITE_AG_GRID_LICENSE is populated.
 */
export function registerAgGridLicense() {
  const key = import.meta.env.VITE_AG_GRID_LICENSE;
  if (!key) return;
  // Example when using Enterprise:
  // import { LicenseManager } from 'ag-grid-enterprise';
  // LicenseManager.setLicenseKey(key);
}
