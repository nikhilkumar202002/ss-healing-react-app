// Converted from inline markup in sreeparvathy.php
import { Link } from 'react-router-dom';

export default function SreeparvathyProfile() {
  return (
    <section
      className="profile-section position-relative"
      id="sreeparvathyProfile"
      aria-label="Sreeparvathy C M Personal Profile Details"
    >
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-start">
          {/*
            ==============================================================
            1. LEFT COLUMN: Main Scrollable Content
            ==============================================================
          */}
          <div className="col-12 col-lg-7 col-xl-7 profile-content-scroll-col">
            {/* Breadcrumb Navigation */}
            <nav className="profile-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/aboutus">About Us</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Sreeparvathy C M</li>
              </ol>
            </nav>
            {/* Practitioner Eyebrow Badge & Title */}
            <div className="profile-pretitle-badge">
              <i className="bi bi-flower1" aria-hidden="true"></i>
              {" "}
              <span>Sreeparvathy C M</span>
            </div>
            <span className="profile-title-tagline d-block">
              Trauma-Informed Wellness Coach • Emotional Wellness Practitioner • Educator &amp; Mentor
            </span>
            {/* Main Hero Headline */}
            <h1 className="profile-hero-title">
              <span className="d-block">Emotional Wellness. Human Growth.</span>
              {" "}
              <span className="d-block">
                <em>Lasting Transformation.</em>
              </span>
            </h1>
            {/* Lead Paragraph */}
            <p className="profile-lead-sub">
              Helping individuals and organisations build emotional resilience, self-awareness and well-being through trauma-informed coaching, emotional wellness and experiential learning.
            </p>
            {/* Hero Action Buttons */}
            <div className="profile-hero-actions">
              <a
                href="https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20coaching%20consultation."
                className="Btn-Container Btn-Profile-Primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text">Book a Coaching Consultation</span>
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
                href="mailto:sreeparvathy.coach@gmail.com?subject=Training%20Needs%20Discussion%20-%20Sreeparvathy%20C%20M"
                className="Btn-Container Btn-Profile-Secondary"
                title="Email for Organisational Training Discussion"
              >
                <span className="text">Schedule Training Discussion</span>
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
              {/* Enquiry form limited to this practitioner's services */}
              <button
                type="button"
                className="Btn-Container Btn-Profile-Secondary"
                data-bs-toggle="modal"
                data-bs-target="#enquiryModal"
                data-founder="sreeparvathy"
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
            {/*
              ==============================================================
              SECTION 02 — AREAS OF EXPERTISE
              ==============================================================
            */}
            <div className="profile-pillars-section mb-5" id="areas-of-expertise">
              <div className="profile-pillars-header mb-4">
                <div className="profile-pillars-badge">
                  <i className="bi bi-compass"></i>
                  {" "}
                  <span>Core Domains</span>
                </div>
                <h2 className="profile-section-heading mb-0">
                  Areas of{" "}
                  <em>Expertise</em>
                </h2>
              </div>
              <div className="profile-pillars-grid">
                {/* 01 · TRAUMA-INFORMED COACHING */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>01 • Trauma-Informed Coaching</h4>
                      <span className="profile-pillar-badge-num">Coaching</span>
                    </div>
                    <p>
                      Understand emotional patterns, release limiting beliefs and build inner resilience. A gentle, safe and attuned holding space honoring nervous system safety and lasting sovereignty.
                    </p>
                  </div>
                </div>
                {/* 02 · EMOTIONAL WELLNESS & EFT */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>02 • Emotional Wellness &amp; EFT</h4>
                      <span className="profile-pillar-badge-num">Somatic EFT</span>
                    </div>
                    <p>
                      Develop emotional awareness, manage stress and cultivate inner balance through gentle meridian tapping combined with mindful cognitive reframing.
                    </p>
                  </div>
                </div>
                {/* 03 · REIKI & ENERGY HEALING */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>03 • Reiki &amp; Energy Healing</h4>
                      <span className="profile-pillar-badge-num">Energy Healing</span>
                    </div>
                    <p>
                      Usui Reiki, Karuna Reiki and holistic energy practices for personal well-being, auric rejuvenation and grounded subtle peace.
                    </p>
                  </div>
                </div>
                {/* 04 · EMOTIONAL INTELLIGENCE & WORKPLACE WELL-BEING */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>04 • Emotional Intelligence &amp; Workplace Well-being</h4>
                      <span className="profile-pillar-badge-num">Workplace</span>
                    </div>
                    <p>
                      Bringing emotional awareness, resilience and healthier human connections into professional environments, team dynamics and leadership development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*
              ==============================================================
              SECTION 03 — SHORT ABOUT
              ==============================================================
            */}
            <div className="profile-story-block" id="about-sreeparvathy">
              <h2 className="profile-section-heading">
                Understanding People.{" "}
                <em>Enabling Growth.</em>
              </h2>
              <p className="profile-story-text">
                With over 13 years of experience in education and mentoring, Sreeparvathy brings together human understanding, emotional wellness and holistic practices to support meaningful personal and professional growth.
              </p>
              <div className="profile-quote-callout">
                <p>
                  “Her approach combines trauma-informed coaching, EFT, Reiki and experiential learning, helping individuals and organisations navigate emotional demands with greater awareness and resilience.”
                </p>
              </div>
            </div>
            {/*
              ==============================================================
              SECTION 04 — TWO AUDIENCE PATHWAYS
              ==============================================================
            */}
            <div className="profile-story-block" id="audience-pathways">
              <h2 className="profile-section-heading">
                Supporting{" "}
                <em>Individuals &amp; Organisations</em>
              </h2>
              <div className="profile-pathways-grid">
                {/* Pathway 1: For Individuals */}
                <div className="profile-pathway-card">
                  <div>
                    <span className="profile-pathway-badge">
                      <i className="bi bi-person"></i>
                      {" "}Personal Path
                    </span>
                    <h4 className="profile-pathway-title">For Individuals</h4>
                    <p className="profile-pathway-desc">
                      Personalised support for emotional wellness, self-awareness and healing. Compassionate 1-on-1 coaching designed around your personal emotional triggers and nervous system recovery.
                    </p>
                  </div>
                </div>
                {/* Pathway 2: For Organisations & Institutions */}
                <div className="profile-pathway-card">
                  <div>
                    <span className="profile-pathway-badge">
                      <i className="bi bi-building"></i>
                      {" "}Institutional Path
                    </span>
                    <h4 className="profile-pathway-title">For Organisations &amp; Institutions</h4>
                    <p className="profile-pathway-desc">
                      Experiential learning and wellness engagements focused on emotional intelligence, resilience and workplace well-being to strengthen teams, educators and professionals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*
              ==============================================================
              SECTION 05 — TESTIMONIALS & TRAINING HIGHLIGHTS
              ==============================================================
            */}
            <div className="profile-testimonials-stream mb-5" id="testimonials">
              <div className="profile-testimonials-header">
                <div>
                  <h3 className="profile-section-heading mb-0">
                    Stories of Growth &amp;{" "}
                    <em>Transformation</em>
                  </h3>
                </div>
              </div>
              {/* Continuous Scrolling Marquee Track for Personal Testimonials */}
              <div className="profile-testimonials-track-wrapper">
                <div className="profile-testimonials-marquee">
                  {/* Testimonial 1 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Working with Sreeparvathy changed how I respond to stress completely. For years I was living in constant fight-or-flight. Her trauma-informed holding space and EFT tapping gave me my peace back.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Ananya Sharma</span>
                      {" "}
                      <span className="profile-testi-tag">Stress Relief</span>
                    </div>
                  </article>
                  {/* Testimonial 2 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “The clarity call was the turning point for my burnout. Sreeparvathy listened without judgment and guided me through gentle tapping that dissolved knots of grief talk therapy never reached.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Pooja Krishnan</span>
                      {" "}
                      <span className="profile-testi-tag">Burnout Recovery</span>
                    </div>
                  </article>
                  {/* Testimonial 3 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Every session with Sreeparvathy feels like stepping into an oasis. She helped me unburden emotional baggage from childhood and set firm, loving boundaries without guilt.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Meera Nambiar</span>
                      {" "}
                      <span className="profile-testi-tag">Emotional Freedom</span>
                    </div>
                  </article>
                  {/* Testimonial 4 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “As a healthcare professional, my nervous system was chronically overloaded. Sreeparvathy's blend of Reiki and somatic EFT brought profound stillness back into my daily routine.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Dr. Shalini Varma</span>
                      {" "}
                      <span className="profile-testi-tag">Nervous System</span>
                    </div>
                  </article>
                  {/* Testimonial 5 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “I used to experience daily panic surges. Her 1-on-1 coaching gave me practical daily grounding tools that restored my confidence and inner sovereignty.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Divya Menon</span>
                      {" "}
                      <span className="profile-testi-tag">Anxiety Healing</span>
                    </div>
                  </article>
                  {/* Testimonial 6 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sreeparvathy holds space with unmatched compassion. If you are struggling with overwhelm, her coaching is the greatest gift of healing you can give yourself.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Ritika Sengupta</span>
                      {" "}
                      <span className="profile-testi-tag">Inner Sovereignty</span>
                    </div>
                  </article>
                  {/* DUPLICATE SET FOR SEAMLESS INFINITE LOOP */}
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Working with Sreeparvathy changed how I respond to stress completely. For years I was living in constant fight-or-flight. Her trauma-informed holding space and EFT tapping gave me my peace back.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Ananya Sharma</span>
                      {" "}
                      <span className="profile-testi-tag">Stress Relief</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “The clarity call was the turning point for my burnout. Sreeparvathy listened without judgment and guided me through gentle tapping that dissolved knots of grief talk therapy never reached.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Pooja Krishnan</span>
                      {" "}
                      <span className="profile-testi-tag">Burnout Recovery</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Every session with Sreeparvathy feels like stepping into an oasis. She helped me unburden emotional baggage from childhood and set firm, loving boundaries without guilt.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Meera Nambiar</span>
                      {" "}
                      <span className="profile-testi-tag">Emotional Freedom</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “As a healthcare professional, my nervous system was chronically overloaded. Sreeparvathy's blend of Reiki and somatic EFT brought profound stillness back into my daily routine.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Dr. Shalini Varma</span>
                      {" "}
                      <span className="profile-testi-tag">Nervous System</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “I used to experience daily panic surges. Her 1-on-1 coaching gave me practical daily grounding tools that restored my confidence and inner sovereignty.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Divya Menon</span>
                      {" "}
                      <span className="profile-testi-tag">Anxiety Healing</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sreeparvathy holds space with unmatched compassion. If you are struggling with overwhelm, her coaching is the greatest gift of healing you can give yourself.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Ritika Sengupta</span>
                      {" "}
                      <span className="profile-testi-tag">Inner Sovereignty</span>
                    </div>
                  </article>
                </div>
              </div>
              {/* Distinct Subsection: Training & Facilitation Highlights */}
              <div className="profile-training-highlights-section" id="training-highlights">
                <h4 className="profile-section-heading mb-2">
                  Training &amp; Facilitation{" "}
                  <em>Highlights</em>
                </h4>
                <p className="profile-story-text mb-3">
                  Editorial summaries of institutional and corporate engagements led by Sreeparvathy C M:
                </p>
                <div className="profile-highlights-grid">
                  {/* Highlight 1 */}
                  <div className="profile-highlight-card">
                    <h5 className="profile-highlight-title">Workplace Productivity &amp; Well-being</h5>
                    <span className="profile-highlight-org">
                      <i className="bi bi-briefcase"></i>
                      {" "}GQ Engagement
                    </span>
                    <p className="profile-highlight-desc">
                      A corporate session exploring how employee well-being can support focus, energy and productivity.
                    </p>
                  </div>
                  {/* Highlight 2 */}
                  <div className="profile-highlight-card">
                    <h5 className="profile-highlight-title">Freshers’ Orientation</h5>
                    <span className="profile-highlight-org">
                      <i className="bi bi-mortarboard"></i>
                      {" "}Engineering College, Palakkad, Kerala
                    </span>
                    <p className="profile-highlight-desc">
                      A practical session for incoming students. Participants described the content as insightful and helpful, highlighting perspectives they had not previously considered.
                    </p>
                  </div>
                  {/* Highlight 3 */}
                  <div className="profile-highlight-card">
                    <h5 className="profile-highlight-title">Emotional Intelligence</h5>
                    <span className="profile-highlight-org">
                      <i className="bi bi-people"></i>
                      {" "}Trainers’ Development Session
                    </span>
                    <p className="profile-highlight-desc">
                      An engaging learning session for a group of trainers, focused on building awareness and applying emotional intelligence in training and professional interactions.
                    </p>
                  </div>
                  {/* Highlight 4 */}
                  <div className="profile-highlight-card">
                    <h5 className="profile-highlight-title">Mindset Mastery</h5>
                    <span className="profile-highlight-org">
                      <i className="bi bi-lightbulb"></i>
                      {" "}Trainers’ Development Session
                    </span>
                    <p className="profile-highlight-desc">
                      A session for trainers exploring mindset, self-awareness and the role of empowering perspectives in personal and professional growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*
              ==============================================================
              SECTION 06 — FINAL CALL TO ACTION
              ==============================================================
            */}
            <div className="profile-clarity-section mb-4" id="lets-work-together">
              <h2 className="profile-section-heading">
                Let’s Work{" "}
                <em>Together</em>
              </h2>
              <p className="profile-clarity-desc">
                Whether you are seeking personal emotional wellness support or looking to strengthen the capabilities and well-being of your people, let’s explore how we can work together.
              </p>
              <div className="profile-clarity-actions">
                <a
                  href="https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20coaching%20consultation."
                  className="Btn-Container Btn-Profile-Primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text">Book a Coaching Consultation</span>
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
                  href="mailto:sreeparvathy.coach@gmail.com?subject=Training%20Needs%20Discussion%20-%20Sreeparvathy%20C%20M"
                  className="Btn-Container Btn-Profile-Secondary"
                  title="Email for Organisational Training Discussion"
                >
                  <span className="text">Schedule Training Discussion</span>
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
            {/* LinkedIn Discreet Profile Callout */}
            <div className="profile-linkedin-callout">
              <div className="profile-linkedin-text-wrap">
                <i className="bi bi-linkedin profile-linkedin-icon"></i>
                <p className="profile-linkedin-note">
                  For my detailed professional background, experience and credentials, connect with me on LinkedIn.
                </p>
              </div>
              <a
                href="https://www.linkedin.com/in/sreeparvathy-c-m/"
                className="profile-linkedin-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View LinkedIn Profile</span>
                {" "}
                <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
          {/*
            ==============================================================
            2. RIGHT COLUMN: Sticky / Static Portrait Image Card
            ==============================================================
          */}
          <div className="col-12 col-lg-5 col-xl-5 profile-media-sticky-col">
            <div className="profile-sticky-media-wrap">
              {/* Portrait Card */}
              <div className="profile-portrait-card">
                <div className="profile-portrait-frame">
                  <img
                    src="/assets/images/profile/sreeparvathi.jpg"
                    alt={"Sreeparvathy C M – Trauma-Informed Wellness Coach & Educator"}
                    className="profile-portrait-img"
                  />
                </div>
              </div>
              {/* Sticky Quick Actions Card */}
              <div className="profile-sticky-actions-card">
                <h4 className="profile-sticky-contact-title mt-0">Sreeparvathy C M</h4>
                <p className="profile-sticky-contact-desc mb-2">
                  Trauma-Informed Wellness Coach • Emotional Wellness Practitioner • Educator &amp; Mentor
                </p>
                {/* Profile Meta Details */}
                <ul className="profile-sticky-meta-list">
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-whatsapp"></i>
                    {" "}
                    <a
                      href="https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20coaching%20consultation."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>+91 90006 06792</strong>
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-envelope"></i>
                    {" "}
                    <a href="mailto:sreeparvathy.coach@gmail.com">sreeparvathy.coach@gmail.com</a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-linkedin"></i>
                    {" "}
                    <a
                      href="https://www.linkedin.com/in/sreeparvathy-c-m/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Connect on LinkedIn
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-instagram"></i>
                    {" "}
                    <a
                      href="https://www.instagram.com/heal_sreeparvathy/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @heal_sreeparvathy
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-globe"></i>
                    {" "}
                    <span>Online Worldwide | In-person / Onsite</span>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-mortarboard"></i>
                    {" "}
                    <span>13+ Years in Education &amp; Mentoring</span>
                  </li>
                </ul>
                <div className="profile-sticky-btn-group profile-sticky-btn-row d-flex flex-row align-items-center gap-2 mt-3">
                  <a
                    href="https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20coaching%20consultation."
                    className="Btn-Container Btn-Profile-Sticky-WA"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Book a Coaching Consultation"
                  >
                    <span className="text">Book Consultation</span>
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
                    href="mailto:sreeparvathy.coach@gmail.com?subject=Training%20Needs%20Discussion%20-%20Sreeparvathy%20C%20M"
                    className="Btn-Container Btn-Profile-Sticky-Enquire"
                    title="Schedule a Training Needs Discussion"
                  >
                    <span className="text">Training Enquiry</span>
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
