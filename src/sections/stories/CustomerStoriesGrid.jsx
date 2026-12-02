// Converted from inline markup in customersstories.php
import { Link } from 'react-router-dom';

export default function CustomerStoriesGrid() {
  return (
    <section
      className="testimonials-section cs-stories-section position-relative"
      id="customerStoriesGrid"
      aria-label="Client Testimonials and Experiences"
    >
      <div className="container">
        {/* Section Header */}
        <div className="testimonials-header text-center mx-auto">
          <p className="testimonials-pretitle">VOICES OF TRANSFORMATION</p>
          <h2 className="testimonials-heading">
            <span className="d-block">Words of Healing,</span>
            {" "}
            <span className="d-block">
              Felt from the{" "}
              <span className="title-highlight">Heart</span>
            </span>
          </h2>
          <p className="stories-section-lead">
            Real reflections from our clients — 33 written journeys and 93 heartfelt messages.
          </p>
        </div>
        {/* ================= 1. WRITTEN STORIES (4-line clamp) ================= */}
        <div className="cs-block" id="writtenStories">
          <div className="cs-block-head">
            <p className="cs-block-pretitle">
              <i className="bi bi-card-text"></i>
              {" "}Written Stories
            </p>
            <h3 className="cs-block-title">
              Journeys of{" "}
              <em>Healing</em>
            </h3>
          </div>
          <nav className="stories-filter-nav" aria-label="Filter written stories by modality">
            <button type="button" className="stories-filter-btn active" data-filter="all">
              All Stories{" "}
              <span className="stories-filter-count">33</span>
            </button>
            {" "}
            <button type="button" className="stories-filter-btn" data-filter="crystals">
              <i className="bi bi-gem"></i>
              {" "}Âme Crystals{" "}
              <span className="stories-filter-count">11</span>
            </button>
            {" "}
            <button type="button" className="stories-filter-btn" data-filter="reiki">
              <i className="bi bi-stars"></i>
              {" "}Reiki{" "}
              <span className="stories-filter-count">6</span>
            </button>
            {" "}
            <button type="button" className="stories-filter-btn" data-filter="yoga">
              <i className="bi bi-person-arms-up"></i>
              {" "}SHAMAA Yoga{" "}
              <span className="stories-filter-count">6</span>
            </button>
            {" "}
            <button type="button" className="stories-filter-btn" data-filter="eft">
              <i className="bi bi-heart-pulse"></i>
              {" "}EFT{" "}
              <span className="stories-filter-count">5</span>
            </button>
            {" "}
            <button type="button" className="stories-filter-btn" data-filter="programmes">
              <i className="bi bi-sun"></i>
              {" "}Holistic Programmes{" "}
              <span className="stories-filter-count">5</span>
            </button>
          </nav>
          <div className="cs-written-grid">
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Lapis Lazuli
                </span>
              </div>
              <h4 className="cs-written-title">Lapis Lazuli – Focus &amp; Creative Flow</h4>
              <p className="cs-written-quote">
                “Lapis Lazuli works beautifully for me when I am choreographing my dances. When I get stuck with steps or movements, wearing the bracelet helps me settle into the process. Give it a little time, and things begin to flow—not just easily, but amazingly too.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Radhika P.</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Smoky Quartz
                </span>
              </div>
              <h4 className="cs-written-title">Smoky Quartz – A Calmer Approach to Work</h4>
              <p className="cs-written-quote">
                “I gifted Smoky Quartz to a friend who was going through workplace challenges. He has experienced a positive shift and is now able to manage work more peacefully. Thank you, Parvathy and Sravanti, for suggesting this crystal.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Shri</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Pyrite
                </span>
              </div>
              <h4 className="cs-written-title">Pyrite – A Financial Turning Point</h4>
              <p className="cs-written-quote">
                “I had been using Pyrite in my daily practice, grids and healing, but had never felt drawn to the bracelet. When I faced a financial requirement and was considering breaking a fixed deposit, I was guided to try it. After wearing the bracelet for about five days, I received the news that my chit had been picked and the money would be credited. I felt deeply grateful for this unexpected blessing.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Swati</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Pyrite
                </span>
              </div>
              <h4 className="cs-written-title">Pyrite – Support During Financial Challenges</h4>
              <p className="cs-written-quote">
                “After attending an abundance course with Parvathy and Sravanti, I began keeping Pyrite under my pillow during financially challenging times and wearing a Pyrite ring. I have found that situations seem to resolve faster. Thank you!”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Sreelekshmy</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Pink Rhodonite
                </span>
              </div>
              <h4 className="cs-written-title">Pink Rhodonite – Emotional Resilience</h4>
              <p className="cs-written-quote">
                “I started wearing Pink Rhodonite with the intention of letting go of the past and not allowing difficult experiences to drain my happiness. I now find myself responding more practically than emotionally, facing the truth with a smile and returning to balance more quickly when old emotions resurface. I am also learning not to judge myself or others.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Divya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Tiger's Eye
                </span>
              </div>
              <h4 className="cs-written-title">Tiger’s Eye – Confidence &amp; Career Progress</h4>
              <p className="cs-written-quote">
                “During a difficult career phase, I was struggling with low self-esteem and a lack of clarity. After reaching out to Parvathy for crystal suggestions, I felt the crystals supported my confidence, alongside my self-healing practice. I continued applying for jobs and eventually found a role that felt tailor-made for me. I am grateful to Parvathy, the crystals and Reiki energy for supporting me through that journey.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Aparna Akella</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Custom Crystal Suggestion
                </span>
              </div>
              <h4 className="cs-written-title">Reiki &amp; Crystal Support – A Personal Well-being Journey</h4>
              <p className="cs-written-quote">
                “I was experiencing irregular periods associated with PCOD and had been relying on medication. I am happy to share that, after receiving Reiki sessions from Sreeparvathy Ma’am, I noticed a change in my personal experience and my periods became regular. A crystal was also suggested as part of my journey. I am grateful for the guidance and support.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Aishwarya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Reiki Level 1 &amp; 2 – A Journey of Self-Healing</h4>
              <p className="cs-written-quote">
                “My Reiki journey with Sreeparvathy has been a blessing. Reiki Level 1 brought a gentle but powerful shift in self-awareness and inner peace. As I progressed to Level 2, I experienced greater emotional balance, clarity and a deeper spiritual connection. Her patience, wisdom and support created a welcoming space for learning. Reiki has become more than a technique for me—it is a way of life rooted in love, gratitude and connection.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Anita Gopal</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Learning Reiki – A Transformative Experience</h4>
              <p className="cs-written-quote">
                “I approached Reiki as a researcher and a logical thinker, unsure what a teacher could offer beyond what I had already seen online. Parvathy proved my doubts wrong. Her sessions were engaging, and she listened with care. Once I trusted the process and practised the symbols, I began noticing meaningful changes. Some of my manifestations have come to fruition, while others are still unfolding. I feel grateful to have found the right teacher.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Seema Kushwaha</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Reiki Level 1 – Consistency Over Perfection</h4>
              <p className="cs-written-quote">
                “As a working mother, finding a long, dedicated time for daily Reiki practice over 21 days was difficult. I chose consistency and flexibility, connecting with Reiki even for a few minutes whenever I could. I practised all 22 points for longer on weekends and adapted on busier days. The experience felt transformative, bringing deep emotional cleansing, mental clarity and a sense of direction. Parvathy Ma’am was available with guidance and support throughout.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Sharad</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Citrine
                </span>
              </div>
              <h4 className="cs-written-title">Reiki &amp; Citrine – A Year of Greater Peace</h4>
              <p className="cs-written-quote">
                “When I joined Reiki in May 2022, I was navigating several mental, emotional and physical challenges. I was also dealing with persistent acne and had tried different medical treatments. Citrine was suggested as part of my crystal support. Through Reiki, I began focusing on inner well-being and my root chakra. I felt more at peace and, in my personal experience, noticed a sustained change in my skin over the following year. I am grateful to Parvathy Aunty and Reiki for bringing more peace into my life.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Garima Goel</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="programmes">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-sun"></i>
                  {" "}Holistic Programme
                </span>
              </div>
              <h4 className="cs-written-title">21-Day Reikithon – Calm, Clarity &amp; Inner Connection</h4>
              <p className="cs-written-quote">
                “The 21-Day Reikithon was an enriching and grounding experience. Through daily self-healing, I felt a deeper sense of calm, clarity and inner connection, and became more aware of my emotions and energy. I am sincerely grateful to Sreeparvathy and Sravanti for creating such a powerful space. It is an experience I will always carry with me.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Shalini Varshne</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="programmes">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-sun"></i>
                  {" "}Holistic Programme
                </span>
              </div>
              <h4 className="cs-written-title">Energy Routine – Feeling More Energised</h4>
              <p className="cs-written-quote">
                “Thank you, Parvathy and Sravanti, for the wonderful class. I joined after some time and did not complete all 21 days, but whenever I do the exercises, I feel very energised. I have now included the routine alongside my daily exercises.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Sreelekshmy</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="programmes">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-sun"></i>
                  {" "}Holistic Programme
                </span>
              </div>
              <h4 className="cs-written-title">Energy Routine – Making Space for Self-Care</h4>
              <p className="cs-written-quote">
                “Thank you, Parvathy and Sravanti, for bringing us together for this wonderful session. Initially, I found it difficult to make time for the energy exercises, but things have changed and I now enjoy doing them.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Merry</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="eft">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-heart-pulse"></i>
                  {" "}EFT &amp; Clarity
                </span>
              </div>
              <h4 className="cs-written-title">EFT – A Lighter, Clearer Feeling</h4>
              <p className="cs-written-quote">
                “My EFT session with Parvathy was an eye-opening experience. She created a calm, supportive space that helped me connect with emotions I had not realised I was carrying. The process was simple yet powerful, and I felt lighter, clearer and more grounded by the end. I would recommend EFT to anyone seeking emotional clarity, stress reduction or greater inner balance.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Dhanalakshmi Sudheer</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="eft">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-heart-pulse"></i>
                  {" "}EFT &amp; Clarity
                </span>
              </div>
              <h4 className="cs-written-title">EFT – Support for a Long-Pending Concern</h4>
              <p className="cs-written-quote">
                “My mother had an EFT session with Parvathy and felt much happier and relieved afterwards. She also gained a way forward with an issue that had been pending for a long time. The session was helpful for her, and I would recommend Parvathy’s EFT sessions to anyone seeking support.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Ankit</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="programmes">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-sun"></i>
                  {" "}Holistic Programme
                </span>
              </div>
              <h4 className="cs-written-title">Full Moon Meditation – A Positive Outcome</h4>
              <p className="cs-written-quote">
                “During the full moon meditation, I focused on a wish and an approval I was hoping to receive from my boss. The next morning, before I could even reach the office, my boss called to say the approval had been granted. I was delighted that everything worked out smoothly and felt deeply grateful for the divine energies and Sreeparvathy.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Pooja</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Therapeutic Yoga &amp; Breath Awareness</h4>
              <p className="cs-written-quote">
                “I had been experiencing difficulty with my breathing for many years. At times, I felt as though there was a block in my throat, and my breathing would make a noticeable sound. When I started personalized therapeutic yoga sessions with Sravanti, we began with gentle practices and focused on improving my breath awareness. Gradually, I noticed a beautiful change. My breathing feels much more natural now, and the sound that used to accompany it has reduced significantly. The mudra and breathwork sessions have also helped me feel calmer and manage my stress better. I have learned simple practices that I can continue on my own, and I feel more confident and aware of my well-being.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Sreeja</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Child-Friendly Breathwork &amp; Confidence</h4>
              <p className="cs-written-quote">
                “I started personalized sessions because I wanted support with my breathing. The gentle, child-friendly breathwork practices helped me become more aware of my breathing and feel more confident when I experienced difficulty. I have gradually become more comfortable with physical activities and am now participating actively in sports. The sessions have given me simple techniques that I can practise regularly. We continue to follow medical advice for my asthma, and these practices have been a helpful part of my overall wellness routine.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Aarohi</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Overcoming Hesitation &amp; Stress Relief</h4>
              <p className="cs-written-quote">
                “I was struggling with stress and anxiety, and I was also very hesitant about doing yoga. I was afraid to get onto the yoga mat and start practising postures. Sravanti understood this and did not rush me. We began with simple breathwork and mudras, which felt comfortable and manageable. With a few months of regular practice, my confidence slowly grew. I eventually overcame my hesitation and started practising yoga. Today, I can do Surya Namaskara with much more confidence. It feels wonderful to look back and see how far I have come. I am grateful for the patient guidance and encouragement throughout my journey.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Meera</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Post-Delivery Recovery &amp; Body Awareness</h4>
              <p className="cs-written-quote">
                “After my delivery, I was finding it difficult to manage my stress and weight changes. I wanted to take care of myself but needed a gradual approach that would fit into my routine. I joined therapeutic yoga sessions with Sravanti, and over four months I began noticing positive changes in my body and overall well-being. I lost around five kilograms and, more importantly, became more aware of my body and better able to manage my stress. The sessions were supportive and progressive, and I never felt pressured. I feel stronger, more positive and motivated to continue practising.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Ananya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Gradual Lifestyle &amp; Fitness Routine</h4>
              <p className="cs-written-quote">
                “I wanted to work towards a healthier lifestyle and improve my fitness, but I was unsure how to begin and stay consistent. The personalized yoga sessions helped me start gradually, at a pace that felt right for me. I learned to pay attention to my body, breathing and comfort instead of pushing myself. The guided practices and relaxation techniques have helped me build a more regular routine and become more mindful of my well-being. I appreciate the encouragement and individual attention I receive in every session.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Soujanya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="yoga">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-person-arms-up"></i>
                  {" "}Therapeutic Yoga
                </span>
              </div>
              <h4 className="cs-written-title">Migraine Relief &amp; Balanced Routine</h4>
              <p className="cs-written-quote">
                “I joined the sessions because I was dealing with stress and anxiety, along with recurring migraine headaches. The combination of breathwork, mudras, gentle yoga, meditation and relaxation practices introduced me to simple ways of slowing down and taking care of myself. I have become more aware of my stress and how it affects me, and I now have practices that I can use as part of my daily routine. I value the calm and supportive guidance during the sessions. The experience has encouraged me to make time for my well-being and maintain a more balanced routine.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Rahul</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Lapis Lazuli
                </span>
              </div>
              <h4 className="cs-written-title">Lapis Lazuli – Throat Expression &amp; Teaching Confidence</h4>
              <p className="cs-written-quote">
                “As someone working in the teaching profession, I had been finding it difficult to express myself comfortably because of the throat-related challenges I was experiencing. I was introduced to lapis lazuli and began wearing the bracelet and mala as suggested. Over time, I felt more encouraged and confident about expressing myself. I have noticed a positive change in the way I communicate, and my teaching experience feels smoother and more comfortable now. Wearing the mala has also become a meaningful part of my personal routine. I am happy with the confidence and ease I have been experiencing.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Rohika</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Amethyst &amp; Smoky Quartz
                </span>
              </div>
              <h4 className="cs-written-title">Amethyst and Smoky Quartz – Workplace Stress Relief</h4>
              <p className="cs-written-quote">
                “Work had become a major source of stress for me. I was feeling anxious and uncomfortable because of certain situations with colleagues, and it was difficult to leave those feelings behind at the end of the day. After I started using amethyst and smoky quartz, I found the crystal practice comforting and grounding. I have become better at focusing on my own work, maintaining healthy emotional distance from difficult situations and not carrying workplace negativity with me. I feel more peaceful and my stress levels have reduced. This experience has encouraged me to make more space for my own well-being.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Nithya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sreeparvathy &amp; Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="crystals">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-gem"></i>
                  {" "}Crystal Spa Healing Crystals
                </span>
              </div>
              <h4 className="cs-written-title">Crystal Spa – Deep Relaxation &amp; Renewal</h4>
              <p className="cs-written-quote">
                “I attended a one-hour Crystal Spa session at SS Healing Rays, and it was a deeply relaxing experience. The session included energy-based relaxation practices supported by crystals. I felt so comfortable and at ease that I slept through most of the session. When it was over, I felt refreshed, lighter and regenerated. It was wonderful to take that time completely for myself and experience such deep rest. I came away feeling peaceful and renewed.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Bhanu Priyanka</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by SS Healing Rays
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="eft">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-heart-pulse"></i>
                  {" "}EFT &amp; Clarity
                </span>
              </div>
              <h4 className="cs-written-title">EFT &amp; Counselling – Emotional Rebuilding &amp; New Chapter</h4>
              <p className="cs-written-quote">
                “The period after my marriage was one of the most difficult phases of my life. After going through a painful experience and being left to rebuild my life on my own, I struggled deeply with my emotions and my mental well-being. I felt lost and found it difficult to accept what had happened. Over the course of a year, Sravanti supported me through Reiki, EFT and regular counselling sessions. The process was gradual, and each session helped me understand my emotions, work through painful memories and slowly make peace with my past. With time, I began accepting my life and looking ahead with hope. Today, I have begun a new chapter, am happily married and feel more settled and positive about my future. I am grateful for the patience and consistent support I received throughout this journey.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Priya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="eft">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-heart-pulse"></i>
                  {" "}EFT &amp; Clarity
                </span>
              </div>
              <h4 className="cs-written-title">Grief Processing &amp; Healthy Acceptance</h4>
              <p className="cs-written-quote">
                “Losing someone I was deeply attached to left me overwhelmed by grief. I found it very difficult to accept the loss and move forward with everyday life. Through regular counselling and EFT sessions with Sravanti, I gradually found a space where I could acknowledge and express what I was feeling. The sessions helped me process the emotions I had been holding inside and understand that acceptance does not mean forgetting the person. Slowly, I began to feel more at peace with the loss and more able to take small steps forward. I still carry the memories close to my heart, but I feel I have found a healthier way to live with them.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Kavya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="eft">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-heart-pulse"></i>
                  {" "}EFT &amp; Clarity
                </span>
              </div>
              <h4 className="cs-written-title">Overcoming Interview Fear &amp; Career Success</h4>
              <p className="cs-written-quote">
                “Although I was confident and capable in my job, I had a strong fear of facing interviews. I realised that some of this fear was connected to difficult experiences from my childhood that I had never really spoken about. When an important interview opportunity came up, I decided to try an EFT session with Sravanti. Even after one session, I felt better prepared to face the situation. I was able to present myself with much more confidence and give my best performance in the interview. The outcome was wonderful: I received a very good salary hike, and I feel proud that I did not allow my fear to hold me back. The session helped me approach an important moment with greater confidence.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Anjali</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Reiki Attunement – Restoring Calm &amp; Digestion</h4>
              <p className="cs-written-quote">
                “In my early sixties, I was hesitant about trying Reiki, but I had been struggling with abdominal discomfort and difficulty eating for some time, following treatment for another health condition. I had lost weight and was feeling low on energy. After hearing about Reiki, I decided to give the sessions a try. The sessions and Reiki attunement experience gave me a sense of calm and encouraged me to pay attention to my well-being. Gradually, I began feeling more comfortable with food and was able to resume eating better. I have also been working towards regaining my strength and weight, and I feel more positive about continuing my work and daily activities. I am glad I overcame my hesitation and explored Reiki as a complementary wellness practice.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Revathi</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Relationship Harmony &amp; Emotional Grounding</h4>
              <p className="cs-written-quote">
                “I had been going through challenges in my personal relationship and often felt alone in dealing with them. I had known Sravanti from an earlier phase of my life, and reconnecting with her gave me the confidence to begin learning Reiki. As I started practising regularly, I noticed changes in the way I responded to situations and communicated in my relationship. I felt more grounded and better able to express my needs. Over time, I also noticed a positive shift in the way my husband and I shared responsibilities and approached our relationship. Things have become more comfortable between us, and I feel happier and more hopeful. Learning Reiki has encouraged me to take an active role in my own personal growth.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Deepa</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="programmes">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-sun"></i>
                  {" "}Holistic Programme
                </span>
              </div>
              <h4 className="cs-written-title">Tarot Guidance – Clarity, Fresh Perspective &amp; Next Steps</h4>
              <p className="cs-written-quote">
                “I was at a point in my life when I felt stuck and was unsure about which direction to take. I booked a tarot reading with Sravanti because I wanted some clarity and a fresh perspective. The detailed reading gave me time to reflect on the situation I was facing and consider aspects I had not fully recognised before. It helped me organise my thoughts, look at my choices from a different perspective and identify a direction that felt more meaningful to me. I came away feeling clearer and more confident about the next steps I wanted to take. The reading was a useful experience for reflection and self-understanding.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Maya</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
            <article className="cs-written-card" data-group="reiki">
              <div className="cs-written-top">
                <div className="masonry-stars" aria-label="5 out of 5 stars">
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                  {" "}
                  <i className="bi bi-star-fill"></i>
                </div>
                <span className="masonry-badge">
                  <i className="bi bi-stars"></i>
                  {" "}Reiki Practice
                </span>
              </div>
              <h4 className="cs-written-title">Reiki Level 1 &amp; 2 – Daily Discipline &amp; Manifestation</h4>
              <p className="cs-written-quote">
                “After completing Reiki Level 1 and Level 2 with Sravanti, I committed myself to the 21-day Reiki practice. Practising consistently brought a beautiful change in the way I approached my thoughts, intentions and everyday life. One of my long-standing goals was to own a house, and during this period I was able to move forward and manifest that goal in a way that felt surprisingly smooth. My family and friends were delighted, and I felt deeply grateful for the journey. The biggest change for me was the confidence and discipline I developed through daily practice. I am now looking ahead to my next goal of planning for a second home, while continuing my Reiki practice.”
              </p>
              <button type="button" className="cs-read-more" aria-expanded="false" hidden>Read more</button>
              <div className="cs-written-footer">
                <span className="cs-written-author">Madhavi</span>
                {" "}
                <span className="masonry-meta-item">
                  <i className="bi bi-stars"></i>
                  {" "}Guided by Sravanti
                </span>
              </div>
            </article>
          </div>
        </div>
        {/* ================= 2. CLIENT MESSAGES (Slider) ================= */}
        <div className="cs-block" id="messageStories">
          <div className="cs-block-head cs-block-head--split">
            <div>
              <p className="cs-block-pretitle">
                <i className="bi bi-whatsapp"></i>
                {" "}Client Messages
              </p>
              <h3 className="cs-block-title">
                Notes of{" "}
                <em>Gratitude</em>
              </h3>
            </div>
            <div className="cs-slider-nav">
              <button type="button" className="cs-slider-btn cs-shots-prev" aria-label="Previous message">
                <i className="bi bi-arrow-left"></i>
              </button>
              {" "}
              <button type="button" className="cs-slider-btn cs-shots-next" aria-label="Next message">
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
          <div className="swiper cs-shots-swiper" id="csShotsSwiper">
            <div className="swiper-wrapper">
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0020.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0020.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0045(1).jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0045(1).jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0046.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0046.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0047.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0047.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0049.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0049.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0050.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0050.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0051.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0051.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0052.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0052.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0053.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0053.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0054.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0054.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0056.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0056.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0057.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0057.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0058.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0058.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0059.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0059.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0060(1).jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0060(1).jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0061.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0061.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0062.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0062.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/IMG-20260726-WA0064.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/IMG-20260726-WA0064.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240305_192525_Instagram.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240305_192525_Instagram.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240730_125320_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240730_125320_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111828_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111828_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111839_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111839_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111854_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111854_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111902_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111902_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111907_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111907_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111914_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111914_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111926_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111926_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20240802_111932_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20240802_111932_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241005_194421_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241005_194421_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241017_112129_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241017_112129_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241017_114055_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241017_114055_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241116_201444_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241116_201444_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241203_082913_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241203_082913_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20241217_231411_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20241217_231411_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250208_061624_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250208_061624_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250208_061850_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250208_061850_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250208_061937_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250208_061937_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250208_062150_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250208_062150_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250208_062307_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250208_062307_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250209_083712_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250209_083712_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250214_211950_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250214_211950_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250225_140116_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250225_140116_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250306_115344_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250306_115344_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250311_165126_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250311_165126_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250322_122718_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250322_122718_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250427_220243_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250427_220243_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250504_082024_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250504_082024_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250512_190504_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250512_190504_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250512_190539_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250512_190539_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250512_190558_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250512_190558_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250512_190610_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250512_190610_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250624_194251_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250624_194251_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250625_223410_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250625_223410_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20250812_082423_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20250812_082423_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251129_102311_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251129_102311_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251130_181455_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251130_181455_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251209_232545_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251209_232545_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251212_132802_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251212_132802_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251212_224722_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251212_224722_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251212_224731_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251212_224731_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20251213_093150_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20251213_093150_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260112_233723_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260112_233723_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260112_233733_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260112_233733_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260122_095431_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260122_095431_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260122_100242_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260122_100242_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260123_205345_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260123_205345_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260123_205412_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260123_205412_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260123_205434_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260123_205434_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260123_205620_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260123_205620_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260621_154003_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260621_154003_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260624_202558_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260624_202558_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260705_070418_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260705_070418_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260710_100731_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260710_100731_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260710_100738_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260710_100738_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260725_000349_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260725_000349_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260725_000410_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260725_000410_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260726_155921_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260726_155921_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260726_155934_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260726_155934_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260726_160738_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260726_160738_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260726_160940_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260726_160940_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260726_161014_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260726_161014_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260805_203507_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260805_203507_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260929_170422_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260929_170422_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20260929_170432_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20260929_170432_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261004_083149_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261004_083149_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261004_083211_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261004_083211_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261010_155615_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261010_155615_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261010_155622_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261010_155622_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261010_155629_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261010_155629_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261010_155638_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261010_155638_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261012_203330_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261012_203330_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261012_203341_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261012_203341_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
              <div className="swiper-slide cs-shot-slide">
                <button
                  type="button"
                  className="cs-shot-card masonry-screenshot-click"
                  data-full-src="/assets/testimonials/Screenshot_20261012_203355_WhatsApp.jpg"
                  aria-label="View full message"
                >
                  <img
                    src="/assets/testimonials/Screenshot_20261012_203355_WhatsApp.jpg"
                    alt="Client feedback message"
                    className="cs-shot-img"
                    loading="lazy"
                  />
                  {" "}
                  <span className="masonry-zoom-pill">
                    <i className="bi bi-arrows-fullscreen"></i>
                    {" "}Tap to Zoom
                  </span>
                </button>
              </div>
            </div>
            <div className="swiper-pagination cs-shots-pagination"></div>
          </div>
        </div>
        {/* Bottom Call to Action Card */}
        <div className="stories-bottom-cta">
          <h3 className="stories-bottom-cta-heading">
            Ready to Write Your Own{" "}
            <em>Healing Story</em>
            ?
          </h3>
          <p className="stories-bottom-cta-desc">
            Whether you are seeking relief from stress, releasing emotional burdens, or realigning your inner energy, our compassionate guides are here to walk with you.
          </p>
          <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap">
            <Link to="/contact" className="Btn-Container Btn-Profile-Primary">
              <span className="text">Book a Healing Session</span>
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
        </div>
      </div>
    </section>
  );
}
