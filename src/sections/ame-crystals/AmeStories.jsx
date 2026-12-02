// Converted from products/amestories.php
export default function AmeStories() {
  return (
    <>
      <section
        className="ame-stories-section position-relative"
        id="ameStories"
        aria-label="When the Right Crystal Finds Its Soulmate"
      >
        <div className="container ame-stories-container">
          {/*
            ==================================================================
            ROW 1: Left Side Image | Right Side Heading & Description
            ==================================================================
          */}
          <div className="row align-items-lg-stretch align-items-center g-4 g-lg-5 mb-5 ame-stories-intro-row">
            {/* Left Side: Image Media Card (Height matches right content) */}
            <div className="col-12 col-lg-5 ame-stories-intro-media d-flex flex-column justify-content-center">
              <div className="ame-stories-image-card position-relative overflow-hidden w-100 h-100 flex-grow-1">
                <img
                  src="/assets/images/gallery/WhatsApp Image 2026-10-17 at 1.22.40 PM.jpeg"
                  alt="When the Right Crystal Finds Its Soulmate"
                  className="ame-stories-intro-img"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Right Side: Heading & Description */}
            <div className="col-12 col-lg-7 ame-stories-intro-content d-flex flex-column justify-content-center">
              <div className="ame-stories-intro-body">
                <div className="intro-headline-wrap mb-3">
                  {/* Headline */}
                  <h2 className="ame-stories-heading mb-0">
                    When the Right Crystal{" "}
                    <span className="title-highlight">Finds Its Soulmate</span>
                  </h2>
                </div>
                {/* Description */}
                <div className="ame-stories-intro-text">
                  <p className="mb-3">
                    We believe a crystal finds its soulmate when intention meets authentic guidance. Every story represents a real personal connection—from initial consultation and careful selection, to intention customisation and ongoing care.
                  </p>
                  <p className="mb-0 text-muted">
                    Shared with permission, these concise experiences reflect the everyday comfort, grounding, and symbolic support our crystals bring to personal journeys, without guaranteed outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/*
            ==================================================================
            ROW 2: Testimonial 4 Columns First Preview Infinite Slider
            ==================================================================
          */}
          <div className="ame-stories-slider-row position-relative">
            <div className="swiper ame-testimonials-swiper" id="ameTestimonialsSwiper">
              <div className="swiper-wrapper">
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "I went in looking for something completely different, but during our consultation, this Amethyst cluster kept drawing my attention. It has become my everyday anchor for morning meditation and calm."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        Selected during an in-person aura and pendulum consultation in Hyderabad to support a peaceful daily grounding ritual.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">A</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Ananya</strong>
                          {" "}
                          <small className="author-location text-muted">Hyderabad</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "The customised bracelet was thoughtfully arranged around my career transition. Knowing each stone was selected and cleansed specifically for my intention made it feel deeply personal."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        A bespoke combination of Citrine, Tiger's Eye, and Clear Quartz, crafted to accompany his daily professional journey.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">R</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Rahul M.</strong>
                          {" "}
                          <small className="author-location text-muted">Hyderabad</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "When my bracelet cord became loose after months of continuous wear, they restrung and re-energised it for me at the sanctuary. That ongoing care is what makes Âme truly special."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        In-person maintenance and cord re-tying provided at our Hyderabad center as part of our lifelong support commitment.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">S</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Sunita K.</strong>
                          {" "}
                          <small className="author-location text-muted">Hyderabad</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "The consultation helped me understand which stones brought emotional gentleness. Wearing the mala during stressful workdays gives me a subtle, calming touchpoint."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        Recommended after an online guidance session focused on emotional harmony and mindful pauses during busy schedules.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">M</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Meera N.</strong>
                          {" "}
                          <small className="author-location text-muted">Bengaluru</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "Having the crystal grid set up in my study after its 21-day energising process created such a focused, serene atmosphere for my new venture."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        Customised intention grid arranged with Pyrite, Green Aventurine, and Quartz for a home office workspace.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">K</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Karthik S.</strong>
                          {" "}
                          <small className="author-location text-muted">Hyderabad</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide ame-story-slide">
                  <div className="ame-testimonial-card h-100 d-flex flex-column justify-content-between">
                    {/* Card Top: Quote Icon */}
                    <div className="card-header-meta mb-3">
                      <span className="story-quote-icon" aria-hidden="true">
                        <i className="bi bi-quote"></i>
                      </span>
                    </div>
                    {/* Card Middle: Quote Text & Context */}
                    <div className="card-quote-body flex-grow-1 mb-4">
                      <blockquote className="story-quote-text mb-2">
                        "Simple, clear instructions on cleansing and space placement made all the difference. I didn't need to be an expert to care for them properly."
                      </blockquote>
                      <p className="story-context-text mb-0">
                        Guided selection for front entrance grounding and crystal maintenance instructions shared post-purchase.
                      </p>
                    </div>
                    {/* Card Footer: Author Name & Location */}
                    <div className="card-author-footer pt-3 border-top d-flex align-items-center">
                      <div className="author-info d-flex align-items-center gap-2">
                        <span className="author-avatar-circle">D</span>
                        <div className="author-text-details">
                          <strong className="author-name d-block">Deepa V.</strong>
                          {" "}
                          <small className="author-location text-muted">Chennai</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Swiper Initializer for Automatic Testimonial Slider */}
    </>
  );
}
