import ExploreServices from '@/components/ExploreServices';
import ServiceBookingModal from '@/components/modals/ServiceBookingModal';
import TrainingBanner from '@/sections/training/TrainingBanner';
import TrainingCards from '@/sections/training/TrainingCards';

export default function TrainingPage() {
  return (
    <>
      <TrainingBanner />
      <TrainingCards />
      <ExploreServices currentPage="training" />
      <ServiceBookingModal />
    </>
  );
}
