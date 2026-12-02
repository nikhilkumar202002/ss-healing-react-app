// Converted from inline markup in shamaa.php
export default function ShamaaWellnessAbout() {
  return (
    <section
      className="wellness-about-section position-relative"
      id="wellnessAbout"
      aria-label="About SHAMAA Philosophy"
    >
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5 position-relative">
          <div className="col-12 col-lg-6 shamaa-about-media-col">
            <div className="wellness-media-frame shamaa-sticky-frame">
              <img
                src="/assets/product/shamaa/holistic-transformation.jpeg"
                alt="SHAMAA participants practising yoga at their own comfort – seated on a mat, on a chair and lying down"
                className="wellness-media-img"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-12 col-lg-6 shamaa-about-content-col">
            <p className="wellness-pretitle">Holistic Transformation Program</p>
            <h2 className="wellness-heading mb-2">
              Movement as Medicine,{" "}
              <br />
              <em>Breath as Harmony</em>
            </h2>
            <p className="shamaa-philosophy-subheading mb-4">
              <em>Sthiram Sukham Asanam – Steady, Comfortable and Personal.</em>
            </p>
            <p className="wellness-text">
              At{" "}
              <strong>SHAMAA</strong>
              , yoga begins with individual comfort and ability, not perfect postures. Practice is gently adapted, whether seated, lying down, using a chair or on a yoga mat.
            </p>
            <p className="wellness-text">
              With mindful breathing, relaxation, mudras and suitable healing practices, each participant progresses at their own pace.
            </p>
            <div className="shamaa-principles-block my-4">
              <h3 className="shamaa-principles-title">Our Three Principles</h3>
              <div className="shamaa-principle-item d-flex align-items-start gap-3 mb-3">
                <span className="shamaa-principle-badge" aria-hidden="true">
                  <i className="bi bi-check2"></i>
                </span>
                <div className="shamaa-principle-text">
                  <strong>Begin Where You Are</strong>
                  {" "}– Start with your comfort and ability.
                </div>
              </div>
              <div className="shamaa-principle-item d-flex align-items-start gap-3 mb-3">
                <span className="shamaa-principle-badge" aria-hidden="true">
                  <i className="bi bi-check2"></i>
                </span>
                <div className="shamaa-principle-text">
                  <strong>Progress Without Pressure</strong>
                  {" "}– Explore supported and suitable movements.
                </div>
              </div>
              <div className="shamaa-principle-item d-flex align-items-start gap-3 mb-0">
                <span className="shamaa-principle-badge" aria-hidden="true">
                  <i className="bi bi-check2"></i>
                </span>
                <div className="shamaa-principle-text">
                  <strong>Consistency Over Perfection</strong>
                  {" "}– Value regular practice over perfect postures.
                </div>
              </div>
            </div>
            <div className="shamaa-philosophy-action pt-2">
              <a
                href="#wellnessOfferings"
                className="Btn-Container Btn-Shamaa-Approach"
                title="Discover the SHAMAA Approach"
              >
                <span className="text">Discover the SHAMAA Approach</span>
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
