/**
 * Shared submit handler for every enquiry / booking form.
 *
 * The PHP site posted these forms back to the same page ("#contact" / "contact")
 * but nothing on the server handled the data, so the page simply reloaded with an
 * empty form. A static React app has no server to POST to, so we stop the browser
 * from navigating and reset the form – the same thing the visitor saw before.
 *
 * TODO: connect this to your delivery method (WhatsApp, EmailJS, Formspree,
 * Google Sheets, your own API…). The collected field values are in `data` below.
 */
export function onFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  // Hook for the real submission logic – replace this with your integration.
  window.dispatchEvent(new CustomEvent('sshr:form-submit', { detail: { formId: form.id, data } }));

  form.reset();
}
