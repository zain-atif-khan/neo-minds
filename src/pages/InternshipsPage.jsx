import React from 'react';
import SEOHead from '../components/SEOHead';
import { PageHero, InlineFAQ, PageCTA } from '../components/PageSections';
import {
  HOW_IT_WORKS_STEPS,
  PIPELINE_STEPS,
  INTERNSHIPS,
  INDUSTRY_BENEFITS,
  ECOSYSTEM_FAQS,
} from '../data/ecosystemData';
import '../styles/pages.css';

export default function InternshipsPage({
  navigateTo,
  onApplyInternship,
  hasCompletedAssessment,
  currentScore,
  onOpenAssessmentModal,
}) {
  const internshipsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Student Internships & Engineering Pathway | NeoMinds Tech Hub',
    url: 'https://neominds.dev/internships',
    description:
      'Explore the NeoMinds five-phase engineering roadmap, 5-gate qualification process, skill assessment, and verified internship opportunities.',
  };

  return (
    <div className="nm-page internships-page" id="internships-page">
      <SEOHead
        title="Student Internships & Qualification Pathway | NeoMinds Tech Hub"
        description="Understand how NeoMinds connects diagnostic skill assessments, real-world project proof, and mentor evaluation to verified industry internship pipelines."
        canonicalUrl="/internships"
        schema={internshipsSchema}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Internships' }]}
        title="Qualification earned through"
        accent="verified work."
        lead="NeoMinds separates training, project builds, and internship selection into transparent milestones—so companies evaluate your live engineering output rather than CV keywords."
        primaryCta={{
          label: hasCompletedAssessment ? `Assessment Score: ${currentScore}%` : 'Take Skill Assessment',
          onClick: () => (onOpenAssessmentModal ? onOpenAssessmentModal() : navigateTo('/skill-assessment')),
        }}
        secondaryCta={{ label: 'Apply for Qualification', path: '/join' }}
        navigateTo={navigateTo}
      />

      {/* Sequential Pathway Distinction */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              How the pathway <span>works.</span>
            </h2>

            <div className="nm-prose-stack">
              <p className="nm-body">
                Training and project builds develop verified engineering capability. Internship shortlisting and employment decisions depend on diagnostic benchmarks, portfolio reviews, and partner interviews—never automated guarantees.
              </p>
              <ul className="nm-bullet-list">
                <li><strong style={{ color: '#F5F5F5' }}>01 Training:</strong> Close baseline gaps through structured workflows and mentor feedback.</li>
                <li><strong style={{ color: '#F5F5F5' }}>02 Project Experience:</strong> Ship deployed applications and public GitHub repositories.</li>
                <li><strong style={{ color: '#F5F5F5' }}>03 Internship Eligibility:</strong> Benchmark problem solving, APIs, and system logic in our diagnostic evaluation.</li>
                <li><strong style={{ color: '#F5F5F5' }}>04 Partner Interviews:</strong> Verified hiring partners interview shortlisted builders for open roles.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Five-Phase Engineering Roadmap */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Five-phase engineering <span>roadmap.</span>
            </h2>
            <p className="nm-body">
              The sequential progression taking students from baseline evaluation to production software and industry placement readiness.
            </p>
          </div>

          <div className="nm-list-rows">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="nm-list-row">
                <span className="nm-row-num">{step.number}</span>
                <div>
                  <h3 className="nm-row-title">{step.title}</h3>
                  <p className="nm-inline-meta" style={{ marginTop: '0.3rem' }}>{step.tagline}</p>
                </div>
                <div className="nm-prose-stack" style={{ gap: '0.5rem' }}>
                  <p className="nm-body">{step.description}</p>
                  <p className="nm-inline-meta">Outcomes: {step.outcomes.join(' · ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Gate Qualification Sequence */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Five-gate <span>qualification.</span>
            </h2>
            <p className="nm-body">
              Every applicant progresses through five clear evaluation gates before matching with partner engineering teams.
            </p>
          </div>

          <div className="nm-list-rows">
            {PIPELINE_STEPS.map((gate) => (
              <div key={gate.step} className="nm-list-row">
                <span className="nm-row-num">{gate.step}</span>
                <h3 className="nm-row-title">{gate.title}</h3>
                <p className="nm-body">{gate.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Internship Roles List */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Sample verified <span>roles.</span>
            </h2>
            <p className="nm-body">
              Representative internship tracks across partner startups and engineering teams. Selection depends on diagnostic qualification and partner interviews.
            </p>
          </div>

          <div className="nm-list-rows">
            {INTERNSHIPS.map((role, idx) => (
              <div key={role.id} className="nm-list-row">
                <span className="nm-row-num">{String(idx + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="nm-row-title">{role.title}</h3>
                  <p className="nm-inline-meta" style={{ marginTop: '0.35rem' }}>
                    {role.company} · {role.location} · {role.duration}
                  </p>
                </div>
                <div className="nm-prose-stack" style={{ gap: '0.75rem' }}>
                  <p className="nm-body">{role.description}</p>
                  <p className="nm-inline-meta">
                    Skills: {role.skills.join(' · ')} — {role.eligibility}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="nm-btn-secondary"
                      onClick={() => (onApplyInternship ? onApplyInternship(role) : navigateTo('/join'))}
                    >
                      Apply for Consideration
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Partner Connections */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Why hiring partners trust <span>NeoMinds.</span>
            </h2>
            <ul className="nm-bullet-list">
              {INDUSTRY_BENEFITS.map((b, i) => (
                <li key={i}>
                  <strong style={{ color: '#F5F5F5' }}>{b.title}:</strong> {b.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <InlineFAQ faqs={ECOSYSTEM_FAQS.internships} />

      <PageCTA
        title="Ready for the"
        accent="skill benchmark?"
        description="Take the diagnostic skill assessment or apply directly to enter the NeoMinds qualification pipeline."
        primaryLabel="Start Assessment"
        primaryPath="/skill-assessment"
        secondaryLabel="Apply Now"
        secondaryPath="/join"
        navigateTo={navigateTo}
      />
    </div>
  );
}
