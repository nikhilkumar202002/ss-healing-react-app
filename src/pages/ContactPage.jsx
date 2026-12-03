/**
 * Contact page: contact details and a welcome on the left, the enquiry form on the right
 * (stacked on mobile: details first, then the form).
 */
import EnquiryForm from '@/components/enquiry/EnquiryForm';
import { CONTACT_EMAIL, CONTACT_LOCATION, PHONE_1, PHONE_2, WHATSAPP_MAIN } from '@/config/site';

export default function ContactPage() {
  return (
    <section className="contact-section ssr-contact-page position-relative" id="contact" aria-labelledby="contactPageTitle">
      <div className="container">
        <div className="row g-4 g-lg-5 justify-content-between">
          <div className="col-lg-5">
            <div className="ssr-contact-info">
              <div>
                <span className="contact-badge d-inline-block mb-2">Contact Us</span>
                <h1 className="ssr-contact-info__title" id="contactPageTitle">
                  We’d Love to Hear From You
                </h1>
              </div>
              <p className="ssr-contact-info__lead">
                Whether you are exploring healing for the first time or returning to deepen your practice, we are here
                to listen. Share a little about what you are looking for and we will guide you towards the experience
                that feels right for you.
              </p>
              <ul className="ssr-contact-info__list">
                <li className="ssr-contact-info__item">
                  <span className="ssr-contact-info__icon" aria-hidden="true">
                    <i className="bi bi-telephone"></i>
                  </span>
                  <div>
                    <span className="ssr-contact-info__label">Call us</span>
                    <span className="ssr-contact-info__value d-block">
                      <a href={`tel:${PHONE_1.tel}`}>{PHONE_1.label}</a>
                    </span>
                    <span className="ssr-contact-info__value d-block">
                      <a href={`tel:${PHONE_2.tel}`}>{PHONE_2.label}</a>
                    </span>
                  </div>
                </li>
                <li className="ssr-contact-info__item">
                  <span className="ssr-contact-info__icon" aria-hidden="true">
                    <i className="bi bi-whatsapp"></i>
                  </span>
                  <div>
                    <span className="ssr-contact-info__label">WhatsApp</span>
                    <span className="ssr-contact-info__value d-block">
                      <a href={WHATSAPP_MAIN} target="_blank" rel="noopener noreferrer">
                        Chat with us on WhatsApp
                      </a>
                    </span>
                  </div>
                </li>
                <li className="ssr-contact-info__item">
                  <span className="ssr-contact-info__icon" aria-hidden="true">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <div>
                    <span className="ssr-contact-info__label">Email</span>
                    <span className="ssr-contact-info__value d-block">
                      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    </span>
                  </div>
                </li>
                <li className="ssr-contact-info__item">
                  <span className="ssr-contact-info__icon" aria-hidden="true">
                    <i className="bi bi-geo-alt"></i>
                  </span>
                  <div>
                    <span className="ssr-contact-info__label">Location</span>
                    <span className="ssr-contact-info__value d-block">{CONTACT_LOCATION}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <EnquiryForm displayMode="page" headingId="contactEnquiryTitle" />
          </div>
        </div>
      </div>
    </section>
  );
}
