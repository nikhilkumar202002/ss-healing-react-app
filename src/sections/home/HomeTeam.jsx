// Converted from home/team.php
import { Link } from 'react-router-dom';

export default function HomeTeam() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        {/* 1. Section Header */}
        <div className="team-header text-center">
          <h2 className="team-heading">
            Meet Our{" "}
            <span className="title-highlight">Team</span>
          </h2>
        </div>
        {/* 2. Profile Cards Grid (2 Cards Only with 20px gap) */}
        <div className="team-cards-wrapper">
          <div className="profile-card">
            {/* Full-Bleed Portrait Image */}
            <div className="profile-image-wrapper">
              <img
                src="/assets/images/profile/sreeparvathi.jpg"
                alt="Sreeparvathy C M"
                className="profile-image"
                loading="lazy"
              />
            </div>
            {/* Gradient Overlay with Content */}
            <div className="profile-overlay">
              {/* Name & Verified Checkmark */}
              <div className="profile-name-row">
                <h3 className="profile-name">Sreeparvathy C M</h3>
              </div>
              {/* Bio Description */}
              <p className="profile-bio">
                Guiding you towards emotional balance and self-discovery through holistic healing. Also offering personal coaching and corporate training.
              </p>
              {/* Bottom Action Row: Socials on Left | Actual Reusable Button on Right */}
              <div className="profile-actions-row">
                <div className="profile-socials">
                  <a
                    href="https://www.instagram.com/heal_sreeparvathy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="Instagram"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                  {" "}
                  <a
                    href="https://www.facebook.com/share/1CcuyB2gBV/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="Facebook"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  {" "}
                  <a
                    href="https://www.linkedin.com/in/sreeparvathy-c-m-515b619a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="LinkedIn"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                </div>
                <Link
                  to="/sreeparvathy"
                  className="Btn-Container Btn-Team-Profile"
                  style={{ "--btn-bg": "transparent", "--btn-icon-bg": "transparent", "--btn-text-color": "#ffffff", "--btn-icon-color": "#ffffff" }}
                >
                  <span className="text">Open Profile</span>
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
          <div className="profile-card">
            {/* Full-Bleed Portrait Image */}
            <div className="profile-image-wrapper">
              <img
                src="/assets/images/profile/sravanti.jpg"
                alt="Sravanti"
                className="profile-image"
                loading="lazy"
              />
            </div>
            {/* Gradient Overlay with Content */}
            <div className="profile-overlay">
              {/* Name & Verified Checkmark */}
              <div className="profile-name-row">
                <h3 className="profile-name">Sravanti</h3>
              </div>
              {/* Bio Description */}
              <p className="profile-bio">
                Supporting you in deepening self-awareness, finding inner balance and embracing change through holistic healing, wellness and yoga.
              </p>
              {/* Bottom Action Row: Socials on Left | Actual Reusable Button on Right */}
              <div className="profile-actions-row">
                <div className="profile-socials">
                  <a
                    href="https://www.instagram.com/sravantiheals/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="Instagram"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                  {" "}
                  <a
                    href="https://www.facebook.com/share/1EKEVQXUJd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="Facebook"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  {" "}
                  <a
                    href="https://www.linkedin.com/in/sravantichitturi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-btn"
                    aria-label="LinkedIn"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                </div>
                <Link
                  to="/sravanti"
                  className="Btn-Container Btn-Team-Profile"
                  style={{ "--btn-bg": "transparent", "--btn-icon-bg": "transparent", "--btn-text-color": "#ffffff", "--btn-icon-color": "#ffffff" }}
                >
                  <span className="text">Open Profile</span>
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
        </div>
      </div>
    </section>
  );
}
