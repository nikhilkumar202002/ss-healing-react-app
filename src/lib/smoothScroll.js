import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis = null;

// Bootstrap overlays (enquiry modal, mobile drawer, dropdowns) scroll natively.
const OVERLAY_SELECTOR = '.modal, .offcanvas, .dropdown-menu';

export function getLenis() {
  return lenis;
}

/**
 * Start Lenis smooth scrolling for the whole page. Returns a cleanup function.
 * Lenis honours prefers-reduced-motion by itself (scroll then tracks input 1:1).
 */
export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return () => {};

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
    prevent: (node) => Boolean(node.closest?.(OVERLAY_SELECTOR)),
  });

  // Pause page scrolling while a Bootstrap modal or drawer is open.
  let openOverlays = 0;
  const onShow = () => {
    openOverlays += 1;
    lenis?.stop();
  };
  const onHidden = () => {
    openOverlays = Math.max(0, openOverlays - 1);
    if (openOverlays === 0) lenis?.start();
  };
  const events = [
    ['show.bs.modal', onShow],
    ['hidden.bs.modal', onHidden],
    ['show.bs.offcanvas', onShow],
    ['hidden.bs.offcanvas', onHidden],
  ];
  events.forEach(([name, fn]) => document.addEventListener(name, fn));

  return () => {
    events.forEach(([name, fn]) => document.removeEventListener(name, fn));
    lenis?.destroy();
    lenis = null;
  };
}

/**
 * Scroll to an element or a pixel position, through Lenis when it is running.
 * `offset` is added to the target (negative = stop above it, e.g. for the sticky header).
 */
export function smoothScrollTo(target, { offset = 0, immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, force: true });
    return;
  }
  const top =
    typeof target === 'number' ? target + offset : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}
