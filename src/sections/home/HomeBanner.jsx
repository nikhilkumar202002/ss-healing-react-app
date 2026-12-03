// Converted from home/banner.php
import { Link } from 'react-router-dom';

export default function HomeBanner() {
  return (
    <section className="hero-banner-section position-relative" aria-label="Featured Highlights">
      {/* Swiper Slider Container */}
      <div className="swiper hero-banner-swiper">
        <div className="swiper-wrapper">
          <div className="swiper-slide" data-slide-index="0">
            {/* Background Cover Image with Ken Burns Transition */}
            <img
              src="/assets/banner/hero-main-banner.jpg"
              alt="Indulge in Wellness.Reconnect with the Calm Within."
              className="banner-bg-img"
              loading="eager"
              onError={(e) => { const img = e.currentTarget; if (!img.dataset.retried) { img.dataset.retried='1'; img.src = (img.src.indexOf('.jpeg') !== -1) ? img.src.replace('.jpeg', '.jpg') : img.src.replace('.jpg', '.jpeg'); } }}
            />
            {/* Cinematic Dark Vignette Overlay */}
            <div className="banner-overlay" aria-hidden="true"></div>
            {/* Slide Text Content */}
            <div className="banner-content">
              <h1 className="banner-title mb-3">
                Indulge in{" "}
                <em>Wellness.</em>
                <br />
                Reconnect with the{" "}
                <em>Calm Within.</em>
              </h1>
              <p className="banner-description">
                Heal and find balance through gentle one-to-one guidance that helps you reconnect with yourself and navigate life with greater ease and grace.
              </p>
              <div className="banner-actions">
                {/* Primary CTA Button */}
                <a
                  href="#services"
                  className="Btn-Container Btn-Banner-Primary"
                  title="Explore Our Services"
                >
                  <span className="text">Explore Our Services</span>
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
                {/* Secondary Ghost CTA Button: opens the site-wide enquiry modal */}
                <a
                  href="#enquiryModal"
                  className="Btn-Container Btn-Banner-Ghost"
                  title="Enquire Now"
                  role="button"
                  data-bs-toggle="modal"
                  data-bs-target="#enquiryModal"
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
          </div>
          <div className="swiper-slide" data-slide-index="1">
            {/* Background Cover Image with Ken Burns Transition */}
            <img
              src="/assets/banner/hero-main-banner-2.jpg"
              alt="Awaken Your Potential,Embrace Mindful Growth"
              className="banner-bg-img"
              loading="lazy"
              onError={(e) => { const img = e.currentTarget; if (!img.dataset.retried) { img.dataset.retried='1'; img.src = (img.src.indexOf('.jpeg') !== -1) ? img.src.replace('.jpeg', '.jpg') : img.src.replace('.jpg', '.jpeg'); } }}
            />
            {/* Cinematic Dark Vignette Overlay */}
            <div className="banner-overlay" aria-hidden="true"></div>
            {/* Slide Text Content */}
            <div className="banner-content">
              <h1 className="banner-title mb-3">
                Awaken Your{" "}
                <em>Potential,</em>
                <br />
                Embrace Mindful{" "}
                <em>Growth</em>
              </h1>
              <p className="banner-description">
                Join empowering wellness master classes, guided group meditation and certified healing courses designed to nurture deep peace and radiant vitality.
              </p>
              <div className="banner-actions">
                {/* Primary CTA Button */}
                <Link to="/workshop" className="Btn-Container Btn-Banner-Primary" title="Join Workshop">
                  <span className="text">Join Workshop</span>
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
                {" "}
                {/* Secondary Ghost CTA Button */}
                <a
                  href="https://wa.me/919000606792?text=Hi%2C%20I%20would%20like%20to%20connect%20with%20SS%20Healing%20Rays."
                  className="Btn-Container Btn-Banner-Ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat with us on WhatsApp"
                >
                  <span className="text">Connect with us</span>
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
        {/* Glassmorphism Navigation Controls */}
        <div className="swiper-button-prev" aria-label="Previous Slide"></div>
        <div className="swiper-button-next" aria-label="Next Slide"></div>
      </div>
    </section>
  );
}
