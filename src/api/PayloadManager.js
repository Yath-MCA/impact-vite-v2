/**
 * Builds standardized request payloads and headers across authApi, contentApi, and workflowApi.
 * Note: Any VITE_* key in the browser is public; keep privileged signing secrets on the Java server.
 */
export class PayloadManager {
  constructor({
    appVersion = import.meta.env.VITE_APP_VERSION || '1.0.0',
    clientKey = import.meta.env.VITE_API_SECRET_KEY || '',
    getSession = () => ({ role: null, sessionId: null }),
  } = {}) {
    this.appVersion = appVersion;
    this.clientKey = clientKey;
    this.getSession = getSession;
  }

  setSessionProvider(fn) {
    if (typeof fn === 'function') {
      this.getSession = fn;
    }
  }

  createRequestId() {
    return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }

  buildHeaders(extraHeaders = {}) {
    const { sessionId } = this.getSession();
    return {
      'Content-Type': 'application/json',
      ...(this.clientKey ? { 'X-Client-Key': this.clientKey } : {}),
      'X-Request-Id': this.createRequestId(),
      ...(sessionId ? { 'X-Session-Id': sessionId } : {}),
      ...extraHeaders,
    };
  }

  buildPayload(data = {}, options = {}) {
    const { role, sessionId } = this.getSession();
    return {
      meta: {
        timestamp: new Date().toISOString(),
        appVersion: this.appVersion,
        role,
        sessionId,
        requestId: this.createRequestId(),
        ...options.meta,
      },
      ...(this.clientKey && options.includeKeyInBody
        ? { apikey: this.clientKey }
        : {}),
      ...data,
    };
  }
}

export const payloadManager = new PayloadManager();
