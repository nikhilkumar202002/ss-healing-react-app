// Converted from course/coursebanner.php
import { Link } from 'react-router-dom';

export default function CourseBanner() {
  return (
    <section
      className="gallery-banner-section course-banner-section position-relative"
      id="courseBanner"
      aria-label="Holistic Courses on Wellness Banner"
      style={{ backgroundImage: "url('/assets/banner/our-service-banner.jpg')" }}
    >
      {/* Black Linear Gradient Overlay from Bottom to Top */}
      <div className="gallery-banner-overlay course-banner-overlay" aria-hidden="true"></div>
      <div className="container position-relative gallery-banner-content-wrap course-banner-content-wrap">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-11 col-xl-10">
            {/* Breadcrumb Navigation */}
            <nav className="gallery-breadcrumb course-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Courses on Wellness</li>
              </ol>
            </nav>
            {/* Hero Title: Strict 2 Lines without Line Breaking */}
            <h1 className="gallery-banner-title course-banner-title mb-3">
              <span className="banner-title-line">Sacred Knowledge for Life,</span>
              {" "}
              <span className="banner-title-line">
                Holistic Courses on{" "}
                <em>Wellness</em>
              </span>
            </h1>
            {/* Subtitle Description */}
            <p className="gallery-banner-subtitle course-banner-subtitle mx-auto mb-0">
              Discover structured sacred knowledge and holistic wellness courses designed to deepen spiritual awareness, awaken inner consciousness, and cultivate enduring harmony.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
