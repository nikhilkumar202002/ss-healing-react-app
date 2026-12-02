// Converted from home/product.php
import { Link } from 'react-router-dom';

export default function HomeProducts() {
  return (
    <section className="product-section position-relative" id="products">
      <div className="container">
        {/* Section Header (Clean 2-line layout) */}
        <div className="product-header text-center">
          <div className="product-badge mb-3">
            <span className="badge-icon" aria-hidden="true">
              <i className="bi bi-box-seam"></i>
            </span>
            {" "}
            <span className="badge-text">Our Offerings</span>
          </div>
          <h2 className="product-heading">
            <span className="product-heading-line-1">Thoughtfully Curated for</span>
            {" "}
            <span className="product-heading-line-2">
              <span className="title-highlight">Your Wellbeing</span>
            </span>
          </h2>
        </div>
        {/* 2 Products Cards Grid */}
        <div className="product-cards-container">
          <div className="row justify-content-center g-4 g-lg-5">
            <div className="col-12 col-md-6 product-card-col" id="crystals">
              <div className="product-card">
                {/* 1. Top Image + Overlapping Center Logo */}
                <div className="product-media-wrapper">
                  <div className="product-image-frame">
                    <img
                      src="/assets/product/crystal-store.jpg"
                      alt="Âme Crystals"
                      className="product-image"
                      loading="lazy"
                    />
                  </div>
                  <div className="product-logo-badge">
                    <img
                      src="/assets/product/product-logo-2.png"
                      alt="Âme Crystals Logo"
                      className="product-logo-img"
                    />
                  </div>
                </div>
                {/* 2. Bottom Content Section */}
                <div className="product-content">
                  <div className="product-details">
                    <span className="product-subheading">Signature Crystal Collection</span>
                    <h3 className="product-title">Âme Crystals</h3>
                    <p className="product-description">
                      Thoughtfully curated and charged with intention. Genuine natural crystals and sacred decor to support your soul journey.
                    </p>
                  </div>
                  <div className="product-actions">
                    <Link to="/ame-crystals" className="Btn-Container Btn-Product-Primary">
                      <span className="text">Explore Âme Crystals</span>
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
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 product-card-col" id="wellbeing">
              <div className="product-card">
                {/* 1. Top Image + Overlapping Center Logo */}
                <div className="product-media-wrapper">
                  <div className="product-image-frame">
                    <img
                      src="/assets/product/wellness.jpg"
                      alt="SHAMAA"
                      className="product-image"
                      loading="lazy"
                    />
                  </div>
                  <div className="product-logo-badge">
                    <img
                      src="/assets/product/product-logo-1.png"
                      alt="SHAMAA Logo"
                      className="product-logo-img"
                    />
                  </div>
                </div>
                {/* 2. Bottom Content Section */}
                <div className="product-content">
                  <div className="product-details">
                    <span className="product-subheading">The Yoga &amp; Mindful Movement Center</span>
                    <h3 className="product-title">SHAMAA</h3>
                    <p className="product-description">
                      Nurturing balance, emotional wellbeing and physical vitality through mindful movement and holistic wellness practices.
                    </p>
                  </div>
                  <div className="product-actions">
                    <Link to="/shamaa" className="Btn-Container Btn-Product-Demo">
                      <span className="text">Explore SHAMAA</span>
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
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
