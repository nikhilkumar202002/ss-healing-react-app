/**
 * Site-wide configuration (was the variable block at the top of common/header.php
 * and the per-page variables at the top of each PHP page).
 */

export const BRAND_NAME = 'SS Healing Rays';
export const BRAND_SUBTITLE = 'A Sanctuary for Personal Growth';
export const SITE_LOGO = '/assets/logo/main-logo-white-border.png';
export const FAVICON_LOGO = '/assets/logo/main-logo.png';

export const PHONE_1 = { label: '+91 90006 06792', tel: '+919000606792' };
export const PHONE_2 = { label: '+91 99660 10981', tel: '+919966010981' };

export const WHATSAPP_MAIN = 'https://wa.me/919000606792';
export const CONTACT_EMAIL = 'sshealingrays@gmail.com';
export const CONTACT_LOCATION = 'Hyderabad, India';

export const NAV_ITEMS = [
  { key: 'home', label: 'Home', url: '/' },
  { key: 'about', label: 'About Us', url: '/aboutus' },
  {
    key: 'services',
    label: 'Services',
    url: '/services',
    children: [
      { label: 'Healing Services', url: '/services' },
      { label: 'Training', url: '/training' },
      { label: 'Holistic Transformation Program', url: '/course' },
      { label: 'Workshops', url: '/workshop' },
    ],
  },
  {
    key: 'products',
    label: 'Products',
    url: '/ame-crystals',
    children: [
      { label: 'Âme Crystals', url: '/ame-crystals' },
      { label: 'SHAMAA', url: '/shamaa' },
    ],
  },
  { key: 'stories', label: 'Client story', url: '/customersstories' },
  { key: 'contact', label: 'Contact', url: '/contact' },
];

/** Same "active" rules as header.php */
export function isNavActive(key, currentPage) {
  return (
    currentPage === key ||
    (key === 'services' && ['services', 'service', 'training', 'course', 'courses', 'workshop', 'workshops'].includes(currentPage)) ||
    (key === 'stories' && ['stories', 'customer-stories', 'customersstories', 'customerstories', 'testimonials'].includes(currentPage)) ||
    (key === 'products' && ['products', 'product', 'ame-crystals', 'shamaa-wellness', 'wellness', 'shamaa'].includes(currentPage))
  );
}

const wa = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

/**
 * One entry per page. `paths` lists every URL that served the page
 * (clean URL + the aliases from .htaccess / router.php).
 */
export const PAGES = {
  home: {
    paths: ['/'],
    title: 'SS Healing Rays | Restore Your Natural Vitality & Inner Peace',
    description: 'Transformative energy healing, chakra alignment, and personalized holistic wellness sessions.',
    currentPage: 'home',
    ctaText: 'Chat with us',
    ctaUrl: WHATSAPP_MAIN,
    preloader: true,
  },
  about: {
    paths: ['/aboutus', '/about', '/about-us'],
    title: 'About Us | SS Healing Rays',
    description: 'Discover the mission, certified master healers, and sacred philosophy behind SS Healing Rays.',
    currentPage: 'about',
    ctaText: 'Chat with us',
    ctaUrl: WHATSAPP_MAIN,
  },
  ameCrystals: {
    paths: ['/ame-crystals'],
    title: 'Âme Crystals | The Signature Crystal Collection | SS Healing Rays',
    description:
      'Inspired by the French word âme (soul), Âme Crystals brings together authentic, intention-charged natural crystals and sacred stones from Mother Earth.',
    currentPage: 'ame-crystals',
    ctaText: 'Book Consultation',
    ctaUrl: '#enquiryModal',
  },
  contact: {
    paths: ['/contact'],
    title: 'Contact Us & Book Your Spot | SS Healing Rays',
    description:
      'Reserve your place for holistic healing sessions, retreats, or certified wellness courses with SS Healing Rays.',
    currentPage: 'contact',
    ctaText: 'Chat with us',
    ctaUrl: WHATSAPP_MAIN,
  },
  course: {
    paths: ['/course', '/courses'],
    title: 'Courses on Wellness | SS Healing Rays',
    description:
      'Deepen your spiritual awareness and master sacred wellness wisdom through Spandan and Chetan courses at SS Healing Rays.',
    currentPage: 'courses',
    ctaText: 'Enquire Now',
    ctaUrl: '#enquiryModal',
  },
  stories: {
    paths: ['/customersstories', '/customer-stories', '/customerstories'],
    title: 'Customer Stories – Voices of Transformation | SS Healing Rays',
    description:
      'Watch client video testimonials, read genuine WhatsApp message feedback, and explore 33 authentic healing stories across Âme Crystals, Reiki, EFT, and SHAMAA Yoga at SS Healing Rays.',
    currentPage: 'customer-stories',
    ctaText: 'Chat with us',
    ctaUrl: WHATSAPP_MAIN,
  },
  services: {
    paths: ['/services', '/service'],
    title: 'Holistic Services & Sacred Healings | SS Healing Rays',
    description:
      'Experience transformative energy healing, Reiki, EFT, trauma recovery, and certified holistic training sessions.',
    currentPage: 'services',
    ctaText: 'Book Your Spot',
    ctaUrl: '#enquiryModal',
  },
  shamaa: {
    paths: ['/shamaa', '/shamaa-wellness', '/wellness'],
    title: 'SHAMAA | Where Yogic Wisdom Meets the Art of Healing | SS Healing Rays',
    description:
      'Therapeutic Yoga and integrated wellness practices, thoughtfully adapted to the individual at SHAMAA.',
    currentPage: 'shamaa',
    ctaText: 'Book Clarity Call',
    // Same number as the PHP site used for $whatsapp_url_wellness
    ctaUrl: wa('9966010981', 'Hi, I would like to book a Clarity Call for SHAMAA Therapeutic Yoga.'),
  },
  sravanti: {
    paths: ['/sravanti'],
    title:
      'Sravanti – Energy Healing Practitioner, Inner Transformation Coach & Therapeutic Yoga Teacher | SS Healing Rays',
    description:
      'Awaken your inner balance with Sravanti through integrated Energy Healing, Emotional Well-being, Meditation, and Therapeutic Yoga at SS Healing Rays.',
    currentPage: 'about',
    ctaText: 'Book Clarity Call',
    ctaUrl: wa('919966010981', 'Hi Sravanti, I would like to book a one-on-one Clarity Call.'),
  },
  sreeparvathy: {
    paths: ['/sreeparvathy'],
    title:
      'Sreeparvathy C M – Trauma-Informed Wellness Coach, Emotional Wellness Practitioner & Educator | SS Healing Rays',
    description:
      'Emotional Wellness. Human Growth. Lasting Transformation. Helping individuals and organisations build emotional resilience, self-awareness and well-being.',
    currentPage: 'about',
    ctaText: 'Book Consultation',
    ctaUrl: wa('919000606792', 'Hi Sreeparvathy, I would like to book a coaching consultation.'),
  },
  training: {
    paths: ['/training', '/trainings'],
    title: 'Certified Holistic Training | SS Healing Rays',
    description:
      'Empowering certified courses and training programs in Reiki, Crystal Healing, Angel Therapy, and Energy Healing at SS Healing Rays.',
    currentPage: 'training',
    ctaText: 'Enquire Now',
    ctaUrl: '#enquiryModal',
  },
  workshop: {
    paths: ['/workshop', '/workshops'],
    title: 'Experiential Holistic Workshops | SS Healing Rays',
    description:
      'Immerse in sacred healing circles, breathwork sessions, energy routine, mudras, and abundance workshops at SS Healing Rays.',
    currentPage: 'workshop',
    ctaText: 'Enquire Now',
    ctaUrl: '#enquiryModal',
  },
};
