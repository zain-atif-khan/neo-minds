import React from 'react';
import SEOHead from '../components/SEOHead';
import { PageHero, PageCTA } from '../components/PageSections';
import { SKILL_ASSESSMENT_DATA } from '../data/ecosystemData';
import '../styles/pages.css';

export default function SkillAssessmentPage({
  navigateTo,
  hasCompletedAssessment,
  currentScore,
  skillBreakdown,
  onOpenAssessmentModal,
}) {
  const breakdown = skillBreakdown || SKILL_ASSESSMENT_DATA.breakdown;

  return (
    <div className="nm-page">
      <SEOHead
        title="Diagnostic Skill Assessment | NeoMinds Tech Hub"
        description="Benchmark your practical engineering skills across AI Fundamentals, Prompt Engineering, APIs & Webhooks, Automation Logic, and Problem Solving."
        canonicalUrl="/skill-assessment"
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Internships', path: '/internships' },
          { label: 'Skill Assessment' },
        ]}
        title="Benchmark your real"
        accent="engineering readiness."
        lead="Our diagnostic evaluation maps your practical strengths and technical blind spots across core modern engineering domains."
        primaryCta={{
          label: hasCompletedAssessment ? 'Retake Diagnostic Quiz' : 'Launch Skill Assessment',
          onClick: () => onOpenAssessmentModal && onOpenAssessmentModal(),
        }}
        secondaryCta={{ label: 'View Internship Pathway', path: '/internships' }}
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Evaluated <span>competencies.</span>
            </h2>
            <p className="nm-body">
              {hasCompletedAssessment
                ? `Your latest recorded readiness score is ${currentScore}%. Review domain benchmarks below or retake the diagnostic.`
                : 'Five practical domains tested in the diagnostic benchmark.'}
            </p>
          </div>

          <div className="nm-list-rows">
            {breakdown.map((item, idx) => (
              <div key={item.skill} className="nm-list-row">
                <span className="nm-row-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="nm-row-title">{item.skill}</h3>
                <p className="nm-body">
                  {hasCompletedAssessment
                    ? `Current benchmark: ${item.score}% (${item.status}).`
                    : `Evaluates practical fluency in ${item.skill.toLowerCase()} with scenario-based engineering questions.`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Close your gaps with"
        accent="guided builds."
        description="Use your assessment insights to choose a matching NeoMinds program track or submit your portfolio."
        primaryLabel="Explore Programs"
        primaryPath="/programs"
        secondaryLabel="Apply to Join"
        secondaryPath="/join"
        navigateTo={navigateTo}
      />
    </div>
  );
}
