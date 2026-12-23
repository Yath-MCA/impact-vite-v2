/**
 * UAT Environment
 * Used for: User Acceptance Testing
 */

export default {
  // App Configuration
  APP_KEY: 'xmleditor',
  
  // API Configuration
  API_KEY: process.env.UAT_API_KEY || 'HgnqXDUGGRmt5M585EzdEpXKK6kNtQ68nfPuwV_G2-f8iou9J_eB8U6F96pNGSsSIvFJJoUS9WBl3ScSOXn1AXjezKQRMajKFC9xILjdGFBHarIQVgP4LWeFDzbxbs1XniGmH_WsRrtX3GB_mPu6L7JA-C06NbDs',
  User_API_KEY: process.env.UAT_USER_API_KEY || 'J38YUp-iVcmkvOPu9584ReU3_jmYbupt51neV-q7yv844bwgwYeAwY5_2LJRyh89V9C92dtpe4Ct5M585EzdEpXKK6kNtQ68nfPuwV_G2-f8iou9J_eB8bBWdQ2h2ndCjZsAg23jgOBoKCPmxhgo1vKdYlG-mao2efIN7Lmguplkt1H7_920KnIdEe5x-OKnN93kbvbUzLiBRogXUOchJW1b7E22eIfeu7SzeJ8dOqvRJ6DBwIlVCd2d2XAs1asG6Jjtx06XNq-oGaLouApHWCmmCnETD-VrxBN3O2QitT_nVaQUsl91s7HDPH4LjYXyPox6k4-sh4V75Zj1LVC3IK3hvFqRj4iAR1oDczJLpo-StQfFe2VsjzlsfZFthMVBjXXRMYs_6JmgCnIi8p2Q-GyPb6y88vfuI1wVHT-MI8tU-1ZZKYPNVg',
  API_PATH: 'https://impactonlinebackend-uat.newgen.co/impactapinew/',
  
  // Domain Configuration
  DOMAIN: process.env.UAT_DOMAIN || 'UAT',
  DOMAIN_ROOT: process.env.UAT_DOMAIN_ROOT || 'https://impact-ops-uat.newgen.co/',
  BACKEND_DOMAIN: process.env.UAT_BACKEND_URL || 'https://impactonlinebackend-uat.newgen.co',
  BUCKET_URL: process.env.UAT_BUCKET_URL || 'https://impactonlinebackend-uat.newgen.co/IMPACT/',
  
  // Feature Flags
  FEATURE_FLAGS: {
    DARK_MODE: true,
    BETA_FEATURES: true,
    ANALYTICS: true,
    CACHE_ENABLED: true,
    SERVICE_WORKER: true
  },
  
  // Debugging
  DEBUG: false,
  LOG_LEVEL: 'info',
  
  // Third-party Services
  SPELLCHECK_HOST: process.env.UAT_SPELLCHECK_HOST || 'https://uat-spell.impact.com',
  KIT_CLOSE_TASK_URL: process.env.UAT_KIT_URL || 'https://uat-kit.impact.com/close',
  KIT_CLOSE_TASK_TOKEN: process.env.UAT_KIT_TOKEN || 'uat-kit-token-placeholder',

  // Supabase Configuration
  VITE_SUPABASE_URL: 'https://ouluxdinlqcbvlmvncot.supabase.co',
  VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY || 'REPLACE_IN_SECRETS_FILE',
  
  // Security
  IS_LIVE_DOMAIN: false,
  IS_UAT_DOMAIN: true,
  IS_DEV_DOMAIN: false
};
