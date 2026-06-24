import { API_BASE_URL } from '../constants/api';
import { normalizeKeys } from './normalize';

export type ApiClientOptions = RequestInit & {
  token?: string | null;
  /** Milliseconds before the request is aborted. Default 15 000. */
  timeoutMs?: number;
};

const DEFAULT_TIMEOUT = 15_000;

/**
 * Core fetch wrapper for all CURA API calls.
 *
 * Features:
 *  - Adds Authorization header when token is provided
 *  - Configurable timeout (AbortController)
 *  - Normalises snake_case → camelCase response keys
 *  - Throws descriptive errors on non-2xx status
 *  - Logs request/response in dev for easy debugging
 */
export async function apiFetch<T>(
  path: string,
  options: ApiClientOptions = {}
): Promise<T> {
  const { token, headers, timeoutMs = DEFAULT_TIMEOUT, ...rest } = options;
  const url = `${API_BASE_URL}${path}`;

  // Abort controller — prevents hanging requests
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers as Record<string, string>),
  };

  if (__DEV__) {
    console.log(`[API] ${rest.method ?? 'GET'} ${url}`);
  }

  let res: Response;
  try {
    res = await fetch(url, {
      ...rest,
      headers: requestHeaders,
      signal: controller.signal,
    });
  } catch (err: any) {
    clearTimeout(timer);
    // Network-level failure (no connection, wrong IP, timeout)
    if (err?.name === 'AbortError') {
      throw new Error(
        `Request timed out after ${timeoutMs / 1000}s. ` +
        'Check that the backend is running and EXPO_PUBLIC_API_URL is correct.'
      );
    }
    throw new Error(
      `Network error: ${err?.message ?? 'unknown'}. ` +
      `Make sure backend is running at ${API_BASE_URL}`
    );
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    let message = `HTTP ${res.status} from ${path}`;
    try {
      const body = await res.json();
      if (typeof body?.error === 'string') message = body.error;
      else if (typeof body?.message === 'string') message = body.message;
    } catch {
      /* non-JSON error body */
    }
    if (__DEV__) {
      console.warn(`[API] Error ${res.status} ${path}: ${message}`);
    }
    const err = new Error(message) as Error & { status: number };
    err.status = res.status;
    throw err;
  }

  const json = await res.json();

  if (__DEV__) {
    console.log(`[API] OK ${res.status} ${path}`);
  }

  return normalizeKeys<T>(json);
}
