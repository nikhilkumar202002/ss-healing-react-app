// Converted from service/servicecards.php
export default function ServiceCards() {
  return (
    <section
      className="service-cards-section position-relative"
      id="servicesGrid"
      aria-label="Comprehensive Healing Services"
    >
      <div className="container">
        {/* Section Header */}
        <div className="service-cards-header text-center">
          <h2 className="service-cards-title">
            Comprehensive{" "}
            <em>Holistic Services</em>
          </h2>
        </div>
        {/* 3-Column Service Cards Grid (Desktop: 3 cols, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="row service-cards-row justify-content-center">
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="reiki-healing"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Reiki Healing.jpg"
                  alt="Reiki Healing at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">01.</span>
                <h3 className="service-item-title">Reiki Healing</h3>
                <div className="service-item-desc">
                  <p>
                    A Japanese energy-healing practice working with universal life force energy. Reiki Grandmasters Sreeparvathy and Sravanti offer personalised sessions that balance the aura and chakras, supporting relaxation, harmony and overall well-being.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Reiki Healing"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Reiki Healing"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="crystal-healing"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Crystal Healing.jpg"
                  alt={"Crystal Healing & Crystal Spa at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">02.</span>
                <h3 className="service-item-title">Crystal Healing &amp; Crystal Spa</h3>
                <div className="service-item-desc">
                  <p>
                    Crystal healing, chakra-focused sessions and crystal spa experiences, with crystals chosen for your needs. Available in person or online with couriered crystals and guidance, plus personalised crystal sets and charged grids.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Crystal Healing & Crystal Spa"}
                    data-service-category="I. Healings"
                    aria-label={"Enquire about Crystal Healing & Crystal Spa"}
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="angel-healing"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Angel-Healing.jpg"
                  alt="Angel Healing at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">03.</span>
                <h3 className="service-item-title">Angel Healing</h3>
                <div className="service-item-desc">
                  <p>
                    A spiritual practice of prayer, intention and guided connection with angels, archangels and guardian angels. Personalised sessions may include reflective card-based guidance to help you gain perspective, not guaranteed predictions.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Angel Healing"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Angel Healing"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="energy-healing"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Energy healing.jpg"
                  alt="Energy Healing at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">04.</span>
                <h3 className="service-item-title">Energy Healing</h3>
                <div className="service-item-desc">
                  <p>
                    Sessions drawing on traditional energy-work concepts, including the body's meridian and chakra systems. Techniques are selected according to your individual needs and the purpose of each session.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Energy Healing"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Energy Healing"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="eft"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/EFT.jpg"
                  alt="EFT – Emotional Freedom Techniques at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">05.</span>
                <h3 className="service-item-title">EFT – Emotional Freedom Techniques</h3>
                <div className="service-item-desc">
                  <p>
                    Focused conversation combined with gentle tapping on acupressure points while attending to thoughts and feelings. Guided tapping statements and steps support emotional awareness, release and healthier coping.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="EFT – Emotional Freedom Techniques"
                    data-service-category="I. Healings"
                    aria-label="Enquire about EFT – Emotional Freedom Techniques"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="counselling"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Counselling.jpg"
                  alt={"Counselling & Personal Guidance at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">06.</span>
                <h3 className="service-item-title">Counselling &amp; Personal Guidance</h3>
                <div className="service-item-desc">
                  <p>
                    A supportive one-to-one space to talk through concerns, gain perspective and explore practical next steps. Certified counsellors use attentive listening and self-reflection tools in a respectful, non-judgmental way.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Counselling & Personal Guidance"}
                    data-service-category="I. Healings"
                    aria-label={"Enquire about Counselling & Personal Guidance"}
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="trauma-healing"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Trauma Healing.jpg"
                  alt="Trauma-Informed Support at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">07.</span>
                <h3 className="service-item-title">Trauma-Informed Support</h3>
                <div className="service-item-desc">
                  <p>
                    A gently paced, personalised process for those affected by difficult experiences, drawing on EFT, grounding, relaxation and energy-based practices. Complementary to, not a replacement for, trauma-focused mental-health care.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Trauma-Informed Support"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Trauma-Informed Support"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="personal-transformation"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Personal-Transformation.jpg"
                  alt="Personal Transformation Healing at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">08.</span>
                <h3 className="service-item-title">Personal Transformation Healing</h3>
                <div className="service-item-desc">
                  <p>
                    A tailored series of sessions for recurring challenges or meaningful personal goals. After a clarity conversation, we combine suitable modalities to build self-awareness, resilience and a constructive mindset, with continued guidance.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Personal Transformation Healing"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Personal Transformation Healing"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="meditations"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Guided Meditation.jpg"
                  alt={"Guided Meditation & Alpha Meditation at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">09.</span>
                <h3 className="service-item-title">Guided Meditation &amp; Alpha Meditation</h3>
                <div className="service-item-desc">
                  <p>
                    One-to-one meditation for relaxation, focus and inner reflection, drawing on the five elements, nature, visualisation and alpha meditation. Each practice is chosen and adapted to your needs, comfort and experience.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Guided Meditation & Alpha Meditation"}
                    data-service-category="I. Healings"
                    aria-label={"Enquire about Guided Meditation & Alpha Meditation"}
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="tarot-card-reading"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Tarot Card Reading.jpg"
                  alt="Tarot Reading at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">10.</span>
                <h3 className="service-item-title">Tarot Reading</h3>
                <div className="service-item-desc">
                  <p>
                    A reflective guidance session using selected card decks to explore a question, consider new perspectives and build awareness. Not a guaranteed prediction or a substitute for professional health, legal or financial advice.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Tarot Reading"
                    data-service-category="I. Healings"
                    aria-label="Enquire about Tarot Reading"
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4 service-card-col"
            id="therapeutic-yoga"
          >
            <article className="service-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/services/Therapeutic-Yoga.jpg"
                  alt={"Therapeutic Yoga & Yoga-Based Healing at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">11.</span>
                <h3 className="service-item-title">Therapeutic Yoga &amp; Yoga-Based Healing</h3>
                <div className="service-item-desc">
                  <p>
                    Personalised sessions with therapeutic asanas, breathwork, mudras, relaxation and meditation. No experience needed: we start where you are, with seated or chair-based practices, and gently progress to the mat at your pace.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Card-Main w-100 justify-content-between"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Therapeutic Yoga & Yoga-Based Healing"}
                    data-service-category="I. Healings"
                    aria-label={"Enquire about Therapeutic Yoga & Yoga-Based Healing"}
                  >
                    <span className="text">Enquire Now</span>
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
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
