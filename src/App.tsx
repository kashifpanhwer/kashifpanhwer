/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import { WhyHireMeSection } from './components/WhyHireMeSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProjectDiscussionCTA } from './components/ProjectDiscussionCTA';
import { MarqueeBanner } from './components/MarqueeBanner';
import { BlogSection } from './components/BlogSection';
import { SocialProfilesSection } from './components/SocialProfilesSection';
import { FooterSection } from './components/FooterSection';
import { GetStartedModal } from './components/GetStartedModal';
import { OpenToolsModal } from './components/OpenToolsModal';
import { ProtectionGuard } from './components/ProtectionGuard';
import { SEOManager } from './components/SEOManager';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isToolsModalOpen, setIsToolsModalOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'tools') {
      setIsToolsModalOpen(true);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-outfit antialiased flex flex-col justify-between selection:bg-[#FF532A] selection:text-white">
      {/* Dynamic SEO Title & Meta Description Manager */}
      <SEOManager isToolsModalOpen={isToolsModalOpen} />

      {/* Floating Pill Capsule Navigation Header (Exact Reference Match) */}
      <Navbar
        onOpenHireMe={() => setIsModalOpen(true)}
        onOpenTools={() => setIsToolsModalOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {/* 1. Hero Stage with Orange Arch & Cutout Portrait */}
        <HeroSection 
          onOpenHireMe={() => setIsModalOpen(true)} 
          onOpenTools={() => setIsToolsModalOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* 2. My Services Section (Dark Charcoal #111111 with Orange Highlight Card) */}
        <ServicesSection 
          onOpenHireMe={() => setIsModalOpen(true)} 
          onNavigatePortfolio={() => handleNavigate('portfolio')}
        />

        {/* 3. My Work Experience Section (Vertical Timeline with Dotted Line & Orange Rings) */}
        <WorkExperienceSection />

        {/* 4. Why You Hire Me for Your Next Projects? Section (Orange Circle + Doodles + Stats) */}
        <WhyHireMeSection 
          onOpenHireMe={() => setIsModalOpen(true)} 
          onOpenTools={() => setIsToolsModalOpen(true)}
        />

        {/* 5. Portfolio Section (Device Mockup Carousel & Category Filters) */}
        <PortfolioSection 
          onOpenToolsModal={() => setIsToolsModalOpen(true)} 
        />

        {/* 6. Testimonials that Speak to My Results (Dark Section with 5.0 Star Ratings) */}
        <TestimonialsSection />

        {/* 7. Have An Awesome Project Idea? Let's Discuss CTA */}
        <ProjectDiscussionCTA 
          onOpenHireMe={() => setIsModalOpen(true)} 
        />

        {/* 8. Vibrant Orange Continuous Running Ticker / Marquee Banner */}
        <MarqueeBanner />

        {/* 9. From My Blog Post & Visual Insights Section */}
        <BlogSection 
          onOpenToolsModal={() => setIsToolsModalOpen(true)} 
        />

        {/* 10. Social Profiles Showcase (Realistic TikTok & Instagram App Interfaces) */}
        <SocialProfilesSection />
      </main>

      {/* 10. Footer Section ("Let's Connect there" + 4-Column Layout) */}
      <FooterSection
        onOpenHireMe={() => setIsModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Contact / Hire Me Modal */}
      <GetStartedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Tools & Projects Full Catalog Modal */}
      <OpenToolsModal
        isOpen={isToolsModalOpen}
        onClose={() => setIsToolsModalOpen(false)}
      />

      {/* Code & Content Protection Guard */}
      <ProtectionGuard />
    </div>
  );
}
