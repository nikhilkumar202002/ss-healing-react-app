
export function onFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  // Hook for the real submission logic – replace this with your integration.
  window.dispatchEvent(new CustomEvent('sshr:form-submit', { detail: { formId: form.id, data } }));

  form.reset();
}
