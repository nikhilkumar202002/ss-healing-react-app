import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Preloader from '@/components/Preloader';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/enquiry/EnquiryModal';
import ProductEnquiryModal from '@/components/modals/ProductEnquiryModal';
import { initPageBehaviors, initGlobalBehaviors, closeOverlays, scrollToHash } from '@/lib/pageBehaviors';
import { captureUtm } from '@/lib/attribution';
import { initSmoothScroll, smoothScrollTo } from '@/lib/smoothScroll';
import { revealSections } from '@/lib/revealSections';

export default function Layout({ page, children }) {
  const { pathname, hash, search } = useLocation();
  const contentRef = useRef(null);

  useEffect(() => captureUtm(search), [search]);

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

  useEffect(() => initGlobalBehaviors(), []);

  useEffect(() => initSmoothScroll(), []);

  useLayoutEffect(() => {
    closeOverlays();
    if (!window.location.hash) smoothScrollTo(0, { immediate: true });
  }, [pathname]);

  useLayoutEffect(() => revealSections(contentRef.current), [pathname]);

  useEffect(() => initPageBehaviors(), [pathname]);

  useEffect(() => {
    if (hash) return scrollToHash(hash);
    return undefined;
  }, [pathname, hash]);

  return (
    <>
      {page.preloader && <Preloader />}
      <Header currentPage={page.currentPage} ctaText={page.ctaText} ctaUrl={page.ctaUrl} />
      <div id="pageContent" ref={contentRef}>
        {children}
      </div>
      <Footer />
      <EnquiryModal />
      <ProductEnquiryModal />
    </>
  );
}
