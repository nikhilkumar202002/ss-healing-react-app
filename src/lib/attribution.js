
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];
const MAX_LENGTH = 100; // backend limit

let current = {};

export function captureUtm(search) {
  const params = new URLSearchParams(search || '');
  const found = {};
  UTM_KEYS.forEach((key) => {
    const value = (params.get(key) || '').trim();
    if (value) found[key] = value.slice(0, MAX_LENGTH);
  });
  // A new campaign link replaces the previous attribution as a whole.
  if (Object.keys(found).length) current = found;
}

export function getUtm() {
  return { ...current };
}


export function sanitizeOriginPage(value) {
  const path = String(value || '').split(/[?#]/)[0].trim() || '/';
  return path.slice(0, 255);
}

export function currentOriginPage() {
  return sanitizeOriginPage(typeof window === 'undefined' ? '/' : window.location.pathname);
}
