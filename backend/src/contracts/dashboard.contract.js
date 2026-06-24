/**
 * GET /api/dashboard — aggregated home screen data
 *
 * @typedef {Object} DashboardResponse
 * @property {Object} user
 * @property {number|null} healthScore
 * @property {Array} recentScans
 * @property {Array} healthMetrics
 * @property {Array} aiInsights
 * @property {number} unreadInsightsCount
 */

export const DASHBOARD_ROUTES = {
  GET: 'GET /api/dashboard',
};
