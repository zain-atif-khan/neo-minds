import React from 'react';
import AboutSection from '../components/AboutSection';
import SEOHead from '../components/SEOHead';

export default function AboutPage({ openJoinModal }) {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Neo Minds Tech Hub | Bridging College to Industry',
    url: 'https://neominds.dev/about',
    description:
      'Learn about Neo Minds and its mission to help students build practical skills, create real project proof and prepare for industry opportunities.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="about-page" id="about-page">
      <SEOHead
        title="About Neo Minds Tech Hub | Bridging College to Industry"
        description="Learn about Neo Minds and its mission to help students build practical skills, create real project proof and prepare for industry opportunities."
        canonicalUrl="/about"
        schema={aboutSchema}
      />

      {/* SECTION 14 — ABOUT NEO MINDS (3 PRINCIPLES: PRACTICAL, PROOF, CAMPUS TO CAREER) */}
      <AboutSection onOpenJoinModal={openJoinModal} />
    </div>
  );
}

