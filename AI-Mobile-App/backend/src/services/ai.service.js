import { config } from '../config/env.js';
import { forwardToML } from './mlClient.js';
import { keysToCamel } from '../utils/normalize.js';

/**
 * Placeholder inference — swap for real pipeline when ML is ready.
 * Set USE_ML_SERVICE=true to proxy to FastAPI instead.
 */
export async function runInference({ prompt, context }, userId, requestId) {
  if (config.useMlService) {
    const result = await forwardToML({ prompt, context });
    return { ...result, requestId };
  }

  const trimmed = String(prompt ?? '').trim();
  return keysToCamel({
    result: `[placeholder] Acknowledged for user ${userId}: ${trimmed.slice(0, 200)}`,
    confidence: null,
    model_version: 'placeholder-v0',
    request_id: requestId,
  });
}
