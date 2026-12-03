// Converted from products/amegrid.php
export default function AmeGrid() {
  return (
    <section
      className="ame-grid-section position-relative"
      id="ameCrystalGrid"
      aria-label="A Dedicated Space for Your Intention - Crystal Grid"
    >
      <div className="container ame-grid-container">
        <div className="row align-items-lg-stretch align-items-center g-4 g-lg-5 ame-grid-row">
          {/* Left Column: Gallery Crystal Image Card (Height matches right content) */}
          <div className="col-12 col-lg-6 ame-grid-col-media d-flex flex-column justify-content-center">
            <div className="ame-grid-media-wrapper w-100 h-100 d-flex flex-column">
              <div className="ame-grid-image-card position-relative overflow-hidden flex-grow-1">
                <img
                  src="/assets/images/grid-crystals.jpg"
                  alt="Personalised Crystal Grids - Âme Crystals"
                  className="ame-grid-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          {/* Right Column: Content & Actions */}
          <div className="col-12 col-lg-6 ame-grid-col-content d-flex flex-column justify-content-center">
            <div className="ame-grid-content">
              {/* Headline (Strict 2 lines) */}
              <h2 className="ame-grid-heading mb-3 mb-lg-4">
                <span className="ame-grid-title-line">A Dedicated Space for Your Intention</span>
                {" "}
                <span className="ame-grid-title-line title-highlight">- Crystal Grid</span>
              </h2>
              {/* Story Description Paragraphs */}
              <div className="ame-grid-description mb-4">
                <p className="mb-3">
                  For customers seeking focused support for a significant intention or manifestation goal, Âme offers personalised crystal grids. These are thoughtfully arranged using selected crystals and a design based on the person's intention—such as abundance, prosperity, career opportunities, a new job or other personal goals.
                </p>
                <p className="mb-0">
                  Each grid is prepared personally and undergoes a 21-day energising process at our end before it is handed over to the customer. This is a premium, customised service and is recommended after understanding the person's needs.
                </p>
              </div>
              {/* CTA Action Button */}
              <div className="ame-grid-actions pt-2">
                <div className="crystal-primary-btn-wrap d-inline-block">
                  <a
                    href="#productEnquiryModal"
                    className="Btn-Container Btn-Crystal-Primary"
                    data-bs-toggle="modal"
                    data-bs-target="#productEnquiryModal"
                    data-product="AME - Grids"
                    data-service-title="Personalised Crystal Grid"
                    aria-label="Enquire About a Personalised Crystal Grid"
                  >
                    <span className="text">Enquire About a Personalised Crystal Grid</span>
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
      </div>
    </section>
  );
}
