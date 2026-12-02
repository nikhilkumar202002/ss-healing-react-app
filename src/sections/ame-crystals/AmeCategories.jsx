// Converted from products/amecategories.php
export default function AmeCategories() {
  return (
    <section
      className="crystal-categories-section position-relative"
      id="crystalCategories"
      aria-label="Curated Crystal Categories"
    >
      <div className="container crystal-categories-container">
        {/* Header with Title (Center Aligned) */}
        <div className="row justify-content-center mb-4 mb-lg-5 crystal-cat-header-row">
          <div className="col-12 col-lg-10 col-xl-8">
            <div className="crystal-cat-header text-center">
              {/* Headline: 2-Line Balanced Layout */}
              <h2 className="crystal-cat-heading mb-3">
                <span className="heading-line">Beautifully crafted, Intentionally chosen</span>
                {" "}
                <span className="heading-line">
                  <span className="title-highlight">- Crystal for sale</span>
                </span>
              </h2>
              {/* Lead Description */}
              <p className="crystal-cat-lead mx-auto mb-0">
                A carefully curated selection of product categories, intentionally chosen to bring comfort, grounding, and harmony to your personal journey.
              </p>
            </div>
          </div>
        </div>
        {/* 4-Card Responsive Grid (No Slider) */}
        <div className="row g-4 crystal-categories-grid">
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="crystal-cat-card w-100 h-100 d-flex flex-column">
              {/* Card Image Box */}
              <div className="crystal-cat-media position-relative overflow-hidden">
                <img
                  src="/assets/product/Jewelry.jpg"
                  alt="Crystal jewellery"
                  className="crystal-cat-img"
                  loading="lazy"
                />
              </div>
              {/* Card Body */}
              <div className="crystal-cat-body d-flex flex-column flex-grow-1 p-3 p-sm-4">
                <h3 className="crystal-cat-card-title mb-2">Crystal jewellery</h3>
                <p className="crystal-cat-card-desc mb-3 flex-grow-1">
                  Bracelets, Malas (including Customized combinations), Pendants, Bangles, Finger rings, Ear rings &amp; Anklets
                </p>
                {/* Card Footer Action: Enquiry Now Button */}
                <div className="crystal-cat-footer mt-auto">
                  <button
                    type="button"
                    className="btn btn-crystal-enquiry w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#productEnquiryModal"
                    data-product="Crystal jewellery"
                    data-service-title="Crystal jewellery"
                    aria-label="Enquiry Now for Crystal jewellery"
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="crystal-cat-card w-100 h-100 d-flex flex-column">
              {/* Card Image Box */}
              <div className="crystal-cat-media position-relative overflow-hidden">
                <img
                  src="/assets/product/space-and-decor.jpg"
                  alt="Home and Space Decor"
                  className="crystal-cat-img"
                  loading="lazy"
                />
              </div>
              {/* Card Body */}
              <div className="crystal-cat-body d-flex flex-column flex-grow-1 p-3 p-sm-4">
                <h3 className="crystal-cat-card-title mb-2">Home and Space Decor</h3>
                <p className="crystal-cat-card-desc mb-3 flex-grow-1">
                  Trees, Wind chimes, Towers, Clusters, Pyramids, Figurines (God, Goddess, Angels, Spirit animals)
                </p>
                {/* Card Footer Action: Enquiry Now Button */}
                <div className="crystal-cat-footer mt-auto">
                  <button
                    type="button"
                    className="btn btn-crystal-enquiry w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#productEnquiryModal"
                    data-product="Home and Space Decor"
                    data-service-title="Home and Space Decor"
                    aria-label="Enquiry Now for Home and Space Decor"
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="crystal-cat-card w-100 h-100 d-flex flex-column">
              {/* Card Image Box */}
              <div className="crystal-cat-media position-relative overflow-hidden">
                <img
                  src="/assets/product/Pouches.jpg"
                  alt="Crystal Pouches"
                  className="crystal-cat-img"
                  loading="lazy"
                />
              </div>
              {/* Card Body */}
              <div className="crystal-cat-body d-flex flex-column flex-grow-1 p-3 p-sm-4">
                <h3 className="crystal-cat-card-title mb-2">Crystal Pouches</h3>
                <p className="crystal-cat-card-desc mb-3 flex-grow-1">
                  For Abundance, Harmonious Relationships, Protection, Career, Wealth &amp; Money, Success &amp; Students, Meditation
                </p>
                {/* Card Footer Action: Enquiry Now Button */}
                <div className="crystal-cat-footer mt-auto">
                  <button
                    type="button"
                    className="btn btn-crystal-enquiry w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#productEnquiryModal"
                    data-product="Crystal Pouches"
                    data-service-title="Crystal Pouches"
                    aria-label="Enquiry Now for Crystal Pouches"
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="crystal-cat-card w-100 h-100 d-flex flex-column">
              {/* Card Image Box */}
              <div className="crystal-cat-media position-relative overflow-hidden">
                <img
                  src="/assets/product/Cleansers.jpg"
                  alt="Cleansers"
                  className="crystal-cat-img"
                  loading="lazy"
                />
              </div>
              {/* Card Body */}
              <div className="crystal-cat-body d-flex flex-column flex-grow-1 p-3 p-sm-4">
                <h3 className="crystal-cat-card-title mb-2">Cleansers</h3>
                <p className="crystal-cat-card-desc mb-3 flex-grow-1">
                  California White sage, Palo Santo, Salt products, Selenite products.
                </p>
                {/* Card Footer Action: Enquiry Now Button */}
                <div className="crystal-cat-footer mt-auto">
                  <button
                    type="button"
                    className="btn btn-crystal-enquiry w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#productEnquiryModal"
                    data-product="Cleansers"
                    data-service-title="Cleansers"
                    aria-label="Enquiry Now for Cleansers"
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
