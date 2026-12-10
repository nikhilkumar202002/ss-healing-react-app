import { Link } from 'react-router-dom';

export default function SravantiProfile() {
  return (
    <section
      className="profile-section position-relative"
      id="sravantiProfile"
      aria-label="Sravanti Personal Profile Details"
    >
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-start">
          <div className="col-12 col-lg-7 col-xl-7 profile-content-scroll-col">
            <nav className="profile-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/aboutus">About Us</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Sravanti</li>
              </ol>
            </nav>
            <div className="profile-pretitle-badge">
              <i className="bi bi-flower1" aria-hidden="true"></i>
              {" "}
              <span>Sravanti</span>
            </div>
            <span className="profile-title-tagline d-block">
              Energy Healing Practitioner • Inner Transformation Guide • Certified Therapeutic Yoga Teacher
            </span>
            <h1 className="profile-hero-title">
              Integrating{" "}
              <em>Energy</em>
              ,{" "}
              <em>Emotional Well-being</em>
              {" "}&amp;{" "}
              <em>Yoga</em>
              {" "}for Holistic Growth
            </h1>
            <div className="profile-lead-sub">
              <p className="mb-3">
                Sravanti is an energy healing practitioner and therapeutic yoga teacher passionate about helping individuals reconnect with themselves through energy practices, emotional awareness and mindful living.
              </p>
              <p className="mb-3">
                With a longstanding interest in meditation and years of personal practice, her journey evolved into formal training in Usui Reiki, Karuna Reiki, EFT, Crystal Therapy, Angel Therapy, Tarot reading, Meditation, Breath Work, Mudra and Therapeutic yoga.
              </p>
              <p className="mb-0">
                Her approach combines energy healing practices with yogic techniques and self-awareness tools, offering personalised sessions based on each individual&apos;s needs, comfort and goals.
              </p>
            </div>
            <div className="profile-hero-actions d-flex flex-wrap gap-3 mb-5">
              <a
                href="tel:+919966010981"
                className="Btn-Container Btn-Profile-Primary"
                title="Call +91 99660 10981"
              >
                <span className="text">Book Clarity Call</span>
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
              {" "}
              <a
                href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                className="Btn-Container Btn-Profile-Secondary"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat with Sravanti on WhatsApp"
              >
                <span className="text">Connect on WhatsApp</span>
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
              {" "}
              <button
                type="button"
                className="Btn-Container Btn-Profile-Secondary"
                data-bs-toggle="modal"
                data-bs-target="#enquiryModal"
                data-founder="sravanti"
              >
                <span className="text">Connect With Me</span>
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
              </button>
            </div>
            <div className="profile-pillars-section mb-5" id="healing-pillars">
              <div className="profile-pillars-header mb-4">
                <h2 className="profile-section-heading mb-0">
                  The Three Pillars of{" "}
                  <em>Her Work</em>
                </h2>
              </div>
              <div className="profile-pillars-grid">
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>1. Energy Healing &amp; Alignment</h4>
                    </div>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Usui Reiki and Karuna Reiki
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Chakra-focused practices
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Crystal Therapy
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Angel Therapy and Energy practices
                      </span>
                    </div>
                  </div>
                </div>
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>2. Emotional Well-being &amp; Inner Transformation</h4>
                    </div>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}EFT (Emotional Freedom Techniques)
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Inner Child Healing
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Meditation and self-awareness
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Guided reflective practices
                      </span>
                    </div>
                  </div>
                </div>
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>3. Therapeutic Yoga &amp; Mindful Living</h4>
                    </div>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Therapeutic Yoga
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Breath work
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Mudra and Relaxation
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Meditation and mindfulness
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="profile-story-block" id="qualifications">
              <h2 className="profile-section-heading">
                Qualifications &amp;{" "}
                <em>Training</em>
              </h2>
              <div className="profile-qualifications-grid">
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <span className="qualification-badge-title">Usui Reiki Grand Master</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <span className="qualification-badge-title">Karuna Reiki Grand Master</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <span className="qualification-badge-title">Certified EFT Practitioner</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-patch-check"></i>
                  </div>
                  <span className="qualification-badge-title">Internationally Certified Yoga Teacher</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-patch-check"></i>
                  </div>
                  <span className="qualification-badge-title">Certified Therapeutic Yoga Teacher</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-mortarboard"></i>
                  </div>
                  <span className="qualification-badge-title">Diploma in Yoga</span>
                </div>
              </div>
            </div>
            <div className="profile-story-block" id="my-approach">
              <h2 className="profile-section-heading">
                Her{" "}
                <em>Approach</em>
              </h2>
              <p className="profile-story-text">
                Every individual&apos;s journey is unique. Sravanti believes in listening first, understanding individual needs and then suggesting suitable practices. Her sessions are personalised, with an emphasis on self-awareness, inner balance and sustainable well-being.
              </p>
            </div>
            <div className="profile-clarity-section mb-4" id="clarity-call">
              <h2 className="profile-section-heading">
                Begin your journey towards greater{" "}
                <em>awareness, balance</em>
                {" "}and well-being.
              </h2>
              <div className="profile-clarity-actions">
                <a
                  href="tel:+919966010981"
                  className="Btn-Container Btn-Profile-Primary"
                  title="Call +91 99660 10981"
                >
                  <span className="text">BOOK YOUR CLARITY CALL</span>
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
                {" "}
                <a
                  href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                  className="Btn-Container Btn-Profile-Secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat with Sravanti on WhatsApp"
                >
                  <span className="text">Connect on WhatsApp</span>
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
          <div className="col-12 col-lg-5 col-xl-5 profile-media-sticky-col">
            <div className="profile-sticky-media-wrap">
              <div className="profile-portrait-card">
                <div className="profile-portrait-frame">
                  <img
                    src="/assets/images/profile/sravanti.jpg"
                    alt={"Sravanti – Energy Healing Practitioner, Inner Transformation Guide & Certified Therapeutic Yoga Teacher"}
                    className="profile-portrait-img"
                  />
                </div>
              </div>
              <div className="profile-sticky-actions-card">
                <h4 className="profile-sticky-contact-title mt-0">Sravanti</h4>
                <p className="profile-sticky-contact-desc mb-2">
                  Energy Healing Practitioner • Inner Transformation Guide • Certified Therapeutic Yoga Teacher
                </p>
                <ul className="profile-sticky-meta-list">
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-whatsapp"></i>
                    {" "}
                    <a
                      href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>+91 99660 10981</strong>
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-instagram"></i>
                    {" "}
                    <a
                      href="https://www.instagram.com/sravantiheals/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @sravantiheals
                    </a>
                  </li>
                </ul>
                <div className="profile-sticky-btn-group profile-sticky-btn-row d-flex flex-row align-items-center gap-2 mt-3">
                  <a
                    href="tel:+919966010981"
                    className="Btn-Container Btn-Profile-Sticky-WA"
                    title="Call +91 99660 10981"
                  >
                    <span className="text">Book Clarity Call</span>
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
                  {" "}
                  <button
                    type="button"
                    className="Btn-Container Btn-Profile-Sticky-Enquire"
                    title="Enquire Online"
                    data-bs-toggle="modal"
                    data-bs-target="#enquiryModal"
                    data-founder="sravanti"
                  >
                    <span className="text">Enquire Online</span>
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
