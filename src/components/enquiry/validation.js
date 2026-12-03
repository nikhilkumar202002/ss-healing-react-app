import { ENQUIRY_LIMITS } from '@/config/enquiry';
import { validatePhoneNumber } from '@/components/enquiry/phone';

// Pragmatic check; Laravel's email:rfc rule remains the source of truth.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LINK = /(https?:\/\/|www\.)/gi;

/** Field order, used to focus the first invalid field. */
export const FIELD_ORDER = ['name', 'email', 'location', 'phone', 'callPhone', 'category', 'service', 'founder', 'message', 'consent'];

/** Laravel error keys → form fields. */
export const SERVER_FIELD_MAP = {
  name: 'name',
  email: 'email',
  whatsapp_number: 'phone',
  phone: 'callPhone',
  location: 'location',
  service_id: 'service',
  preferred_founder_id: 'founder',
  message: 'message',
};

/**
 * @param values form values
 * @param ctx { service: selected service object|null, founderFieldVisible: bool }
 * @returns {Record<string,string>} field → message
 */
export function validateEnquiry(values, { service, founderFieldVisible }) {
  const errors = {};
  const L = ENQUIRY_LIMITS;

  const name = values.name.trim();
  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < L.nameMin) errors.name = 'Please enter at least 2 characters.';
  else if (name.length > L.name) errors.name = `Please keep your name under ${L.name} characters.`;

  const email = values.email.trim();
  if (email && (!EMAIL.test(email) || email.length > L.email)) errors.email = 'Please enter a valid email address, e.g. name@example.com.';

  const phoneError = validatePhoneNumber(values.country, values.phone);
  if (phoneError) errors.phone = phoneError;

  const callPhoneError = validatePhoneNumber(values.callCountry, values.callPhone, { required: false, label: 'phone number' });
  if (callPhoneError) errors.callPhone = callPhoneError;

  if (values.location.trim().length > L.location) errors.location = `Please keep this under ${L.location} characters.`;

  if (!values.categoryId) errors.category = 'Please select a category.';
  if (!values.serviceId) {
    if (values.categoryId) errors.service = 'Please select the service you are interested in.';
  } else if (service && (!service.eligible_founders || service.eligible_founders.length === 0)) {
    errors.service = 'This service isn’t open for online enquiries right now. Please choose another service or contact us directly.';
  }

  if (founderFieldVisible && !values.founderId) errors.founder = 'Please choose who you would like to connect with.';

  const message = values.message.trim();
  if (message.length > L.message) errors.message = `Please keep your message under ${L.message} characters.`;
  else if ((message.match(LINK) || []).length > L.messageLinks) errors.message = 'Please remove links from your message.';

  if (!values.consent) errors.consent = 'Please confirm that we may contact you about your enquiry.';

  return errors;
}
