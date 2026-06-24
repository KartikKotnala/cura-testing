/**
 * AI inference API contract (placeholder phase).
 */

/**
 * POST /api/ai/inference
 * @typedef {Object} InferenceRequest
 * @property {string} prompt
 * @property {Record<string, unknown>} [context]
 */

/**
 * @typedef {Object} InferenceResponse
 * @property {string} result
 * @property {number|null} confidence
 * @property {string} modelVersion
 * @property {string} [requestId]
 */

export const AI_ROUTES = {
  INFERENCE: 'POST /api/ai/inference',
};
