// Converted from products/productbanner.php
export default function AmeSignatureCrystals() {
  return (
    <section
      className="signature-crystal-section position-relative"
      id="signatureCrystals"
      aria-label="The Signature Crystal Collection"
    >
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5 signature-crystal-row">
          {/* Left Column: Content & Actions */}
          <div className="col-12 col-lg-6 signature-crystal-col-content">
            <div className="signature-crystal-content">
              {/* Headline (Balanced Layout with Playfair Italic Highlight) */}
              <h2 className="signature-crystal-heading">
                <span className="heading-line heading-single-line">Crystal with a purpose.</span>
              </h2>
              {/* Story Description Paragraphs */}
              <div className="signature-crystal-description">
                <p>
                  We don't see crystals merely as beautiful stones or accessories. We see them as meaningful companions in one's personal journey. Depending on what you are navigating, a crystal can serve as a reminder, a motivator, a source of comfort or a symbol of protection and encouragement.
                </p>
                <p className="crystal-consultation-quote">
                  “
                  <strong className="crystal-highlight-free">Free 15 minutes crystal consultation</strong>
                  {" "}with every purchase from{" "}
                  <strong className="crystal-highlight-brand">Âme Crystals</strong>
                  .”
                </p>
              </div>
            </div>
          </div>
          {/* Right Column: Gallery Crystal Image Card */}
          <div className="col-12 col-lg-6 signature-crystal-col-media d-flex justify-content-center justify-content-lg-end">
            <div className="signature-crystal-media-wrapper w-100">
              <div className="signature-crystal-image-card">
                <img
                  src="/assets/images/purpose.jpg"
                  alt="A Crystal with a Purpose - Âme Crystals"
                  className="signature-crystal-image"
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
