// Converted from about-us/aboutvisionmission.php
export default function AboutVisionMission() {
  return (
    <section
      className="vision-mission-section position-relative"
      id="ourVisionMission"
      aria-label="Our Vision and Mission - SS Healing Rays"
    >
      <div className="container vm-container">
        <div className="row align-items-center vm-row">
          {/* Left Side: Content Column */}
          <div className="col-12 col-lg-6 col-vm-content">
            <div className="vm-content-wrap">
              {/* Unified Eyebrow Badge */}
              <div className="vm-badge mb-3">
                <span className="badge-icon" aria-hidden="true">
                  <i className="bi bi-compass"></i>
                </span>
                {" "}
                <span className="badge-text">Vision &amp; Greater Purpose</span>
              </div>
              {/* Main Heading (2-Line Balanced Layout) */}
              <h2 className="vm-heading">
                Many Paths. One Community.
                <br />
                <span className="title-highlight">A Greater Purpose.</span>
              </h2>
              {/* Descriptive Paragraphs */}
              <div className="vm-desc-wrap">
                <p className="vm-desc">
                  At SS Healing Rays, we believe growth should leave room for curiosity and individual choice. We encourage our community to explore different modalities, learn from diverse teachers and discover the path that feels right for them.
                </p>
                <p className="vm-desc">
                  We want to share the knowledge and experience we have gathered, making the learning journey more supported—not by limiting people to one approach, but by helping them build confidence and their own strengths.
                </p>
                <p className="vm-desc">
                  For those who wish to take their learning further, there may be opportunities to develop as practitioners or collaborate with SS Healing Rays. Our larger purpose is to bring diverse expertise together to help people heal, grow and transform.
                </p>
              </div>
            </div>
          </div>
          {/* Right Side: Image Column */}
          <div className="col-12 col-lg-6 col-vm-media">
            <div className="vm-image-wrapper">
              <div className="vm-image-card">
                <img
                  src="/assets/images/about/vision.jpg"
                  alt={"Many Paths. One Community. A Greater Purpose. - SS Healing Rays Vision & Mission"}
                  className="vm-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
