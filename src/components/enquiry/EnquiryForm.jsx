/**
 * Reusable customer enquiry form (Laravel: POST /api/v1/public/enquiries).
 *
 *   <EnquiryForm />                                         embedded section
 *   <EnquiryForm displayMode="page" />                      contact page
 *   <EnquiryForm defaultServiceSlug="reiki-healing" />      service preselected
 *   <EnquiryForm founder="sravanti" />                      practitioner's services only
 *   (modal: see EnquiryModal / openEnquiryModal)
 *
 * Props
 *   displayMode        'page' | 'section' | 'modal'          (default 'section')
 *   heading, description, eyebrow, headingLevel (2), headingId
 *   defaultCategoryId, defaultServiceId, defaultServiceSlug, lockService
 *   preferredFounderId | founder (FOUNDER_PROFILES key)
 *   originPage         defaults to the current pathname
 *   onBeforeHome()     called before "Back to Home" navigates (the modal closes itself)
 *   onSuccess()        called once a submission is confirmed by the API
 */
import { useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { COUNTRY_CODES, findCountry } from '@/components/enquiry/countryCodes';
import { FIELD_ORDER } from '@/components/enquiry/validation';
import { useEnquiryForm } from '@/components/enquiry/useEnquiryForm';
import { ENQUIRY_LIMITS, HONEYPOT_FIELD, PRIVACY_POLICY_URL } from '@/config/enquiry';

const DEFAULT_HEADING = (
  <>
    Begin Your <span className="ssr-enquiry__title-highlight">Wellness Journey</span>
  </>
);
const DEFAULT_DESCRIPTION =
  'Take the first step towards healing, balance and personal transformation. Share your interests with us, and our team will guide you towards the right wellness experience.';

export default function EnquiryForm(props) {
  // "Submit Another Enquiry" remounts the form with a clean state.
  const [round, setRound] = useState(0);
  return (
    <EnquiryFormBody
      key={round}
      {...props}
      focusOnMount={round > 0 || props.focusOnMount}
      onStartOver={() => setRound((r) => r + 1)}
    />
  );
}

const joinIds = (...ids) => ids.filter(Boolean).join(' ') || undefined;

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="ssr-enquiry__error">
      <i className="bi bi-exclamation-circle" aria-hidden="true"></i>
      <span>{message}</span>
    </p>
  );
}

function Label({ htmlFor, children, required, optional, as: Tag = 'label', id }) {
  const props = Tag === 'label' ? { htmlFor } : {};
  return (
    <Tag className="ssr-enquiry__label" id={id} {...props}>
      {children}
      {required && (
        <span className="ssr-enquiry__req" aria-hidden="true">
          {' '}*
        </span>
      )}
      {optional && <span className="ssr-enquiry__optional"> (optional)</span>}
    </Tag>
  );
}

function LoadProblem({ message, onRetry }) {
  return (
    <div className="ssr-enquiry__load-error" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="ssr-enquiry__retry" onClick={onRetry}>
          <i className="bi bi-arrow-clockwise" aria-hidden="true"></i> Try again
        </button>
      )}
    </div>
  );
}

function EnquiryFormBody({
  displayMode = 'section',
  eyebrow = 'CONNECT WITH US',
  heading = DEFAULT_HEADING,
  description = DEFAULT_DESCRIPTION,
  headingLevel = 2,
  headingId,
  className = '',
  focusOnMount = false,
  onBeforeHome,
  onSuccess,
  onStartOver,
  ...options
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const fid = (name) => `enq-${uid}-${name}`;
  const titleId = headingId || fid('title');
  const Heading = `h${Math.min(Math.max(Number(headingLevel) || 2, 1), 6)}`;

  const form = useEnquiryForm(options);
  const {
    values,
    errors,
    catalog,
    services,
    eligibleFounders,
    founderFieldVisible,
    serviceUnavailable,
    locked,
    notice,
    submission,
    setField,
    handleBlur,
  } = form;

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [announcement, setAnnouncement] = useState('');
  const [focusRequest, setFocusRequest] = useState(null);
  const successHeadingRef = useRef(null);

  const submitting = submission.status === 'submitting';
  const succeeded = submission.status === 'success';
  const country = findCountry(values.country);

  useEffect(() => {
    if (focusOnMount) document.getElementById(fid('name'))?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!succeeded) return;
    successHeadingRef.current?.focus();
    setAnnouncement(
      `Thank you. Your enquiry has been received${submission.enquiryNo ? `. Enquiry reference ${submission.enquiryNo}` : ''}.`
    );
    onSuccess?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [succeeded]);

  // Move focus once the error messages are rendered, so they are read with the field.
  useEffect(() => {
    if (!focusRequest) return;
    const target =
      focusRequest.field === 'founder'
        ? document.querySelector(`input[name="${fid('founder')}"]:checked`) ||
          document.querySelector(`input[name="${fid('founder')}"]`)
        : document.getElementById(fid(focusRequest.field));
    target?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusRequest]);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setAnnouncement('Submitting your enquiry…');
    const result = await form.submit();
    if (result.ok) return;
    const invalid = result.invalid || {};
    const first = FIELD_ORDER.find((f) => invalid[f]);
    const count = Object.keys(invalid).length;
    if (first) {
      setFocusRequest({ field: first, at: Date.now() });
      setAnnouncement(`Please review ${count === 1 ? 'the highlighted field' : `${count} highlighted fields`}.`);
    } else {
      setAnnouncement('');
    }
  };

  const goHome = () => {
    onBeforeHome?.();
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate('/');
  };

  const rootClass = `ssr-enquiry ssr-enquiry--${displayMode} ${className}`.trim();
  const liveRegion = (
    <p className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
      {announcement}
    </p>
  );

  if (succeeded) {
    return (
      <div className={rootClass}>
        <div className="ssr-enquiry__success">
          <div className="ssr-enquiry__success-icon" aria-hidden="true">
            <i className="bi bi-check2"></i>
          </div>
          <Heading id={titleId} ref={successHeadingRef} tabIndex={-1} className="ssr-enquiry__title">
            Thank You for Reaching Out!
          </Heading>
          <p className="ssr-enquiry__desc">
            Your enquiry has been received successfully. Our team will get in touch with you to guide you through the
            next steps of your wellness journey.
          </p>
          {submission.enquiryNo && (
            <p className="ssr-enquiry__reference">
              Enquiry Reference: <strong>{submission.enquiryNo}</strong>
            </p>
          )}
          <div className="ssr-enquiry__success-actions">
            <button type="button" className="ssr-enquiry__btn ssr-enquiry__btn--ghost" onClick={goHome}>
              Back to Home
            </button>
            <button type="button" className="ssr-enquiry__btn ssr-enquiry__btn--primary" onClick={onStartOver}>
              Submit Another Enquiry
            </button>
          </div>
        </div>
        {liveRegion}
      </div>
    );
  }

  // Field helpers ---------------------------------------------------------------
  const err = (key) => errors[key] || '';
  const invalidProps = (key, hintId) => ({
    'aria-invalid': err(key) ? 'true' : undefined,
    'aria-describedby': joinIds(hintId, err(key) && fid(`${key}-error`)),
  });
  const text = (field) => ({
    value: values[field],
    onChange: (e) => setField(field, e.target.value),
    onBlur: () => handleBlur(field),
  });
  const fieldClass = (key, full) =>
    `ssr-enquiry__field${full ? ' ssr-enquiry__field--full' : ''}${err(key) ? ' is-invalid' : ''}`;

  const categoriesReady = catalog.status === 'ready';
  const serviceDisabled = locked || !values.categoryId || services.status !== 'ready';
  let servicePlaceholder = 'Select a service';
  if (services.status === 'loading') servicePlaceholder = 'Loading services…';

  let serviceHint = '';
  if (locked) serviceHint = 'Selected for you based on the page you came from.';
  else if (!values.categoryId && categoriesReady) serviceHint = 'Choose a category first.';
  else if (services.status === 'empty') serviceHint = 'No services in this category are open for online enquiries right now.';
  const showUnavailable = serviceUnavailable && !err('service');

  const messageLength = values.message.length;

  return (
    <div className={rootClass}>
      <header className="ssr-enquiry__header">
        {eyebrow && <p className="ssr-enquiry__eyebrow">{eyebrow}</p>}
        <Heading id={titleId} className="ssr-enquiry__title">
          {heading}
        </Heading>
        {description && <p className="ssr-enquiry__desc">{description}</p>}
      </header>

      <form className="ssr-enquiry__form" noValidate onSubmit={onSubmit} aria-labelledby={titleId} aria-busy={submitting}>
        <p className="ssr-enquiry__required-note">
          Fields marked <span className="ssr-enquiry__req">*</span> are required.
        </p>

        {notice && (
          <p className="ssr-enquiry__notice" role="status">
            <i className="bi bi-info-circle" aria-hidden="true"></i> {notice}
          </p>
        )}

        <div className="ssr-enquiry__grid">
          {/* Full Name */}
          <div className={fieldClass('name')}>
            <Label htmlFor={fid('name')} required>
              Full Name
            </Label>
            <input
              id={fid('name')}
              className="ssr-enquiry__control"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              maxLength={ENQUIRY_LIMITS.name}
              required
              {...text('name')}
              {...invalidProps('name')}
            />
            <FieldError id={fid('name-error')} message={err('name')} />
          </div>

          {/* Email */}
          <div className={fieldClass('email')}>
            <Label htmlFor={fid('email')} optional>
              Email Address
            </Label>
            <input
              id={fid('email')}
              className="ssr-enquiry__control"
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Enter your email address"
              maxLength={ENQUIRY_LIMITS.email}
              {...text('email')}
              {...invalidProps('email')}
            />
            <FieldError id={fid('email-error')} message={err('email')} />
          </div>

          {/* WhatsApp number with country code */}
          <div className={fieldClass('phone')}>
            <Label htmlFor={fid('phone')} required>
              WhatsApp Number
            </Label>
            <div className="ssr-enquiry__phone">
              <div className="ssr-enquiry__country">
                <span className="ssr-enquiry__country-display" aria-hidden="true">
                  {country.iso} +{country.dial}
                  <i className="bi bi-chevron-down"></i>
                </span>
                <select
                  id={fid('country')}
                  className="ssr-enquiry__country-select"
                  aria-label="Country code"
                  autoComplete="tel-country-code"
                  value={values.country}
                  onChange={(e) => setField('country', e.target.value)}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {c.name} (+{c.dial})
                    </option>
                  ))}
                </select>
              </div>
              <input
                id={fid('phone')}
                className="ssr-enquiry__control"
                type="tel"
                name="whatsapp_number"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="WhatsApp number"
                maxLength={24}
                required
                {...text('phone')}
                {...invalidProps('phone', fid('phone-hint'))}
              />
            </div>
            <p id={fid('phone-hint')} className="ssr-enquiry__hint">
              Choose your country code, or type the full number starting with +.
            </p>
            <FieldError id={fid('phone-error')} message={err('phone')} />
          </div>

          {/* Location */}
          <div className={fieldClass('location')}>
            <Label htmlFor={fid('location')} optional>
              Location
            </Label>
            <input
              id={fid('location')}
              className="ssr-enquiry__control"
              type="text"
              name="location"
              autoComplete="address-level2"
              placeholder="Enter your city or location"
              maxLength={ENQUIRY_LIMITS.location}
              {...text('location')}
              {...invalidProps('location')}
            />
            <FieldError id={fid('location-error')} message={err('location')} />
          </div>

          {/* Service category (filters services; not submitted) */}
          <div className={fieldClass('category')}>
            <Label htmlFor={fid('category')} required>
              Service Category
            </Label>
            <select
              id={fid('category')}
              className="ssr-enquiry__control ssr-enquiry__select"
              name="category_id"
              value={values.categoryId}
              disabled={!categoriesReady || locked}
              required
              onChange={(e) => setField('categoryId', e.target.value)}
              {...invalidProps('category')}
            >
              <option value="">{catalog.status === 'loading' ? 'Loading categories…' : 'Select a category'}</option>
              {catalog.categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
            {catalog.status === 'error' && <LoadProblem message={catalog.message} onRetry={form.retryCatalog} />}
            {catalog.status === 'empty' && (
              <p className="ssr-enquiry__hint">
                No services are open for online enquiries right now. Please reach us by phone or WhatsApp.
              </p>
            )}
            <FieldError id={fid('category-error')} message={err('category')} />
          </div>

          {/* Interested service */}
          <div className={fieldClass('service')}>
            <Label htmlFor={fid('service')} required>
              Interested Service
            </Label>
            <select
              id={fid('service')}
              className="ssr-enquiry__control ssr-enquiry__select"
              name="service_id"
              value={values.serviceId}
              disabled={serviceDisabled}
              required
              onChange={(e) => setField('serviceId', e.target.value)}
              {...invalidProps('service', serviceHint || showUnavailable ? fid('service-hint') : undefined)}
            >
              <option value="">{servicePlaceholder}</option>
              {services.items.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  {s.name}
                </option>
              ))}
            </select>
            {services.status === 'error' && <LoadProblem message={services.message} onRetry={form.retryServices} />}
            {(serviceHint || showUnavailable) && (
              <p id={fid('service-hint')} className={`ssr-enquiry__hint${showUnavailable ? ' ssr-enquiry__hint--warn' : ''}`}>
                {showUnavailable
                  ? 'This service isn’t open for online enquiries right now. Please choose another service or contact us directly.'
                  : serviceHint}
              </p>
            )}
            <FieldError id={fid('service-error')} message={err('service')} />
          </div>

          {/* Preferred practitioner (only when the API requires a choice) */}
          {founderFieldVisible && (
            <fieldset className={`${fieldClass('founder', true)} ssr-enquiry__founders`}>
              <Label as="legend" required>
                Preferred Practitioner
              </Label>
              <p id={fid('founder-hint')} className="ssr-enquiry__hint">
                This service is offered by more than one practitioner. Who would you like to connect with?
              </p>
              <div className="ssr-enquiry__founder-options">
                {eligibleFounders.map((f) => {
                  const checked = String(f.id) === values.founderId;
                  return (
                    <label key={f.id} className={`ssr-enquiry__founder${checked ? ' is-selected' : ''}`}>
                      <input
                        type="radio"
                        name={fid('founder')}
                        value={String(f.id)}
                        checked={checked}
                        onChange={(e) => setField('founderId', e.target.value)}
                        {...invalidProps('founder', fid('founder-hint'))}
                      />
                      <span className="ssr-enquiry__founder-text">
                        <span className="ssr-enquiry__founder-name">{f.name}</span>
                        {f.designation && <span className="ssr-enquiry__founder-role">{f.designation}</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
              <FieldError id={fid('founder-error')} message={err('founder')} />
            </fieldset>
          )}

          {/* Message */}
          <div className={fieldClass('message', true)}>
            <div className="ssr-enquiry__label-row">
              <Label htmlFor={fid('message')} optional>
                Message
              </Label>
              <span className="ssr-enquiry__count" aria-hidden="true">
                {messageLength}/{ENQUIRY_LIMITS.message}
              </span>
            </div>
            <textarea
              id={fid('message')}
              className="ssr-enquiry__control ssr-enquiry__textarea"
              name="message"
              rows={4}
              placeholder="Tell us briefly what you are looking for."
              maxLength={ENQUIRY_LIMITS.message}
              {...text('message')}
              {...invalidProps('message', fid('message-hint'))}
            />
            <p id={fid('message-hint')} className="ssr-enquiry__hint">
              Please don’t include medical records, diagnoses or other sensitive health details.
            </p>
            <FieldError id={fid('message-error')} message={err('message')} />
          </div>

          {/* Spam trap: hidden from people and assistive technology */}
          {HONEYPOT_FIELD && (
            <div className="ssr-enquiry__hp" aria-hidden="true">
              <label htmlFor={fid('hp')}>Leave this field empty</label>
              <input
                id={fid('hp')}
                type="text"
                name={HONEYPOT_FIELD}
                tabIndex={-1}
                autoComplete="off"
                value={values.honeypot}
                onChange={(e) => setField('honeypot', e.target.value)}
              />
            </div>
          )}

          {/* Contact consent (enquiry only; no marketing) */}
          <div className={fieldClass('consent', true)}>
            <div className="ssr-enquiry__consent">
              <input
                id={fid('consent')}
                type="checkbox"
                name="contact_consent"
                checked={values.consent}
                required
                onChange={(e) => setField('consent', e.target.checked)}
                {...invalidProps('consent')}
              />
              <label htmlFor={fid('consent')}>
                I agree to be contacted by SS Healing Rays regarding my enquiry.
                <span className="ssr-enquiry__req" aria-hidden="true">
                  {' '}*
                </span>
              </label>
            </div>
            {PRIVACY_POLICY_URL && (
              <p className="ssr-enquiry__hint ssr-enquiry__consent-link">
                Read our{' '}
                <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
                .
              </p>
            )}
            <FieldError id={fid('consent-error')} message={err('consent')} />
          </div>

          {/* Submit */}
          <div className="ssr-enquiry__field ssr-enquiry__field--full ssr-enquiry__actions">
            {submission.status === 'error' && submission.message && (
              <div className="ssr-enquiry__alert" role="alert">
                <i className="bi bi-exclamation-triangle" aria-hidden="true"></i>
                <span>{submission.message}</span>
              </div>
            )}
            <button
              type="submit"
              className={`ssr-enquiry__btn ssr-enquiry__btn--primary ssr-enquiry__submit${submitting ? ' is-busy' : ''}`}
              aria-disabled={submitting ? 'true' : undefined}
            >
              {submitting ? (
                <>
                  <span className="ssr-enquiry__spinner" aria-hidden="true"></span>
                  <span>Submitting your enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <i className="bi bi-arrow-right-short" aria-hidden="true"></i>
                </>
              )}
            </button>
            <p className="ssr-enquiry__privacy">
              <i className="bi bi-shield-check" aria-hidden="true"></i>
              <span>Your information will be handled with care and used to respond to your enquiry.</span>
            </p>
          </div>
        </div>
      </form>
      {liveRegion}
    </div>
  );
}
