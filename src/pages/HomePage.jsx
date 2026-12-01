import React from 'react';
import SEOHead from '../components/SEOHead';

// Section 01: Hero
import HeroSection from '../components/HeroSection';

// Section 02: The Five-Phase Engineering Roadmap
import WhatIsConnectSection from '../components/WhatIsConnectSection';

// Section 03: Who Is This For?
import WhoIsThisForSection from '../components/WhoIsThisForSection';

// Section 05: Programs
import ProgramsSection from '../components/ProgramsSection';

// Section 06: Learning Journey (Flowing Undulating Wave Timeline)
import LearningJourneySection from '../components/LearningJourneySection';

// Section 07: Featured Projects
import ProjectsSection from '../components/ProjectsSection';

// Section 08: Internships (5-Gate Journey)
import InternshipsSection from '../components/InternshipsSection';

// Section 09: Student & Ambassador Pathways
import ApplicationSection from '../components/ApplicationSection';

// Section 10: Networking
import CommunityNetworkingSection from '../components/CommunityNetworkingSection';

// Section 11: Real Activity Gallery
import CommunityGallerySection from '../components/CommunityGallerySection';

// Section 12: Testimonials
import CommunityTestimonialsSection from '../components/CommunityTestimonialsSection';

// Section 13: Frequently Asked Questions
import FAQSection from '../components/FAQSection';

// Section 14: About Neo Minds (3 Core Principles)
import AboutSection from '../components/AboutSection';

// Section 15: Contact / Application Form
import JoinContactSection from '../components/JoinContactSection';

export default function HomePage({
  navigateTo,
  openJoinModal,
  onSelectProgram,
  onOpenDemo,
  onApplyInternship,
  hasCompletedAssessment,
  currentScore,
  skillBreakdown,
  onOpenAssessmentModal,
  onHeroAnimationComplete,
}) {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Neo Minds Tech Hub',
    url: 'https://neominds.dev/',
    description:
      'Neo Minds helps students build practical technology skills, work on real-world projects and explore industry opportunities through structured learning and campus communities.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
      logo: 'https://neominds.dev/images/neo_minds_logo.png',
      sameAs: [
        'https://www.linkedin.com/company/neomindstechhub/',
        'https://www.instagram.com/neomindstechhub',
        'https://x.com/neomindstechhub',
        'https://github.com/neomindstechhub/',
      ],
    },
  };

  return (
    <div className="home-page" id="home">
      <SEOHead
        title="Neo Minds Tech Hub | Practical Learning, Projects & Career Opportunities"
        description="Neo Minds helps students build practical technology skills, work on real-world projects and explore industry opportunities through structured learning and campus communities."
        canonicalUrl="/"
        schema={homeSchema}
      />

      {/* ── 01. HERO ── */}
      <HeroSection
        navigateTo={navigateTo}
        openJoinModal={openJoinModal}
        onOpenHowItWorks={() => {
          const el = document.getElementById('how-it-works');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onHeroAnimationComplete={onHeroAnimationComplete}
      />

      {/* ── 02. THE FIVE-PHASE ENGINEERING ROADMAP ── */}
      <WhatIsConnectSection navigateTo={navigateTo} />

      {/* ── 03. WHO IS THIS FOR? ── */}
      <WhoIsThisForSection navigateTo={navigateTo} />

      {/* ── 05. PROGRAMS ── */}
      <ProgramsSection
        navigateTo={navigateTo}
        onSelectProgram={onSelectProgram || (() => navigateTo('/programs'))}
      />

      {/* ── 06. LEARNING JOURNEY (FLOWING WAVE TIMELINE) ── */}
      <LearningJourneySection navigateTo={navigateTo} />

      {/* ── 07. FEATURED PROJECTS ── */}
      <ProjectsSection
        navigateTo={navigateTo}
        onOpenDemo={onOpenDemo}
      />

      {/* ── 08. INTERNSHIPS (5-GATE JOURNEY) ── */}
      <InternshipsSection
        navigateTo={navigateTo}
        onApplyInternship={onApplyInternship}
        hasCompletedAssessment={hasCompletedAssessment}
        currentScore={currentScore}
        skillBreakdown={skillBreakdown}
        onOpenAssessmentModal={onOpenAssessmentModal}
      />

      {/* ── 09. STUDENT & AMBASSADOR PATHWAYS ── */}
      <ApplicationSection />

      {/* ── 10. NETWORKING ── */}
      <CommunityNetworkingSection navigateTo={navigateTo} />

      {/* ── 11. GALLERY (REAL ACTIVITIES) ── */}
      <CommunityGallerySection />

      {/* ── 12. TESTIMONIALS ── */}
      <CommunityTestimonialsSection />

      {/* ── 13. FREQUENTLY ASKED QUESTIONS ── */}
      <FAQSection navigateTo={navigateTo} />

      {/* ── 14. ABOUT NEO MINDS ── */}
      <AboutSection onOpenJoinModal={openJoinModal} />

      {/* ── 15. CONTACT / APPLICATION FORM ── */}
      <JoinContactSection />
    </div>
  );
}
