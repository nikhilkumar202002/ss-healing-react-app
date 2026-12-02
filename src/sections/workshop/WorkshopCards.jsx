// Converted from workshop/workshopcards.php
export default function WorkshopCards() {
  return (
    <section
      className="service-cards-section workshop-cards-section position-relative"
      id="workshopsGrid"
      aria-label="Transformative Healing Workshops"
    >
      <div className="container">
        {/* Section Header */}
        <div className="service-cards-header text-center">
          <p className="service-cards-pretitle mb-2">SACRED CIRCLES &amp; EXPERIENTIAL SESSIONS</p>
          <h2 className="service-cards-title">
            12 Transformative{" "}
            <em>Healing Workshops</em>
          </h2>
          <p className="service-cards-subtitle mt-2">
            Step into our guided community circles designed to harmonize your energy, awaken spiritual clarity, and elevate your conscious living.
          </p>
        </div>
        {/* 3-Column Workshop Cards Grid (Desktop: 3 cols, Tablet: 2 cols, Mobile: 1 col) */}
        <div className="row service-cards-row justify-content-center">
          <div
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-energy-routine"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.22 PM.jpeg"
                  alt="Energy Routine Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">01.</span>
                <h3 className="service-item-title">Energy Routine</h3>
                <div className="service-item-desc">
                  <p>
                    A short, practical daily well-being routine for people with busy schedules. Sessions may be 15–20 minutes and include simple energy-awareness, breathing, relaxation or mindful practices that participants can incorporate into everyday life. Its simple mind-body balance approach makes it easy to practise consistently without requiring long sessions.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Energy Routine"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Energy Routine Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-energy-reset"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.13 PM.jpeg"
                  alt="Energy Reset Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">02.</span>
                <h3 className="service-item-title">Energy Reset</h3>
                <div className="service-item-desc">
                  <p>
                    A guided self-practice programme introducing participants to a simple energy-cleansing and grounding technique they can learn and practise for their own well-being. It is designed for people who wish to feel more centred, supported and connected to their personal well-being and spiritual practice. This is distinct from Reiki training and does not require enrolment in a full Reiki course. The practice also encourages personal boundaries and a sense of energetic well-being.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Energy Reset"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Energy Reset Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-gratitude-journey"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.15 PM.jpeg"
                  alt="Gratitude Journey Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">03.</span>
                <h3 className="service-item-title">Gratitude Journey</h3>
                <div className="service-item-desc">
                  <p>
                    A guided 21-day gratitude programme with daily reflections and simple practices to help participants notice and appreciate positive aspects of everyday life and develop a regular gratitude habit. More than a journalling activity, this structured journey encourages a mindset reset through guided practices and consistent reflection.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Gratitude Journey"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Gratitude Journey Workshop"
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
          <div className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4" id="workshop-breathwork">
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.17 PM.jpeg"
                  alt="Breathwork Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">04.</span>
                <h3 className="service-item-title">Breathwork</h3>
                <div className="service-item-desc">
                  <p>
                    A structured programme exploring different breathing practices and breath-awareness techniques. Sessions introduce suitable practices progressively, with attention to comfort, safety and individual ability. Practices can be adapted for older adults and those who prefer a gentle approach, allowing participants to learn comfortable breathing techniques at their own pace.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Breathwork"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Breathwork Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-yogic-mind-relaxation"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.20 PM.jpeg"
                  alt={"Yogic & Mind Relaxation Workshop at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">05.</span>
                <h3 className="service-item-title">Yogic &amp; Mind Relaxation</h3>
                <div className="service-item-desc">
                  <p>
                    Guided relaxation practices drawing on yoga and complementary well-being techniques to help participants pause, release everyday tension and develop a regular relaxation practice. The mindful blend brings together body awareness, breathwork, guided relaxation and inner stillness in one accessible session.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Yogic & Mind Relaxation"}
                    data-service-category="IV. Workshops"
                    aria-label={"Enquire about Yogic & Mind Relaxation Workshop"}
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-reprogram-with-meditation"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.29 PM.jpeg"
                  alt="Reprogram with Meditation Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">06.</span>
                <h3 className="service-item-title">Reprogram with Meditation</h3>
                <div className="service-item-desc">
                  <p>
                    Theme-based meditation workshops that may be aligned with lunar cycles, the five elements or reflective themes connected with the planets. Each workshop offers guided meditation and self-reflection, with the theme and practice selected for the session. These workshops encourage a shift in perspective, greater self-awareness and clearer alignment with personal intentions.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Reprogram with Meditation"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Reprogram with Meditation Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-language-of-crystals-webinar"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.14 PM.jpeg"
                  alt="Language of Crystals – Webinar Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">07.</span>
                <h3 className="service-item-title">Language of Crystals – Webinar</h3>
                <div className="service-item-desc">
                  <p>
                    An introductory and educational webinar exploring crystals, their traditional associations, ways to understand and care for them, and common myths and beliefs. Suitable for crystal enthusiasts and beginners, the webinar helps participants build a more mindful relationship with their crystals and understand how to choose and use them according to their personal intentions.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Language of Crystals – Webinar"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Language of Crystals – Webinar Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-loving-yourself"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.16 PM.jpeg"
                  alt="Loving Yourself Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">08.</span>
                <h3 className="service-item-title">Loving Yourself</h3>
                <div className="service-item-desc">
                  <p>
                    A guided programme focused on self-acceptance, self-compassion and building a kinder relationship with oneself. Particularly relevant to women who have often placed family or social expectations ahead of their own needs, the programme uses guided reflection, meditation and EFT-inspired exercises to encourage reconnection with the self and greater self-acceptance.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Loving Yourself"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Loving Yourself Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-mudras-workshop"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.18 PM.jpeg"
                  alt="Mudras Workshop Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">09.</span>
                <h3 className="service-item-title">Mudras Workshop</h3>
                <div className="service-item-desc">
                  <p>
                    A practical workshop introducing hand gestures traditionally used in yoga and meditation. Participants learn selected mudras and how to incorporate them into a comfortable personal practice. Mudras offer an accessible way to coordinate attention, breath and body awareness through simple hand gestures. Many can be practised while seated, making the workshop suitable for older adults and those who find floor-based practices difficult, subject to individual comfort.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Mudras Workshop"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Mudras Workshop Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-align-manifest-programme"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.21 PM.jpeg"
                  alt={"Align & Manifest Programme Workshop at SS Healing Rays"}
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">10.</span>
                <h3 className="service-item-title">Align &amp; Manifest Programme</h3>
                <div className="service-item-desc">
                  <p>
                    A guided personal-development programme combining clarity of intention, self-reflection, meditation and selected healing practices. Participants explore their goals, recognise inner barriers and work towards purposeful action aligned with their intentions. The programme goes beyond manifestation techniques by incorporating mindset work and reflection to recognise scarcity-oriented thought patterns and develop a more resourceful outlook.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"Align & Manifest Programme"}
                    data-service-category="IV. Workshops"
                    aria-label={"Enquire about Align & Manifest Programme Workshop"}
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-abundance-programme"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.23 PM.jpeg"
                  alt="Abundance Programme Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">11.</span>
                <h3 className="service-item-title">Abundance Programme</h3>
                <div className="service-item-desc">
                  <p>
                    A personalised programme for people who want to explore greater well-being and a sense of abundance in a chosen area of life, such as career, relationships or personal growth. Through an initial understanding of individual intentions, the programme incorporates relevant reflection, meditation and selected crystal-based practices to help participants recognise limiting beliefs and develop a more resourceful and abundance-oriented mindset.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Abundance Programme"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Abundance Programme Workshop"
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
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch mb-4"
            id="workshop-colour-meditation"
          >
            <article className="service-item-card workshop-item-card">
              {/* Top Image */}
              <div className="service-item-media">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.30 PM.jpeg"
                  alt="Colour Meditation Workshop at SS Healing Rays"
                  loading="lazy"
                />
              </div>
              {/* Card Body (Heading + Description + Enquire Button) */}
              <div className="service-item-body">
                <span className="service-item-number">12.</span>
                <h3 className="service-item-title">Colour Meditation</h3>
                <div className="service-item-desc">
                  <p>
                    A guided meditation programme using colour visualisation and traditional colour associations with the chakras and different areas of personal well-being. Through visualisation, relaxation and reflective practices, participants explore colour awareness as a pathway to inner balance and self-awareness.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="service-item-actions workshop-item-actions">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Workshop-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title="Colour Meditation"
                    data-service-category="IV. Workshops"
                    aria-label="Enquire about Colour Meditation Workshop"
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
