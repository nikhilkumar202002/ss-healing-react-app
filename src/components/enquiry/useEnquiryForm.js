/**
 * State and API logic for the enquiry form, shared by every display mode
 * (full page, embedded section, modal).
 *
 * Practitioner handling follows the API only, never hardcoded ids or names:
 *   - one eligible founder            → field hidden, Laravel assigns, no preferred_founder_id sent
 *   - several + requires_founder_selection → visitor must choose (radio buttons)
 *   - several, approved routing rule  → field hidden, Laravel routes
 *     (a founder-profile context still sends that founder as a preference)
 *   - none eligible                   → submission blocked with a friendly message
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_COUNTRY } from '@/components/enquiry/countryCodes';
import { buildInternationalNumber } from '@/components/enquiry/phone';
import { SERVER_FIELD_MAP, validateEnquiry } from '@/components/enquiry/validation';
import { HONEYPOT_FIELD } from '@/config/enquiry';
import { ApiError, isAbortError } from '@/lib/api/http';
import {
  fetchServiceBySlug,
  fetchServiceCategories,
  fetchServices,
  resolveFounderId,
  submitEnquiry,
} from '@/lib/api/enquiries';
import { currentOriginPage, getUtm, sanitizeOriginPage } from '@/lib/attribution';

export const NETWORK_MESSAGE =
  'We couldn’t confirm your enquiry submission. Please check your connection and try again.';
const UNAVAILABLE_MESSAGE =
  'Online enquiries are temporarily unavailable. Please reach us by phone or WhatsApp.';

const blankValues = () => ({
  name: '',
  email: '',
  country: DEFAULT_COUNTRY,
  phone: '',
  callCountry: DEFAULT_COUNTRY,
  callPhone: '',
  location: '',
  categoryId: '',
  serviceId: '',
  founderId: '',
  message: '',
  consent: false,
  honeypot: '',
});

/** values key → error key */
const ERROR_KEY = { country: 'phone', callCountry: 'callPhone', categoryId: 'category', serviceId: 'service', founderId: 'founder' };
const errorKeyFor = (field) => ERROR_KEY[field] || field;

const sameId = (a, b) => a !== null && a !== undefined && a !== '' && String(a) === String(b);

function loadErrorMessage(err) {
  if (err instanceof ApiError) {
    if (err.kind === 'config') return UNAVAILABLE_MESSAGE;
    if (err.kind === 'http' && err.status === 429) return 'Too many requests right now. Please wait a moment and try again.';
  }
  return 'We couldn’t load our services right now.';
}

function interpretSubmitError(err, { founderFieldVisible }) {
  if (!(err instanceof ApiError)) return { fieldErrors: {}, message: 'We couldn’t submit your enquiry. Please try again.' };
  if (err.kind === 'network' || err.kind === 'timeout' || err.kind === 'invalid') return { fieldErrors: {}, message: NETWORK_MESSAGE };
  if (err.kind === 'config') return { fieldErrors: {}, message: UNAVAILABLE_MESSAGE };

  const { status } = err;
  if (status === 422) {
    const fieldErrors = {};
    let general = '';
    Object.entries(err.errors || {}).forEach(([key, messages]) => {
      const message = Array.isArray(messages) ? messages[0] : String(messages || '');
      if (!message) return;
      const field = SERVER_FIELD_MAP[key];
      if (field && (field !== 'founder' || founderFieldVisible)) {
        if (!fieldErrors[field]) fieldErrors[field] = message;
      } else if (!general) {
        general = message;
      }
    });
    return { fieldErrors, message: general || 'Please review the highlighted fields and try again.' };
  }
  if (status === 400) return { fieldErrors: {}, message: 'We couldn’t process your enquiry. Please review your details and try again.' };
  if (status === 404) {
    return { fieldErrors: {}, message: 'The selected service is currently unavailable. Please choose another service and try again.' };
  }
  if (status === 429) {
    const minutes = err.retryAfter ? Math.max(1, Math.ceil(err.retryAfter / 60)) : null;
    const when = minutes ? `in about ${minutes} minute${minutes > 1 ? 's' : ''}` : 'in a few minutes';
    return { fieldErrors: {}, message: `You’ve sent several enquiries in a short time. Please try again ${when}.` };
  }
  if (status >= 500) {
    return {
      fieldErrors: {},
      message: 'Something went wrong on our side, so your enquiry wasn’t submitted. Please try again shortly or reach us on WhatsApp.',
    };
  }
  return { fieldErrors: {}, message: 'We couldn’t submit your enquiry. Please try again.' };
}

/**
 * @param {object} options
 * @param {number} [options.defaultCategoryId]
 * @param {number} [options.defaultServiceId]
 * @param {string} [options.defaultServiceSlug]  preferred over defaultServiceId
 * @param {number} [options.preferredFounderId]  limit to this founder's services and preselect them
 * @param {string} [options.founder]             FOUNDER_PROFILES key, resolved to preferredFounderId
 * @param {boolean} [options.lockService]        keep the preselected category/service fixed
 * @param {string} [options.originPage]          defaults to the current pathname
 */
export function useEnquiryForm(options = {}) {
  const {
    defaultCategoryId,
    defaultServiceId,
    defaultServiceSlug,
    preferredFounderId,
    founder,
    lockService = false,
    originPage,
  } = options;

  const [values, setValues] = useState(blankValues);
  const [errors, setErrors] = useState({});
  const [catalog, setCatalog] = useState({ status: 'loading', categories: [], message: '' });
  const [services, setServices] = useState({ status: 'idle', items: [], message: '' });
  const [locked, setLocked] = useState(false);
  const [notice, setNotice] = useState('');
  const [submission, setSubmission] = useState({ status: 'idle', message: '', enquiryNo: '' });
  const [reloadKey, setReloadKey] = useState(0);

  // Founder scope: { founderId, services } when opened from a practitioner profile.
  const scopeRef = useRef({ founderId: null, services: null });
  const servicesReq = useRef({ id: 0, controller: null });
  const submittingRef = useRef(false);

  const defaultFounderFor = useCallback(
    (service) => {
      const eligible = service?.eligible_founders || [];
      const candidates = [scopeRef.current.founderId, Number(preferredFounderId) || null];
      const match = candidates.find((id) => id && eligible.some((f) => sameId(f.id, id)));
      return match ? String(match) : '';
    },
    [preferredFounderId]
  );

  /** Load the services of a category. Stale responses are aborted/ignored. */
  const loadServices = useCallback(
    async (categoryId, { selectServiceId } = {}) => {
      servicesReq.current.controller?.abort();
      servicesReq.current.controller = null;
      const reqId = ++servicesReq.current.id;

      if (!categoryId) {
        setServices({ status: 'idle', items: [], message: '' });
        return;
      }

      let items;
      const scoped = scopeRef.current.services;
      if (scoped) {
        items = scoped.filter((s) => sameId(s.category?.id, categoryId));
      } else {
        const controller = new AbortController();
        servicesReq.current.controller = controller;
        setServices({ status: 'loading', items: [], message: '' });
        try {
          items = await fetchServices({ category_id: categoryId }, { signal: controller.signal });
        } catch (err) {
          if (isAbortError(err) || reqId !== servicesReq.current.id) return;
          setServices({ status: 'error', items: [], message: loadErrorMessage(err) });
          return;
        }
        if (reqId !== servicesReq.current.id) return;
      }

      setServices({ status: items.length ? 'ready' : 'empty', items, message: '' });

      if (selectServiceId) {
        const match = items.find((s) => sameId(s.id, selectServiceId));
        setValues((v) => {
          if (!sameId(v.categoryId, categoryId)) return v; // visitor moved on meanwhile
          if (!match) return { ...v, serviceId: '', founderId: '' };
          const keepFounder = v.founderId && (match.eligible_founders || []).some((f) => sameId(f.id, v.founderId));
          return { ...v, serviceId: String(match.id), founderId: keepFounder ? v.founderId : defaultFounderFor(match) };
        });
      }
    },
    [defaultFounderFor]
  );

  // Initial load (and "Try again"): categories, founder scope and any preselected service.
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let cancelled = false;
    setCatalog({ status: 'loading', categories: [], message: '' });

    const loadPreset = async () => {
      if (defaultServiceSlug) return { service: await fetchServiceBySlug(defaultServiceSlug, { signal }) };
      if (defaultServiceId) {
        const list = await fetchServices(defaultCategoryId ? { category_id: defaultCategoryId } : {}, { signal });
        const service = list.find((s) => sameId(s.id, defaultServiceId));
        return service ? { service } : { failed: true };
      }
      return null;
    };
    const softFail = (err) => {
      if (isAbortError(err)) throw err;
      return { failed: true };
    };

    (async () => {
      try {
        let founderId = Number(preferredFounderId) || null;
        if (!founderId && founder) {
          founderId = await resolveFounderId(founder, { signal }).catch((err) => {
            if (isAbortError(err)) throw err;
            return null; // unknown founder: fall back to the general form
          });
        }

        const [categories, founderServices, preset] = await Promise.all([
          fetchServiceCategories({ signal }),
          founderId ? fetchServices({ founder_id: founderId }, { signal }) : Promise.resolve(null),
          loadPreset().catch(softFail),
        ]);
        if (cancelled) return;

        const scopedServices = founderServices && founderServices.length ? founderServices : null;
        let presetService = preset?.service || null;
        let presetFailed = Boolean(preset?.failed);
        if (presetService && scopedServices && !scopedServices.some((s) => sameId(s.id, presetService.id))) {
          presetService = null; // not offered by this practitioner
          presetFailed = true;
        }

        scopeRef.current = { founderId: scopedServices ? founderId : null, services: scopedServices };

        const visible = scopedServices
          ? categories.filter((c) => scopedServices.some((s) => sameId(s.category?.id, c.id)))
          : categories;

        let initialCategory = '';
        if (presetService?.category?.id) initialCategory = String(presetService.category.id);
        else if (defaultCategoryId && visible.some((c) => sameId(c.id, defaultCategoryId))) initialCategory = String(defaultCategoryId);
        else if (scopedServices && visible.length === 1) initialCategory = String(visible[0].id);

        setCatalog({ status: visible.length ? 'ready' : 'empty', categories: visible, message: '' });
        setNotice(presetFailed ? 'We couldn’t preselect that service, so please choose one from the list below.' : '');
        setLocked(Boolean(lockService && presetService));
        setValues((v) => ({ ...v, categoryId: initialCategory, serviceId: '', founderId: '' }));
        if (initialCategory) loadServices(initialCategory, { selectServiceId: presetService?.id });
        else setServices({ status: 'idle', items: [], message: '' });
      } catch (err) {
        if (cancelled || isAbortError(err)) return;
        setCatalog({ status: 'error', categories: [], message: loadErrorMessage(err) });
      }
    })();

    const req = servicesReq.current;
    return () => {
      cancelled = true;
      controller.abort();
      req.controller?.abort();
    };
    // Options are fixed for the lifetime of a form instance (the parent remounts it with a new key).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const selectedService = services.items.find((s) => sameId(s.id, values.serviceId)) || null;
  const eligible = selectedService?.eligible_founders || [];
  const founderFieldVisible = Boolean(selectedService) && eligible.length > 1 && selectedService.requires_founder_selection === true;
  const serviceUnavailable = Boolean(selectedService) && eligible.length === 0;
  const validationContext = { service: selectedService, founderFieldVisible };

  const clearErrors = (keys) =>
    setErrors((prev) => {
      if (!keys.some((k) => prev[k])) return prev;
      const next = { ...prev };
      keys.forEach((k) => delete next[k]);
      return next;
    });

  const setField = (field, value) => {
    if (field === 'categoryId') {
      setValues((v) => ({ ...v, categoryId: value, serviceId: '', founderId: '' }));
      clearErrors(['category', 'service', 'founder']);
      loadServices(value);
      return;
    }
    if (field === 'serviceId') {
      const service = services.items.find((s) => sameId(s.id, value));
      setValues((v) => ({ ...v, serviceId: value, founderId: defaultFounderFor(service) }));
      clearErrors(['service', 'founder']);
      return;
    }
    setValues((v) => ({ ...v, [field]: value }));
    clearErrors([errorKeyFor(field)]);
  };

  /** Re-check one field when the visitor leaves it (only once something was typed). */
  const handleBlur = (field) => {
    const key = errorKeyFor(field);
    const value = values[field];
    if (typeof value === 'string' && !value.trim() && !errors[key]) return;
    const message = validateEnquiry(values, validationContext)[key];
    setErrors((prev) => {
      if ((prev[key] || '') === (message || '')) return prev;
      const next = { ...prev };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
  };

  const buildPayload = () => {
    const payload = {
      name: values.name.trim(),
      whatsapp_number: buildInternationalNumber(values.country, values.phone),
      service_id: Number(values.serviceId),
      origin_page: originPage ? sanitizeOriginPage(originPage) : currentOriginPage(),
      ...getUtm(),
    };
    const callPhone = buildInternationalNumber(values.callCountry, values.callPhone);
    if (callPhone) payload.phone = callPhone;
    const email = values.email.trim();
    const location = values.location.trim();
    const message = values.message.trim();
    if (email) payload.email = email;
    if (location) payload.location = location;
    if (message) payload.message = message;

    if (founderFieldVisible) {
      payload.preferred_founder_id = Number(values.founderId);
    } else if (eligible.length > 1) {
      // Shared service with an approved routing rule: only pass on a preference that
      // came from the page context (e.g. a practitioner profile). Laravel decides.
      const preferred = scopeRef.current.founderId || Number(preferredFounderId) || null;
      if (preferred && eligible.some((f) => sameId(f.id, preferred))) payload.preferred_founder_id = Number(preferred);
    }

    if (HONEYPOT_FIELD && values.honeypot) payload[HONEYPOT_FIELD] = values.honeypot;
    return payload;
  };

  /** @returns {Promise<{ok: boolean, invalid?: Record<string,string>}>} */
  const submit = async () => {
    if (submittingRef.current) return { ok: false };

    const found = validateEnquiry(values, validationContext);
    if (Object.keys(found).length) {
      setErrors(found);
      setSubmission({ status: 'idle', message: '', enquiryNo: '' });
      return { ok: false, invalid: found };
    }

    submittingRef.current = true;
    setErrors({});
    setSubmission({ status: 'submitting', message: '', enquiryNo: '' });
    try {
      const res = await submitEnquiry(buildPayload());
      setSubmission({ status: 'success', message: '', enquiryNo: res?.data?.enquiry_no || '' });
      setValues(blankValues()); // reset only after a confirmed success
      return { ok: true };
    } catch (err) {
      const { fieldErrors, message } = interpretSubmitError(err, { founderFieldVisible });
      setErrors(fieldErrors);
      setSubmission({ status: 'error', message, enquiryNo: '' });
      // Catalogue may have changed (service deactivated, practitioner mapping updated): refresh it.
      const serviceProblem =
        err instanceof ApiError &&
        err.kind === 'http' &&
        (err.status === 404 || (err.status === 422 && (err.errors?.service_id || err.errors?.preferred_founder_id)));
      if (serviceProblem && values.categoryId) loadServices(values.categoryId, { selectServiceId: values.serviceId });
      return { ok: false, invalid: fieldErrors };
    } finally {
      submittingRef.current = false;
    }
  };

  return {
    values,
    errors,
    catalog,
    services,
    selectedService,
    eligibleFounders: eligible,
    founderFieldVisible,
    serviceUnavailable,
    locked,
    notice,
    submission,
    setField,
    handleBlur,
    submit,
    retryCatalog: () => setReloadKey((k) => k + 1),
    retryServices: () => loadServices(values.categoryId, { selectServiceId: values.serviceId }),
  };
}
