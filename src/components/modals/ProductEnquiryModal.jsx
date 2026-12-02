// Converted from common/productenquiryform.php
import { onFormSubmit } from '@/lib/forms';

export default function ProductEnquiryModal() {
  return (
    <>
      {/*
        ==========================================================================
        Product Enquiry Modal Component (Bootstrap 5.3)
        ==========================================================================
      */}
      <div
        className="modal fade popup-booking-modal product-enquiry-modal"
        id="productEnquiryModal"
        tabIndex="-1"
        aria-labelledby="productEnquiryModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
          <div className="modal-content border-0 position-relative">
            {/* Close Button (Top Right Floating) */}
            <button
              type="button"
              className="btn-close-booking-modal"
              data-bs-dismiss="modal"
              aria-label="Close product enquiry modal"
            >
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
            {/* Modal Body: Focused Form Only */}
            <div className="modal-body p-4 p-md-5">
              {/* Header: Clean Center-Aligned Heading */}
              <div className="product-enquiry-header text-center">
                <h2 className="product-enquiry-heading" id="productEnquiryModalLabel">Choose a Product</h2>
              </div>
              {/* Clean Underline Product Enquiry Form */}
              <form
                action="#contact"
                method="POST"
                className="contact-form product-enquiry-form"
                id="productEnquiryForm"
                noValidate
                onSubmit={onFormSubmit}
              >
                <div className="row g-3 g-md-4">
                  {/* 1. Name (Required) */}
                  <div className="col-12 col-md-6">
                    <div className="contact-field-group">
                      <label htmlFor="productEnquiryName" className="product-form-label">
                        Your Name{" "}
                        <span className="text-danger">*</span>
                      </label>
                      {" "}
                      <input
                        type="text"
                        className="form-control contact-underline-input"
                        id="productEnquiryName"
                        name="name"
                        placeholder="Enter your full name"
                        aria-label="Your Name"
                        required
                      />
                    </div>
                  </div>
                  {/* 2. Phone Number (Required) */}
                  <div className="col-12 col-md-6">
                    <div className="contact-field-group">
                      <label htmlFor="productEnquiryPhone" className="product-form-label">
                        Phone Number{" "}
                        <span className="text-danger">*</span>
                      </label>
                      {" "}
                      <input
                        type="tel"
                        className="form-control contact-underline-input"
                        id="productEnquiryPhone"
                        name="phone"
                        placeholder="Enter phone number"
                        aria-label="Phone Number"
                        required
                      />
                    </div>
                  </div>
                  {/* 3. WhatsApp Number (Required with "Same as Phone" checkbox) */}
                  <div className="col-12 col-md-6">
                    <div className="contact-field-group">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <label htmlFor="productEnquiryWhatsapp" className="product-form-label mb-0">
                          WhatsApp Number{" "}
                          <span className="text-danger">*</span>
                        </label>
                        <div className="form-check product-same-whatsapp-check mb-0">
                          <input className="form-check-input" type="checkbox" id="productSameAsPhone" />
                          {" "}
                          <label
                            className="form-check-label small text-muted cursor-pointer"
                            htmlFor="productSameAsPhone"
                          >
                            Same as Phone
                          </label>
                        </div>
                      </div>
                      <input
                        type="tel"
                        className="form-control contact-underline-input"
                        id="productEnquiryWhatsapp"
                        name="whatsapp"
                        placeholder="Enter WhatsApp number"
                        aria-label="WhatsApp Number"
                        required
                      />
                    </div>
                  </div>
                  {/* 4. Email ID (Not Mandatory / Optional) */}
                  <div className="col-12 col-md-6">
                    <div className="contact-field-group">
                      <label htmlFor="productEnquiryEmail" className="product-form-label">
                        Email ID{" "}
                        <span className="text-muted small">(Optional)</span>
                      </label>
                      {" "}
                      <input
                        type="email"
                        className="form-control contact-underline-input"
                        id="productEnquiryEmail"
                        name="email"
                        placeholder="Enter email address (Optional)"
                        aria-label="Email ID (Optional)"
                      />
                    </div>
                  </div>
                  {/* 5. Choose a Product (Dropdown List with optgroups) */}
                  <div className="col-12">
                    <div className="contact-field-group">
                      <label htmlFor="productEnquirySelect" className="product-form-label">
                        Choose a Product{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <select
                        className="form-select contact-underline-select product-enquiry-select"
                        id="productEnquirySelect"
                        name="product"
                        aria-label="Choose a product"
                        required
                        defaultValue=""
                      >
                        <option value="" disabled>Select a Product / Service</option>
                        <option value="Book a clarity call">1. Book a clarity call</option>
                        <optgroup label="2. AME">
                          <option value="AME - Jewellery">AME - Jewellery</option>
                          <option value="AME - Home Decor">AME - Home Decor</option>
                          <option value="AME - Pouch">AME - Pouch</option>
                          <option value="AME - Cleansers">AME - Cleansers</option>
                          <option value="AME - Grids">AME - Grids</option>
                        </optgroup>
                        <optgroup label="3. SHAMAA">
                          <option value="SHAMAA - Demo session">SHAMAA - Demo session</option>
                          <option value="SHAMAA - Group Session">SHAMAA - Group Session</option>
                          <option value="SHAMAA - Personal Therapeutic yoga session">
                            SHAMAA - Personal Therapeutic yoga session
                          </option>
                        </optgroup>
                      </select>
                    </div>
                  </div>
                  {/* 6. Submit Button */}
                  <div className="col-12 pt-3">
                    <button
                      type="submit"
                      className="btn btn-contact-submit w-100"
                      id="productEnquirySubmitBtn"
                    >
                      <span>Submit Enquiry</span>
                      {" "}
                      <i className="bi bi-arrow-right-short ms-1" aria-hidden="true"></i>
                    </button>
                    <p className="contact-privacy-note text-center mt-2 mb-0">
                      <i className="bi bi-shield-check me-1 text-secondary"></i>
                      {" "}We respect your privacy. Your information is safe and never shared.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/*
        ==========================================================================
        Styles for Product Enquiry Modal & Form
        ==========================================================================
      */}
      {/*
        ==========================================================================
        JavaScript Sync & Dynamic Pre-selection
        ==========================================================================
      */}
    </>
  );
}
