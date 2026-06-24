import { config } from '../config/env.js';
import { forwardToML } from './mlClient.js';
import { createScanForUser } from './scan.service.js';
import { keysToCamel } from '../utils/normalize.js';

/**
 * Run medical image inference.
 *
 * When USE_ML_SERVICE=true in .env, this proxies to the FastAPI ML service
 * which loads the trained PyTorch model and returns real predictions.
 *
 * Context shape expected from mobile:
 *   { scanType: string, imageBase64: string }
 */
export async function runInference({ prompt, context }, userId, requestId) {
  const scanType   = context?.scanType   ?? 'general';
  const imageB64   = context?.imageBase64 ?? '';

  let result, confidence, modelVersion, status;

  if (config.useMlService && imageB64) {
    // ── Forward to Python ML service ──────────────────────────────────────────
    const mlResponse = await forwardToML({
      prompt,
      context: { scanType, imageBase64: imageB64 },
    });

    result       = mlResponse.result       ?? 'Analysis complete.';
    confidence   = mlResponse.confidence   ?? null;
    modelVersion = mlResponse.modelVersion ?? 'cura-vision-v1';
    status       = mlResponse.status       ?? inferStatusFromResult(result, confidence);

  } else {
    // ── Placeholder — returned while ML model is being trained ────────────────
    result       = `[Placeholder] Scan type "${scanType}" received. Model training in progress.`;
    confidence   = null;
    modelVersion = 'placeholder-v0';
    status       = 'normal';
  }

  // Persist the scan record in MongoDB
  try {
    await createScanForUser(userId, {
      type:          scanType,
      category:      scanTypeToCategory(scanType),
      status:        status ?? 'normal',
      confidence:    confidence ? Math.round(confidence * 100) : undefined,
      resultSummary: result,
      scannedAt:     new Date(),
    });
  } catch (err) {
    // Non-fatal — don't fail inference if DB write fails
    console.warn('[ai.service] Failed to persist scan:', err?.message);
  }

  return keysToCamel({
    result,
    confidence,
    model_version: modelVersion,
    status,
    request_id: requestId,
  });
}

/** Map text result + confidence → status bucket */
function inferStatusFromResult(result = '', confidence) {
  const lower = result.toLowerCase();
  if (lower.includes('critical') || lower.includes('emergency') || lower.includes('urgent')) return 'critical';
  if (lower.includes('review') || lower.includes('abnormal') || lower.includes('monitor')) return 'review';
  if (confidence !== null && confidence < 0.6) return 'review';
  return 'normal';
}

/** Map scan type string → DB category */
function scanTypeToCategory(scanType = '') {
  const t = scanType.toLowerCase();
  if (t.includes('chest') || t.includes('x-ray') || t.includes('xray'))   return 'xray';
  if (t.includes('mri')   || t.includes('ct'))                              return 'mri';
  if (t.includes('skin')  || t.includes('lesion') || t.includes('dermato')) return 'skin';
  if (t.includes('eye')   || t.includes('retina'))                          return 'eye';
  return 'other';
}
