/**
 * Mobile exposes only the backend (BFF). ML service is internal — ADR 001.
 */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://192.168.1.3:3000';

export const API_ROUTES = {
  health: '/health',
  auth: {
    register: '/api/auth/register',
    login: '/api/auth/login',
    refresh: '/api/auth/refresh',
    me: '/api/auth/me',
    logout: '/api/auth/logout',
  },
  dashboard: '/api/dashboard',
  scans: '/api/scans',
  scan: (id: string) => `/api/scans/${id}`,
  aiInference: '/api/ai/inference',
  user: (id: string) => `/api/users/${id}`,
} as const;
