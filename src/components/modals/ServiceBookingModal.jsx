// Converted from common/serviceform.php
import { onFormSubmit } from '@/lib/forms';

export default function ServiceBookingModal() {
  return (
    <div
      className="modal fade popup-booking-modal service-booking-modal"
      id="serviceBookingModal"
      tabIndex="-1"
      aria-labelledby="serviceModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div className="modal-content border-0 position-relative">
          {/* Close Button (Top Right Floating) */}
          <button
            type="button"
            className="btn-close-booking-modal"
            data-bs-dismiss="modal"
            aria-label="Close modal"
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          {/* Modal Body: Focused Form Only */}
          <div className="modal-body p-4 p-md-5">
            {/* Header */}
            <div className="contact-form-header mb-4 text-start">
              <h2 className="contact-heading service-modal-heading" id="serviceModalLabel">Take an Appointment</h2>
            </div>
            {/* Underline-Only Form (Mirrors home/contact.php design) */}
            <form
              action="contact"
              method="POST"
              className="contact-form"
              id="dynamicServiceBookingForm"
              noValidate
              onSubmit={onFormSubmit}
            >
              {/* Hidden Dynamic Fields */}
              <input type="hidden" name="service" id="serviceModalHiddenInput" defaultValue="" />
              {" "}
              <input type="hidden" name="category" id="serviceModalCategoryInput" defaultValue="" />
              <div className="row g-3 g-md-4">
                {/* 1. Client Name */}
                <div className="col-12">
                  <div className="contact-field-group">
                    <input
                      type="text"
                      className="form-control contact-underline-input"
                      id="serviceClientName"
                      name="name"
                      placeholder="Your Name"
                      aria-label="Your Name"
                      required
                    />
                  </div>
                </div>
                {/* 2. Phone Number */}
                <div className="col-md-6">
                  <div className="contact-field-group">
                    <input
                      type="tel"
                      className="form-control contact-underline-input"
                      id="serviceClientPhone"
                      name="phone"
                      placeholder="Your Phone"
                      aria-label="Your Phone"
                      required
                    />
                  </div>
                </div>
                {/* 3. Email Address */}
                <div className="col-md-6">
                  <div className="contact-field-group">
                    <input
                      type="email"
                      className="form-control contact-underline-input"
                      id="serviceClientEmail"
                      name="email"
                      placeholder="Your Email"
                      aria-label="Your Email"
                      required
                    />
                  </div>
                </div>
                {/* 4. WhatsApp Number */}
                <div className="col-12">
                  <div className="contact-field-group">
                    <input
                      type="tel"
                      className="form-control contact-underline-input"
                      id="serviceClientWhatsapp"
                      name="whatsapp"
                      placeholder="WhatsApp Number"
                      aria-label="WhatsApp Number"
                    />
                  </div>
                </div>
                {/* 5. Consultant Selecting */}
                <div className="col-md-6">
                  <div className="contact-field-group">
                    <select
                      className="form-select contact-underline-select"
                      id="serviceClientConsultant"
                      name="consultant"
                      aria-label="Choose a Consultant"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Choose a Consultant</option>
                      <option value="Sreeparvathy C M | Emotional wellness Coach">
                        Sreeparvathy C M | Emotional wellness Coach
                      </option>
                      <option value="Sravanti | Healer • Coach • Yoga">Sravanti | Healer • Coach • Yoga</option>
                    </select>
                  </div>
                </div>
                {/* 6. Service Selecting (Auto-selected on Card click) */}
                <div className="col-md-6">
                  <div className="contact-field-group">
                    <select
                      className="form-select contact-underline-select contact-service-select"
                      id="serviceModalSelect"
                      name="service"
                      aria-label="Choose a Service"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Choose a Service</option>
                      <optgroup label="I. Healings">
                        <option value="Reiki Healing">Reiki Healing</option>
                        <option value="Crystal Healing">Crystal Healing</option>
                        <option value="Angel Healing">Angel Healing</option>
                        <option value="Energy healing">Energy healing</option>
                        <option value="EFT">EFT</option>
                        <option value="Counselling">Counselling</option>
                        <option value="Trauma Healing">Trauma Healing</option>
                        <option value="Personal Transformation Healing">Personal Transformation Healing</option>
                        <option value="Meditations">Meditations</option>
                        <option value="Tarot Card reading">Tarot Card reading</option>
                        <option value="Therapeutic Yoga">Therapeutic Yoga</option>
                      </optgroup>
                      <optgroup label="II. Training">
                        <option value={"Usui Reiki & Karuna Reiki Training"}>
                          Usui Reiki &amp; Karuna Reiki Training
                        </option>
                        <option value="Crystal Therapy Training">Crystal Therapy Training</option>
                        <option value="Angel Therapy Training">Angel Therapy Training</option>
                        <option value="EFT Training">EFT Training</option>
                      </optgroup>
                      <optgroup label="III. COURSES on Wellness">
                        <option value="SPANDAN – Personal Wellness Mentoring with Sreeparvathy">
                          SPANDAN – Personal Wellness Mentoring with Sreeparvathy
                        </option>
                        <option value={"CHETAN – Integrated Mind, Body & Spirit Programme with Sravanti"}>
                          CHETAN – Integrated Mind, Body &amp; Spirit Programme with Sravanti
                        </option>
                      </optgroup>
                      <optgroup label="IV. Workshops">
                        <option value="Energy Routine">Energy Routine</option>
                        <option value="Energy Reset">Energy Reset</option>
                        <option value="Gratitude Journey">Gratitude Journey</option>
                        <option value="Breathwork">Breathwork</option>
                        <option value={"Yogic & Mind Relaxation"}>Yogic &amp; Mind Relaxation</option>
                        <option value="Reprogram with Meditation">Reprogram with Meditation</option>
                        <option value="Language of Crystals – Webinar">Language of Crystals – Webinar</option>
                        <option value="Loving Yourself">Loving Yourself</option>
                        <option value="Mudras Workshop">Mudras Workshop</option>
                        <option value={"Align & Manifest Programme"}>Align &amp; Manifest Programme</option>
                        <option value="Abundance Programme">Abundance Programme</option>
                        <option value="Colour Meditation">Colour Meditation</option>
                      </optgroup>
                    </select>
                  </div>
                </div>
                {/* 7. Description / Intentions */}
                <div className="col-12">
                  <div className="contact-field-group">
                    <textarea
                      className="form-control contact-underline-input contact-underline-textarea"
                      id="serviceClientDescription"
                      name="description"
                      rows="2"
                      placeholder="Description (Share your healing intention or questions...)"
                      aria-label="Description"
                    ></textarea>
                  </div>
                </div>
                {/* 8. Submit Button */}
                <div className="col-12 pt-2">
                  <button type="submit" className="btn btn-contact-submit w-100" id="serviceModalSubmitBtn">
                    <span>Confirm &amp; Enquire Now</span>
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
  );
}
