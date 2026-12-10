import { Link } from 'react-router-dom';

const DISCOVERY_CALL_URL =
  'https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20discovery%20call.';
const CORPORATE_TRAINING_URL =
  'mailto:sreeparvathy.coach@gmail.com?subject=Corporate%20Training%20Enquiry%20-%20Sreeparvathy%20C%20M';

const EXPERTISE = [
  {
    num: '01',
    title: 'Transformational & Mindset Coaching',
    text: 'Helping individuals recognise what holds them back, reconnect with their strengths and move towards greater clarity, confidence and personal freedom.',
  },
  {
    num: '02',
    title: 'Emotional Intelligence & Professional Development',
    text: 'Developing self-awareness, emotional self-management, empathy and relationship management to strengthen personal effectiveness and professional relationships.',
  },
  {
    num: '03',
    title: 'Corporate Training & Leadership Development',
    text: 'Experiential learning programmes for organisations focusing on emotional intelligence, communication, resilience, team effectiveness, conflict management and leadership development.',
  },
  {
    num: '04',
    title: "Women's Leadership & Growth",
    text: 'Supporting women to navigate the complexities of leadership, overcome the invisible weight of expectations and self-doubt, and lead with confidence, clarity and authenticity. Helping women rise professionally without losing themselves in the process.',
  },
];

const APPROACH = [
  'Coaching and reflective inquiry',
  'Emotional intelligence frameworks',
  'Trauma-informed understanding',
  'Mindset and behavioural practices',
  'Holistic wellness techniques',
];

const DETAILS = [
  {
    title: 'Coaching Approach',
    items: [
      'Understanding the individual’s present situation, challenges and goals.',
      'Identifying emotional patterns, limiting beliefs and areas where the person feels stuck.',
      'Building self-awareness and recognising existing strengths and untapped potential.',
      'Developing practical strategies, personal agency and the confidence to take purposeful action.',
      'Supporting sustainable change so clients can move forward with greater independence, clarity and freedom.',
    ],
  },
  {
    title: 'Training & Leadership Expertise',
    items: [
      'Emotional intelligence: self-awareness, emotional self-management, empathy and relationship management.',
      'Leadership development and leadership presence.',
      "Women's leadership: navigating expectations, visibility, confidence and the often-unseen emotional load of leadership.",
      'Communication, interpersonal effectiveness and workplace relationships.',
      'Resilience, stress management and workplace well-being.',
      'Team effectiveness, collaboration and conflict management.',
    ],
  },
  {
    title: 'Holistic Toolkit',
    items: [
      'Trauma-informed coaching practices.',
      'Emotional Freedom Techniques (EFT).',
      'Reiki and energy-based wellness practices.',
      'Breathwork, meditation and relaxation practices.',
      'Mind-body awareness and other holistic well-being techniques.',
    ],
  },
  {
    title: 'Experience & Credentials',
    items: [
      '15+ years of experience in education, training and mentoring.',
      'Certified training and coaching credentials.',
      'Emotional Intelligence training and certification.',
      'Experience in trauma-informed coaching and emotional wellness.',
      'Training and practice across holistic wellness and healing modalities.',
    ],
  },
];

export default function SreeparvathyProfile() {
  return (
    <section
      className="profile-section profile-section--simple position-relative"
      id="sreeparvathyProfile"
      aria-label="Sreeparvathy C M Personal Profile Details"
    >
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-center profile-intro-row">
          <div className="col-12 col-lg-7">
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
            <div className="profile-pretitle-badge">
              <span>Sreeparvathy C M</span>
            </div>
            <span className="profile-title-tagline d-block">
              Transformational Coach • Emotional Intelligence Coach • Corporate Trainer
            </span>
            <h1 className="profile-hero-title">
              Building Self-Awareness. Strengthening People.{" "}
              <em>Transforming Potential.</em>
            </h1>
            <div className="profile-lead-sub">
              <p className="mb-3">
                I work with individuals, professionals and organisations to unlock human potential through transformational coaching, emotional intelligence and experiential learning.
              </p>
              <p className="mb-3">
                My work focuses on helping people understand themselves, manage their emotions, recognise limiting patterns and develop the confidence and clarity to move forward.
              </p>
              <p className="mb-0">
                Drawing from coaching, emotional intelligence, trauma-informed practices and holistic wellness, I bring together diverse disciplines to create meaningful and sustainable transformation.
              </p>
            </div>
            <div className="profile-hero-actions">
              <a
                href={DISCOVERY_CALL_URL}
                className="Btn-Container Btn-Profile-Primary"
                target="_blank"
                rel="noopener noreferrer"
                title="Book a discovery call on WhatsApp"
              >
                <span className="text">Book a Discovery Call</span>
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
                href={CORPORATE_TRAINING_URL}
                className="Btn-Container Btn-Profile-Secondary"
                title="Email a corporate training enquiry"
              >
                <span className="text">Corporate Training Enquiry</span>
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
          <div className="col-12 col-lg-5">
            <div className="profile-portrait-card">
              <div className="profile-portrait-frame">
                <img
                  src="/assets/images/profile/sreeparvathi.jpg"
                  alt="Sreeparvathy C M – Transformational Coach, Emotional Intelligence Coach and Corporate Trainer"
                  className="profile-portrait-img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="profile-simple-body">
          <div className="profile-story-block" id="areas-of-expertise">
            <h2 className="profile-section-heading">
              Areas of{" "}
              <em>Expertise</em>
            </h2>
            <div className="profile-expertise-list">
              {EXPERTISE.map((area) => (
                <div className="profile-expertise-item" key={area.num}>
                  <span className="profile-expertise-num">{area.num}</span>
                  <div>
                    <h3 className="profile-expertise-title">{area.title}</h3>
                    <p className="profile-expertise-text">{area.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-story-block" id="my-approach">
            <h2 className="profile-section-heading">
              My{" "}
              <em>Approach</em>
            </h2>
            <p className="profile-story-text">
              <strong>Transformation begins with understanding what is happening within.</strong>
            </p>
            <p className="profile-story-text mb-2">My approach combines:</p>
            <ul className="profile-approach-list">
              {APPROACH.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="profile-story-text">
              I help people identify their blocks, recognise their potential and develop the inner resources to create lasting change.
            </p>
          </div>

          <div className="profile-story-block profile-details-group" id="more-details">
            {DETAILS.map((section) => (
              <details className="profile-details" key={section.title}>
                <summary className="profile-details-summary">
                  <span>{section.title}</span>
                  <i className="bi bi-chevron-down profile-details-icon" aria-hidden="true"></i>
                </summary>
                <ul className="profile-details-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <div className="profile-clarity-section mb-4" id="lets-work-together">
            <h2 className="profile-section-heading">
              Let’s Work{" "}
              <em>Together</em>
            </h2>
            <p className="profile-clarity-desc">
              Whether you are looking for personal transformation, leadership development or organisational training, let’s explore how we can work together.
            </p>
            <div className="profile-clarity-actions">
              <a
                href={DISCOVERY_CALL_URL}
                className="Btn-Container Btn-Profile-Primary"
                target="_blank"
                rel="noopener noreferrer"
                title="Book a discovery call on WhatsApp"
              >
                <span className="text">Book a Discovery Call</span>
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
                href={CORPORATE_TRAINING_URL}
                className="Btn-Container Btn-Profile-Secondary"
                title="Email a corporate training enquiry"
              >
                <span className="text">Explore Corporate Training</span>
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
    </section>
  );
}
