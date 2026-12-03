// Converted from products/amecta.php
export default function AmeCta() {
  return (
    <section
      className="ame-cta-section position-relative overflow-hidden"
      id="ameCta"
      aria-label="Let Your Crystal Find You"
    >
      {/* Ambient Sanctuary Background Image */}
      <div className="ame-cta-bg-wrapper" aria-hidden="true">
        <img
          src="/assets/banner/ame-crystals-cta-banner.jpg"
          alt="Âme Crystals Sanctuary Atmosphere"
          className="ame-cta-bg-img"
          loading="lazy"
        />
      </div>
      {/* Luxury Darkened Gradient Overlay */}
      <div className="ame-cta-overlay" aria-hidden="true"></div>
      {/* Centered Content */}
      <div className="container position-relative ame-cta-container">
        <div className="ame-cta-content text-center mx-auto">
          {/* Headline: Marcellus with Playfair Highlight */}
          <h2 className="ame-cta-title mb-3">
            <span className="cta-title-line">Let Your Crystal</span>
            {" "}
            <span className="cta-title-line">
              <span className="title-highlight">Find You.</span>
            </span>
          </h2>
          {/* Subtitle Description */}
          <p className="ame-cta-subtitle mx-auto mb-4">
            Not sure which crystal is right for you? Let's understand your present needs and help you find a crystal that resonates with your journey.
          </p>
          {/* CTA Action Button */}
          <div className="ame-cta-action d-flex justify-content-center pt-2">
            <a
              href="#enquiryModal"
              className="Btn-Container Btn-Ame-Cta"
              style={{ "--btn-bg": "#ffffff", "--btn-icon-bg": "var(--primary-color, #82387a)", "--btn-text-color": "var(--heading-color, #111133)", "--btn-icon-color": "#ffffff" }}
              data-bs-toggle="modal"
              data-bs-target="#enquiryModal"
              data-service-title="Free 15-Min Crystal Consultation"
              data-service-category="Âme Crystals"
              aria-label="Avail 15 minute Crystal Consultation worth Rs.399/- for FREE on every purchase"
            >
              <span className="text">
                Avail 15 minute Crystal Consultation worth Rs.399/- for FREE on every purchase
              </span>
              <span className="icon-Container">
                <svg
                  className="btn-arrow-svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
