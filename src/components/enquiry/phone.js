import { findCountry } from '@/components/enquiry/countryCodes';
import { ENQUIRY_LIMITS } from '@/config/enquiry';

const ALLOWED = /^\+?[0-9\s\-().]*$/;

/**
 * Complete international number ("+919876543210") from the selected country and
 * the number the visitor typed. A number typed with a leading "+" is treated as
 * already international, whatever country is selected. A national trunk prefix
 * ("0") is dropped, except for Italy where the leading 0 is part of the number.
 */
export function buildInternationalNumber(iso, national) {
  const raw = String(national || '').trim();
  if (!raw) return '';
  if (raw.startsWith('+')) return `+${raw.replace(/\D/g, '')}`;
  const country = findCountry(iso);
  let digits = raw.replace(/\D/g, '');
  if (country.iso !== 'IT') digits = digits.replace(/^0+/, '');
  return `+${country.dial}${digits}`;
}

/** Error message, or '' when valid. An empty optional number is valid. */
export function validatePhoneNumber(iso, national, { required = true, label = 'WhatsApp number' } = {}) {
  const raw = String(national || '').trim();
  if (!raw) return required ? `Please enter your ${label}.` : '';
  if (!ALLOWED.test(raw)) return 'Please use digits only (spaces and dashes are fine).';

  const full = buildInternationalNumber(iso, raw);
  const totalDigits = full.length - 1;

  if (iso === 'IN' && !raw.startsWith('+')) {
    const national10 = full.slice(3);
    if (!/^[6-9]\d{9}$/.test(national10)) return 'Please enter a valid 10-digit mobile number.';
    return '';
  }
  if (totalDigits < ENQUIRY_LIMITS.phoneMinDigits || totalDigits > ENQUIRY_LIMITS.phoneMaxDigits) {
    return `Please enter a valid ${label}, including the area or mobile code.`;
  }
  return '';
}
