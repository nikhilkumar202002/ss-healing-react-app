import ContactSection from '@/sections/home/ContactSection';
import Counter from '@/sections/home/Counter';
import CtaBanner from '@/sections/home/CtaBanner';
import Faq from '@/sections/home/Faq';
import HomeAboutUs from '@/sections/home/HomeAboutUs';
import HomeBanner from '@/sections/home/HomeBanner';
import HomeGallery from '@/sections/home/HomeGallery';
import HomeProducts from '@/sections/home/HomeProducts';
import HomeServices from '@/sections/home/HomeServices';
import HomeTeam from '@/sections/home/HomeTeam';
import HomeTestimonials from '@/sections/home/HomeTestimonials';
import HomeWorkshop from '@/sections/home/HomeWorkshop';

export default function HomePage() {
  return (
    <>
      <HomeBanner />
      <HomeWorkshop />
      <HomeServices />
      <HomeTeam />
      <Counter />
      <HomeProducts />
      <HomeAboutUs />
      <CtaBanner />
      <HomeTestimonials />
      <HomeGallery />
      <Faq />
      <ContactSection />
    </>
  );
}
