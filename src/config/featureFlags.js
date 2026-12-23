export const FEATURE_FLAGS = {
  ENABLE_RECAPTCHA: import.meta.env.VITE_ENABLE_RECAPTCHA === 'true',
  RECAPTCHA_SITE_KEY: import.meta.env.VITE_RECAPTCHA_SITE_KEY || '',
  CLARITY_PROJECT_ID: import.meta.env.VITE_CLARITY_PROJECT_ID || '',
};
