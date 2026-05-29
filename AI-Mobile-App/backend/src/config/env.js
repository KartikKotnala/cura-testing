/**
 * Centralized environment configuration.
 * All process.env access should go through this module.
 */

const requiredInProduction = [
  'MONGODB_URI',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
];

function env(key, fallback) {
  const value = process.env[key] ?? fallback;
  if (value === undefined || value === '') {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(`Missing required env: ${key}`);
    }
    return fallback;
  }
  return value;
}

function envInt(key, fallback) {
  const raw = env(key, String(fallback));
  const n = Number.parseInt(raw, 10);
  if (Number.isNaN(n)) {
    throw new Error(`Invalid integer env ${key}: ${raw}`);
  }
  return n;
}

export const config = {
  nodeEnv: env('NODE_ENV', 'development'),
  isProduction: process.env.NODE_ENV === 'production',
  port: envInt('PORT', 3000),

  mongodbUri: env('MONGODB_URI', 'mongodb://localhost:27017/ai-mobile'),
  mlServiceUrl: env('ML_SERVICE_URL', 'http://localhost:8000'),
  useMlService: env('USE_ML_SERVICE', 'false') === 'true',

  jwt: {
    accessSecret: env('JWT_ACCESS_SECRET', env('JWT_SECRET', 'dev-access-secret')),
    refreshSecret: env(
      'JWT_REFRESH_SECRET',
      env('JWT_SECRET', 'dev-refresh-secret-change-me')
    ),
    accessExpiresIn: env('JWT_ACCESS_EXPIRES', '15m'),
    refreshExpiresIn: env('JWT_REFRESH_EXPIRES', '7d'),
    refreshExpiresMs: envInt('JWT_REFRESH_EXPIRES_MS', 7 * 24 * 60 * 60 * 1000),
  },

  rateLimit: {
    windowMs: envInt('RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
    globalMax: envInt('RATE_LIMIT_GLOBAL_MAX', 200),
    authMax: envInt('RATE_LIMIT_AUTH_MAX', 20),
    aiMax: envInt('RATE_LIMIT_AI_MAX', 30),
  },

  cors: {
    origin: env('CORS_ORIGIN', '*'),
  },

  logLevel: env('LOG_LEVEL', 'info'),
};

if (config.isProduction) {
  for (const key of requiredInProduction) {
    if (!process.env[key]) {
      throw new Error(`Missing required env in production: ${key}`);
    }
  }
}
