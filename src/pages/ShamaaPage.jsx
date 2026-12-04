import ShamaaBanner from '@/sections/shamaa/ShamaaBanner';
import ShamaaCta from '@/sections/shamaa/ShamaaCta';
import ShamaaEnduringTransformation from '@/sections/shamaa/ShamaaEnduringTransformation';
import ShamaaFaq from '@/sections/shamaa/ShamaaFaq';
import ShamaaGuidedExperience from '@/sections/shamaa/ShamaaGuidedExperience';
import ShamaaWellnessAbout from '@/sections/shamaa/ShamaaWellnessAbout';
import ShamaaWellnessOfferings from '@/sections/shamaa/ShamaaWellnessOfferings';

export default function ShamaaPage() {
  return (
    <>
      <main className="shamaa-page-content" id="shamaaPageContent">
        <ShamaaBanner />
        <ShamaaWellnessAbout />
        <ShamaaWellnessOfferings />
        <ShamaaGuidedExperience />
        <ShamaaEnduringTransformation />
        <ShamaaFaq />
        <ShamaaCta />
      </main>
    </>
  );
}
