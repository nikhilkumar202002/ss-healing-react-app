// Converted from home/services.php
import { Link } from 'react-router-dom';

export default function HomeServices() {
  return (
    <section className="services-section" id="services">
      {/* 1. Centered Header */}
      <div className="services-header text-center">
        <h2 className="services-title">Healing Services</h2>
      </div>
      {/* 2. Fluid / Wide Swiper Carousel (No Bootstrap .container) */}
      <div className="services-carousel-wrapper">
        {/* Navigation Prev Button */}
        <button
          type="button"
          className="services-nav-btn services-nav-prev"
          id="servicesPrevBtn"
          aria-label="Previous service"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        {/* Swiper Container */}
        <div className="swiper services-swiper">
          <div className="swiper-wrapper">
            <div className="swiper-slide service-slide">
              <a href="/services#trauma-healing" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Trauma Healing.jpg"
                      alt="Trauma Healing"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Trauma Healing</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#personal-transformation" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Personal-Transformation.jpg"
                      alt="Personal Transformation"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Personal Transformation</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#meditations" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Guided Meditation.jpg"
                      alt="Guided Meditation"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Guided Meditation</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#tarot-card-reading" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Tarot Card Reading.jpg"
                      alt="Tarot Card Reading"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Tarot Card Reading</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#reiki-healing" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img src="/assets/images/services/Reiki Healing.jpg" alt="Reiki Healing" loading="lazy" />
                  </div>
                  <h3 className="service-card-title">Reiki Healing</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#crystal-healing" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Crystal Healing.jpg"
                      alt="Crystal Healing"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Crystal Healing</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#angel-healing" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img src="/assets/images/services/Angel-Healing.jpg" alt="Angel Healing" loading="lazy" />
                  </div>
                  <h3 className="service-card-title">Angel Healing</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#energy-healing" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Energy healing.jpg"
                      alt="Energy healing"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Energy healing</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#eft" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img src="/assets/images/services/EFT.jpg" alt="EFT" loading="lazy" />
                  </div>
                  <h3 className="service-card-title">EFT</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#counselling" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img src="/assets/images/services/Counselling.jpg" alt="Counselling" loading="lazy" />
                  </div>
                  <h3 className="service-card-title">Counselling</h3>
                </div>
              </a>
            </div>
            <div className="swiper-slide service-slide">
              <a href="/services#therapeutic-yoga" className="service-card-link">
                <div className="service-card">
                  <div className="service-image-box">
                    <img
                      src="/assets/images/services/Therapeutic-Yoga.jpg"
                      alt="Therapeutic Yoga"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="service-card-title">Therapeutic Yoga</h3>
                </div>
              </a>
            </div>
          </div>
        </div>
        {/* Navigation Next Button */}
        <button
          type="button"
          className="services-nav-btn services-nav-next"
          id="servicesNextBtn"
          aria-label="Next service"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
      {/* 3. Bottom Action Button: Explore Service ↗ */}
      <div className="services-actions text-center">
        <Link to="/services" className="Btn-Container Btn-Services-Primary">
          <span className="text">Explore Services</span>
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
    </section>
  );
}
