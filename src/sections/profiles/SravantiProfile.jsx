// Converted from inline markup in sravanti.php
import { Link } from 'react-router-dom';

export default function SravantiProfile() {
  return (
    <section
      className="profile-section position-relative"
      id="sravantiProfile"
      aria-label="Sravanti Personal Profile Details"
    >
      <div className="container">
        <div className="row g-4 g-xl-5 align-items-start">
          {/*
            ==============================================================
            1. LEFT COLUMN: Main Scrollable Content
            ==============================================================
          */}
          <div className="col-12 col-lg-7 col-xl-7 profile-content-scroll-col">
            {/* Breadcrumb Navigation */}
            <nav className="profile-breadcrumb mb-3" aria-label="Breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/aboutus">About Us</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">Sravanti</li>
              </ol>
            </nav>
            {/* Practitioner Eyebrow Badge & Title */}
            <div className="profile-pretitle-badge">
              <i className="bi bi-flower1" aria-hidden="true"></i>
              {" "}
              <span>Sravanti</span>
            </div>
            <span className="profile-title-tagline d-block">
              Energy Healing Practitioner • Inner Transformation Coach • Therapeutic Yoga Teacher
            </span>
            {/* Main Hero Headline */}
            <h1 className="profile-hero-title">
              Awaken Your Inner Balance Through{" "}
              <em>Energy</em>
              ,{" "}
              <em>Awareness</em>
              {" "}&amp; Yoga
            </h1>
            {/* Lead Paragraphs */}
            <div className="profile-lead-sub">
              <p className="mb-3">
                I help individuals, especially women, navigate their physical, emotional and mental challenges through an integrated approach combining energy healing, emotional well-being practices, meditation and therapeutic yoga.
              </p>
              <p className="mb-0">
                My approach is simple: understand the individual first, identify their needs and then create a personalised path towards greater awareness, balance and well-being.
              </p>
            </div>
            {/* Profile Primary Actions */}
            <div className="profile-hero-actions d-flex flex-wrap gap-3 mb-5">
              <a
                href="tel:+919966010981"
                className="Btn-Container Btn-Profile-Primary"
                title="Call +91 99660 10981"
              >
                <span className="text">Book Clarity Call</span>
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
              {" "}
              <a
                href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                className="Btn-Container Btn-Profile-Secondary"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat with Sravanti on WhatsApp"
              >
                <span className="text">Connect on WhatsApp</span>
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
              {" "}
              {/* Enquiry form limited to this practitioner's services */}
              <button
                type="button"
                className="Btn-Container Btn-Profile-Secondary"
                data-bs-toggle="modal"
                data-bs-target="#enquiryModal"
                data-founder="sravanti"
              >
                <span className="text">Connect With Me</span>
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
              </button>
            </div>
            {/*
              ==============================================================
              Section 1: My Journey – From Personal Healing to Guiding Others
              ==============================================================
            */}
            <div className="profile-story-block" id="my-journey">
              <h2 className="profile-section-heading">
                My Journey — From Personal Healing to{" "}
                <em>Guiding Others</em>
              </h2>
              <p className="profile-story-text">
                My inclination towards meditation and inner well-being began during childhood. I was naturally drawn towards meditation, self-awareness and exploring ways to connect with myself.
              </p>
              <p className="profile-story-text">
                My deeper journey into healing began nearly a decade ago when I started practising Reiki along with my friend Sreeparvathy. Initially, my intention was to work through my own physical, emotional and work-life balance challenges.
              </p>
              <p className="profile-story-text">
                As I continued my practice, I began noticing changes in the way I understood myself, approached difficult situations and responded to life's challenges. This personal experience inspired me to explore healing more deeply and learn different modalities.
              </p>
              <div className="profile-quote-callout">
                <p>
                  “Healing is not about becoming someone else. It is about understanding yourself more deeply, finding the support that feels right and creating space for growth—one step at a time.”
                </p>
              </div>
              <p className="profile-story-text">
                Over the years, I have continuously upgraded my knowledge and skills in energy healing, emotional wellness, meditation and other holistic practices. I also wanted to understand well-being through the physical body, which led me to pursue formal yoga education and therapeutic yoga training.
              </p>
              <p className="profile-story-text">
                Today, I bring these areas together to support individuals through a personalised mind-body-spirit approach.
              </p>
            </div>
            {/*
              ==============================================================
              Section 2: My Three Pillars of Well-being
              ==============================================================
            */}
            <div className="profile-pillars-section mb-5" id="healing-pillars">
              <div className="profile-pillars-header mb-4">
                <div className="profile-pillars-badge">
                  <i className="bi bi-stars"></i>
                  {" "}
                  <span>Holistic Framework</span>
                </div>
                <h2 className="profile-section-heading mb-0">
                  My Three Pillars of{" "}
                  <em>Well-being</em>
                </h2>
              </div>
              <div className="profile-pillars-grid">
                {/* Pillar 1: Energy Healing & Spiritual Awareness */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>1. Energy Healing &amp; Spiritual Awareness</h4>
                      <span className="profile-pillar-badge-num">Pillar I</span>
                    </div>
                    <p>
                      I work with energy-based practices that can offer a supportive space for relaxation, self-awareness and inner balance.
                    </p>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Usui Reiki &amp; Karuna Reiki
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Chakra Healing &amp; Balancing
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Crystal Healing &amp; Therapy
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Angel Therapy
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Ho'oponopono
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Inner Child Healing
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Energy Healing
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Alpha Meditation
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Akashic Reading
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Tarot Reading
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Angels, Guides &amp; Angel Numbers
                      </span>
                    </div>
                  </div>
                </div>
                {/* Pillar 2: Emotional Well-being & Inner Transformation */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>2. Emotional Well-being &amp; Inner Transformation</h4>
                      <span className="profile-pillar-badge-num">Pillar II</span>
                    </div>
                    <p>
                      I support individuals in exploring their concerns, understanding emotional patterns and developing greater self-awareness through individual guidance and supportive practices.
                    </p>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}EFT (Emotional Freedom Techniques)
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Emotional Awareness &amp; Self-Reflection
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Inner Child Healing
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Ho'oponopono
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Meditation &amp; Relaxation
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Personal Transformation Guidance
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}One-on-One Coaching &amp; Mentoring
                      </span>
                    </div>
                  </div>
                </div>
                {/* Pillar 3: Therapeutic Yoga & Physical Well-being */}
                <div className="profile-pillar-card">
                  <div className="profile-pillar-content">
                    <div className="profile-pillar-header-row">
                      <h4>3. Therapeutic Yoga &amp; Physical Well-being</h4>
                      <span className="profile-pillar-badge-num">Pillar III</span>
                    </div>
                    <p>
                      My yoga journey has helped me understand that yoga extends far beyond physical postures. It is an integrated practice involving the body, breath and mind. I lead therapeutic yoga sessions and adapt practices to individual needs and abilities.
                    </p>
                    <div className="profile-modality-tags">
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Therapeutic Yoga
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Face Yoga
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Asana &amp; Mindful Movement
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Pranayama &amp; Breathwork
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Mudras
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Relaxation Techniques
                      </span>
                      {" "}
                      <span className="modality-tag">
                        <i className="bi bi-check2"></i>
                        {" "}Guided Meditation
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*
              ==============================================================
              Section 3: My Approach – Understand First, Personalise Next
              ==============================================================
            */}
            <div className="profile-story-block" id="my-approach">
              <h2 className="profile-section-heading">
                My Approach —{" "}
                <em>Understand First</em>
                , Personalise Next
              </h2>
              <p className="profile-story-text">
                Every individual is different. I do not believe in recommending the same healing method or yoga practice to everyone. My process begins with a Clarity Call, where I listen to your concerns, understand your current situation and explore what you would like to work towards.
              </p>
              <p className="profile-story-text">
                Based on our conversation, I discuss suitable options. These may include energy healing, EFT, emotional well-being practices, therapeutic yoga, meditation or a combination of modalities. You can then decide what feels appropriate and comfortable for you.
              </p>
              {/* 4-Step Process Grid */}
              <div className="profile-approach-grid">
                <div className="approach-step-card">
                  <div className="approach-step-num">01</div>
                  <h4 className="approach-step-title">Listen &amp; Understand</h4>
                  <p className="approach-step-desc">
                    Understand your concerns, challenges and expectations in a compassionate, safe space.
                  </p>
                </div>
                <div className="approach-step-card">
                  <div className="approach-step-num">02</div>
                  <h4 className="approach-step-title">Identify &amp; Guide</h4>
                  <p className="approach-step-desc">
                    Explore the areas where you need support and discuss suitable practices tailored to you.
                  </p>
                </div>
                <div className="approach-step-card">
                  <div className="approach-step-num">03</div>
                  <h4 className="approach-step-title">Personalise</h4>
                  <p className="approach-step-desc">
                    Design an integrated approach based on your individual needs, comfort level and goals.
                  </p>
                </div>
                <div className="approach-step-card">
                  <div className="approach-step-num">04</div>
                  <h4 className="approach-step-title">Guide &amp; Support</h4>
                  <p className="approach-step-desc">
                    Provide one-on-one sessions, mentoring and ongoing guidance throughout your agreed programme.
                  </p>
                </div>
              </div>
            </div>
            {/*
              ==============================================================
              Section 4: CHETAN – Transformation Programme
              ==============================================================
            */}
            <div className="chetan-feature-box" id="chetan-programme">
              <div className="chetan-badge">
                <i className="bi bi-gem"></i>
                {" "}
                <span>Personalised Signature Journey</span>
              </div>
              <h3 className="chetan-title">
                CHETAN — An Integrated{" "}
                <em>Mind, Body &amp; Spirit</em>
                {" "}Programme
              </h3>
              <p className="chetan-desc">
                CHETAN is my personalised one-on-one coaching and mentoring programme for individuals seeking a structured and integrated approach to their well-being. Rather than focusing on a single modality, I bring together my experience in energy healing, EFT, emotional well-being, meditation and therapeutic yoga to create an individualised programme based on the client's goals and requirements.
              </p>
              <div className="chetan-areas-row">
                <div className="chetan-area-col">
                  <div className="chetan-area-tag">
                    <i className="bi bi-person-walking"></i>
                    {" "}
                    <span>Body</span>
                  </div>
                  <p className="chetan-area-text">
                    Therapeutic yoga, mindful movement, breathwork and restorative somatic relaxation.
                  </p>
                </div>
                <div className="chetan-area-col">
                  <div className="chetan-area-tag">
                    <i className="bi bi-heart-pulse"></i>
                    {" "}
                    <span>Mind</span>
                  </div>
                  <p className="chetan-area-text">
                    Emotional awareness, EFT meridian tapping, meditation and personal transformation practices.
                  </p>
                </div>
                <div className="chetan-area-col">
                  <div className="chetan-area-tag">
                    <i className="bi bi-stars"></i>
                    {" "}
                    <span>Spirit</span>
                  </div>
                  <p className="chetan-area-text">
                    Energy healing, Reiki, chakra practices and deep spiritual connection.
                  </p>
                </div>
              </div>
              <p className="chetan-footer-note">
                Each programme is customised according to the individual's needs, interests and comfort level. Through one-on-one mentoring, guided sessions and ongoing support, I help clients work towards their personal well-being goals.{" "}
                <strong>
                  CHETAN is not a one-size-fits-all programme; it is a guided journey designed around the individual.
                </strong>
              </p>
            </div>
            {/*
              ==============================================================
              Section 5: Qualifications & Training
              ==============================================================
            */}
            <div className="profile-story-block" id="qualifications">
              <h2 className="profile-section-heading">
                Qualifications &amp;{" "}
                <em>Certified Training</em>
              </h2>
              <div className="profile-qualifications-grid">
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <span className="qualification-badge-title">Usui Reiki Grandmastership</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-award"></i>
                  </div>
                  <span className="qualification-badge-title">Karuna Reiki Grandmastership</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <span className="qualification-badge-title">EFT Training – Beginner &amp; Practitioner Levels</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-patch-check"></i>
                  </div>
                  <span className="qualification-badge-title">Internationally Certified Yoga Teacher</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-patch-check"></i>
                  </div>
                  <span className="qualification-badge-title">Certified Therapeutic Yoga Teacher</span>
                </div>
                <div className="qualification-badge-card">
                  <div className="qualification-badge-icon">
                    <i className="bi bi-mortarboard"></i>
                  </div>
                  <span className="qualification-badge-title">Diploma in Yoga</span>
                </div>
              </div>
              <p className="profile-story-text text-muted fst-italic">
                “I believe learning is a continuous journey, and I continue to deepen my understanding through practice, training and working with individuals.”
              </p>
            </div>
            {/*
              ==============================================================
              Section 6: Languages, Location & Collaborative Work
              ==============================================================
            */}
            <div className="profile-meta-dual-grid">
              {/* Languages & Location */}
              <div className="profile-meta-info-card">
                <h4 className="profile-meta-card-title">
                  <i className="bi bi-geo-alt"></i>
                  {" "}
                  <span>Languages &amp; Location</span>
                </h4>
                <p className="profile-meta-card-desc">
                  I am based in{" "}
                  <strong>Hyderabad, India</strong>
                  . I am comfortable communicating in{" "}
                  <strong>Telugu</strong>
                  {" "}and{" "}
                  <strong>English</strong>
                  , and can communicate in{" "}
                  <strong>Hindi</strong>
                  {" "}to some extent.
                </p>
                <p className="profile-meta-card-desc mt-2">
                  I conduct healing sessions, EFT sessions, coaching and yoga classes in Telugu and English. Being able to guide people in their mother tongue helps them express their concerns and participate more comfortably.
                </p>
              </div>
              {/* Collaborative Work */}
              <div className="profile-meta-info-card">
                <h4 className="profile-meta-card-title">
                  <i className="bi bi-people"></i>
                  {" "}
                  <span>Collaborative Work</span>
                </h4>
                <p className="profile-meta-card-desc">
                  Along with{" "}
                  <strong>Sreeparvathy</strong>
                  , I have learned and developed experience in several healing modalities, and we conduct many healing activities collaboratively.
                </p>
                <p className="profile-meta-card-desc mt-2">
                  Our shared work also includes understanding clients' intentions and offering crystal product guidance through our crystal venture,{" "}
                  <strong>Âme Crystals</strong>
                  . I lead the yoga and therapeutic yoga sessions.
                </p>
              </div>
            </div>
            {/*
              ==============================================================
              Section 7: Your Journey Can Begin With a Conversation (Clarity Call CTA)
              ==============================================================
            */}
            <div className="profile-clarity-section mb-4" id="clarity-call">
              <h2 className="profile-section-heading">
                Your Journey Can Begin With a{" "}
                <em>Conversation</em>
              </h2>
              <p className="profile-clarity-desc">
                You do not need to know which healing modality you need before reaching out. Whether you are experiencing emotional stress, seeking better work-life balance, looking for physical well-being or wanting to reconnect with yourself, we can begin with a conversation.
              </p>
              <p className="profile-clarity-desc">
                Book a one-on-one{" "}
                <strong>Clarity Call</strong>
                {" "}with me. Share what you are experiencing, and together we can explore a personalised approach that aligns with your needs and goals.
              </p>
              <div className="profile-clarity-actions">
                <a
                  href="tel:+919966010981"
                  className="Btn-Container Btn-Profile-Primary"
                  title="Call +91 99660 10981"
                >
                  <span className="text">BOOK YOUR CLARITY CALL</span>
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
                {" "}
                <a
                  href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                  className="Btn-Container Btn-Profile-Secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat with Sravanti on WhatsApp"
                >
                  <span className="text">Connect on WhatsApp</span>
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
            {/* Compliance Disclaimer Note */}
            <div className="profile-disclaimer-box">
              <i className="bi bi-info-circle profile-disclaimer-icon" aria-hidden="true"></i>
              <p className="profile-disclaimer-text">
                <strong>Website Content Note:</strong>
                {" "}Healing and yoga practices are complementary well-being and personal-development services. They are not a substitute for diagnosis or treatment by qualified healthcare professionals. Exact qualification titles as printed on certificates are listed above.
              </p>
            </div>
            {/*
              ==============================================================
              Section 8: Testimonial Scrolling Marquee Track
              ==============================================================
            */}
            <div className="profile-testimonials-stream">
              <div className="profile-testimonials-header">
                <div>
                  <h3 className="profile-section-heading mb-0">
                    What Seekers{" "}
                    <em>Share</em>
                  </h3>
                </div>
              </div>
              {/* Continuous Scrolling Marquee Track */}
              <div className="profile-testimonials-track-wrapper">
                <div className="profile-testimonials-marquee">
                  {/* Testimonial 1 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti guided me through subconscious blockages that held my career and relationships back for years. The clarity, self-compassion, and confidence I gained are priceless.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Kavita Ramanathan</span>
                      {" "}
                      <span className="profile-testi-tag">Subconscious Reset</span>
                    </div>
                  </article>
                  {/* Testimonial 2 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Her therapeutic yoga sessions completely changed my relationship with my body. Chronic lower back tension melted away, and I finally learned to breathe with ease.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Rajeshwari Patel</span>
                      {" "}
                      <span className="profile-testi-tag">Therapeutic Yoga</span>
                    </div>
                  </article>
                  {/* Testimonial 3 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Working with Sravanti brought tremendous clarity when I was in a period of intense transition. Her coaching is intuitive, empowering, and deeply grounding.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Sunita Deshmukh</span>
                      {" "}
                      <span className="profile-testi-tag">Transformation</span>
                    </div>
                  </article>
                  {/* Testimonial 4 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Every session with Sravanti is like hitting a soulful reset button. Her chakra healing dissolved heavy emotional fatigue and brought back my joyful spark.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Archana Venkat</span>
                      {" "}
                      <span className="profile-testi-tag">Energy Alignment</span>
                    </div>
                  </article>
                  {/* Testimonial 5 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti creates an oasis of peace. Her blend of breathwork, meditation, and life coaching gave me real practical tools to stay centered under stress.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Sneha Kapoor</span>
                      {" "}
                      <span className="profile-testi-tag">Breath &amp; Mind</span>
                    </div>
                  </article>
                  {/* Testimonial 6 */}
                  <article className="profile-testi-card">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti holds space with profound warmth and wisdom. If you feel disconnected or out of balance, her guidance is an authentic blessing.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Preethi Sundaram</span>
                      {" "}
                      <span className="profile-testi-tag">Inner Sovereignty</span>
                    </div>
                  </article>
                  {/* DUPLICATE SET FOR SEAMLESS INFINITE LOOP */}
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti guided me through subconscious blockages that held my career and relationships back for years. The clarity, self-compassion, and confidence I gained are priceless.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Kavita Ramanathan</span>
                      {" "}
                      <span className="profile-testi-tag">Subconscious Reset</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Her therapeutic yoga sessions completely changed my relationship with my body. Chronic lower back tension melted away, and I finally learned to breathe with ease.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Rajeshwari Patel</span>
                      {" "}
                      <span className="profile-testi-tag">Therapeutic Yoga</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Working with Sravanti brought tremendous clarity when I was in a period of intense transition. Her coaching is intuitive, empowering, and deeply grounding.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Sunita Deshmukh</span>
                      {" "}
                      <span className="profile-testi-tag">Transformation</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Every session with Sravanti is like hitting a soulful reset button. Her chakra healing dissolved heavy emotional fatigue and brought back my joyful spark.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Archana Venkat</span>
                      {" "}
                      <span className="profile-testi-tag">Energy Alignment</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti creates an oasis of peace. Her blend of breathwork, meditation, and life coaching gave me real practical tools to stay centered under stress.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Sneha Kapoor</span>
                      {" "}
                      <span className="profile-testi-tag">Breath &amp; Mind</span>
                    </div>
                  </article>
                  <article className="profile-testi-card" aria-hidden="true">
                    <div className="profile-testi-stars">★★★★★</div>
                    <p className="profile-testi-quote">
                      “Sravanti holds space with profound warmth and wisdom. If you feel disconnected or out of balance, her guidance is an authentic blessing.”
                    </p>
                    <div className="profile-testi-footer">
                      <span className="profile-testi-name">Preethi Sundaram</span>
                      {" "}
                      <span className="profile-testi-tag">Inner Sovereignty</span>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
          {/*
            ==============================================================
            2. RIGHT COLUMN: Sticky / Static Portrait Image Card & Quick Connect
            ==============================================================
          */}
          <div className="col-12 col-lg-5 col-xl-5 profile-media-sticky-col">
            <div className="profile-sticky-media-wrap">
              {/* Portrait Card */}
              <div className="profile-portrait-card">
                <div className="profile-portrait-frame">
                  <img
                    src="/assets/images/profile/sravanti.jpg"
                    alt={"Sravanti – Energy Healing Practitioner, Inner Transformation Coach & Therapeutic Yoga Teacher"}
                    className="profile-portrait-img"
                  />
                </div>
              </div>
              {/* Sticky Quick Actions Card */}
              <div className="profile-sticky-actions-card">
                <h4 className="profile-sticky-contact-title mt-0">Sravanti</h4>
                <p className="profile-sticky-contact-desc mb-2">
                  Energy Healing Practitioner • Inner Transformation Coach • Therapeutic Yoga Teacher
                </p>
                {/* Profile Meta Details */}
                <ul className="profile-sticky-meta-list">
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-whatsapp"></i>
                    {" "}
                    <a
                      href="https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>+91 99660 10981</strong>
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-instagram"></i>
                    {" "}
                    <a
                      href="https://www.instagram.com/sravantiheals/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @sravantiheals
                    </a>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-globe"></i>
                    {" "}
                    <span>Online Sessions Worldwide</span>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-geo-alt"></i>
                    {" "}
                    <span>In-person in Hyderabad by arrangement</span>
                  </li>
                  <li className="profile-sticky-meta-item">
                    <i className="bi bi-translate"></i>
                    {" "}
                    <span>Telugu • English • Hindi</span>
                  </li>
                </ul>
                <div className="profile-sticky-btn-group profile-sticky-btn-row d-flex flex-row align-items-center gap-2 mt-3">
                  <a
                    href="tel:+919966010981"
                    className="Btn-Container Btn-Profile-Sticky-WA"
                    title="Call +91 99660 10981"
                  >
                    <span className="text">Book Clarity Call</span>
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
                  {" "}
                  <button
                    type="button"
                    className="Btn-Container Btn-Profile-Sticky-Enquire"
                    title="Enquire Online"
                    data-bs-toggle="modal"
                    data-bs-target="#enquiryModal"
                    data-founder="sravanti"
                  >
                    <span className="text">Enquire Online</span>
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
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
