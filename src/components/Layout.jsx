/**
 * Page shell: everything common/header.php + common/footer.php wrapped around each page.
 */
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Preloader from '@/components/Preloader';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/enquiry/EnquiryModal';
import ProductEnquiryModal from '@/components/modals/ProductEnquiryModal';
import { initPageBehaviors, initGlobalBehaviors, closeOverlays, scrollToHash } from '@/lib/pageBehaviors';
import { captureUtm } from '@/lib/attribution';

export default function Layout({ page, children }) {
  const { pathname, hash, search } = useLocation();

  // Campaign attribution (utm_*) for enquiries, kept in memory only
  useEffect(() => captureUtm(search), [search]);

  // <title>, <meta name="description"> and <body class="page-…"> (were set by header.php)
  useEffect(() => {
    document.title = page.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', page.description);

    const bodyClass = page.currentPage ? `page-${page.currentPage}` : '';
    if (bodyClass) document.body.classList.add(bodyClass);
    return () => {
      if (bodyClass) document.body.classList.remove(bodyClass);
    };
  }, [page]);

  // Site-wide listeners (in-page #hash link smooth scrolling) – installed once
  useEffect(() => initGlobalBehaviors(), []);

  // On every page change: close any open drawer/modal and start at the top (like a full page load)
  useLayoutEffect(() => {
    closeOverlays();
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  // Sliders, counters, accordions, form helpers… (the old assets/js + inline <script> code)
  useEffect(() => initPageBehaviors(), [pathname]);

  // Scroll to #section when arriving on a page with a hash
  useEffect(() => {
    if (hash) return scrollToHash(hash);
    return undefined;
  }, [pathname, hash]);

  return (
    <>
      {page.preloader && <Preloader />}
      <Header currentPage={page.currentPage} ctaText={page.ctaText} ctaUrl={page.ctaUrl} />
      {children}
      <Footer />
      {/* Site-wide enquiry modal (#enquiryModal): service cards, profile CTAs, ?enquire=<slug> links */}
      <EnquiryModal />
      {/* Product Enquiry Modal (Product Banners & Category Cards) */}
      <ProductEnquiryModal />
    </>
  );
}
