import React from 'react';
import { useParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { PageHero, InlineFAQ, PageCTA } from '../components/PageSections';
import { PROGRAM_DETAILS, ECOSYSTEM_FAQS } from '../data/ecosystemData';
import '../styles/pages.css';

export default function ProgramDetailPage({ navigateTo }) {
  const { slug } = useParams();
  const program = PROGRAM_DETAILS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="nm-page">
        <SEOHead
          title="Program Not Found | NeoMinds Tech Hub"
          description="The requested NeoMinds program could not be found."
          canonicalUrl={`/programs/${slug || ''}`}
        />
        <PageHero
          breadcrumbs={[
            { label: 'Home', path: '/' },
            { label: 'Programs', path: '/programs' },
            { label: 'Not Found' },
          ]}
          title="Program not"
          accent="found."
          lead="The program track you requested does not match our current catalog."
          primaryCta={{ label: 'Browse All Programs', path: '/programs' }}
          navigateTo={navigateTo}
        />
      </div>
    );
  }

  return (
    <div className="nm-page">
      <SEOHead
        title={`${program.title} | Programs | NeoMinds Tech Hub`}
        description={program.description}
        canonicalUrl={`/programs/${program.slug}`}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Programs', path: '/programs' },
          { label: program.title },
        ]}
        title={program.title}
        lead={program.description}
        primaryCta={{ label: 'Apply for This Track', path: '/join' }}
        secondaryCta={{ label: 'Take Skill Assessment', path: '/skill-assessment' }}
        navigateTo={navigateTo}
      />

      {/* Editorial Overview: Duration, Audience, Eligibility, Stack */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <div>
              <h2 className="nm-h2">
                Track <span>overview.</span>
              </h2>
              <p className="nm-inline-meta" style={{ marginTop: '1rem' }}>
                {program.duration} · {program.commitment} · {program.level}
              </p>
            </div>

            <div className="nm-prose-stack">
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Who it is for:</strong> {program.audience}
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Eligibility:</strong> {program.eligibility}
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Tools covered:</strong> {program.tools.join(', ')}
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Target roles:</strong> {program.careers.join(', ')}
              </p>
              <ul className="nm-bullet-list">
                {(program.objectives || []).map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Modules */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Curriculum & <span>modules.</span>
            </h2>
            <p className="nm-body">
              Week-by-week progression from core fundamentals to a deployed production capstone.
            </p>
          </div>

          <div className="nm-list-rows">
            {program.modules.map((mod, idx) => (
              <div key={idx} className="nm-list-row">
                <span className="nm-row-num">{mod.week}</span>
                <h3 className="nm-row-title">{mod.title}</h3>
                <p className="nm-body">{mod.topics}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Assignments & Capstone */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Assignments & <span>capstone.</span>
            </h2>

            <div className="nm-prose-stack">
              <ul className="nm-bullet-list">
                {(program.assignments || []).map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
              <p className="nm-body" style={{ borderTop: '1px solid rgba(255, 106, 0, 0.35)', paddingTop: '1.1rem' }}>
                <strong style={{ color: '#FF6A00' }}>Capstone Project:</strong> {program.capstone}
              </p>
            </div>
          </div>
        </div>
      </section>

      <InlineFAQ faqs={program.faqs || ECOSYSTEM_FAQS.programs} />

      <PageCTA
        title="Enroll in"
        accent={program.title}
        description="Submit your application to join the upcoming cohort or benchmark your current readiness first."
        primaryLabel="Apply for Program"
        primaryPath="/join"
        secondaryLabel="All Programs"
        secondaryPath="/programs"
        navigateTo={navigateTo}
      />
    </div>
  );
}
