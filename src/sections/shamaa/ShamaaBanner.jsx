// Converted from products/shamaabanner.php
export default function ShamaaBanner() {
  return (
    <section
      className="product-banner-section ame-crystal-hero shamaa-hero-banner position-relative"
      id="shamaaHeroBanner"
      aria-label="SHAMAA Hero Banner"
    >
      <img
        src="/assets/banner/shamaa-banner.jpg"
        alt="SHAMAA – Where Yogic Wisdom Meets the Art of Healing"
        className="product-banner-bg-img"
        loading="eager"
      />
      <div className="product-banner-overlay" aria-hidden="true"></div>
      <div className="container position-relative product-banner-content-wrap">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-11 col-xl-10">
            {/* Brand Identity: Logo on top and Heading */}
            <div className="ame-hero-brand-header mb-3">
              <div className="ame-hero-logo-wrap mx-auto mb-2">
                <img
                  src="/assets/product/product-logo-1.png"
                  alt="SHAMAA Emblem Logo"
                  className="ame-hero-logo-img"
                  loading="eager"
                />
              </div>
            </div>
            {/* Hero Title: Strict 2 Lines Layout */}
            <h1 className="product-banner-title mb-3">
              <span className="banner-title-line">Where Yogic Wisdom</span>
              {" "}
              <span className="banner-title-line">
                Meets the{" "}
                <em>Art of Healing.</em>
              </span>
            </h1>
            {/* Story Description Paragraph */}
            <p className="product-banner-subtitle mx-auto mb-4">
              SHAMAA combines the wisdom of yoga and holistic practices to support physical, mental and emotional well-being. With personalized guidance and gentle progression, every individual can begin comfortably, build confidence and grow through consistent practice.
            </p>
            {/* Action Buttons: Primary WhatsApp Button + Secondary Explore Button */}
            <div className="ame-hero-actions d-flex flex-wrap align-items-center justify-content-center gap-3 pt-2">
              {/* Button 1: Book a Clarity Call (WhatsApp Link) */}
              <div className="crystal-primary-btn-wrap">
                <a
                  href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20Clarity%20Call%20for%20SHAMAA%20Therapeutic%20Yoga%20%26%20Wellness."
                  className="Btn-Container Btn-Crystal-Primary Btn-Shamaa-Primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Book a Clarity Call on WhatsApp"
                >
                  <span className="text">Book a Clarity Call</span>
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
              {/* Button 2: Explore Therapeutic Yoga (Frosted Pill CTA) */}
              <a
                href="#therapeuticYoga"
                className="btn-hero-crystal-consultation btn-hero-shamaa-explore"
                title="Explore Therapeutic Yoga"
              >
                <i className="bi bi-person-arms-up me-2" aria-hidden="true"></i>
                {" "}
                <span>Explore Therapeutic Yoga</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
