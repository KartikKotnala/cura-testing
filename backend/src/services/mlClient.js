import { config } from '../config/env.js';
import { keysToCamel } from '../utils/normalize.js';

export async function forwardToML(payload) {
  const res = await fetch(`${config.mlServiceUrl}/inference/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = new Error(`ML service error: ${res.status}`);
    err.status = 502;
    throw err;
  }

  const data = await res.json();
  return keysToCamel(data);
}
