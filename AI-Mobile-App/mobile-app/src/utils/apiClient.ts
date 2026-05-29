import { API_BASE_URL } from '../constants/api';
import { normalizeKeys } from './normalize';

export type ApiClientOptions = RequestInit & {
  token?: string | null;
};

export async function apiFetch<T>(
  path: string,
  options?: ApiClientOptions
): Promise<T> {
  const { token, headers, ...rest } = options ?? {};

  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...rest,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (typeof errBody?.error === 'string') message = errBody.error;
    } catch {
      /* non-JSON body */
    }
    throw new Error(message);
  }

  const json = await res.json();
  return normalizeKeys<T>(json);
}
