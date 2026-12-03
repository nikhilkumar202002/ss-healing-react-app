/**
 * Open the site-wide enquiry modal from code (options are EnquiryForm's props):
 *
 *   openEnquiryModal({ defaultServiceSlug: 'therapeutic-yoga' });
 *   openEnquiryModal({ founder: 'sravanti' });
 *
 * In markup, prefer Bootstrap's data API on any button or link:
 *   data-bs-toggle="modal" data-bs-target="#enquiryModal"
 *   data-service-slug="reiki-healing" | data-founder="sravanti" | data-category-id | data-lock-service="true"
 */
export const OPEN_ENQUIRY_EVENT = 'sshr:open-enquiry';

export function openEnquiryModal(options = {}) {
  window.dispatchEvent(new CustomEvent(OPEN_ENQUIRY_EVENT, { detail: options }));
}

/** Form options from a trigger element's data-* attributes. */
export function optionsFromTrigger(el) {
  if (!el || !el.dataset) return {};
  const d = el.dataset;
  const options = {};
  if (d.serviceSlug) options.defaultServiceSlug = d.serviceSlug;
  if (d.serviceId) options.defaultServiceId = Number(d.serviceId) || undefined;
  if (d.categoryId) options.defaultCategoryId = Number(d.categoryId) || undefined;
  if (d.founder) options.founder = d.founder;
  if (d.founderId) options.preferredFounderId = Number(d.founderId) || undefined;
  if (d.lockService === 'true') options.lockService = true;
  return options;
}
