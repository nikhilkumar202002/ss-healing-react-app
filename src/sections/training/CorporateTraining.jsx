import { Link } from 'react-router-dom';

const FOCUS_AREAS = [
  'Emotional Intelligence',
  'Communication',
  'Resilience',
  'Team Effectiveness',
  'Conflict Management',
  'Leadership Development',
];

function LotusIcon() {
  return (
    <svg
      className="corporate-lotus-icon"
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 6c3 3.2 4.2 7 4.2 10.4S18.6 23 16 25c-2.6-2-4.2-5.2-4.2-8.6S13 9.2 16 6z" />
      <path d="M16 25c-2.4-1.2-6.6-2.4-9.4-6.8 3.4-.8 6.6.2 8.2 1.6" />
      <path d="M16 25c2.4-1.2 6.6-2.4 9.4-6.8-3.4-.8-6.6.2-8.2 1.6" />
      <path d="M16 25c-4.6.4-9.4-1-12-4.2" />
      <path d="M16 25c4.6.4 9.4-1 12-4.2" />
    </svg>
  );
}

export default function CorporateTraining() {
  return (
    <section
      className="corporate-training-section position-relative"
      id="corporateTraining"
      aria-label="Corporate Training"
    >
      <div className="container">
        <div className="corporate-training-card text-center">
          <h2 className="training-section-title">
            Corporate <em>Training</em>
          </h2>
          <p className="training-section-subtitle">
            Experiential learning programmes for organisations, led by Sreeparvathy C M, Transformational Coach,
            Emotional Intelligence Coach and Corporate Trainer. Building self-awareness, strengthening people and
            transforming potential across teams and leadership.
          </p>
          <ul className="corporate-training-points list-unstyled" aria-label="Focus areas">
            {FOCUS_AREAS.map((area) => (
              <li key={area} className="corporate-training-point">
                <LotusIcon />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <div className="training-card-action corporate-training-action">
            <Link to="/sreeparvathy" className="Btn-Container Btn-Training-Card">
              <span className="text">Meet Sreeparvathy</span>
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
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
