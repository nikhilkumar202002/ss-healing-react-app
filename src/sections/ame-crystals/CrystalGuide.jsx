// Converted from products/CrystalGuide.php
export default function CrystalGuide() {
  return (
    <section
      className="crystal-guide-section position-relative bg-white"
      id="crystalGuide"
      aria-label="Crystal Guide"
    >
      <div className="container crystal-guide-container">
        {/* Section Header (Centered) */}
        <div className="row justify-content-center mb-4 mb-lg-5 crystal-guide-header-row">
          <div className="col-12 col-lg-8 text-center">
            <h2 className="crystal-guide-heading mb-0">Crystal Guide</h2>
          </div>
        </div>
        {/* 2 Columns Image Grid */}
        <div className="row g-4 g-lg-5 justify-content-center crystal-guide-grid">
          {/* Column 1: Guide Image 1 */}
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <div className="crystal-guide-card w-100 position-relative overflow-hidden">
              <img
                src="/assets/images/crystal-guide-1.jpeg"
                alt="Crystal Guide Part 1"
                className="crystal-guide-img img-fluid"
                loading="lazy"
                onError={(e) => { const img = e.currentTarget; if (!img.dataset.retried) { img.dataset.retried='1'; img.src = (img.src.indexOf('.jpeg') !== -1) ? img.src.replace('.jpeg', '.jpg') : img.src.replace('.jpg', '.jpeg'); } else { img.src='/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.42 PM (1).jpeg'; } }}
              />
            </div>
          </div>
          {/* Column 2: Guide Image 2 */}
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <div className="crystal-guide-card w-100 position-relative overflow-hidden">
              <img
                src="/assets/images/crystal-guide-2.jpeg"
                alt="Crystal Guide Part 2"
                className="crystal-guide-img img-fluid"
                loading="lazy"
                onError={(e) => { const img = e.currentTarget; if (!img.dataset.retried) { img.dataset.retried='1'; img.src = (img.src.indexOf('.jpeg') !== -1) ? img.src.replace('.jpeg', '.jpg') : img.src.replace('.jpg', '.jpeg'); } else { img.src='/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.43 PM.jpeg'; } }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
