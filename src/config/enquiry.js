
const env = import.meta.env;


export const FOUNDER_PROFILES = {
  sreeparvathy: { name: 'Sreeparvathy C M', id: Number(env.VITE_FOUNDER_ID_SREEPARVATHY) || null },
  sravanti: { name: 'Sravanti', id: Number(env.VITE_FOUNDER_ID_SRAVANTI) || null },
};

export const HONEYPOT_FIELD = (env.VITE_ENQUIRY_HONEYPOT_FIELD ?? 'company_website').trim();

export const PRIVACY_POLICY_URL = (env.VITE_PRIVACY_POLICY_URL || '').trim() || null;

export const ENQUIRY_LIMITS = {
  nameMin: 2,
  name: 150,
  email: 255,
  location: 150,
  message: 2000,
  messageLinks: 2,
  phoneMinDigits: 7,
  phoneMaxDigits: 15,
};

/** id of the site-wide enquiry modal (use data-bs-target="#enquiryModal"). */
export const ENQUIRY_MODAL_ID = 'enquiryModal';
