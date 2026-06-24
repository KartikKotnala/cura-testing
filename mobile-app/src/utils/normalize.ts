/**
 * Converts snake_case API keys to camelCase for mobile consumption.
 * See ADR 001 — backend should normalize; this is a client safety net.
 */

function snakeToCamel(key: string): string {
  return key.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());
}

export function normalizeKeys<T>(value: unknown): T {
  if (value === null || value === undefined) return value as T;
  if (Array.isArray(value)) {
    return value.map((item) => normalizeKeys(item)) as T;
  }
  if (typeof value === 'object' && value.constructor === Object) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[snakeToCamel(k)] = normalizeKeys(v);
    }
    return out as T;
  }
  return value as T;
}
