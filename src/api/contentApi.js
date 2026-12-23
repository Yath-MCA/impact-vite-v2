import { RUNTIME_GRID_CONFIG_URL } from '../config/gridConfig';
import { impactApiClient } from './client';
import { payloadManager } from './PayloadManager';

/**
 * Fetches documents for a MongoDB collection using impactApiClient + PayloadManager.
 * Proxied through /impactapinew -> http://localhost:8080 in dev.
 */
export async function fetchCollectionDocs(collectionName, options = {}) {
  const { method = 'GET', extraParams = {} } = options;

  const payload =
    method === 'POST'
      ? await impactApiClient.post(
          '/getdocs',
          payloadManager.buildPayload({
            collection: collectionName,
            ...extraParams,
          })
        )
      : await impactApiClient.get('/getdocs', {
          params: { collection: collectionName, ...extraParams },
        });

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.docs)) return payload.docs;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.result)) return payload.result;

  throw new Error('Expected backend getdocs endpoint to return an array.');
}

export async function fetchRuntimeGridDefaults() {
  const res = await fetch(RUNTIME_GRID_CONFIG_URL, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${RUNTIME_GRID_CONFIG_URL}`);
  }
  return res.json();
}
