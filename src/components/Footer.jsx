// Converted from common/footer.php
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer" id="siteFooter">
      <div className="footer-container-card">
        {/* 4-Column Footer Layout: Logo & Brand, Quick Links, Products, Contact Details */}
        <div className="row g-4 g-lg-5 justify-content-between">
          {/* 1. Logo & Brand Identity Column */}
          <div className="col-lg-4 col-md-12 col-12 footer-col-brand">
            <div className="footer-logo-wrapper mb-3">
              <Link to="/" className="d-inline-block text-decoration-none" aria-label="SS Healing Rays Home">
                <img src="/assets/logo/main-logo.png" alt="SS Healing Rays" className="footer-brand-logo" />
              </Link>
            </div>
            <p className="footer-bio mb-0">
              A sacred and compassionate sanctuary to pause, release stress, restore inner harmony, and nurture mind-body-soul wellbeing through personalized holistic healing modalities.
            </p>
          </div>
          {/* 2. Quick Links Column */}
          <div className="col-lg-3 col-md-4 col-6 ps-lg-4">
            <h6 className="footer-col-heading">Quick Links</h6>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/aboutus" className="footer-link">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="footer-link">Healing Services</Link>
              </li>
              <li>
                <Link to="/training" className="footer-link">Training</Link>
              </li>
              <li>
                <Link to="/course" className="footer-link">Holistic Transformation Program</Link>
              </li>
              <li>
                <Link to="/workshop" className="footer-link">Workshops</Link>
              </li>
              <li>
                <Link to="/customersstories" className="footer-link">Client Story</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">Contact Us</Link>
              </li>
            </ul>
          </div>
          {/* 3. Products Column */}
          <div className="col-lg-2 col-md-4 col-6">
            <h6 className="footer-col-heading">Products</h6>
            <ul className="footer-links">
              <li>
                <Link to="/ame-crystals" className="footer-link">Âme Crystals</Link>
              </li>
              <li>
                <Link to="/shamaa" className="footer-link">SHAMAA</Link>
              </li>
            </ul>
          </div>
          {/* 4. Contact Details Column */}
          <div className="col-lg-3 col-md-4 col-12">
            <h6 className="footer-col-heading">Contact Details</h6>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
                {" "}
                <span>Hyderabad, India.</span>
              </li>
              <li className="footer-contact-item">
                <i className="bi bi-telephone" aria-hidden="true"></i>
                <div className="d-flex flex-column gap-1">
                  <a href="tel:+919000606792">+91 90006 06792</a>
                  {" "}
                  <a href="tel:+919966010981">+91 99660 10981</a>
                </div>
              </li>
              <li className="footer-contact-item">
                <i className="bi bi-envelope" aria-hidden="true"></i>
                {" "}
                <a href="mailto:sshealingrays@gmail.com">sshealingrays@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        {/* 6. Bottom Copyright Bar */}
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <div className="footer-copyright">© {new Date().getFullYear()} SS Healing Rays. All rights reserved.</div>
          <div className="footer-credit">
            Design{' '}
            <a
              href="https://domaindude.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              @Domain Dude
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
