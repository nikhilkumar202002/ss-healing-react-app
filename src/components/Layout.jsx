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

  useLayoutEffect(() => {
    closeOverlays();
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => initPageBehaviors(), [pathname]);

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
      <EnquiryModal />
      <ProductEnquiryModal />
    </>
  );
}
