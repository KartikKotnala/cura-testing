import { config } from '../config/env.js';

const LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };
const minLevel = LEVELS[config.logLevel] ?? LEVELS.info;

function shouldLog(level) {
  return (LEVELS[level] ?? 0) <= minLevel;
}

/**
 * Structured JSON logger for production aggregation.
 */
export function log(level, message, meta = {}) {
  if (!shouldLog(level)) return;

  const entry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    env: config.nodeEnv,
    ...meta,
  };

  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export function logRequest({
  requestId,
  method,
  path,
  statusCode,
  durationMs,
  userId,
}) {
  log('info', 'HTTP request', {
    requestId,
    method,
    path,
    statusCode,
    durationMs,
    userId: userId ?? undefined,
  });
}
