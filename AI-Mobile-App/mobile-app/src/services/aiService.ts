import { API_ROUTES } from '../constants/api';
import { apiFetch } from '../utils/apiClient';
import type { AIInferenceRequest, AIInferenceResponse } from '../types';

/** All AI calls go through the backend gateway (ADR 001). */
/** Requires auth token — route is protected on backend. */
export async function runInference(
  payload: AIInferenceRequest,
  token: string
): Promise<AIInferenceResponse> {
  return apiFetch<AIInferenceResponse>(API_ROUTES.aiInference, {
    method: 'POST',
    body: JSON.stringify(payload),
    token,
  });
}
