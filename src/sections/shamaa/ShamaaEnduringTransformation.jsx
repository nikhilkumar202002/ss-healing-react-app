// Converted from inline markup in shamaa.php
export default function ShamaaEnduringTransformation() {
  return (
    <section
      className="shamaa-transformation-section position-relative"
      id="enduringTransformation"
      aria-label="Enduring Transformation – Four Pillars"
    >
      {/* Anchor for direct deep linking */}
      <div id="transformationPillars" className="position-absolute" style={{ top: "-95px" }}></div>
      {/* Section Header (Centered) */}
      <div className="shamaa-transformation-header text-center max-w-850 mx-auto mb-5">
        <p className="wellness-pretitle mb-2">FOUR PILLARS OF PRACTICE</p>
        <h2 className="shamaa-transformation-heading mb-2">
          Enduring{" "}
          <em>Transformation</em>
        </h2>
        <p className="shamaa-transformation-subheading mb-3">
          Building Confidence, Comfort and Consistency—One Practice at a Time.
        </p>
        <p className="shamaa-transformation-desc mx-auto mb-0">
          With guided, consistent practice, SHAMAA helps build confidence, awareness and a deeper connection with body, breath and mind.
        </p>
      </div>
      {/* 4 Cards Grid (Full width across 50px section padding, no container) */}
      <div className="shamaa-transformation-grid">
        <article className="shamaa-transformation-card">
          <div className="shamaa-pillar-vector-wrap">
            <img
              src="/assets/product/shamaa/pillar-cards/physical-awareness.png"
              alt="Physical Awareness Vector"
              className="shamaa-pillar-vector-img"
              loading="lazy"
            />
          </div>
          <h3 className="shamaa-transformation-card-title">Physical Awareness</h3>
          <p className="shamaa-transformation-card-desc">
            Explore movement, mobility and strength within an appropriate range.
          </p>
        </article>
        <article className="shamaa-transformation-card">
          <div className="shamaa-pillar-vector-wrap">
            <img
              src="/assets/product/shamaa/pillar-cards/breath-awareness.png"
              alt="Breath Awareness Vector"
              className="shamaa-pillar-vector-img"
              loading="lazy"
            />
          </div>
          <h3 className="shamaa-transformation-card-title">Breath Awareness</h3>
          <p className="shamaa-transformation-card-desc">
            Develop a mindful relationship with breathing through suitable guided practices.
          </p>
        </article>
        <article className="shamaa-transformation-card">
          <div className="shamaa-pillar-vector-wrap">
            <img
              src="/assets/product/shamaa/pillar-cards/emotional-mental-well-being.png"
              alt={"Emotional & Mental Well-being Vector"}
              className="shamaa-pillar-vector-img"
              loading="lazy"
            />
          </div>
          <h3 className="shamaa-transformation-card-title">Emotional &amp; Mental Well-being</h3>
          <p className="shamaa-transformation-card-desc">Make space for relaxation and self-awareness.</p>
        </article>
        <article className="shamaa-transformation-card">
          <div className="shamaa-pillar-vector-wrap">
            <img
              src="/assets/product/shamaa/pillar-cards/confidence-through-consitency.png"
              alt="Confidence Through Consistency Vector"
              className="shamaa-pillar-vector-img"
              loading="lazy"
            />
          </div>
          <h3 className="shamaa-transformation-card-title">Confidence Through Consistency</h3>
          <p className="shamaa-transformation-card-desc">
            Build confidence through achievable steps, without comparison or pressure.
          </p>
        </article>
      </div>
      {/* Bottom Action Button (Centered below the cards) */}
      <div className="shamaa-transformation-action text-center mt-5 pt-3 pt-lg-4">
        <a
          href="#wellnessOfferings"
          className="Btn-Container Btn-Shamaa-Approach Btn-Shamaa-Explore"
          title="Explore the Practices"
        >
          <span className="text">Explore the Practices</span>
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
    </section>
  );
}
