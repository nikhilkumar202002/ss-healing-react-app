import { animate, inView } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Top-level sections of the page: nested sections animate with their parent. */
function topLevelSections(container) {
  return Array.from(container.querySelectorAll('section')).filter((section) => {
    const parentSection = section.parentElement?.closest('section');
    return !parentSection || !container.contains(parentSection);
  });
}

/**
 * Fade the page in, then fade and slide each section up the first time it
 * scrolls into view (Framer Motion). The first section (the page banner) is
 * left alone so the top of the page appears immediately. Call before paint
 * (useLayoutEffect) so sections never flash. Returns a cleanup function.
 */
export function revealSections(container) {
  if (!container || prefersReducedMotion()) return () => {};

  const pageFade = animate(container, { opacity: [0, 1] }, { duration: 0.45, ease: 'easeOut' });

  const sections = topLevelSections(container).slice(1);
  const reset = (el) => {
    el.style.opacity = '';
    el.style.transform = '';
    el.style.willChange = '';
  };

  sections.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.willChange = 'opacity, transform';
  });

  const stops = sections.map((el) =>
    inView(
      el,
      () => {
        animate(el, { opacity: [0, 1], y: [40, 0] }, { duration: 0.8, ease: EASE_OUT }).then(() => reset(el));
      },
      { margin: '0px 0px -10% 0px', amount: 0 }
    )
  );

  return () => {
    pageFade.stop();
    stops.forEach((stop) => stop());
    sections.forEach(reset);
    container.style.opacity = '';
  };
}
