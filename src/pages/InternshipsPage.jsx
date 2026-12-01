import React from 'react';
import InternshipsSection from '../components/InternshipsSection';
import ApplicationSection from '../components/ApplicationSection';
import SEOHead from '../components/SEOHead';

export default function InternshipsPage({
  navigateTo,
  onApplyInternship,
  hasCompletedAssessment,
  currentScore,
  skillBreakdown,
  onOpenAssessmentModal,
}) {
  const internshipsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Student Internships & Industry Readiness | Neo Minds',
    url: 'https://neominds.dev/internships',
    description:
      'Explore the Neo Minds internship pathway, skill assessments, project evaluation and opportunities to build practical industry experience.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="internships-page" id="internships-page">
      <SEOHead
        title="Student Internships & Industry Readiness | Neo Minds"
        description="Explore the Neo Minds internship pathway, skill assessments, project evaluation and opportunities to build practical industry experience."
        canonicalUrl="/internships"
        schema={internshipsSchema}
      />

      {/* SECTION 8 — INTERNSHIPS (5 GATES) */}
      <InternshipsSection
        navigateTo={navigateTo}
        onApplyInternship={onApplyInternship}
        hasCompletedAssessment={hasCompletedAssessment}
        currentScore={currentScore}
        skillBreakdown={skillBreakdown}
        onOpenAssessmentModal={onOpenAssessmentModal}
      />

      {/* SECTION 9 — STUDENT & AMBASSADOR APPLICATION PATHWAYS */}
      <ApplicationSection />
    </div>
  );
}

