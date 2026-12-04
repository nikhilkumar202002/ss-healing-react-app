import { Link } from 'react-router-dom';

export default function TrainingBanner() {
  return (
    <section
      className="gallery-banner-section training-banner-section position-relative"
      id="trainingBanner"
      aria-label="Certified Holistic Training Banner"
      style={{ backgroundImage: "url('/assets/banner/our-service-banner.jpg')" }}
    >
      <div className="gallery-banner-overlay training-banner-overlay" aria-hidden="true"></div>
      <div className="container position-relative gallery-banner-content-wrap training-banner-content-wrap">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-11 col-xl-10">
            <nav className="gallery-breadcrumb training-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb justify-content-center mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Certified Training</li>
              </ol>
            </nav>
            <h1 className="gallery-banner-title training-banner-title mb-3">
              <span className="banner-title-line">Empower Your Sacred Calling,</span>
              {" "}
              <span className="banner-title-line">
                Certified Holistic{" "}
                <em>Training</em>
              </span>
            </h1>
            <p className="gallery-banner-subtitle training-banner-subtitle mx-auto mb-0">
              Empower your healing gifts through certified training in Reiki, Crystal Therapy, Angel Healing, and transformative wellness courses guided by experienced master mentors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
