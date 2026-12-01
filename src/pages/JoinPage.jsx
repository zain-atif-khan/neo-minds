import React from 'react';
import JoinContactSection from '../components/JoinContactSection';
import SEOHead from '../components/SEOHead';

export default function JoinPage() {
  const joinSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Join Neo Minds | Student Applications & Partnerships',
    url: 'https://neominds.dev/join',
    description:
      'Apply to join Neo Minds as a student or campus ambassador, or contact the team about college and industry partnerships.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="join-page" id="join-page">
      <SEOHead
        title="Join Neo Minds | Student Applications & Partnerships"
        description="Apply to join Neo Minds as a student or campus ambassador, or contact the team about college and industry partnerships."
        canonicalUrl="/join"
        schema={joinSchema}
      />

      {/* SECTION 15 — DEDICATED DUAL PATHWAY APPLICATION & PARTNER FORM */}
      <JoinContactSection />
    </div>
  );
}

