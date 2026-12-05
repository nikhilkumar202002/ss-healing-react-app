import AboutBanner from '@/sections/about/AboutBanner';
import AboutOurIdentity from '@/sections/about/AboutOurIdentity';
import AboutOurJourney from '@/sections/about/AboutOurJourney';
import AboutTheHealing from '@/sections/about/AboutTheHealing';
import AboutVisionMission from '@/sections/about/AboutVisionMission';

export default function AboutPage() {
  return (
    <>
      <AboutBanner />
      <AboutTheHealing />
      <AboutOurJourney />
      <AboutVisionMission />
      <AboutOurIdentity />
    </>
  );
}
