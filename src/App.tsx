import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { SolutionJourneySection } from './components/SolutionJourneySection';
import { ProductPreviewGallery } from './components/ProductPreviewGallery';
import { ExperiencesAndSelectorSection } from './components/ExperiencesAndSelectorSection';
import { TransformationAndAudienceSection } from './components/TransformationAndAudienceSection';
import { OfferAndDeliverySection } from './components/OfferAndDeliverySection';
import { FaqAndFinalSection } from './components/FaqAndFinalSection';
import { FooterAndLegal } from './components/FooterAndLegal';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#1C1726]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <StoryTimelineSection />
          <SolutionJourneySection />
          <ProductPreviewGallery />
          <ExperiencesAndSelectorSection />
          <TransformationAndAudienceSection />
          <OfferAndDeliverySection />
          <FaqAndFinalSection />
        </main>
        <FooterAndLegal />
      </div>
    </MotionConfig>
  );
}
