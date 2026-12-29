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

/**
 * urlvalidity returns the publication document under `data` for the normal
 * flow, while older responses put those fields at the top level. Keep the
 * response metadata and expose the document fields consistently to the UI.
 */
export function normalizeValidationResponse(response) {
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return response || {};
  }

  const data = response.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return response;
  }

  return Object.assign({}, response, data);
}
