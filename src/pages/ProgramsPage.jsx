import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProgramsSection from '../components/ProgramsSection';
import SEOHead from '../components/SEOHead';
import { PageHero, InlineFAQ, PageCTA } from '../components/PageSections';
import { PROGRAM_DETAILS, ECOSYSTEM_FAQS } from '../data/ecosystemData';
import '../styles/pages.css';

export default function ProgramsPage({ navigateTo }) {
  const programsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Technology Programs | AI, Automation, Digital Marketing & Software | NeoMinds Tech Hub',
    url: 'https://neominds.dev/programs',
    description:
      'Explore NeoMinds programs in AI & Automation, Digital Marketing, Web & Software, and Emerging Technology.',
  };

  return (
    <div className="nm-page programs-page" id="programs-page">
      <SEOHead
        title="Technology Programs | AI, Automation, Web & Emerging Tech | NeoMinds Tech Hub"
        description="Explore NeoMinds practical engineering programs in AI & Automation, Digital Marketing, Web & Software, and Emerging Technology."
        canonicalUrl="/programs"
        schema={programsSchema}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Programs' }]}
        title="Practical programs built for"
        accent="real engineering."
        lead="Every NeoMinds track bridges academic theory and production software through hands-on workflows, mentor reviews, and deployable project proof."
        primaryCta={{ label: 'Apply for a Program', path: '/join' }}
        secondaryCta={{ label: 'Take Skill Assessment', path: '/skill-assessment' }}
        navigateTo={navigateTo}
      />

      {/* Interactive BounceCards (Desktop) / Scroll-Stack (Mobile) Showcase */}
      <ProgramsSection
        navigateTo={navigateTo}
        onSelectProgram={(program) => navigateTo(`/programs/${program.id}`)}
      />

      {/* Programs Typographic Index (Zero Cards) */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.5rem' }}>
            <h2 className="nm-h2">
              Program <span>tracks.</span>
            </h2>
            <p className="nm-body">
              Select a track to inspect its syllabus modules, tools covered, weekly pace, and capstone build.
            </p>
          </div>

          <div className="nm-list-rows">
            {PROGRAM_DETAILS.map((prog) => (
              <div
                key={prog.id}
                role="button"
                tabIndex={0}
                className="nm-list-row nm-list-row--clickable"
                onClick={() => navigateTo(prog.detailPath)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigateTo(prog.detailPath);
                  }
                }}
              >
                <span className="nm-row-num">{prog.number}</span>
                <div>
                  <h3 className="nm-row-title">{prog.title}</h3>
                  <p className="nm-inline-meta" style={{ marginTop: '0.35rem' }}>
                    {prog.duration} · {prog.commitment} · {prog.level}
                  </p>
                </div>
                <div className="nm-prose-stack" style={{ gap: '0.75rem' }}>
                  <p className="nm-body">{prog.description}</p>
                  <p className="nm-inline-meta">Tools: {prog.tools.join(' · ')}</p>
                  <span className="nm-text-link">
                    View Syllabus <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Editorial Methodology */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <div>
              <h2 className="nm-h2">
                How learning turns into <span>capability.</span>
              </h2>
            </div>

            <div className="nm-prose-stack">
              <p className="nm-body">
                Sessions focus on modern production toolchains—n8n automation workflows, React and Next.js interfaces, PostgreSQL schemas, and edge telemetry—rather than passive slide lectures.
              </p>
              <p className="nm-body">
                Every participant completes a diagnostic baseline first, builds hands-on weekly assignments reviewed by industry mentors, and ships a deployed capstone repository as verifiable proof of skill.
              </p>
              <ul className="nm-bullet-list">
                <li>Diagnostic evaluation before cohort start to identify specific skill gaps.</li>
                <li>Weekly project-based builds with mentor architecture critiques.</li>
                <li>Beginner-friendly entry in AI & Automation and Digital Marketing; intermediate/advanced prerequisites in Web & Software and Emerging Technology.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InlineFAQ faqs={ECOSYSTEM_FAQS.programs} />

      <PageCTA
        title="Ready to start"
        accent="building?"
        description="Complete the diagnostic skill benchmark or submit your program application to join the next cohort."
        primaryLabel="Apply Now"
        primaryPath="/join"
        secondaryLabel="Explore Internships"
        secondaryPath="/internships"
        navigateTo={navigateTo}
      />
    </div>
  );
}
