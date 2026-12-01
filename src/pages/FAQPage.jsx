import React from 'react';
import FAQSection from '../components/FAQSection';
import SEOHead from '../components/SEOHead';

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is Neo Minds Tech Hub?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Neo Minds Tech Hub is an engineering and talent development platform that bridges the gap between collegiate education and modern industry demands through on-campus chapters, practical project sprints, diagnostic assessments, and mentorship.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does the five-gate internship journey work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The pathway consists of five transparent gates: 01 Apply, 02 Assess (skill diagnostic), 03 Shortlist (project code review), 04 Interview (architecture review), and 05 Internship (paid 8-to-12 week placement with startup partners).',
        },
      },
      {
        '@type': 'Question',
        name: 'Are the internships paid?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Our vetted partner startups and tech companies offer paid stipend internships with direct Pre-Placement Offer (PPO) opportunities based on verified contribution.',
        },
      },
    ],
  };

  return (
    <div className="faq-page" id="faq-page">
      <SEOHead
        title="Frequently Asked Questions | Neo Minds Tech Hub"
        description="Find answers about Neo Minds programs, assessments, projects, internships, student applications and campus ambassador opportunities."
        canonicalUrl="/faq"
        schema={faqSchema}
      />

      {/* SECTION 13 — FREQUENTLY ASKED QUESTIONS */}
      <FAQSection />
    </div>
  );
}

