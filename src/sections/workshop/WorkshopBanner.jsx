// Converted from workshop/workshopbanner.php
import { Link } from 'react-router-dom';

export default function WorkshopBanner() {
  return (
    <section
      className="gallery-banner-section workshop-banner-section position-relative"
      id="workshopBanner"
      aria-label="Experiential Holistic Workshops Banner"
      style={{ backgroundImage: "url('/assets/banner/our-service-banner.jpg')" }}
    >
      {/* Black Linear Gradient Overlay from Bottom to Top */}
      <div className="gallery-banner-overlay workshop-banner-overlay" aria-hidden="true"></div>
      <div className="container position-relative gallery-banner-content-wrap workshop-banner-content-wrap">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-11 col-xl-10">
            {/* Breadcrumb Navigation */}
            <nav className="gallery-breadcrumb workshop-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Workshops</li>
              </ol>
            </nav>
            {/* Hero Title: Strict 2 Lines without Line Breaking */}
            <h1 className="gallery-banner-title workshop-banner-title mb-3">
              <span className="banner-title-line">Sacred Healing Circles,</span>
              {" "}
              <span className="banner-title-line">
                Experiential Holistic{" "}
                <em>Workshops</em>
              </span>
            </h1>
            {/* Subtitle Description */}
            <p className="gallery-banner-subtitle workshop-banner-subtitle mx-auto mb-0">
              Join our sacred community circles, immersive breathwork journeys, energy resets, and guided meditation workshops crafted to awaken self-love, align your chakras, and manifest abundance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
