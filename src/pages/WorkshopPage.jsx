import ExploreServices from '@/components/ExploreServices';
import WorkshopBanner from '@/sections/workshop/WorkshopBanner';
import WorkshopCards from '@/sections/workshop/WorkshopCards';

export default function WorkshopPage() {
  return (
    <>
      <WorkshopBanner />
      <WorkshopCards />
      <ExploreServices currentPage="workshop" />
    </>
  );
}
