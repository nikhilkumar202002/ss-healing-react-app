// Converted from course/coursecards.php
export default function CourseCards() {
  return (
    <section
      className="training-programs-section position-relative"
      id="wellnessCourses"
      aria-label="Sacred Courses on Wellness"
    >
      <div className="container">
        {/* Section Header */}
        <div className="training-section-header text-center">
          <h2 className="training-section-title">
            Courses on{" "}
            <em>Wellness</em>
          </h2>
          <p className="training-section-subtitle">
            Personalised mentoring and transformational wellness programmes curated by experienced wellness coaches and practitioners to guide your physical, emotional and mental well-being.
          </p>
        </div>
        {/* Alternating Rows Grid (Exact Same Structure as Training Page) */}
        <div className="training-programs-list">
          <article className="row align-items-stretch training-program-row " id="course-spandan">
            {/* Image Column */}
            <div className="col-12 col-lg-6 mb-4 mb-lg-0 d-flex flex-column">
              <div className="training-image-card">
                <div className="training-image-wrap">
                  <img
                    src="/assets/Course/spadan.jpeg"
                    alt="SPANDAN – A Personal Transformation and Conscious Living Journey with Sreeparvathy"
                    className="training-program-img"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            {/* Content Column */}
            <div className="col-12 col-lg-6 d-flex flex-column justify-content-center">
              <div className="training-content-card">
                {/* Title */}
                <h3 className="training-card-title">
                  SPANDAN – A Personal Transformation &amp; Conscious Living Journey
                </h3>
                <p className="course-card-tagline">Awareness | Healing | Transformation | Action</p>
                {/* Description */}
                <div className="training-card-desc">
                  <p>
                    SPANDAN, inspired by the essence of movement and vibration, is a guided personal transformation journey designed to help individuals identify limiting beliefs, emotional blocks and inner patterns that hold them back. Through self-awareness, holistic healing and purposeful action, the programme supports individuals in unlocking their personal potential, shifting from limitations to possibilities and moving towards a more empowered, abundant and intentional life.
                  </p>
                  <p>
                    It is a journey from being shaped by circumstances to becoming the conscious creator of your own life.
                  </p>
                </div>
                {/* Callouts (Guide credentials, Specialised Pathway) */}
                <div className="course-specialised-pathway">
                  <span className="course-specialised-pathway-title">Guided by Sreeparvathy</span>
                  <p className="course-specialised-pathway-text">
                    Corporate Trainer | Wellness Coach | Trauma Healing Coach | Reiki Grandmaster | EFT Practitioner | Energy Healer
                  </p>
                </div>
                <div className="course-specialised-pathway">
                  <span className="course-specialised-pathway-title">Specialised Pathway: Healpreneur Coaching</span>
                  <p className="course-specialised-pathway-text">
                    An opportunity for aspiring wellness practitioners to build practitioner confidence, develop client-handling skills and learn to structure healing sessions while exploring independent practice and income opportunities.
                  </p>
                </div>
                {/* Key Highlights / Feature List */}
                <div className="course-card-closing">
                  <h4 className="course-card-closing-title">Begin Your SPANDAN Journey</h4>
                  <p className="course-card-closing-text">
                    Available through guided group programmes and personalised coaching.
                    <br />
                    {" "}To know more about upcoming batches and enrolment, contact us.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="training-card-action">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Training-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"SPANDAN – A Personal Transformation & Conscious Living Journey"}
                    data-service-category="III. Courses on Wellness"
                  >
                    <span className="text">Enquire for Programme</span>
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
          </article>
          <article
            className="row align-items-stretch training-program-row flex-lg-row-reverse"
            id="course-chetan"
          >
            {/* Image Column */}
            <div className="col-12 col-lg-6 mb-4 mb-lg-0 d-flex flex-column">
              <div className="training-image-card">
                <div className="training-image-wrap">
                  <img
                    src="/assets/Course/chetan.jpeg"
                    alt="CHETAN – A Holistic Healing and Transformation Journey with Sravanti"
                    className="training-program-img"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            {/* Content Column */}
            <div className="col-12 col-lg-6 d-flex flex-column justify-content-center">
              <div className="training-content-card">
                {/* Title */}
                <h3 className="training-card-title">CHETAN – A Holistic Healing &amp; Transformation Journey</h3>
                <p className="course-card-tagline">Awareness | Healing | Transformation</p>
                {/* Description */}
                <div className="training-card-desc">
                  <p>
                    CHETAN brings together holistic healing practices, yogic practices and energy healing techniques in an integrated approach to release emotional and energetic blockages, restore balance and nurture overall well-being. Through guided practices and personalised wellness approaches, the programme supports greater self-awareness, inner harmony, positive life changes and the ability to embrace a happier, healthier and more abundant life.
                  </p>
                </div>
                {/* Callouts (Guide credentials, Specialised Pathway) */}
                <div className="course-specialised-pathway">
                  <span className="course-specialised-pathway-title">Guided by Sravanti</span>
                  <p className="course-specialised-pathway-text">
                    Reiki Grandmaster | Crystal Healer | Angelic Healing Practitioner | EFT Practitioner | Tarot Reader | Energy Exercises Practitioner | Alpha Meditation Facilitator | Yoga &amp; Wellness Coach | Therapeutic Yoga Trainer
                  </p>
                </div>
                {/* Key Highlights / Feature List */}
                <div className="course-card-closing">
                  <h4 className="course-card-closing-title">Begin Your CHETAN Journey</h4>
                  <p className="course-card-closing-text">
                    Available through guided group batches and personalised sessions.
                    <br />
                    {" "}To know more about upcoming batches and personalised sessions, contact us.
                  </p>
                </div>
                {/* Main Reusable Button Component from common/button.php */}
                <div className="training-card-action">
                  <a
                    href="#serviceBookingModal"
                    className="Btn-Container Btn-Training-Card"
                    data-bs-toggle="modal"
                    data-bs-target="#serviceBookingModal"
                    data-service-title={"CHETAN – A Holistic Healing & Transformation Journey"}
                    data-service-category="III. Courses on Wellness"
                  >
                    <span className="text">Enquire for Programme</span>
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
          </article>
        </div>
      </div>
    </section>
  );
}
