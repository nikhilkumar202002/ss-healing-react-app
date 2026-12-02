/**
 * Explore Other Services (was common/explore-services.php)
 * Shown at the bottom of each service page. Lists buttons to the other
 * service pages, hiding the one currently being viewed.
 */
import { Fragment } from 'react';
import Button from '@/components/Button';

const EXPLORE_SERVICES = [
  { key: 'services', label: 'Healings', url: '/services' },
  { key: 'training', label: 'Training', url: '/training' },
  { key: 'courses', label: 'Holistic Transformation Program', url: '/course' },
  { key: 'workshop', label: 'Workshops', url: '/workshop' },
];

export default function ExploreServices({ currentPage = '' }) {
  const links = EXPLORE_SERVICES.filter((link) => link.key !== currentPage);
  return (
    <section className="explore-services-section" id="exploreServices" aria-label="Explore Our Other Services">
      <div className="container">
        <div className="explore-services-inner text-center">
          <h2 className="explore-services-title">
            Explore Our Other <em>Services</em>
          </h2>
          <div className="explore-services-buttons">
            {links.map((link, i) => (
              <Fragment key={link.key}>
                {i > 0 && ' '}
                <Button text={link.label} url={link.url} className="Btn-Explore-Service" />
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
