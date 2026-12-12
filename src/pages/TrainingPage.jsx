import ExploreServices from '@/components/ExploreServices';
import TrainingBanner from '@/sections/training/TrainingBanner';
import TrainingCards from '@/sections/training/TrainingCards';
import CorporateTraining from '@/sections/training/CorporateTraining';

export default function TrainingPage() {
  return (
    <>
      <TrainingBanner />
      <TrainingCards />
      <CorporateTraining />
      <ExploreServices currentPage="training" />
    </>
  );
}
