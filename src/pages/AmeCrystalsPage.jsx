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
      {/*
        ==========================================================================
        1. Âme Crystals Hero Banner
        ==========================================================================
      */}
      <AmeHeroBanner />
      {/*
        ==========================================================================
        2. A Crystal with a Purpose (Left Content | Right Gallery Image)
        ==========================================================================
      */}
      <AmeSignatureCrystals />
      {/*
        ==========================================================================
        2.5 The Âme Selection Journey Process Flow
        ==========================================================================
      */}
      <AmeJourney />
      {/*
        ==========================================================================
        3. Curated Crystal Categories Swiper Slider
        ==========================================================================
      */}
      <AmeCategories />
      {/*
        ==========================================================================
        4. Personalised Crystal Grids (Left Image | Right Content)
        ==========================================================================
      */}
      <AmeGrid />
      {/*
        ==========================================================================
        5. Lifelong Crystal Guidance & Care (Left Image | Right Content)
        ==========================================================================
      */}
      <AmeGuidance />
      {/*
        ==========================================================================
        5.5 Crystal Guide (2 Columns on White Background)
        ==========================================================================
      */}
      <CrystalGuide />
      {/*
        ==========================================================================
        6. When the Right Crystal Finds Its Soulmate (Left Content | Right Image)
        ==========================================================================
      */}
      <AmeStories />
      {/*
        ==========================================================================
        7. Crystal Frequently Asked Questions
        ==========================================================================
      */}
      <AmeFaq />
      {/*
        ==========================================================================
        8. Dedicated Âme Crystals CTA Banner ("Let Your Crystal Find You.")
        ==========================================================================
      */}
      <AmeCta />
    </>
  );
}
