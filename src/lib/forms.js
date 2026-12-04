export function onFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  window.dispatchEvent(new CustomEvent('sshr:form-submit', { detail: { formId: form.id, data } }));

  form.reset();
}
