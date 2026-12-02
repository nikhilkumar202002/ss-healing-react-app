// Converted from products/amejourney.php
export default function AmeJourney() {
  return (
    <section
      className="ame-journey-section position-relative"
      id="ameJourney"
      aria-label="The Âme Selection Journey"
    >
      <div className="container ame-journey-container">
        {/* Section Header */}
        <div className="ame-journey-header text-center mx-auto mb-5">
          {/* Main Heading (2-Line Balanced Layout) */}
          <h2 className="ame-journey-heading mb-3">
            <span className="journey-title-line">The Âme</span>
            {" "}
            <span className="journey-title-line">
              <span className="title-highlight">Selection Journey</span>
            </span>
          </h2>
          {/* Subtitle Narrative */}
          <p className="ame-journey-lead mx-auto mb-0">
            Every crystal finds its guardian through a thoughtful, intuitive 4-step process designed to harmonize with your personal journey and intentions.
          </p>
        </div>
        {/* 4-Step Process Flow Grid */}
        <div className="row g-4 justify-content-center ame-journey-row position-relative">
          <div className="col-12 col-md-6 col-lg-3 d-flex">
            <div className="ame-journey-card w-100 d-flex flex-column position-relative">
              {/* Top Meta: Step Number & Icon */}
              <div className="ame-journey-card-top d-flex align-items-center justify-content-between mb-3">
                <span className="ame-journey-step-num" aria-label="Step 01">01</span>
                <div className="ame-journey-card-icon" aria-hidden="true">
                  <i className="bi bi-chat-heart"></i>
                </div>
              </div>
              {/* Step Title */}
              <h3 className="ame-journey-card-title mb-2">Understand</h3>
              {/* Step Description */}
              <p className="ame-journey-card-desc mb-0 flex-grow-1">
                We begin with a personal consultation to understand your concerns, intentions and current requirements.
              </p>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3 d-flex">
            <div className="ame-journey-card w-100 d-flex flex-column position-relative">
              {/* Top Meta: Step Number & Icon */}
              <div className="ame-journey-card-top d-flex align-items-center justify-content-between mb-3">
                <span className="ame-journey-step-num" aria-label="Step 02">02</span>
                <div className="ame-journey-card-icon" aria-hidden="true">
                  <i className="bi bi-compass"></i>
                </div>
              </div>
              {/* Step Title */}
              <h3 className="ame-journey-card-title mb-2">Identify</h3>
              {/* Step Description */}
              <p className="ame-journey-card-desc mb-0 flex-grow-1">
                We identify crystals and combinations that align with the support you are looking for, informed by our experience, aura reading.
              </p>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3 d-flex">
            <div className="ame-journey-card w-100 d-flex flex-column position-relative">
              {/* Top Meta: Step Number & Icon */}
              <div className="ame-journey-card-top d-flex align-items-center justify-content-between mb-3">
                <span className="ame-journey-step-num" aria-label="Step 03">03</span>
                <div className="ame-journey-card-icon" aria-hidden="true">
                  <i className="bi bi-gem"></i>
                </div>
              </div>
              {/* Step Title */}
              <h3 className="ame-journey-card-title mb-2">Customise</h3>
              {/* Step Description */}
              <p className="ame-journey-card-desc mb-0 flex-grow-1">
                We help select and customise the crystal, combination and form to suit your needs.
              </p>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3 d-flex">
            <div className="ame-journey-card w-100 d-flex flex-column position-relative">
              {/* Top Meta: Step Number & Icon */}
              <div className="ame-journey-card-top d-flex align-items-center justify-content-between mb-3">
                <span className="ame-journey-step-num" aria-label="Step 04">04</span>
                <div className="ame-journey-card-icon" aria-hidden="true">
                  <i className="bi bi-stars"></i>
                </div>
              </div>
              {/* Step Title */}
              <h3 className="ame-journey-card-title mb-2">Guide</h3>
              {/* Step Description */}
              <p className="ame-journey-card-desc mb-0 flex-grow-1">
                We share practical instructions on using, cleansing and caring for your crystals, with continued support after purchase.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
