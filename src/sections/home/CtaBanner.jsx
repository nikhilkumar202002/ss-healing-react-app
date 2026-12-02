// Converted from home/cta-banner.php
export default function CtaBanner() {
  return (
    <section
      className="cta-banner-section position-relative overflow-hidden"
      id="retreat-cta"
      aria-label="Join our Healing Circle"
    >
      {/* Ambient Single Background Image */}
      <div className="cta-banner-bg-wrapper" aria-hidden="true">
        <img
          src="/assets/banner/cta-banner.jpg"
          alt="Healing Circle Atmosphere"
          className="cta-banner-bg-img"
          loading="eager"
          onError={(e) => { const img = e.currentTarget; if (img.src.indexOf('cta-banner.jpeg') !== -1) { img.src='/assets/banner/banner-1.jpeg'; } else { img.src='/assets/banner/cta-banner.jpeg'; } }}
        />
      </div>
      {/* Soft Luminous Daylight Overlay (Matching UI Screenshot) */}
      <div className="cta-banner-overlay" aria-hidden="true"></div>
      {/* Centered Content */}
      <div className="container position-relative cta-banner-container">
        <div className="cta-banner-content text-center mx-auto">
          <h2 className="cta-banner-title">
            <span className="cta-title-line cta-title-main">Join our</span>
            {" "}
            <span className="cta-title-line cta-title-highlight">Healing Circle.</span>
          </h2>
          <div className="cta-banner-action">
            <a
              href="https://chat.whatsapp.com/CJpMxOezsRzAutnt2yxuAm"
              className="Btn-Container Btn-Cta-Retreat"
              style={{ "--btn-bg": "#ffffff", "--btn-icon-bg": "#54205f", "--btn-text-color": "#111133", "--btn-icon-color": "#ffffff" }}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join our Community"
            >
              <span className="text">Join our Community</span>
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
    </section>
  );
}
