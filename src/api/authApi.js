import { apiClient } from './client';
import { payloadManager } from './PayloadManager';

export function loginRequest(credentials) {
  return apiClient.post('/auth/login', payloadManager.buildPayload(credentials));
}

export function logoutRequest() {
  return apiClient.post('/auth/logout', payloadManager.buildPayload({}));
}
