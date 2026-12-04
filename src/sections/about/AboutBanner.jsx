export default function AboutBanner() {
  return (
    <section
      className="static-hero-banner position-relative"
      id="aboutBanner"
      aria-label="About Us Highlights"
      style={{ backgroundImage: "url('/assets/banner/about-main-banner.jpg')" }}
    >
      <div className="banner-overlay" aria-hidden="true"></div>
      <div className="banner-content">
        <h1 className="banner-title mb-3">
          A Space for Growth,
          <br />
          Healing &amp;{" "}
          <em>Transformation</em>
        </h1>
        <p className="banner-description">
          Rooted in our own journey, SS Healing Rays brings together learning, healing and personalised support to help people move forward with greater self-awareness and confidence.
        </p>
        <div className="banner-actions">
          <a href="/aboutus#ourJourney" className="Btn-Container Btn-Banner-Primary">
            <span className="text">Discover Our Story</span>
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
    </section>
  );
}
