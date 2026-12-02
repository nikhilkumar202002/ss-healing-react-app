/**
 * Page behaviours ported from the PHP site's JavaScript:
 *   assets/js/banner.js, services.js, cta-banner.js, counter.js, header.js
 *   + the inline <script> blocks in serviceform.php, productenquiryform.php,
 *     aboutusbanner.php, aboutusourjourney.php, amestories.php, shamaa.php,
 *     customersstories.php
 *
 * Each init function looks for its section on the current page, wires it up, and
 * returns a cleanup function. Layout.jsx runs them after every page change, so they
 * work exactly like the original scripts did on a full page load.
 */
import Swiper from 'swiper/bundle';
import { Modal, Offcanvas } from 'bootstrap';

const noop = () => {};

function headerOffset() {
  const headerEl = document.getElementById('siteHeader');
  return headerEl ? headerEl.offsetHeight : 70;
}

function smoothScrollTo(targetEl) {
  const offsetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset() - 16;
  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
}

/* ------------------------------------------------------------------ header.js */

/** Smooth-scroll in-page "#section" links (installed once for the whole app). */
export function initGlobalBehaviors() {
  const onClick = (e) => {
    const link = e.target.closest('a[href*="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#' || href.startsWith('tel:') || href.startsWith('mailto:')) return;
    if (link.hasAttribute('data-bs-toggle') || link.hasAttribute('data-bs-target')) return;

    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;
    const hash = href.substring(hashIndex);
    const targetId = hash.substring(1);
    if (!targetId) return;

    const linkPath = href.substring(0, hashIndex).replace(/^\/|\/$/g, '');
    const currentPath = window.location.pathname.replace(/^\/|\/$/g, '');
    if (linkPath === '' || linkPath === currentPath || href.startsWith('#')) {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        // close the mobile drawer if the link was inside it
        const drawer = document.getElementById('mobileDrawer');
        if (drawer && drawer.contains(link)) Offcanvas.getInstance(drawer)?.hide();
        smoothScrollTo(targetEl);
        window.history.pushState(window.history.state, '', window.location.pathname + window.location.search + hash);
      }
    }
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/** Smooth scroll when a page is opened with #hash in the URL. */
export function scrollToHash(hash) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return noop;
  const t = setTimeout(() => {
    const targetEl = document.getElementById(id);
    if (targetEl) smoothScrollTo(targetEl);
  }, 200);
  return () => clearTimeout(t);
}

/** Close the mobile drawer / any open modal before showing a new page (no full reload in a SPA). */
export function closeOverlays() {
  document.querySelectorAll('.offcanvas.show').forEach((el) => Offcanvas.getInstance(el)?.hide());
  document.querySelectorAll('.modal.show').forEach((el) => Modal.getInstance(el)?.hide());
  document.querySelectorAll('.modal-backdrop, .offcanvas-backdrop').forEach((el) => el.remove());
  document.body.classList.remove('modal-open');
  document.body.style.removeProperty('overflow');
  document.body.style.removeProperty('padding-right');
}

/* ------------------------------------------------------------------ banner.js */
function initHeroBanner() {
  const container = document.querySelector('.hero-banner-swiper');
  if (!container) return noop;

  function triggerSlideAnimation(swiperInstance) {
    const slides = swiperInstance.slides;
    if (!slides || !slides.length) return;
    slides.forEach((slide) => {
      const title = slide.querySelector('.banner-title');
      const desc = slide.querySelector('.banner-description');
      const actions = slide.querySelector('.banner-actions');
      const active = slide.classList.contains('swiper-slide-active');
      if (title) {
        title.style.opacity = active ? '1' : '0';
        title.style.transform = active ? 'translateY(0)' : 'translateY(28px)';
      }
      if (desc) {
        desc.style.opacity = active ? '1' : '0';
        desc.style.transform = active ? 'translateY(0)' : 'translateY(24px)';
      }
      if (actions) {
        actions.style.opacity = active ? '1' : '0';
        actions.style.transform = active ? 'translateY(0)' : 'translateY(20px)';
      }
    });
  }

  const swiper = new Swiper(container, {
    loop: true,
    speed: 1200,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    grabCursor: true,
    watchSlidesProgress: true,
    autoplay: { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: {
      nextEl: '.hero-banner-section .swiper-button-next',
      prevEl: '.hero-banner-section .swiper-button-prev',
    },
    keyboard: { enabled: true, onlyInViewport: true },
    on: {
      init() {
        triggerSlideAnimation(this);
      },
      slideChangeTransitionStart() {
        triggerSlideAnimation(this);
      },
    },
  });
  return () => swiper.destroy(true, true);
}

/* ---------------------------------------------------------------- services.js */
function initServicesCarousel() {
  const el = document.querySelector('.services-swiper');
  if (!el) return noop;
  const swiper = new Swiper(el, {
    slidesPerView: 1.2,
    spaceBetween: 14,
    loop: true,
    speed: 650,
    grabCursor: true,
    autoplay: { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { prevEl: '#servicesPrevBtn', nextEl: '#servicesNextBtn' },
    breakpoints: {
      480: { slidesPerView: 1.5, spaceBetween: 14 },
      640: { slidesPerView: 2.2, spaceBetween: 16 },
      880: { slidesPerView: 3.1, spaceBetween: 16 },
      1100: { slidesPerView: 4, spaceBetween: 18 },
      1400: { slidesPerView: 4, spaceBetween: 22 },
    },
  });
  return () => swiper.destroy(true, true);
}

/* -------------------------------------------------------------- cta-banner.js */
function initCtaBanner() {
  const el = document.querySelector('.cta-banner-swiper');
  if (!el) return noop;
  const swiper = new Swiper(el, {
    loop: true,
    speed: 1600,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    allowTouchMove: false, // Ambient background
    autoplay: { delay: 4500, disableOnInteraction: false },
  });
  return () => swiper.destroy(true, true);
}

/* ----------------------------------------------------------------- counter.js */
function initCounters() {
  const sections = document.querySelectorAll('#counter, #aboutCenter, .about-healing-stats, [data-counter-section]');
  if (!sections.length) return noop;
  const observers = [];
  let cancelled = false;

  sections.forEach((section) => {
    const countElements = section.querySelectorAll('.counter-count[data-target]');
    if (!countElements.length) return;
    let hasAnimated = false;

    const animateCount = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (Number.isNaN(target)) return;
      const duration = 1600;
      const startTime = performance.now();
      const update = (currentTime) => {
        if (cancelled) return;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easeOut = progress * (2 - progress); // ease-out quad
        el.textContent = Math.floor(easeOut * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      };
      requestAnimationFrame(update);
    };

    const triggerAll = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      countElements.forEach(animateCount);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerAll();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
      );
      observer.observe(section);
      observers.push(observer);
    } else {
      triggerAll();
    }
  });

  return () => {
    cancelled = true;
    observers.forEach((o) => o.disconnect());
  };
}

/* ---------------------------------------------------- about-us/aboutusbanner.php */
function initAboutBannerScroll() {
  const banner = document.getElementById('aboutBanner');
  if (!banner) return noop;
  const links = banner.querySelectorAll('a[href*="ourJourney"], a[href*="ourPurpose"], .Btn-Banner-Primary');
  const onClick = (e) => {
    const target = document.getElementById('ourJourney') || document.getElementById('ourPurpose');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(window.history.state, '', window.location.pathname + window.location.search + '#ourJourney');
    }
  };
  links.forEach((link) => link.addEventListener('click', onClick));
  return () => links.forEach((link) => link.removeEventListener('click', onClick));
}

/* ------------------------------------------------ about-us/aboutusourjourney.php */
function initJourneyAccordion() {
  const headers = document.querySelectorAll('.journey-acc-header');
  if (!headers.length) return noop;
  const onClick = function () {
    const item = this.closest('.journey-acc-item');
    const bodyWrap = item.querySelector('.journey-acc-body-wrap');
    const toggle = item.querySelector('.journey-acc-toggle');
    const isExpanded = this.getAttribute('aria-expanded') === 'true';

    // Close all other items (accordion behaviour)
    document.querySelectorAll('.journey-acc-item').forEach((other) => {
      if (other !== item) {
        other.classList.remove('is-active');
        const otherHeader = other.querySelector('.journey-acc-header');
        const otherWrap = other.querySelector('.journey-acc-body-wrap');
        const otherToggle = other.querySelector('.journey-acc-toggle');
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
        if (otherWrap) otherWrap.style.display = 'none';
        if (otherToggle) otherToggle.textContent = '+';
      }
    });

    if (isExpanded) {
      item.classList.remove('is-active');
      this.setAttribute('aria-expanded', 'false');
      bodyWrap.style.display = 'none';
      toggle.textContent = '+';
    } else {
      item.classList.add('is-active');
      this.setAttribute('aria-expanded', 'true');
      bodyWrap.style.display = 'block';
      toggle.textContent = '−'; // &minus;
    }
  };
  headers.forEach((h) => h.addEventListener('click', onClick));
  return () => headers.forEach((h) => h.removeEventListener('click', onClick));
}

/* ------------------------------------------------------- products/amestories.php */
function initAmeTestimonials() {
  const el = document.getElementById('ameTestimonialsSwiper');
  if (!el) return noop;
  const swiper = new Swiper(el, {
    slidesPerView: 1.15,
    spaceBetween: 16,
    loop: true,
    loopAdditionalSlides: 2,
    speed: 700,
    grabCursor: true,
    autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
    breakpoints: {
      576: { slidesPerView: 1.8, spaceBetween: 18 },
      768: { slidesPerView: 2.5, spaceBetween: 20 },
      992: { slidesPerView: 3.5, spaceBetween: 22 },
      1200: { slidesPerView: 3.5, spaceBetween: 24 },
    },
  });
  window.ameTestimonialsSwiper = swiper;
  return () => {
    swiper.destroy(true, true);
    delete window.ameTestimonialsSwiper;
  };
}

/* ------------------------------------------------------------------ shamaa.php */
function initShamaaPractices() {
  const el = document.getElementById('shamaaPracticesSwiper');
  if (!el) return noop;
  const swiper = new Swiper(el, {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    grabCursor: true,
    autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.shamaa-practices-pagination', clickable: true },
    navigation: { nextEl: '.shamaa-practices-next', prevEl: '.shamaa-practices-prev' },
    breakpoints: {
      640: { slidesPerView: 1.4, spaceBetween: 18 },
      768: { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 2.3, spaceBetween: 22 },
      1200: { slidesPerView: 3, spaceBetween: 24 },
    },
  });
  return () => swiper.destroy(true, true);
}

/* -------------------------------------------------------- customersstories.php */
function initCustomerStories() {
  const root = document.getElementById('customerStoriesGrid');
  if (!root) return noop;
  const cleanups = [];
  const on = (el, ev, fn, opts) => {
    el.addEventListener(ev, fn, opts);
    cleanups.push(() => el.removeEventListener(ev, fn, opts));
  };

  // --- Written stories filter ---
  const filterBtns = document.querySelectorAll('#writtenStories .stories-filter-btn');
  const writtenCards = document.querySelectorAll('.cs-written-card');

  // --- 4-line clamp: show "Read more" only when text overflows ---
  const refreshReadMore = () => {
    writtenCards.forEach((card) => {
      if (card.hidden) return;
      const quote = card.querySelector('.cs-written-quote');
      const btn = card.querySelector('.cs-read-more');
      if (!quote || !btn || card.classList.contains('is-expanded')) return;
      btn.hidden = quote.scrollHeight <= quote.clientHeight + 2;
    });
  };

  filterBtns.forEach((btn) => {
    on(btn, 'click', function () {
      const target = this.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');
      if (window.innerWidth <= 991 && typeof this.scrollIntoView === 'function') {
        this.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
      writtenCards.forEach((card) => {
        card.hidden = !(target === 'all' || card.getAttribute('data-group') === target);
      });
      refreshReadMore();
    });
  });

  writtenCards.forEach((card) => {
    const btn = card.querySelector('.cs-read-more');
    if (!btn) return;
    on(btn, 'click', () => {
      const expanded = card.classList.toggle('is-expanded');
      btn.textContent = expanded ? 'Show less' : 'Read more';
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  });
  refreshReadMore();
  on(window, 'resize', refreshReadMore);
  let alive = true;
  if (document.fonts) document.fonts.ready.then(() => alive && refreshReadMore());

  // --- Lightbox for message screenshots ---
  const modalElement = document.getElementById('testimonialImageModal');
  const modalImg = document.getElementById('modalTestimonialImg');
  const bsModal = modalElement ? Modal.getOrCreateInstance(modalElement) : null;
  document.querySelectorAll('.masonry-screenshot-click').forEach((trigger) => {
    on(trigger, 'click', function () {
      if (modalImg) modalImg.src = this.getAttribute('data-full-src');
      if (bsModal) bsModal.show();
    });
  });

  // --- Message screenshots slider ---
  let swiper = null;
  const shots = document.getElementById('csShotsSwiper');
  if (shots) {
    swiper = new Swiper(shots, {
      slidesPerView: 1.25,
      spaceBetween: 14,
      grabCursor: true,
      loop: true,
      autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: '.cs-shots-pagination', clickable: true, dynamicBullets: true },
      navigation: { nextEl: '.cs-shots-next', prevEl: '.cs-shots-prev' },
      breakpoints: {
        576: { slidesPerView: 2.2, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 18 },
        1200: { slidesPerView: 4, spaceBetween: 22 },
      },
    });
  }

  return () => {
    alive = false;
    cleanups.forEach((fn) => fn());
    if (swiper) swiper.destroy(true, true);
    if (bsModal) bsModal.dispose();
  };
}

/* ----------------------------------------------------- common/serviceform.php */
function initServiceModal() {
  const modalElem = document.getElementById('serviceBookingModal');
  if (!modalElem) return noop;

  function selectServiceOption(title) {
    const serviceSelect = modalElem.querySelector('#serviceModalSelect');
    if (!serviceSelect || !title) return;

    const rawTitle = title.trim();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = rawTitle;
    const cleanTitle = tempDiv.textContent || tempDiv.innerText || rawTitle;
    const titleNorm = cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const options = Array.from(serviceSelect.options);
    let matchedIndex = -1;

    // 1. Exact match on value or visible text
    matchedIndex = options.findIndex(
      (opt) =>
        opt.value.trim().toLowerCase() === cleanTitle.toLowerCase() ||
        opt.text.trim().toLowerCase() === cleanTitle.toLowerCase()
    );
    // 2. Normalized alphanumeric match
    if (matchedIndex === -1) {
      matchedIndex = options.findIndex((opt) => norm(opt.value) === titleNorm || norm(opt.text) === titleNorm);
    }
    // 3. Substring match
    if (matchedIndex === -1 && titleNorm.length >= 4) {
      matchedIndex = options.findIndex((opt) => {
        const v = norm(opt.value);
        const t = norm(opt.text);
        return v.indexOf(titleNorm) !== -1 || titleNorm.indexOf(v) !== -1 || t.indexOf(titleNorm) !== -1 || titleNorm.indexOf(t) !== -1;
      });
    }

    if (matchedIndex !== -1) {
      serviceSelect.selectedIndex = matchedIndex;
    } else if (cleanTitle && cleanTitle !== 'Selected Offering') {
      const newOpt = new Option(cleanTitle, cleanTitle, true, true);
      serviceSelect.add(newOpt);
      serviceSelect.value = cleanTitle;
    }
  }

  const onShow = (event) => {
    const button = event.relatedTarget;
    if (!button) return;
    const title = button.getAttribute('data-service-title') || button.getAttribute('data-title') || '';
    const category = button.getAttribute('data-service-category') || button.getAttribute('data-category') || '';
    const categoryInput = modalElem.querySelector('#serviceModalCategoryInput');
    if (categoryInput && category) categoryInput.value = category;
    if (title) selectServiceOption(title);
  };
  modalElem.addEventListener('show.bs.modal', onShow);

  // Global helper for opening the modal programmatically
  window.openServiceModal = (serviceTitle, serviceCategory) => {
    const categoryInput = modalElem.querySelector('#serviceModalCategoryInput');
    if (categoryInput && serviceCategory) categoryInput.value = serviceCategory;
    if (serviceTitle) selectServiceOption(serviceTitle);
    Modal.getOrCreateInstance(modalElem).show();
  };

  // ?service=… / ?training=… / ?course=… / ?workshop=… opens the modal pre-selected
  const urlParams = new URLSearchParams(window.location.search);
  const autoItem =
    urlParams.get('service') || urlParams.get('training') || urlParams.get('course') || urlParams.get('workshop');
  const t = autoItem ? setTimeout(() => window.openServiceModal(autoItem, 'Pre-selected Booking'), 500) : null;

  return () => {
    clearTimeout(t);
    modalElem.removeEventListener('show.bs.modal', onShow);
    delete window.openServiceModal;
  };
}

/* ----------------------------------------------- common/productenquiryform.php */
function initProductEnquiryForm() {
  const phoneInput = document.getElementById('productEnquiryPhone');
  const whatsappInput = document.getElementById('productEnquiryWhatsapp');
  const sameAsPhoneCheck = document.getElementById('productSameAsPhone');
  const productSelect = document.getElementById('productEnquirySelect');
  const modalEl = document.getElementById('productEnquiryModal');
  if (!phoneInput || !whatsappInput || !sameAsPhoneCheck) return noop;

  // Sync WhatsApp number with Phone number when checkbox is toggled
  const onCheck = function () {
    if (this.checked) {
      whatsappInput.value = phoneInput.value;
      whatsappInput.setAttribute('readonly', 'readonly');
      whatsappInput.classList.add('synced-field');
    } else {
      whatsappInput.removeAttribute('readonly');
      whatsappInput.classList.remove('synced-field');
    }
  };
  // Live sync while typing phone number if checkbox is checked
  const onPhone = function () {
    if (sameAsPhoneCheck.checked) whatsappInput.value = this.value;
  };

  // Dynamic pre-selection when opening the modal from various buttons
  const onShow = (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn || !productSelect) return;
    const specificProduct = triggerBtn.getAttribute('data-product') || triggerBtn.getAttribute('data-service-title');
    if (!specificProduct) return;

    const searchVal = specificProduct.toLowerCase();
    let matchedValue = '';
    Array.from(productSelect.options).forEach((opt) => {
      const optVal = opt.value.toLowerCase();
      if (optVal.includes(searchVal) || searchVal.includes(optVal.replace(/^(ame - |shamaa - |\d+\.\s*)/i, ''))) {
        matchedValue = opt.value;
      }
    });

    if (!matchedValue) {
      if (searchVal.includes('jewel') || searchVal.includes('bracelet') || searchVal.includes('mala')) matchedValue = 'AME - Jewellery';
      else if (searchVal.includes('decor') || searchVal.includes('tree') || searchVal.includes('chime')) matchedValue = 'AME - Home Decor';
      else if (searchVal.includes('pouch') || searchVal.includes('tumble')) matchedValue = 'AME - Pouch';
      else if (searchVal.includes('cleanse') || searchVal.includes('sage') || searchVal.includes('palo')) matchedValue = 'AME - Cleansers';
      else if (searchVal.includes('grid')) matchedValue = 'AME - Grids';
      else if (searchVal.includes('clarity') || searchVal.includes('consultation')) matchedValue = 'Book a clarity call';
      else if (searchVal.includes('demo')) matchedValue = 'SHAMAA - Demo session';
      else if (searchVal.includes('group')) matchedValue = 'SHAMAA - Group Session';
      else if (searchVal.includes('yoga') || searchVal.includes('therapeutic') || searchVal.includes('personal'))
        matchedValue = 'SHAMAA - Personal Therapeutic yoga session';
    }
    if (matchedValue) productSelect.value = matchedValue;
  };

  sameAsPhoneCheck.addEventListener('change', onCheck);
  phoneInput.addEventListener('input', onPhone);
  if (modalEl) modalEl.addEventListener('show.bs.modal', onShow);
  return () => {
    sameAsPhoneCheck.removeEventListener('change', onCheck);
    phoneInput.removeEventListener('input', onPhone);
    if (modalEl) modalEl.removeEventListener('show.bs.modal', onShow);
  };
}

/* ------------------------------------------------------------------------- */
const PAGE_BEHAVIORS = [
  initHeroBanner,
  initServicesCarousel,
  initCounters,
  initCtaBanner,
  initAboutBannerScroll,
  initJourneyAccordion,
  initAmeTestimonials,
  initShamaaPractices,
  initCustomerStories,
  initServiceModal,
  initProductEnquiryForm,
];

/** Run every behaviour for the page currently on screen; returns one cleanup. */
export function initPageBehaviors() {
  const cleanups = PAGE_BEHAVIORS.map((init) => {
    try {
      return init() || noop;
    } catch (err) {
      console.error(`[pageBehaviors] ${init.name} failed`, err);
      return noop;
    }
  });
  return () => cleanups.forEach((fn) => fn());
}
