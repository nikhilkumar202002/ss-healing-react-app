// Converted from inline markup in shamaa.php
export default function ShamaaWellnessOfferings() {
  return (
    <section
      className="wellness-offerings-section service-cards-section position-relative overflow-hidden"
      id="wellnessOfferings"
      aria-label="Therapeutic Yoga – Begin Where You Are"
    >
      {/* Decorative Corner Leaves */}
      <div className="shamaa-leaf-decoration shamaa-leaf-top-left" aria-hidden="true">
        <img src="/assets/product/shamaa/leaf.png" alt="" className="shamaa-leaf-img" loading="lazy" />
      </div>
      <div className="shamaa-leaf-decoration shamaa-leaf-bottom-right" aria-hidden="true">
        <img src="/assets/product/shamaa/leaf-2.png" alt="" className="shamaa-leaf-img" loading="lazy" />
      </div>
      <div id="therapeuticYoga" className="position-absolute" style={{ top: "-95px" }}></div>
      <div className="container position-relative" style={{ zIndex: "2" }}>
        {/* Row 1: Left Main Content | Right Hero Image */}
        <div className="row align-items-center g-4 g-lg-5 mb-5 pb-lg-3">
          <div className="col-12 col-lg-6">
            <p className="wellness-pretitle">SHAMAA YOGIC OFFERINGS</p>
            <h2 className="wellness-heading mb-2">Therapeutic Yoga</h2>
            <p className="shamaa-philosophy-subheading mb-4">
              <em>Begin Where You Are.</em>
            </p>
            <p className="wellness-text">
              Therapeutic Yoga at SHAMAA welcomes those who feel hesitant, uncomfortable or unsure about beginning yoga.
            </p>
            <p className="wellness-text">
              Practice starts with gentle, manageable movements and supported positions on a bed, chair or mat, progressing at an individual pace.
            </p>
            <div className="shamaa-focus-callout mt-4">
              <span className="focus-title">The focus:</span>
              {" "}
              <span className="focus-desc">Comfort, confidence, mobility and gradual progress.</span>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="wellness-media-frame shamaa-therapeutic-media-frame">
              <img
                src="/assets/product/shamaa/Therapeutic-yoga.jpeg"
                alt="Therapeutic Yoga – Begin Where You Are at SHAMAA"
                className="wellness-media-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        {/* Row 2: Supporting Services (3 Cards with Image) */}
        <div className="shamaa-supporting-services-wrapper pt-3">
          <div className="shamaa-supporting-header text-center max-w-700 mx-auto mb-4 mb-lg-5">
            <p className="wellness-pretitle mb-1">COMPLEMENTARY PRACTICES</p>
            <h3 className="shamaa-supporting-title">Supporting Services</h3>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch" id="breathwork">
              <article className="service-item-card shamaa-offering-card">
                <div className="service-item-media">
                  <img
                    src="/assets/product/shamaa/offerings/breathworks.jpeg"
                    alt="Breathwork at SHAMAA"
                    loading="lazy"
                  />
                </div>
                <div className="service-item-body">
                  <span className="service-item-number">01.</span>
                  <h4 className="service-item-title">Breathwork</h4>
                  <div className="service-item-desc mb-0">
                    <p className="mb-0">Mindful breathing practices.</p>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch" id="mudras">
              <article className="service-item-card shamaa-offering-card">
                <div className="service-item-media">
                  <img
                    src="/assets/product/shamaa/offerings/mudras.jpeg"
                    alt="Mudras at SHAMAA"
                    loading="lazy"
                  />
                </div>
                <div className="service-item-body">
                  <span className="service-item-number">02.</span>
                  <h4 className="service-item-title">Mudras</h4>
                  <div className="service-item-desc mb-0">
                    <p className="mb-0">Traditional mindful gestures.</p>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch" id="relaxation">
              <article className="service-item-card shamaa-offering-card">
                <div className="service-item-media">
                  <img
                    src="/assets/product/shamaa/offerings/relaxation.jpeg"
                    alt="Relaxation at SHAMAA"
                    loading="lazy"
                  />
                </div>
                <div className="service-item-body">
                  <span className="service-item-number">03.</span>
                  <h4 className="service-item-title">Relaxation</h4>
                  <div className="service-item-desc mb-0">
                    <p className="mb-0">Meditation and restful practices.</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
        {/* Row 3: Supporting Practices – Smaller Horizontal Cards Carousel */}
        <div className="shamaa-practices-carousel-wrapper mt-5 pt-4 pt-lg-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-4">
            <div>
              <p className="wellness-pretitle mb-1">SUPPORTING PRACTICES</p>
              <h3 className="shamaa-supporting-title">Specialized Practices &amp; Techniques</h3>
            </div>
            {/* Carousel Nav Arrows */}
            <div className="shamaa-practices-nav d-none d-md-flex align-items-center gap-2 mt-3 mt-md-0">
              <button
                type="button"
                className="shamaa-carousel-btn shamaa-practices-prev"
                aria-label="Previous Practice"
              >
                <i className="bi bi-arrow-left"></i>
              </button>
              {" "}
              <button
                type="button"
                className="shamaa-carousel-btn shamaa-practices-next"
                aria-label="Next Practice"
              >
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
          {/* Swiper Container */}
          <div className="swiper shamaa-practices-swiper" id="shamaaPracticesSwiper">
            <div className="swiper-wrapper">
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/personal-yoga.jpeg"
                      alt="Personalized Yoga Sessions"
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Personalized Yoga Sessions</h4>
                    <p className="shamaa-hcard-desc">
                      One-to-one sessions shaped around the participant’s needs, comfort, experience and wellness goals.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/group-yoga.jpeg"
                      alt="Group Yoga Sessions"
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Group Yoga Sessions</h4>
                    <p className="shamaa-hcard-desc">
                      Guided group practices that encourage consistency, shared learning and a supportive practice environment.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/breathworks.jpeg"
                      alt={"Conscious Breathwork & Pranayama"}
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Conscious Breathwork &amp; Pranayama</h4>
                    <p className="shamaa-hcard-desc">
                      Appropriate breathing practices introduced with care and adapted to the participant’s comfort and capacity.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/mudras.jpeg"
                      alt="Mudras"
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Mudras</h4>
                    <p className="shamaa-hcard-desc">
                      Traditional yogic hand gestures incorporated into suitable sessions to support concentration, awareness and mindful practice.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/4-5.jpg"
                      alt={"Meditation & Guided Relaxation"}
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Meditation &amp; Guided Relaxation</h4>
                    <p className="shamaa-hcard-desc">
                      Guided practices that encourage stillness, attention and relaxation.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/relaxation.jpeg"
                      alt={"Yoga Nidra & Restful Practices"}
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Yoga Nidra &amp; Restful Practices</h4>
                    <p className="shamaa-hcard-desc">
                      Supported relaxation practices, including lying-down options when suitable.
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide shamaa-practice-slide">
                <div className="shamaa-horizontal-card">
                  <div className="shamaa-hcard-media">
                    <img
                      src="/assets/product/shamaa/offerings/face-yoga.jpeg"
                      alt="Face Yoga"
                      className="shamaa-hcard-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="shamaa-hcard-body">
                    <h4 className="shamaa-hcard-title">Face Yoga</h4>
                    <p className="shamaa-hcard-desc">
                      Gentle facial movements and mindful techniques that can be included in a personal self-care routine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Pagination Dots */}
            <div className="swiper-pagination shamaa-practices-pagination mt-4"></div>
          </div>
          {/* Action Button: Book a Clarity Call on WhatsApp */}
          <div className="shamaa-practices-action text-center mt-4 pt-2">
            <a
              href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20Clarity%20Call%20for%20SHAMAA%20Therapeutic%20Yoga%20%26%20Supporting%20Practices."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shamaa-clarity-call d-inline-flex align-items-center gap-2"
              title="Book a Clarity Call on WhatsApp"
            >
              <i className="bi bi-whatsapp"></i>
              {" "}
              <span>Book a Clarity Call</span>
              {" "}
              <i className="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
