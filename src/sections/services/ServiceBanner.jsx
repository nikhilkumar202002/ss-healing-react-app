// Converted from service/servicebanner.php
import { Link } from 'react-router-dom';

export default function ServiceBanner() {
  return (
    <section
      className="service-banner-section position-relative"
      id="serviceBanner"
      aria-label="Sacred Healing Services Banner"
      style={{ backgroundImage: "url('/assets/banner/our-service-banner.jpg')" }}
    >
      {/* Black Linear Gradient Overlay from Bottom to Top */}
      <div className="service-banner-overlay" aria-hidden="true"></div>
      <div className="container position-relative service-banner-content-wrap">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-11 col-xl-10">
            {/* Breadcrumb Navigation */}
            <nav className="service-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Healing Services</li>
              </ol>
            </nav>
            {/* Hero Title: Strict 2 Lines without Line Breaking */}
            <h1 className="service-banner-title mb-3">
              <span className="banner-title-line">Sacred Modalities for</span>
              {" "}
              <span className="banner-title-line">
                Deep Healing &amp;{" "}
                <em>Transformation</em>
              </span>
            </h1>
            {/* Subtitle Description */}
            <p className="service-banner-subtitle mx-auto mb-0">
              Immerse yourself in integrative energy therapies, certified training courses, and transformative personal healing sessions tailored to restore your body, mind, and spirit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
