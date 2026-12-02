// Converted from about-us/aboutusourjourney.php
import { Link } from 'react-router-dom';

export default function AboutOurJourney() {
  return (
    <>
      <section
        className="journey-section position-relative"
        id="ourPurpose"
        aria-label="Our Journey - From Personal Transformation to Shared Purpose"
      >
        <div id="ourJourney" className="position-absolute" style={{ top: "-90px" }}></div>
        <div className="container journey-container">
          {/* Flanked 3-Part Hero: Left Float Image | Center Content & Accordion | Right Float Image */}
          <div className="journey-layout-grid">
            {/* Left Floating Image (Desktop) */}
            <div className="journey-float-wrapper journey-float-left-wrap d-none d-lg-flex">
              <div
                className="journey-float-card journey-float-left"
                title="SS Healing Rays Founders - Our Beginning"
              >
                <div className="journey-float-inner">
                  <img
                    src="/assets/images/about/our-journey-1.jpg"
                    alt="SS Healing Rays Founders - Our Journey"
                    className="journey-float-img"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
            {/* Center Column: Eyebrow, Heading, Lead & 4-Item Accordion */}
            <div className="journey-content-center">
              <div className="journey-content-wrap text-center">
                {/* Eyebrow Badge (Centered) */}
                <div className="journey-badge mb-3 mx-auto">
                  <span className="badge-icon" aria-hidden="true">
                    <svg
                      className="identity-badge-icon"
                      width="20"
                      height="20"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M242.37,123.65a11.54,11.54,0,0,0-7.08-5.46A71.5,71.5,0,0,0,209,116.52c5.48-21.46,2.38-38.36-.75-48a12.16,12.16,0,0,0-14.16-8.19,82.85,82.85,0,0,0-31,14.17,91.06,91.06,0,0,0-27.9-36,11.91,11.91,0,0,0-14.44,0,91.06,91.06,0,0,0-27.9,36,82.92,82.92,0,0,0-31-14.17,12.16,12.16,0,0,0-14.16,8.19c-3.13,9.68-6.23,26.58-.75,48a71.5,71.5,0,0,0-26.26,1.67,11.54,11.54,0,0,0-7.08,5.46,12,12,0,0,0-1.2,9.22c3.24,12,13.2,34.81,43.52,52.92S113.45,204,128,204s41.61,0,72.07-18.21,40.28-40.93,43.52-52.92A12,12,0,0,0,242.37,123.65ZM195.8,68.11A4.2,4.2,0,0,1,200.67,71c4,12.5,8,38.35-10.77,71-10.45,18.19-25.11,32.2-38.11,41.44C162,170,172,149.24,172,119.19a113.35,113.35,0,0,0-5.88-37A75.28,75.28,0,0,1,195.8,68.11ZM55.33,71a4.19,4.19,0,0,1,4.87-2.84A75.28,75.28,0,0,1,89.88,82.19a113.35,113.35,0,0,0-5.88,37c0,30.05,10,50.82,20.21,64.23-13-9.24-27.66-23.25-38.11-41.44C47.32,109.3,51.29,83.45,55.33,71Zm4.72,108c-27.9-16.67-37-37.32-39.9-48.15a4,4,0,0,1,.41-3.13,3.59,3.59,0,0,1,2.21-1.73,64.62,64.62,0,0,1,26.73-1,123.48,123.48,0,0,0,9.66,21c13.28,23.1,32.66,39.67,48.27,49.11A116.34,116.34,0,0,1,60.05,178.93Zm68,16.34a75.75,75.75,0,0,1-17.08-16.4C98.37,162.58,92,142.5,92,119.19c0-44.25,23.49-66.75,33.59-74.36a4,4,0,0,1,4.82,0C140.51,52.44,164,74.94,164,119.19c0,23.31-6.37,43.39-18.92,59.68A75.75,75.75,0,0,1,128,195.27Zm107.85-64.49c-2.92,10.83-12,31.48-39.9,48.15a116.34,116.34,0,0,1-47.38,16.15c15.61-9.44,35-26,48.27-49.11a123.48,123.48,0,0,0,9.66-21,64.45,64.45,0,0,1,26.73,1,3.59,3.59,0,0,1,2.21,1.73A4,4,0,0,1,235.85,130.78Z"></path>
                    </svg>
                  </span>
                  {" "}
                  <span className="badge-text">OUR JOURNEY</span>
                </div>
                {/* Main Heading: Strict 2 Lines Layout (Centered) */}
                <h2 className="journey-heading text-center mb-3">
                  <span className="heading-line-1">From Personal Transformation</span>
                  {" "}
                  <span className="heading-line-2 title-highlight fst-italic">to Shared Purpose</span>
                </h2>
                {/* Lead Paragraph (Centered) */}
                <p className="journey-lead-desc text-center mx-auto mb-4">
                  A personal journey of seeking balance and well-being that evolved into a shared purpose: helping others discover their own path to growth.
                </p>
                {/* Mobile Floating Images Row (visible < lg) */}
                <div className="journey-floats-mobile d-flex d-lg-none justify-content-center gap-3 mb-4">
                  <div className="journey-float-card journey-float-card-sm" title="SS Healing Rays Founders">
                    <div className="journey-float-inner">
                      <img
                        src="/assets/images/about/our-journey-1.jpg"
                        alt="SS Healing Rays Founders - Our Journey"
                        className="journey-float-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="journey-float-card journey-float-card-sm" title="SS Healing Rays Founders">
                    <div className="journey-float-inner">
                      <img
                        src="/assets/images/about/our-journey-2.jpg"
                        alt="SS Healing Rays Founders - Shared Purpose"
                        className="journey-float-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                {/* Interactive Accordion (Centered Container, Items text-start) */}
                <div className="journey-accordion text-start mx-auto" id="journeyAccordion">
                  <div className="journey-acc-item is-active" id="acc-item-beginning">
                    <button
                      type="button"
                      className="journey-acc-header"
                      data-target="#acc-collapse-beginning"
                      aria-expanded="true"
                      aria-controls="acc-collapse-beginning"
                    >
                      <div className="journey-acc-left">
                        <span className="journey-acc-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
                            <path d="M242.37,123.65a11.54,11.54,0,0,0-7.08-5.46A71.5,71.5,0,0,0,209,116.52c5.48-21.46,2.38-38.36-.75-48a12.16,12.16,0,0,0-14.16-8.19,82.85,82.85,0,0,0-31,14.17,91.06,91.06,0,0,0-27.9-36,11.91,11.91,0,0,0-14.44,0,91.06,91.06,0,0,0-27.9,36,82.92,82.92,0,0,0-31-14.17,12.16,12.16,0,0,0-14.16,8.19c-3.13,9.68-6.23,26.58-.75,48a71.5,71.5,0,0,0-26.26,1.67,11.54,11.54,0,0,0-7.08,5.46,12,12,0,0,0-1.2,9.22c3.24,12,13.2,34.81,43.52,52.92S113.45,204,128,204s41.61,0,72.07-18.21,40.28-40.93,43.52-52.92A12,12,0,0,0,242.37,123.65ZM195.8,68.11A4.2,4.2,0,0,1,200.67,71c4,12.5,8,38.35-10.77,71-10.45,18.19-25.11,32.2-38.11,41.44C162,170,172,149.24,172,119.19a113.35,113.35,0,0,0-5.88-37A75.28,75.28,0,0,1,195.8,68.11ZM55.33,71a4.19,4.19,0,0,1,4.87-2.84A75.28,75.28,0,0,1,89.88,82.19a113.35,113.35,0,0,0-5.88,37c0,30.05,10,50.82,20.21,64.23-13-9.24-27.66-23.25-38.11-41.44C47.32,109.3,51.29,83.45,55.33,71Zm4.72,108c-27.9-16.67-37-37.32-39.9-48.15a4,4,0,0,1,.41-3.13,3.59,3.59,0,0,1,2.21-1.73,64.62,64.62,0,0,1,26.73-1,123.48,123.48,0,0,0,9.66,21c13.28,23.1,32.66,39.67,48.27,49.11A116.34,116.34,0,0,1,60.05,178.93Zm68,16.34a75.75,75.75,0,0,1-17.08-16.4C98.37,162.58,92,142.5,92,119.19c0-44.25,23.49-66.75,33.59-74.36a4,4,0,0,1,4.82,0C140.51,52.44,164,74.94,164,119.19c0,23.31-6.37,43.39-18.92,59.68A75.75,75.75,0,0,1,128,195.27Zm107.85-64.49c-2.92,10.83-12,31.48-39.9,48.15a116.34,116.34,0,0,1-47.38,16.15c15.61-9.44,35-26,48.27-49.11a123.48,123.48,0,0,0,9.66-21,64.45,64.45,0,0,1,26.73,1,3.59,3.59,0,0,1,2.21,1.73A4,4,0,0,1,235.85,130.78Z"></path>
                          </svg>
                        </span>
                        <h3 className="journey-acc-title">Our Beginning</h3>
                      </div>
                      <span className="journey-acc-toggle" aria-hidden="true">−</span>
                    </button>
                    <div
                      className="journey-acc-body-wrap"
                      id="acc-collapse-beginning"
                      style={{ display: "block" }}
                    >
                      <div className="journey-acc-body">
                        <p>
                          Almost a decade ago, we were working professionals seeking balance between careers, family and personal well-being. Our search led us to practices that transformed how we experienced life.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="journey-acc-item " id="acc-item-learning">
                    <button
                      type="button"
                      className="journey-acc-header"
                      data-target="#acc-collapse-learning"
                      aria-expanded="false"
                      aria-controls="acc-collapse-learning"
                    >
                      <div className="journey-acc-left">
                        <span className="journey-acc-icon" aria-hidden="true">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                          </svg>
                        </span>
                        <h3 className="journey-acc-title">From Learning to Teaching</h3>
                      </div>
                      <span className="journey-acc-toggle" aria-hidden="true">+</span>
                    </button>
                    <div
                      className="journey-acc-body-wrap"
                      id="acc-collapse-learning"
                      style={{ display: "none" }}
                    >
                      <div className="journey-acc-body">
                        <p>
                          What began as personal growth became a passion for learning and teaching. We explored different healing modalities and began sharing these practices through courses and training programmes.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="journey-acc-item " id="acc-item-coaching">
                    <button
                      type="button"
                      className="journey-acc-header"
                      data-target="#acc-collapse-coaching"
                      aria-expanded="false"
                      aria-controls="acc-collapse-coaching"
                    >
                      <div className="journey-acc-left">
                        <span className="journey-acc-icon" aria-hidden="true">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                          </svg>
                        </span>
                        <h3 className="journey-acc-title">From Teaching to Personalised Coaching</h3>
                      </div>
                      <span className="journey-acc-toggle" aria-hidden="true">+</span>
                    </button>
                    <div
                      className="journey-acc-body-wrap"
                      id="acc-collapse-coaching"
                      style={{ display: "none" }}
                    >
                      <div className="journey-acc-body">
                        <p>
                          We realised that everyone has different needs. This inspired us to offer individual coaching, personalised healing and structured 21-day and three-month programmes.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="journey-acc-item " id="acc-item-growth">
                    <button
                      type="button"
                      className="journey-acc-header"
                      data-target="#acc-collapse-growth"
                      aria-expanded="false"
                      aria-controls="acc-collapse-growth"
                    >
                      <div className="journey-acc-left">
                        <span className="journey-acc-icon" aria-hidden="true">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.05-6.95-2.12 2.12M7.17 16.83l-2.12 2.12m13.9 0-2.12-2.12M7.17 7.17 5.05 5.05"></path>
                          </svg>
                        </span>
                        <h3 className="journey-acc-title">Our Work Continued to Grow</h3>
                      </div>
                      <span className="journey-acc-toggle" aria-hidden="true">+</span>
                    </button>
                    <div
                      className="journey-acc-body-wrap"
                      id="acc-collapse-growth"
                      style={{ display: "none" }}
                    >
                      <div className="journey-acc-body">
                        <p>
                          Our vision expanded to include Âme Crystals and Shamaa, bringing together personalised crystal guidance, yoga and holistic wellness under SS Healing Rays.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Floating Image (Desktop) */}
            <div className="journey-float-wrapper journey-float-right-wrap d-none d-lg-flex">
              <div
                className="journey-float-card journey-float-right"
                title="SS Healing Rays Founders - Our Shared Purpose"
              >
                <div className="journey-float-inner">
                  <img
                    src="/assets/images/about/our-journey-2.jpg"
                    alt="SS Healing Rays Founders - Shared Purpose"
                    className="journey-float-img"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Bottom Card: Our Shared Vision */}
          <div className="journey-vision-card">
            <div className="row align-items-center g-4">
              {/* Left Sub-Column: Shared Vision Heading & Text */}
              <div className="col-12 col-lg-6 vision-left-col">
                <div className="vision-left-content">
                  <div className="vision-header d-flex align-items-center gap-3 mb-3">
                    <span className="vision-icon-circle" aria-hidden="true">
                      <svg
                        className="identity-badge-icon"
                        width="22"
                        height="22"
                        viewBox="0 0 256 256"
                        fill="currentColor"
                      >
                        <path d="M242.37,123.65a11.54,11.54,0,0,0-7.08-5.46A71.5,71.5,0,0,0,209,116.52c5.48-21.46,2.38-38.36-.75-48a12.16,12.16,0,0,0-14.16-8.19,82.85,82.85,0,0,0-31,14.17,91.06,91.06,0,0,0-27.9-36,11.91,11.91,0,0,0-14.44,0,91.06,91.06,0,0,0-27.9,36,82.92,82.92,0,0,0-31-14.17,12.16,12.16,0,0,0-14.16,8.19c-3.13,9.68-6.23,26.58-.75,48a71.5,71.5,0,0,0-26.26,1.67,11.54,11.54,0,0,0-7.08,5.46,12,12,0,0,0-1.2,9.22c3.24,12,13.2,34.81,43.52,52.92S113.45,204,128,204s41.61,0,72.07-18.21,40.28-40.93,43.52-52.92A12,12,0,0,0,242.37,123.65ZM195.8,68.11A4.2,4.2,0,0,1,200.67,71c4,12.5,8,38.35-10.77,71-10.45,18.19-25.11,32.2-38.11,41.44C162,170,172,149.24,172,119.19a113.35,113.35,0,0,0-5.88-37A75.28,75.28,0,0,1,195.8,68.11ZM55.33,71a4.19,4.19,0,0,1,4.87-2.84A75.28,75.28,0,0,1,89.88,82.19a113.35,113.35,0,0,0-5.88,37c0,30.05,10,50.82,20.21,64.23-13-9.24-27.66-23.25-38.11-41.44C47.32,109.3,51.29,83.45,55.33,71Zm4.72,108c-27.9-16.67-37-37.32-39.9-48.15a4,4,0,0,1,.41-3.13,3.59,3.59,0,0,1,2.21-1.73,64.62,64.62,0,0,1,26.73-1,123.48,123.48,0,0,0,9.66,21c13.28,23.1,32.66,39.67,48.27,49.11A116.34,116.34,0,0,1,60.05,178.93Zm68,16.34a75.75,75.75,0,0,1-17.08-16.4C98.37,162.58,92,142.5,92,119.19c0-44.25,23.49-66.75,33.59-74.36a4,4,0,0,1,4.82,0C140.51,52.44,164,74.94,164,119.19c0,23.31-6.37,43.39-18.92,59.68A75.75,75.75,0,0,1,128,195.27Zm107.85-64.49c-2.92,10.83-12,31.48-39.9,48.15a116.34,116.34,0,0,1-47.38,16.15c15.61-9.44,35-26,48.27-49.11a123.48,123.48,0,0,0,9.66-21,64.45,64.45,0,0,1,26.73,1,3.59,3.59,0,0,1,2.21,1.73A4,4,0,0,1,235.85,130.78Z"></path>
                      </svg>
                    </span>
                    <h3 className="vision-title">Our Shared Vision</h3>
                  </div>
                  <p className="vision-description">
                    To bring together Shamaa for yoga and holistic wellness, and Âme Crystals for personalised crystal guidance and healing.
                  </p>
                </div>
              </div>
              {/* Right Sub-Column: Âme Crystals & Shamaa Cards */}
              <div className="col-12 col-lg-6 vision-right-col">
                <div className="vision-cards-stack">
                  {/* Card 1: Âme Crystals */}
                  <Link to="/ame-crystals" className="vision-brand-link" title="Explore Âme Crystals">
                    <span className="vision-brand-logo-circle" aria-hidden="true">
                      <img
                        src="/assets/product/product-logo-2.png"
                        alt="Âme Crystals Logo"
                        className="vision-brand-logo-img"
                      />
                    </span>
                    <div className="vision-brand-text">
                      <h4 className="vision-brand-name">Âme Crystals</h4>
                      <p className="vision-brand-tagline">Personalised crystal guidance &amp; healing</p>
                    </div>
                  </Link>
                  {" "}
                  {/* Card 2: Shamaa */}
                  <Link to="/shamaa" className="vision-brand-link" title="Explore Shamaa">
                    <span className="vision-brand-logo-circle" aria-hidden="true">
                      <img
                        src="/assets/product/product-logo-1.png"
                        alt="Shamaa Logo"
                        className="vision-brand-logo-img"
                      />
                    </span>
                    <div className="vision-brand-text">
                      <h4 className="vision-brand-name">Shamaa</h4>
                      <p className="vision-brand-tagline">Yoga, movement &amp; holistic wellness</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Lightweight Interactive Accordion Script */}
    </>
  );
}
