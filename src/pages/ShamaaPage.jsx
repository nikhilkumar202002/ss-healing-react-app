import ServiceBookingModal from '@/components/modals/ServiceBookingModal';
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
        {/*
          ==========================================================================
          5. Enduring Transformation (4 Pillars, Full Width 50px Padding, No Container)
          ==========================================================================
        */}
        <ShamaaEnduringTransformation />
        {/*
          ==========================================================================
          6. Frequently Asked Questions (Section 6 - Accordion)
          ==========================================================================
        */}
        <ShamaaFaq />
        {/*
          ==========================================================================
          7. Dedicated CTA Section ("Yoga Is for Everyone. Begin Where You Are.")
          ==========================================================================
        */}
        <ShamaaCta />
      </main>
      <ServiceBookingModal />
    </>
  );
}
