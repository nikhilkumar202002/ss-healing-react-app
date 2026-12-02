// Converted from products/amefaq.php
export default function AmeFaq() {
  return (
    <section className="faq-section position-relative" id="faq" aria-label="Frequently Asked Questions">
      <div className="container">
        {/* 1. Section Header */}
        <div className="faq-header text-center mx-auto">
          <p className="faq-pretitle">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="faq-heading">
            <span className="d-block">Frequently Asked</span>
            {" "}
            <span className="d-block">
              Crystal{" "}
              <span className="title-highlight">Questions</span>
            </span>
          </h2>
          <p className="faq-subtitle mx-auto">
            Explore essential insights into our energy healing modalities, session preparations, and holistic sanctuary experiences.
          </p>
        </div>
        {/* 2. Classic Accordion (No Border, No Box Shadow) */}
        <div className="faq-accordion-wrapper mx-auto">
          <div className="accordion accordion-flush" id="faqAccordion">
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_0">
                <button
                  className="accordion-button faq-button "
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_0"
                  aria-expanded="true"
                  aria-controls="faqCollapse_0"
                >
                  <span className="faq-question-text">How do I choose the right crystal?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_0"
                className="accordion-collapse collapse show"
                aria-labelledby="faqHeading_0"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    You don't need to know everything about crystals before choosing one. With every purchase from Âme, you can have a free 30-minute crystal consultation. We understand your needs and guide you towards suitable options.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_1">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_1"
                  aria-expanded="false"
                  aria-controls="faqCollapse_1"
                >
                  <span className="faq-question-text">
                    Should I choose a crystal based on my zodiac sign, Rashi or Nakshatra?
                  </span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_1"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_1"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    These can be useful reference points. We also consider your present concerns, intentions and individual requirements before recommending a crystal.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_2">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_2"
                  aria-expanded="false"
                  aria-controls="faqCollapse_2"
                >
                  <span className="faq-question-text">How do I cleanse my crystals?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_2"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_2"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    Different crystals may need different care methods. We provide guidance on suitable cleansing and maintenance for the crystals you purchase.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_3">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_3"
                  aria-expanded="false"
                  aria-controls="faqCollapse_3"
                >
                  <span className="faq-question-text">What does it mean if my crystal breaks?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_3"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_3"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    A broken crystal does not necessarily mean something negative has happened. Crystals can break due to physical impact, natural fractures or wear. Contact us and we can guide you on what to do next.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_4">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_4"
                  aria-expanded="false"
                  aria-controls="faqCollapse_4"
                >
                  <span className="faq-question-text">Can I wear my crystal every day?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_4"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_4"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    This depends on the particular stone, its physical properties and how you intend to use it. We will guide you on suitable usage and care.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_5">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_5"
                  aria-expanded="false"
                  aria-controls="faqCollapse_5"
                >
                  <span className="faq-question-text">What does lifelong support include?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_5"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_5"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    We provide ongoing guidance on usage, cleansing and care. For Hyderabad customers, in-person re-tying or minor bracelet upkeep may also be possible, depending on the requirement.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item faq-item">
              <h3 className="accordion-header" id="faqHeading_6">
                <button
                  className="accordion-button faq-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faqCollapse_6"
                  aria-expanded="false"
                  aria-controls="faqCollapse_6"
                >
                  <span className="faq-question-text">Can I get a consultation without purchasing?</span>
                  {" "}
                  <span className="faq-toggle-icon" aria-hidden="true">
                    <i className="bi bi-chevron-down"></i>
                  </span>
                </button>
              </h3>
              <div
                id="faqCollapse_6"
                className="accordion-collapse collapse "
                aria-labelledby="faqHeading_6"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body faq-body">
                  <p className="faq-answer-text mb-0">
                    The complimentary 30-minute consultation is offered with a purchase from Âme. For other consultation enquiries, please contact us to discuss availability and terms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 3. Bottom Clarity Call CTA */}
        <div className="faq-contact-help text-center mx-auto">
          <p className="faq-help-text">Still have questions? Let’s find the right support for you.</p>
          <div className="faq-help-action d-flex justify-content-center">
            <a
              href="tel:+919000606792"
              className="Btn-Container Btn-Faq-Clarity"
              title="Call +91 90006 06792"
            >
              <span className="text">Book a Clarity Call</span>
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
