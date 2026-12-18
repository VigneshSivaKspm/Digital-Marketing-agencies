import React, { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import { Header } from './components/Header';
import { MobileNavigation } from './components/MobileNavigation';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { CapabilityStrip } from './sections/CapabilityStrip';
import { CreativePortfolio } from './sections/CreativePortfolio';
import { Services } from './sections/Services';
import { PerformanceMarketing } from './sections/PerformanceMarketing';
import { SocialMediaStudio } from './sections/SocialMediaStudio';
import { SearchOptimisation } from './sections/SearchOptimisation';
import { BrandStrategy } from './sections/BrandStrategy';
import { VideoProduction } from './sections/VideoProduction';
import { AcquisitionJourney } from './sections/AcquisitionJourney';
import { MarketingAnalytics } from './sections/MarketingAnalytics';
import { IndustrySolutions } from './sections/IndustrySolutions';
import { CaseStudies } from './sections/CaseStudies';
import { MarketingPackages } from './sections/MarketingPackages';
import { MarketingChannels } from './sections/MarketingChannels';
import { CampaignMethodology } from './sections/CampaignMethodology';
import { About } from './sections/About';
import { Statistics } from './sections/Statistics';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Team } from './sections/Team';
import { Insights } from './sections/Insights';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { ConversionBanner } from './sections/ConversionBanner';
import { Contact } from './sections/Contact';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('work');
  const mobileMenuTriggerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AOS.init({
      duration: prefersReducedMotion ? 0 : 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    const sectionIds = ['work', 'services', 'strategy', 'industries', 'about'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#242424]">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onOpenMobileMenu={(e) => {
          mobileMenuTriggerRef.current = e.currentTarget;
          setMobileMenuOpen(true);
        }}
      />

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        returnFocusRef={mobileMenuTriggerRef}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <CapabilityStrip />
        <CreativePortfolio />
        <Services />
        <PerformanceMarketing />
        <SocialMediaStudio />
        <SearchOptimisation />
        <BrandStrategy />
        <VideoProduction />
        <AcquisitionJourney />
        <MarketingAnalytics />
        <IndustrySolutions />
        <CaseStudies />
        <MarketingPackages />
        <MarketingChannels />
        <CampaignMethodology />
        <About />
        <Statistics />
        <WhyChooseUs />
        <Team />
        <Insights />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
