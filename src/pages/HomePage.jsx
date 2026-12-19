import React from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { SegmentsSection } from '../components/SegmentsSection';
import { LogosSection } from '../components/LogosSection';
import { EcosystemSection } from '../components/EcosystemSection';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Footer } from '../components/Footer';
import { useHashScroll } from '../hooks/useHashScroll';

export function HomePage() {
  useHashScroll();
  return (
    <MotionConfig reducedMotion="user">
      <div className="aza-app">
        <Navbar activePage="home" defaultNavTheme="green" />
        <main>
          <HeroSection />
          <FeaturesSection />
          <SegmentsSection />
          <LogosSection />
          <EcosystemSection />
          <PreFooterCTA />
        </main>
        <Footer activePage="home" />
      </div>
    </MotionConfig>
  );
}
