import React from 'react';
import ProgramsSection from '../components/ProgramsSection';
import LearningJourneySection from '../components/LearningJourneySection';
import SEOHead from '../components/SEOHead';

export default function ProgramsPage({ navigateTo, onSelectProgram }) {
  const programsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Technology Programs | AI, Automation, Digital Marketing & Software | Neo Minds',
    url: 'https://neominds.dev/programs',
    description:
      'Explore Neo Minds programs in AI and automation, digital marketing, web development, software and emerging technologies.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="programs-page" id="programs-page">
      <SEOHead
        title="Technology Programs | AI, Automation, Digital Marketing & Software | Neo Minds"
        description="Explore Neo Minds programs in AI and automation, digital marketing, web development, software and emerging technologies."
        canonicalUrl="/programs"
        schema={programsSchema}
      />

      {/* SECTION 5 — PROGRAMS */}
      <ProgramsSection
        navigateTo={navigateTo}
        onSelectProgram={onSelectProgram}
      />

      {/* SECTION 6 — LEARNING JOURNEY (FLOWING WAVE TIMELINE) */}
      <LearningJourneySection navigateTo={navigateTo} />
    </div>
  );
}

