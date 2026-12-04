import AmeCategories from '@/sections/ame-crystals/AmeCategories';
import AmeCta from '@/sections/ame-crystals/AmeCta';
import AmeFaq from '@/sections/ame-crystals/AmeFaq';
import AmeGrid from '@/sections/ame-crystals/AmeGrid';
import AmeGuidance from '@/sections/ame-crystals/AmeGuidance';
import AmeHeroBanner from '@/sections/ame-crystals/AmeHeroBanner';
import AmeJourney from '@/sections/ame-crystals/AmeJourney';
import AmeSignatureCrystals from '@/sections/ame-crystals/AmeSignatureCrystals';
import AmeStories from '@/sections/ame-crystals/AmeStories';
import CrystalGuide from '@/sections/ame-crystals/CrystalGuide';

export default function AmeCrystalsPage() {
  return (
    <>
      <AmeHeroBanner />
      <AmeSignatureCrystals />
      <AmeJourney />
      <AmeCategories />
      <AmeGrid />
      <AmeGuidance />
      <CrystalGuide />
      <AmeStories />
      <AmeFaq />
      <AmeCta />
    </>
  );
}
