import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

/* Vendor libraries (were loaded from jsDelivr in header.php / footer.php) */
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'swiper/css/bundle';
import * as bootstrap from 'bootstrap'; // registers Bootstrap's data-bs-* behaviour (modals, dropdowns, offcanvas…)

/* Site styles – same files and same order as header.php */
import '@/styles/header.css';
import '@/styles/banner.css';
import '@/styles/workshop.css';
import '@/styles/aboutus.css';
import '@/styles/aboutourpurpose.css';
import '@/styles/aboutusphylosophy.css';
import '@/styles/aboutapproach.css';
import '@/styles/aboutvisionmission.css';
import '@/styles/aboutouridentity.css';
import '@/styles/aboutcommunity.css';
import '@/styles/aboutthehealing.css';
import '@/styles/services.css';
import '@/styles/team.css';
import '@/styles/counter.css';
import '@/styles/product.css';
import '@/styles/cta-banner.css';
import '@/styles/testimonials.css';
import '@/styles/gallery.css';
import '@/styles/gallerybanner.css';
import '@/styles/servicebanner.css';
import '@/styles/trainingbanner.css';
import '@/styles/workshopbanner.css';
import '@/styles/coursebanner.css';
import '@/styles/servicecards.css';
import '@/styles/trainingcards.css';
import '@/styles/productbanner.css';
import '@/styles/wellness.css';
import '@/styles/galleryimages.css';
import '@/styles/faq.css';
import '@/styles/contact.css';
import '@/styles/profile.css';
import '@/styles/storiesbanner.css';
import '@/styles/footer.css';
/* Styles that were inline <style> blocks inside PHP partials */
import '@/styles/extracted-inline.css';
/* Customer enquiry form + contact page layout */
import '@/styles/enquiry.css';

import App from '@/App';

window.bootstrap = bootstrap;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
