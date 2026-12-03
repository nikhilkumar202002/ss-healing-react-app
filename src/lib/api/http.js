/**
 * Minimal JSON client for the public Laravel API.
 * Never logs request or response bodies (they contain visitors' personal details).
 */
import { API_BASE_URL } from '@/config/api';

const DEFAULT_TIMEOUT_MS = 20000;

/**
 * kind: 'config'  – API base URL not configured
 *       'network' – offline / DNS / CORS / connection reset
 *       'timeout' – no response within the timeout
 *       'aborted' – cancelled by the caller (stale request)
 *       'http'    – non-2xx response (status, message, errors, retryAfter set)
 *       'invalid' – 2xx response that is not the expected JSON envelope
 */
export class ApiError extends Error {
  constructor(kind, { status = 0, message = '', errors = null, retryAfter = null } = {}) {
    super(message || kind);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
    this.errors = errors;
    this.retryAfter = retryAfter;
  }
}

export const isAbortError = (err) => err instanceof ApiError && err.kind === 'aborted';
export const isNotFoundError = (err) => err instanceof ApiError && err.kind === 'http' && err.status === 404;

function parseRetryAfter(value) {
  if (!value) return null;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds);
  const date = Date.parse(value);
  return Number.isNaN(date) ? null : Math.max(0, Math.round((date - Date.now()) / 1000));
}

export async function apiRequest(path, { method = 'GET', body, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  if (!API_BASE_URL) throw new ApiError('config');

  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', forwardAbort, { once: true });
  }

  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let response;
  let text;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
      credentials: 'omit',
    });
    text = await response.text();
  } catch {
    if (timedOut) throw new ApiError('timeout');
    if (controller.signal.aborted) throw new ApiError('aborted');
    throw new ApiError('network');
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', forwardAbort);
  }

  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!response.ok) {
    throw new ApiError('http', {
      status: response.status,
      message: typeof json?.message === 'string' ? json.message : '',
      errors: json && typeof json.errors === 'object' ? json.errors : null,
      retryAfter: parseRetryAfter(response.headers.get('Retry-After')),
    });
  }

  if (!json || json.success !== true) throw new ApiError('invalid', { status: response.status });
  return json;
}
