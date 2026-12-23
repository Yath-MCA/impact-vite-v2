/**
 * env/env.local.js
 * Local Development Environment
 * Used for: localhost development
 *
 * ⚠️  SECRETS go in env.local.secrets.js  (git-ignored, never committed)
 *    Copy env.secrets.example.js → env.local.secrets.js and fill in real values.
 */

export default {
  // App Configuration
  APP_KEY: 'xmleditor',

  // Optional cache-bust override; blank → package.json "version" via generate-env / packer.
  // VERSION: '1.2.3',
  // Dev: Vite ?url (HMR). Set true only to exercise packed e6_*.min.js locally.
  USE_EDITOR_PACK: false,

  // API Configuration — real keys live in env.local.secrets.js
  API_KEY: 'HgnqXDUGGRmt5M585EzdEpXKK6kNtQ68nfPuwV_G2-f8iou9J_eB8U6F96pNGSsSIvFJJoUS9WBl3ScSOXn1AXjezKQRMajKFC9xILjdGFBHarIQVgP4LWeFDzbxbs1XniGmH_WsRrtX3GB_mPu6L7JA-C06NbDs',
  User_API_KEY: 'J38YUp-iVcmkvOPu9584ReU3_jmYbupt51neV-q7yv844bwgwYeAwY5_2LJRyh89V9C92dtpe4Ct5M585EzdEpXKK6kNtQ68nfPuwV_G2-f8iou9J_eB8bBWdQ2h2ndCjZsAg23jgOBoKCPmxhgo1vKdYlG-mao2efIN7Lmguplkt1H7_920KnIdEe5x-OKnN93kbvbUzLiBRogXUOchJW1b7E22eIfeu7SzeJ8dOqvRJ6DBwIlVCd2d2XAs1asG6Jjtx06XNq-oGaLouApHWCmmCnETD-VrxBN3O2QitT_nVaQUsl91s7HDPH4LjYXyPox6k4-sh4V75Zj1LVC3IK3hvFqRj4iAR1oDczJLpo-StQfFe2VsjzlsfZFthMVBjXXRMYs_6JmgCnIi8p2Q-GyPb6y88vfuI1wVHT-MI8tU-1ZZKYPNVg',
  API_PATH: 'http://localhost:8080/impactapinew/',

  // Domain Configuration
  DOMAIN: 'localhost',
  DOMAIN_ROOT: 'localhost:3000',
  BACKEND_DOMAIN: 'http://localhost:8080',
  BUCKET_URL: '/xmleditor/',

  // Feature Flags
  FEATURE_FLAGS: {
    DARK_MODE: true,
    BETA_FEATURES: true,
    ANALYTICS: false,
    CACHE_ENABLED: false,
    SERVICE_WORKER: false
  },

  // Debugging
  DEBUG: true,
  LOG_LEVEL: 'debug',

  // Third-party Services
  SPELLCHECK_HOST: 'http://localhost:5000',
  KIT_CLOSE_TASK_URL: 'http://localhost:7000/close',
  KIT_CLOSE_TASK_TOKEN: 'REPLACE_IN_SECRETS_FILE',

  // Supabase Configuration
  VITE_SUPABASE_URL: 'https://ouluxdinlqcbvlmvncot.supabase.co',
  VITE_SUPABASE_ANON_KEY: 'REPLACE_IN_SECRETS_FILE',

  // Security (relaxed for local)
  IS_LIVE_DOMAIN: false,
  IS_UAT_DOMAIN: false,
  IS_DEV_DOMAIN: false,
  IS_LOCAL_DOMAIN: true,


  DEV_EMAIL: 'yasar.mohideen@newgen.co',
  DEV_PASSWORD: 'Impact@123'
};

