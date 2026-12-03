import React from 'react';
import SEOHead from '../components/SEOHead';
import { PageHero, InlineFAQ, PageCTA } from '../components/PageSections';
import {
  COLLEGES,
  CAMPUS_PROGRAM_STEPS,
  AMBASSADOR_PERKS,
  ECOSYSTEM_FAQS,
} from '../data/ecosystemData';
import '../styles/pages.css';

const CAMPUS_SUBNAV = (activePath) => [
  { label: 'Overview', path: '/campus', active: activePath === '/campus' },
  { label: 'Campus Chapters', path: '/campus/chapters', active: activePath === '/campus/chapters' },
  { label: 'Campus Ambassadors', path: '/campus/ambassadors', active: activePath === '/campus/ambassadors' },
  { label: 'College Partnerships', path: '/campus/partnerships', active: activePath === '/campus/partnerships' },
];

export function CampusChaptersPage({ navigateTo }) {
  return (
    <div className="nm-page">
      <SEOHead
        title="Campus Chapters | Structure & Activities | NeoMinds Tech Hub"
        description="Learn how NeoMinds Campus Chapters are structured, what weekly activities they run, and how students participate."
        canonicalUrl="/campus/chapters"
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Campus', path: '/campus' },
          { label: 'Chapters' },
        ]}
        title="NeoMinds Campus"
        accent="Chapters."
        lead="Student-operated technical chapters inside colleges focused on practical software builds, peer problem-solving, and industry readiness."
        primaryCta={{ label: 'Start a Chapter', path: '/join' }}
        secondaryCta={{ label: 'Apply as Ambassador', path: '/campus/ambassadors' }}
        subnav={CAMPUS_SUBNAV('/campus/chapters')}
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Structure & <span>activities.</span>
            </h2>

            <div className="nm-prose-stack">
              <p className="nm-body">
                Each chapter is led by appointed Campus Ambassadors with faculty coordination, organized into cross-disciplinary builder squads across AI, Web, Cloud, and Growth.
              </p>
              <ul className="nm-bullet-list">
                <li>Bi-weekly hands-on build sprints and architecture teardown sessions.</li>
                <li>Campus diagnostic skill assessments to benchmark student readiness.</li>
                <li>Direct mentorship channels to NeoMinds technical leads and office hours.</li>
                <li>Inter-college hackathons, demo days, and technical masterclasses.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Active campus <span>chapters.</span>
            </h2>
            <p className="nm-body">
              Participating colleges and student chapters currently listed in the NeoMinds network.
            </p>
          </div>

          <div className="nm-list-rows">
            {COLLEGES.map((col, idx) => (
              <div key={col.id} className="nm-list-row">
                <span className="nm-row-num">{String(idx + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="nm-row-title">{col.name}</h3>
                  <p className="nm-inline-meta" style={{ marginTop: '0.35rem' }}>
                    {col.city}, {col.state} · {col.members} members
                  </p>
                </div>
                <div className="nm-prose-stack" style={{ gap: '0.5rem' }}>
                  <p className="nm-body">{col.description}</p>
                  <p className="nm-inline-meta">Chapter Lead: {col.ambassador}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Launch a chapter at"
        accent="your college."
        description="Connect with our campus partnerships team to charter an official NeoMinds technical chapter."
        primaryLabel="Partner Your Campus"
        primaryPath="/join"
        secondaryLabel="Back to Campus"
        secondaryPath="/campus"
        navigateTo={navigateTo}
      />
    </div>
  );
}

export function CampusAmbassadorsPage({ navigateTo }) {
  return (
    <div className="nm-page">
      <SEOHead
        title="Campus Ambassador Program | Student Leadership | NeoMinds Tech Hub"
        description="Explore the NeoMinds Campus Ambassador role, eligibility criteria, responsibilities, benefits, and application process."
        canonicalUrl="/campus/ambassadors"
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Campus', path: '/campus' },
          { label: 'Ambassadors' },
        ]}
        title="Lead the builder movement on"
        accent="your campus."
        lead="NeoMinds Campus Ambassadors bridge student builders, college clubs, and industry mentors by organizing technical sessions and project cohorts."
        primaryCta={{ label: 'Apply as Ambassador', path: '/join' }}
        secondaryCta={{ label: 'Explore Chapters', path: '/campus/chapters' }}
        subnav={CAMPUS_SUBNAV('/campus/ambassadors')}
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Role & <span>eligibility.</span>
            </h2>

            <div className="nm-prose-stack">
              <p className="nm-body">
                The Campus Ambassador role is open to undergraduate engineering, CS, and technical students who are active in developer communities and ready to coordinate monthly build sessions.
              </p>
              <ul className="nm-bullet-list">
                <li>Coordinate NeoMinds technical sprints, demo days, and diagnostic assessment drives.</li>
                <li>Represent your institution at the NeoMinds Campus Ambassador Summit.</li>
                <li>Connect student project teams with mentors and internship readiness tracks.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Ambassador <span>benefits.</span>
            </h2>
            <p className="nm-body">
              Recognition, mentorship, and learning access provided to active Campus Ambassadors.
            </p>
          </div>

          <div className="nm-list-rows">
            {AMBASSADOR_PERKS.map((perk, idx) => (
              <div key={idx} className="nm-list-row">
                <span className="nm-row-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="nm-row-title">{perk.title}</h3>
                <p className="nm-body">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Ready to lead on"
        accent="campus?"
        description="Submit your Campus Ambassador application through our dedicated Join portal."
        primaryLabel="Apply Now"
        primaryPath="/join"
        secondaryLabel="Contact Team"
        secondaryPath="/contact"
        navigateTo={navigateTo}
      />
    </div>
  );
}

export function CampusPartnershipsPage({ navigateTo }) {
  return (
    <div className="nm-page">
      <SEOHead
        title="College Partnerships | Institutional Collaboration | NeoMinds Tech Hub"
        description="Understand the NeoMinds college partnership model, MoU rollout steps, and institutional collaboration opportunities."
        canonicalUrl="/campus/partnerships"
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Campus', path: '/campus' },
          { label: 'Partnerships' },
        ]}
        title="Partner your institution with"
        accent="NeoMinds."
        lead="We collaborate with university administrations, department heads, and training & placement cells to build practical engineering readiness."
        primaryCta={{ label: 'Partner Your Campus', path: '/join' }}
        secondaryCta={{ label: 'Explore Chapters', path: '/campus/chapters' }}
        subnav={CAMPUS_SUBNAV('/campus/partnerships')}
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Nine-step campus <span>rollout.</span>
            </h2>
            <p className="nm-body">
              A structured implementation sequence from initial college enquiry to student project delivery and internship readiness.
            </p>
          </div>

          <div className="nm-list-rows">
            {CAMPUS_PROGRAM_STEPS.map((item) => (
              <div key={item.step} className="nm-list-row">
                <span className="nm-row-num">{item.step}</span>
                <h3 className="nm-row-title">{item.title}</h3>
                <p className="nm-body">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InlineFAQ faqs={ECOSYSTEM_FAQS.campus} />

      <PageCTA
        title="Start a college"
        accent="partnership."
        description="Reach out with your institution details to schedule a discovery discussion with our academic partnerships team."
        primaryLabel="Submit Partnership Enquiry"
        primaryPath="/join"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
        navigateTo={navigateTo}
      />
    </div>
  );
}
