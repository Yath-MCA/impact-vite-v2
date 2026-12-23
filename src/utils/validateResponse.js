/**
 * Helpers for the backend URL-validity response shape.
 * The nested impact.client value is canonical; the top-level client fallback
 * keeps older backend responses compatible during migration.
 */
export function getValidationClient(resData) {
  if (resData && resData.impact && resData.impact.client) {
    return resData.impact.client;
  }

  return resData && resData.client ? resData.client : '';
}
