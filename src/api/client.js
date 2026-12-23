import axios from 'axios';
import { payloadManager } from './PayloadManager';

function createAxiosClient(baseURL) {
  const instance = axios.create({
    baseURL,
    withCredentials: true, // Sends HttpOnly session cookies to Tomcat
    timeout: 30000,
  });

  instance.interceptors.request.use((config) => {
    config.headers = {
      ...payloadManager.buildHeaders(),
      ...(config.headers || {}),
    };
    return config;
  });

  instance.interceptors.response.use(
    (response) => response.data,
    (error) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Network or server error';
      return Promise.reject(new Error(message));
    }
  );

  return instance;
}

export const apiClient = createAxiosClient(
  import.meta.env.VITE_API_BASE_URL || '/api'
);

export const impactApiClient = createAxiosClient(
  import.meta.env.VITE_IMPACT_API_URL || '/impactapinew'
);
