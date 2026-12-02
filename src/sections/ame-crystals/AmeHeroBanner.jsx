// Converted from inline markup in ame-crystals.php
export default function AmeHeroBanner() {
  return (
    <section
      className="product-banner-section ame-crystal-hero position-relative"
      id="ameHeroBanner"
      aria-label="Âme Crystals Hero Banner"
    >
      <img
        src="/assets/banner/ame-crystals-banner.jpg"
        alt={"Âme Crystals Sanctuary & Store"}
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
                  src="/assets/product/product-logo-2.png"
                  alt="Âme Crystals Emblem Logo"
                  className="ame-hero-logo-img"
                  loading="eager"
                />
              </div>
              <h2 className="ame-hero-brand-heading mb-0">Âme Crystals</h2>
            </div>
            {/* Hero Title: Strict 2 Lines Layout */}
            <h1 className="product-banner-title mb-3">
              <span className="banner-title-line">You don't always choose a crystal.</span>
              {" "}
              <span className="banner-title-line">
                Sometimes, the{" "}
                <em>crystal finds you.</em>
              </span>
            </h1>
            {/* Story Description (Single Paragraph) */}
            <p className="product-banner-subtitle mx-auto mb-4">
              Inspired by the French word{" "}
              <em>âme</em>
              , meaning soul,{" "}
              <strong>Âme Crystals</strong>
              {" "}is built around the beautiful connection between a crystal and the person it finds. We believe every stone from Mother Earth carries a story. Some become silent supporters, some remind us of our strength, and some bring comfort, grounding and encouragement when we need them most.
            </p>
            {/* Action Button: Only Primary Button */}
            <div className="ame-hero-actions d-flex flex-wrap align-items-center justify-content-center pt-2">
              <div className="crystal-primary-btn-wrap">
                <a
                  href="#productEnquiryModal"
                  className="Btn-Container Btn-Crystal-Primary"
                  data-bs-toggle="modal"
                  data-bs-target="#productEnquiryModal"
                  data-product="Book a clarity call"
                >
                  <span className="text">Book your crystal consultation</span>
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
        </div>
      </div>
    </section>
  );
}
