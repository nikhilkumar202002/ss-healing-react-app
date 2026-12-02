// Converted from home/contact.php
import { onFormSubmit } from '@/lib/forms';

export default function ContactSection() {
  return (
    <section
      className="contact-section position-relative"
      id="contact"
      aria-label="Begin Your Wellness Journey"
    >
      <div className="container">
        <div className="row align-items-stretch g-4 g-lg-5 justify-content-between">
          {/* 1. LEFT SIDE: Arch-Framed Photo (Matches Height of Right Side) */}
          <div className="col-lg-5 col-md-10 mx-auto d-flex flex-column">
            <div className="contact-arch-wrapper mx-auto">
              <img
                src="/assets/images/contact-arch-photo.jpg"
                alt="SS Healing Rays Sacred Healers and Founders"
                className="contact-arch-img"
                loading="lazy"
              />
            </div>
          </div>
          {/* 2. RIGHT SIDE: Form Heading & Underline-Only Form */}
          <div className="col-lg-7 col-md-11 mx-auto d-flex flex-column justify-content-center">
            <div className="contact-form-container">
              {/* Form Heading Area */}
              <div className="contact-form-header mb-4">
                <div className="contact-badge-wrapper mb-2">
                  <span className="contact-badge">GET IN TOUCH</span>
                </div>
                <h2 className="contact-heading">
                  <span className="d-block">Begin Your</span>
                  {" "}
                  <span className="d-block title-highlight">Wellness Journey</span>
                </h2>
              </div>
              {/* Underline-Only Form (No labels, no icons, placeholders only) */}
              <form
                action="#contact"
                method="POST"
                className="contact-form"
                id="sanctuaryContactForm"
                noValidate
                onSubmit={onFormSubmit}
              >
                <div className="row g-3 g-md-4">
                  {/* 1. Full name */}
                  <div className="col-md-6 col-12">
                    <div className="contact-field-group">
                      <input
                        type="text"
                        className="form-control contact-underline-input"
                        id="contactFullName"
                        name="full_name"
                        placeholder="Full name"
                        aria-label="Full name"
                        required
                      />
                    </div>
                  </div>
                  {/* 2. WhatsApp number */}
                  <div className="col-md-6 col-12">
                    <div className="contact-field-group">
                      <input
                        type="tel"
                        className="form-control contact-underline-input"
                        id="contactWhatsapp"
                        name="whatsapp"
                        placeholder="WhatsApp number"
                        aria-label="WhatsApp number"
                        required
                      />
                    </div>
                  </div>
                  {/* 3. Email address */}
                  <div className="col-md-6 col-12">
                    <div className="contact-field-group">
                      <input
                        type="email"
                        className="form-control contact-underline-input"
                        id="contactEmail"
                        name="email"
                        placeholder="Email address"
                        aria-label="Email address"
                        required
                      />
                    </div>
                  </div>
                  {/* 4. Location */}
                  <div className="col-md-6 col-12">
                    <div className="contact-field-group">
                      <input
                        type="text"
                        className="form-control contact-underline-input"
                        id="contactLocation"
                        name="location"
                        placeholder="Location"
                        aria-label="Location"
                      />
                    </div>
                  </div>
                  {/* 5. How can we help you? */}
                  <div className="col-12">
                    <div className="contact-field-group">
                      <textarea
                        className="form-control contact-underline-input contact-underline-textarea"
                        id="contactHelp"
                        name="how_can_we_help"
                        rows="3"
                        placeholder="How can we help you?"
                        aria-label="How can we help you?"
                      ></textarea>
                    </div>
                  </div>
                  {/* 6. Button */}
                  <div className="col-12 pt-3">
                    <button type="submit" className="btn btn-contact-submit w-100" id="contactSubmitBtn">
                      <span>Submit an Inquiry</span>
                      {" "}
                      <i className="bi bi-arrow-right-short ms-1" aria-hidden="true"></i>
                    </button>
                    <p className="contact-privacy-note text-center mt-2 mb-0">
                      <i className="bi bi-shield-check me-1 text-secondary"></i>
                      {" "}Your information is kept strictly confidential and sacred.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
