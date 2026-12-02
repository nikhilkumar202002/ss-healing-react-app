// Converted from products/shamaacta.php
export default function ShamaaCta() {
  return (
    <section
      className="shamaa-cta-section position-relative overflow-hidden"
      id="shamaaCta"
      aria-label="Yoga Is for Everyone. Begin Where You Are."
    >
      {/* Ambient Sanctuary Background Image */}
      <div className="shamaa-cta-bg-wrapper" aria-hidden="true">
        <img
          src="/assets/product/cta-banner.jpg"
          alt="SHAMAA Yoga Sanctuary Atmosphere"
          className="shamaa-cta-bg-img"
          loading="lazy"
        />
      </div>
      {/* Soft Restorative Forest Gradient Overlay */}
      <div className="shamaa-cta-overlay" aria-hidden="true"></div>
      {/* Centered Content */}
      <div className="container position-relative shamaa-cta-container">
        <div className="shamaa-cta-content text-center mx-auto">
          {/* Headline: 2-line layout with italic highlight */}
          <h2 className="shamaa-cta-title mb-3">
            <span className="shamaa-cta-title-line">Yoga Is for Everyone.</span>
            {" "}
            <span className="shamaa-cta-title-line">
              <em className="shamaa-cta-highlight">Begin Where You Are.</em>
            </span>
          </h2>
          {/* Subheading */}
          <p className="shamaa-cta-subheading mb-3 mx-auto">
            No pressure to perform. No need to be perfect. Just a comfortable first step.
          </p>
          {/* Paragraph Description */}
          <p className="shamaa-cta-desc mx-auto mb-4">
            Whether yoga feels unfamiliar, movement feels challenging or the first step simply feels intimidating, SHAMAA offers a supportive way to begin. A clarity call provides an opportunity to share concerns, understand the approach and explore a suitable way forward. The journey begins with one conversation.
          </p>
          {/* Dual Action Buttons */}
          <div className="shamaa-cta-actions d-flex flex-wrap align-items-center justify-content-center gap-3 pt-2">
            {/* Primary Action: Book a Clarity Call on WhatsApp */}
            <div className="shamaa-cta-primary-btn-wrap">
              <a
                href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20Clarity%20Call%20for%20SHAMAA%20Therapeutic%20Yoga%20%26%20Wellness."
                className="Btn-Container Btn-Shamaa-Approach Btn-Shamaa-Clarity Btn-Shamaa-Cta-Primary"
                target="_blank"
                rel="noopener noreferrer"
                title="Book a Clarity Call on WhatsApp with Sravanti"
              >
                <span className="text">Book a Clarity Call on WhatsApp</span>
                <span className="icon-Container">
                  <i className="bi bi-whatsapp"></i>
                </span>
              </a>
            </div>
            {/* Secondary Action: Send an Enquiry (Opens existing enquiry form modal) */}
            <button
              type="button"
              className="btn-shamaa-cta-secondary"
              data-bs-toggle="modal"
              data-bs-target="#bookingModal"
              data-service-title="SHAMAA Therapeutic Yoga"
              data-service-category="SHAMAA Wellness"
              title="Send an Enquiry"
            >
              <i className="bi bi-chat-square-text me-2" aria-hidden="true"></i>
              {" "}
              <span>Send an Enquiry</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
