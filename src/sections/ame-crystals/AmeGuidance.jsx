// Converted from products/ameguidance.php
export default function AmeGuidance() {
  return (
    <section
      className="ame-guidance-section position-relative"
      id="ameGuidance"
      aria-label="Lifelong Crystal Guidance and Care"
    >
      <div className="container ame-guidance-container">
        <div className="row align-items-lg-stretch align-items-center g-4 g-lg-5 ame-guidance-row">
          {/* Right Column: Content */}
          <div className="col-12 col-lg-6 ame-guidance-col-content d-flex flex-column justify-content-center">
            <div className="ame-guidance-content">
              {/* Headline: Marcellus with Playfair Highlight */}
              <h2 className="ame-guidance-heading mb-3 mb-lg-4">
                Your Crystal Journey Comes with{" "}
                <span className="title-highlight">Lifelong Guidance.</span>
              </h2>
              {/* Story Description Paragraphs */}
              <div className="ame-guidance-description">
                <p className="mb-3">
                  A crystal purchase should come with an understanding of how to care for it. We provide simple guidance on suitable cleansing, use and maintenance, so you don't need to be a crystal expert to look after your stones.
                </p>
                <p className="mb-3">
                  Our lifelong support includes care and usage guidance. For customers in Hyderabad, where the crystal can be brought to us in person, we may also help with practical upkeep such as re-tying a bracelet or adding replacement beads where appropriate and available. These in-person repair services are subject to feasibility and are not a shipping-based service for customers outside Hyderabad.
                </p>
                {/* Closing Signature Principle Callout */}
                <div className="ame-guidance-quote mt-3 pt-2">
                  <p className="guidance-quote-text mb-0">
                    You don't just take home a crystal. You take home the knowledge and ongoing guidance to care for it.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Left Column: Gallery Crystal Image Card (Height matches right content) */}
          <div className="col-12 col-lg-6 ame-guidance-col-media d-flex flex-column justify-content-center">
            <div className="ame-guidance-media-wrapper w-100 h-100 d-flex flex-column">
              <div className="ame-guidance-image-card position-relative overflow-hidden flex-grow-1">
                <img
                  src="/assets/images/lifelong-guidance.jpg"
                  alt={"Lifelong Crystal Care & Guidance - Âme Crystals"}
                  className="ame-guidance-image"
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
