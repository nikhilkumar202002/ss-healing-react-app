import EnquiryForm from '@/components/enquiry/EnquiryForm';

export default function ContactSection() {
  return (
    <section className="contact-section position-relative" id="contact" aria-labelledby="homeEnquiryTitle">
      <div className="container">
        <div className="row align-items-stretch g-4 g-lg-5 justify-content-between">
          <div className="col-lg-5 col-md-10 mx-auto d-flex flex-column">
            <div className="contact-arch-wrapper mx-auto">
              <img
                src="/assets/images/contact-arch-photo.jpg"
                alt="SS Healing Rays Sacred Healers and Founders"
                className="contact-arch-img"
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-lg-7 col-md-11 mx-auto d-flex flex-column justify-content-center">
            <EnquiryForm displayMode="section" headingId="homeEnquiryTitle" />
          </div>
        </div>
      </div>
    </section>
  );
}
