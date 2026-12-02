/**
 * Routes – the same clean URLs and aliases the PHP site served through
 * .htaccess / router.php.
 */
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import { PAGES } from '@/config/site';

import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import AmeCrystalsPage from '@/pages/AmeCrystalsPage';
import ContactPage from '@/pages/ContactPage';
import CoursePage from '@/pages/CoursePage';
import CustomerStoriesPage from '@/pages/CustomerStoriesPage';
import ServicesPage from '@/pages/ServicesPage';
import ShamaaPage from '@/pages/ShamaaPage';
import SravantiPage from '@/pages/SravantiPage';
import SreeparvathyPage from '@/pages/SreeparvathyPage';
import TrainingPage from '@/pages/TrainingPage';
import WorkshopPage from '@/pages/WorkshopPage';

const ROUTES = [
  { page: PAGES.home, Component: HomePage },
  { page: PAGES.about, Component: AboutPage },
  { page: PAGES.ameCrystals, Component: AmeCrystalsPage },
  { page: PAGES.contact, Component: ContactPage },
  { page: PAGES.course, Component: CoursePage },
  { page: PAGES.stories, Component: CustomerStoriesPage },
  { page: PAGES.services, Component: ServicesPage },
  { page: PAGES.shamaa, Component: ShamaaPage },
  { page: PAGES.sravanti, Component: SravantiPage },
  { page: PAGES.sreeparvathy, Component: SreeparvathyPage },
  { page: PAGES.training, Component: TrainingPage },
  { page: PAGES.workshop, Component: WorkshopPage },
];

/**
 * Old links: "/aboutus.php" → "/aboutus", "/index(.php)" → "/" (the 301s in .htaccess).
 * Any other unknown URL shows the homepage, like router.php did.
 */
function Fallback() {
  const { pathname, search, hash } = useLocation();
  const clean = pathname.replace(/\/+$/, '');
  if (/\.php$/i.test(clean) || /^\/index$/i.test(clean)) {
    const target = clean.replace(/\.php$/i, '').replace(/^\/index$/i, '/') || '/';
    return <Navigate to={`${target}${search}${hash}`} replace />;
  }
  return (
    <Layout page={PAGES.home}>
      <HomePage />
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      {ROUTES.flatMap(({ page, Component }) =>
        page.paths.map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <Layout page={page}>
                <Component />
              </Layout>
            }
          />
        ))
      )}
      {/* gallery.php permanently redirected to the Âme Crystals page */}
      <Route path="/gallery" element={<Navigate to="/ame-crystals" replace />} />
      <Route path="*" element={<Fallback />} />
    </Routes>
  );
}
