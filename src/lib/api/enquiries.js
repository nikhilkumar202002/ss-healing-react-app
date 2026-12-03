/**
 * Public enquiry endpoints (no authentication).
 *   GET  /public/service-categories
 *   GET  /public/services?category_id=|founder_id=
 *   GET  /public/services/{slug}
 *   GET  /public/founders
 *   POST /public/enquiries
 */
import { apiRequest } from '@/lib/api/http';
import { FOUNDER_PROFILES } from '@/config/enquiry';

const asArray = (data) => (Array.isArray(data) ? data : []);

export async function fetchServiceCategories(options) {
  const res = await apiRequest('/public/service-categories', options);
  return asArray(res.data);
}

export async function fetchServices(filters = {}, options) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
  });
  const query = params.toString();
  const res = await apiRequest(`/public/services${query ? `?${query}` : ''}`, options);
  return asArray(res.data);
}

export async function fetchServiceBySlug(slug, options) {
  const res = await apiRequest(`/public/services/${encodeURIComponent(slug)}`, options);
  return res.data;
}

let foundersPromise = null;
export function fetchFounders(options) {
  if (!foundersPromise) {
    foundersPromise = apiRequest('/public/founders', options)
      .then((res) => asArray(res.data))
      .catch((err) => {
        foundersPromise = null; // allow a retry later
        throw err;
      });
  }
  return foundersPromise;
}

/** Founder id for a profile key ("sravanti"), from config or GET /public/founders. null if unknown. */
export async function resolveFounderId(key, options) {
  const profile = FOUNDER_PROFILES[key];
  if (!profile) return null;
  if (profile.id) return profile.id;
  const founders = await fetchFounders(options);
  const wanted = profile.name.trim().toLowerCase();
  const match = founders.find((f) => String(f.name || '').trim().toLowerCase() === wanted);
  return match ? match.id : null;
}

/** POST is never retried automatically (the backend has no idempotency key). */
export function submitEnquiry(payload, options) {
  return apiRequest('/public/enquiries', { method: 'POST', body: payload, timeoutMs: 30000, ...options });
}
