/**
 * Site Header + Mobile Offcanvas Drawer (was common/header.php + assets/js/header.js)
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button, { ctaAttrs } from '@/components/Button';
import {
  BRAND_NAME,
  BRAND_SUBTITLE,
  SITE_LOGO,
  PHONE_1,
  PHONE_2,
  NAV_ITEMS,
  isNavActive,
} from '@/config/site';

const ChevronDown = ({ className, size }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
    />
  </svg>
);

const ucfirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function Header({ currentPage = 'home', ctaText = 'Chat with us', ctaUrl }) {
  // Sticky scroll elevation (header.js)
  useEffect(() => {
    const header = document.getElementById('siteHeader');
    if (!header) return undefined;
    const handleScroll = () => {
      if (window.scrollY > 20) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="site-header sticky-top border-bottom" id="siteHeader">
        <nav className="navbar navbar-expand-lg p-0">
          <div className="container-fluid px-3 px-lg-4">
            <div className="row w-100 align-items-center g-0">
              <div className="col-6 col-lg-2 order-1 order-lg-2 d-flex align-items-center justify-content-start justify-content-lg-center">
                <Link to="/" className="site-logo d-inline-flex align-items-center" aria-label={`${BRAND_NAME} Home`}>
                  {SITE_LOGO ? (
                    <img src={SITE_LOGO} alt={BRAND_NAME} className="logo-image" />
                  ) : (
                    <div className="d-flex flex-column align-items-start align-items-lg-center">
                      <span className="fs-5 fw-bold text-dark text-uppercase font-serif">{BRAND_NAME}</span>
                      <small className="text-warning text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}>
                        {BRAND_SUBTITLE}
                      </small>
                    </div>
                  )}
                </Link>
              </div>

              <div className="col-lg-5 order-lg-1 d-none d-lg-flex align-items-center">
                {/* Desktop Navigation Menu */}
                <ul
                  className="navbar-nav desktop-nav-menu d-flex flex-row align-items-center gap-1 gap-xl-2 m-0 p-0"
                  aria-label="Primary Site Navigation"
                >
                  {NAV_ITEMS.map((item) => {
                    const isActive = isNavActive(item.key, currentPage);
                    if (item.children) {
                      return (
                        <li className="nav-item dropdown" key={item.key}>
                          <a
                            className={`nav-link dropdown-toggle ${isActive ? 'active' : ''}`}
                            href={item.url}
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <span>{item.label}</span>
                            <ChevronDown className="nav-arrow-icon" size="11" />
                          </a>
                          <ul className="dropdown-menu shadow-sm">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <Link className="dropdown-item" to={child.url}>
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      );
                    }
                    return (
                      <li className="nav-item" key={item.key}>
                        <Link
                          className={`nav-link ${isActive ? 'active' : ''}`}
                          to={item.url}
                          {...(isActive ? { 'aria-current': 'page' } : {})}
                        >
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 3. RIGHT COLUMN: Mobile Hamburger (Right) + Desktop CTA / Phone (Desktop: Right Col 3) */}
              <div className="col-6 col-lg-5 order-2 order-lg-3 d-flex justify-content-end align-items-center gap-2 gap-md-3">
                {/* Quick Contact Phones (Visible on large screens) */}
                <div className="header-phone-group d-none d-xl-inline-flex align-items-center gap-2">
                  <a href={`tel:${PHONE_1.tel}`} className="header-phone-link" title={`Call ${PHONE_1.label}`}>
                    <i className="bi bi-telephone-fill"></i>
                    <span>{PHONE_1.label}</span>
                  </a>{' '}
                  <span className="header-phone-divider text-muted opacity-50">/</span>{' '}
                  <a href={`tel:${PHONE_2.tel}`} className="header-phone-link" title={`Call ${PHONE_2.label}`}>
                    <span>{PHONE_2.label}</span>
                  </a>
                </div>

                {/* Action CTA Button (Desktop only, hidden on mobile) */}
                <div className="header-cta-wrapper d-none d-lg-inline-flex">
                  <Button
                    text={ctaText}
                    url={ctaUrl}
                    className="Btn-Header"
                    id="headerCtaBtn"
                    {...ctaAttrs(ctaText, ctaUrl, true)}
                  />
                </div>

                {/* Mobile Hamburger Button triggering Bootstrap Offcanvas (Right side on mobile) */}
                <button
                  className="navbar-toggler border-0 p-1 d-lg-none"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#mobileDrawer"
                  aria-controls="mobileDrawer"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Bootstrap 5 Offcanvas Mobile Navigation Drawer (Opens from Right) */}
      <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileDrawer" aria-labelledby="mobileDrawerLabel">
        <div className="offcanvas-header border-bottom">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
            {SITE_LOGO && <img src={SITE_LOGO} alt={BRAND_NAME} height="42" className="rounded-circle" />}
            <div>
              <h5 className="offcanvas-title mb-0 fs-6 fw-bold text-heading" id="mobileDrawerLabel">
                {BRAND_NAME}
              </h5>
              <small className="text-muted" style={{ fontSize: '0.7rem' }}>
                {BRAND_SUBTITLE}
              </small>
            </div>
          </Link>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div className="offcanvas-body d-flex flex-column justify-content-between p-3">
          <ul className="navbar-nav offcanvas-nav gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavActive(item.key, currentPage);
              if (item.children) {
                const collapseId = `mobile${ucfirst(item.key)}Collapse`;
                return (
                  <li className="nav-item" key={item.key}>
                    <div className="d-flex align-items-center justify-content-between">
                      <Link to={item.url} className={`nav-link flex-grow-1 ${isActive ? 'active' : ''}`}>
                        <span>{item.label}</span>
                      </Link>
                      <button
                        className="btn btn-link text-muted p-2"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${collapseId}`}
                        aria-expanded="false"
                        aria-controls={collapseId}
                        aria-label={`Toggle ${item.label} Menu`}
                      >
                        <ChevronDown className="mobile-nav-arrow" size="13" />
                      </button>
                    </div>
                    <div className="collapse mobile-services-collapse" id={collapseId}>
                      <ul className="mobile-sublinks-list p-2 ps-3 m-0 list-unstyled">
                        {item.children.map((child) => (
                          <li className="mb-2" key={child.label}>
                            <Link
                              to={child.url}
                              className="mobile-sublink d-flex align-items-center gap-2 py-1 text-decoration-none"
                            >
                              <i className="bi bi-chevron-right small text-muted"></i>
                              <span className="mega-text">{child.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }
              return (
                <li className="nav-item" key={item.key}>
                  <Link to={item.url} className={`nav-link ${isActive ? 'active' : ''}`}>
                    <span>{item.label}</span>
                    <i className="bi bi-chevron-right small text-muted"></i>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="pt-3 border-top">
            <div className="d-flex flex-column gap-2 mb-3">
              <a href={`tel:${PHONE_1.tel}`} className="d-flex align-items-center gap-2 text-decoration-none text-secondary small">
                <i className="bi bi-telephone text-secondary-color"></i>
                <span>{PHONE_1.label}</span>
              </a>{' '}
              <a href={`tel:${PHONE_2.tel}`} className="d-flex align-items-center gap-2 text-decoration-none text-secondary small">
                <i className="bi bi-telephone text-secondary-color"></i>
                <span>{PHONE_2.label}</span>
              </a>
            </div>
            <Button
              text={ctaText}
              url={ctaUrl}
              className="Btn-Header w-100 justify-content-between"
              id="drawerCtaBtn"
              {...ctaAttrs(ctaText, ctaUrl, false)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
