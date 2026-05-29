/**
 * Auth API contract (camelCase JSON responses).
 * Mobile and backend must stay aligned — see docs/api.md
 */

/** @typedef {'patient' | 'doctor'} UserRole */

/**
 * @typedef {Object} PublicUser
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {UserRole} role
 * @property {string} [displayName]
 */

/**
 * @typedef {Object} AuthTokensResponse
 * @property {string} token - JWT access token (Bearer)
 * @property {string} refreshToken - JWT refresh token (rotate on use)
 * @property {PublicUser} user
 */

/**
 * POST /api/auth/register
 * @typedef {Object} RegisterRequest
 * @property {string} name
 * @property {string} email
 * @property {string} password
 * @property {UserRole} [role]
 */

/**
 * POST /api/auth/login
 * @typedef {Object} LoginRequest
 * @property {string} email
 * @property {string} password
 * @property {UserRole} role
 */

/**
 * POST /api/auth/refresh
 * @typedef {Object} RefreshRequest
 * @property {string} refreshToken
 */

export const AUTH_ROUTES = {
  REGISTER: 'POST /api/auth/register',
  LOGIN: 'POST /api/auth/login',
  REFRESH: 'POST /api/auth/refresh',
  LOGOUT: 'POST /api/auth/logout',
  ME: 'GET /api/auth/me',
};
