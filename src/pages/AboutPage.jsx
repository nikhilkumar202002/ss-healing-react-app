import AboutBanner from '@/sections/about/AboutBanner';
import AboutOurIdentity from '@/sections/about/AboutOurIdentity';
import AboutOurJourney from '@/sections/about/AboutOurJourney';
import AboutTheHealing from '@/sections/about/AboutTheHealing';
import AboutVisionMission from '@/sections/about/AboutVisionMission';
import Counter from '@/sections/home/Counter';

export default function AboutPage() {
  return (
    <>
      <AboutBanner />
      <AboutTheHealing />
      <Counter />
      <AboutOurJourney />
      <AboutVisionMission />
      <AboutOurIdentity />
    </>
  );
}
