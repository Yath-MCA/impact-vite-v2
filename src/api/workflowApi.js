import { apiClient } from './client';
import { payloadManager } from './PayloadManager';

export function transitionWorkflowState(docId, targetState, comment = '') {
  return apiClient.post(
    '/workflow/transition',
    payloadManager.buildPayload({ docId, targetState, comment })
  );
}
