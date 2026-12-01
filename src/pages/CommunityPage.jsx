import React from 'react';
import CommunityNetworkingSection from '../components/CommunityNetworkingSection';
import CommunityGallerySection from '../components/CommunityGallerySection';
import CommunityTestimonialsSection from '../components/CommunityTestimonialsSection';
import CampusNetworkSection from '../components/CampusNetworkSection';
import EventsSection from '../components/EventsSection';
import SEOHead from '../components/SEOHead';

export default function CommunityPage({ navigateTo, onSelectCollege }) {
  const communitySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Neo Minds Community | Networking, Events & Student Experiences',
    url: 'https://neominds.dev/community',
    description:
      'Explore the Neo Minds community, student networking, campus activities, events and real experiences.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="community-page" id="community-page">
      <SEOHead
        title="Neo Minds Community | Networking, Events & Student Experiences"
        description="Explore the Neo Minds community, student networking, campus activities, events and real experiences."
        canonicalUrl="/community"
        schema={communitySchema}
      />

      {/* SECTION 10 — NETWORKING */}
      <CommunityNetworkingSection navigateTo={navigateTo} />

      {/* CAMPUS NETWORK CHAPTERS */}
      <CampusNetworkSection
        navigateTo={navigateTo}
        onSelectCollege={onSelectCollege}
      />

      {/* SECTION 11 — ASYMMETRIC REAL ACTIVITY GALLERY */}
      <CommunityGallerySection />

      {/* SECTION 12 — EDITORIAL TESTIMONIALS */}
      <CommunityTestimonialsSection />

      {/* LIVE CAMPUS EVENTS & WORKSHOPS */}
      <EventsSection />
    </div>
  );
}

