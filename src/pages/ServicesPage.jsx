import CtaBanner from '@/sections/home/CtaBanner';
import ExploreServices from '@/components/ExploreServices';
import Faq from '@/sections/home/Faq';
import ServiceBanner from '@/sections/services/ServiceBanner';
import ServiceBookingModal from '@/components/modals/ServiceBookingModal';
import ServiceCards from '@/sections/services/ServiceCards';

export default function ServicesPage() {
  return (
    <>
      <ServiceBanner />
      <ServiceCards />
      <Faq />
      <CtaBanner />
      <ExploreServices currentPage="services" />
      <ServiceBookingModal />
    </>
  );
}
