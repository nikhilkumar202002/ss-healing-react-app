// Converted from home/gallery.php
import { Link } from 'react-router-dom';

export default function HomeGallery() {
  return (
    <section
      className="gallery-section position-relative"
      id="gallery"
      aria-label="Photo Gallery of Sacred Healing Moments"
    >
      {/* 1. Section Header (Centered with internal spacing) */}
      <div className="gallery-header text-center mx-auto">
        <h2 className="gallery-heading">
          Moments of Connection, Learning &amp;{" "}
          <span className="title-highlight">Celebration</span>
        </h2>
        <p className="gallery-description">A glimpse into our community, shared experiences and milestones.</p>
      </div>
      {/* 2. Dual Continuous Sliders (Full-Bleed, Opposite Directions, Smooth & Slow) */}
      <div className="gallery-sliders-wrapper">
        {/* Slider Row 1: Drifts to Left (Opposite of Row 2) */}
        <div className="gallery-slider-row" data-direction="left">
          <div className="gallery-track gallery-track-left">
            {/* Set A */}
            <div className="gallery-track-group">
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Celebration 2.jpg"
                  alt="Sacred Healing Circle Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Copy of Kanha 4.jpg"
                  alt="Spiritual Energy Awakening"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3736 (1).PNG"
                  alt="Reiki Energy Healing Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3863.PNG"
                  alt="Whispers of Stillness Retreat"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Online yoga session international yoga day.PNG"
                  alt="Mindful Breathing Practice"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Screenshot_20260621_151422_Gallery.jpg"
                  alt="Angel Guidance Meditation"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.24.38 PM.jpeg"
                  alt="Sacred Community Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.06 PM.jpeg"
                  alt="Luminous Soul Alignment Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.07 PM.jpeg"
                  alt="Heart-Centered Energy Flow"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.43.59 PM (5).jpeg"
                  alt="Spiritual Healing Breakthrough"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Yoga session to students at college.jpg"
                  alt="Sacred Healing Circle Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 4.jpg"
                  alt="Spiritual Energy Awakening"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 8.jpg"
                  alt="Reiki Energy Healing Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 10.jpg"
                  alt="Whispers of Stillness Retreat"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Set B (Duplicated for 100% seamless infinite drift) */}
            <div className="gallery-track-group" aria-hidden="true">
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Celebration 2.jpg"
                  alt="Sacred Healing Circle Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Copy of Kanha 4.jpg"
                  alt="Spiritual Energy Awakening"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3736 (1).PNG"
                  alt="Reiki Energy Healing Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3863.PNG"
                  alt="Whispers of Stillness Retreat"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Online yoga session international yoga day.PNG"
                  alt="Mindful Breathing Practice"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Screenshot_20260621_151422_Gallery.jpg"
                  alt="Angel Guidance Meditation"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.24.38 PM.jpeg"
                  alt="Sacred Community Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.06 PM.jpeg"
                  alt="Luminous Soul Alignment Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.07 PM.jpeg"
                  alt="Heart-Centered Energy Flow"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.43.59 PM (5).jpeg"
                  alt="Spiritual Healing Breakthrough"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Yoga session to students at college.jpg"
                  alt="Sacred Healing Circle Gathering"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 4.jpg"
                  alt="Spiritual Energy Awakening"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 8.jpg"
                  alt="Reiki Energy Healing Session"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 10.jpg"
                  alt="Whispers of Stillness Retreat"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Slider Row 2: Drifts to Right (Opposite of Row 1) */}
        <div className="gallery-slider-row" data-direction="right">
          <div className="gallery-track gallery-track-right">
            {/* Set A */}
            <div className="gallery-track-group">
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Celebrations-1.jpg"
                  alt="Guided Meditation Experience"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3715.PNG"
                  alt="Chakra Harmonization Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3767.PNG"
                  alt="Peaceful Contemplation and Balance"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Meditation Class in a Sunlit Hall.png"
                  alt="Sacred Energy Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Screenshot_20260621_151408_Gallery.jpg"
                  alt="Deep Crystal Vibration Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.24.37 PM.jpeg"
                  alt="Tibetan Singing Bowl Sound Bath"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.26.41 PM.jpeg"
                  alt="Inner Peace and Renewal"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.07 PM (2).jpeg"
                  alt="Holistic Wellness Circle"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.35 PM.jpeg"
                  alt={"Divine Presence & Stillness"}
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.43.59 PM.jpeg"
                  alt="Radiant Living Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration - 6.jpg"
                  alt="Guided Meditation Experience"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 7.jpg"
                  alt="Chakra Harmonization Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 9.jpg"
                  alt="Peaceful Contemplation and Balance"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebrations 8.jpg"
                  alt="Sacred Energy Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Set B (Duplicated for 100% seamless infinite drift) */}
            <div className="gallery-track-group" aria-hidden="true">
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Celebrations-1.jpg"
                  alt="Guided Meditation Experience"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3715.PNG"
                  alt="Chakra Harmonization Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/IMG_3767.PNG"
                  alt="Peaceful Contemplation and Balance"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Meditation Class in a Sunlit Hall.png"
                  alt="Sacred Energy Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/Screenshot_20260621_151408_Gallery.jpg"
                  alt="Deep Crystal Vibration Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.24.37 PM.jpeg"
                  alt="Tibetan Singing Bowl Sound Bath"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.26.41 PM.jpeg"
                  alt="Inner Peace and Renewal"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.07 PM (2).jpeg"
                  alt="Holistic Wellness Circle"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.40.35 PM.jpeg"
                  alt={"Divine Presence & Stillness"}
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/WhatsApp Image 2026-11-11 at 11.43.59 PM.jpeg"
                  alt="Radiant Living Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration - 6.jpg"
                  alt="Guided Meditation Experience"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 7.jpg"
                  alt="Chakra Harmonization Sanctuary"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebration 9.jpg"
                  alt="Peaceful Contemplation and Balance"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
              <div className="gallery-slide-card">
                <img
                  src="/assets/images/selected-gallery/celebrations 8.jpg"
                  alt="Sacred Energy Connection"
                  className="gallery-slide-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 3. Bottom Action with Main Button */}
      <div className="gallery-action text-center">
        <Link
          to="/customersstories"
          className="Btn-Container Btn-Gallery-Main"
          style={{ "--btn-bg": "#ffffff", "--btn-icon-bg": "#54205f", "--btn-text-color": "#111133", "--btn-icon-color": "#ffffff" }}
        >
          <span className="text">Explore Customer Stories</span>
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
        </Link>
      </div>
    </section>
  );
}
