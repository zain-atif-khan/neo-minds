import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PageHero, InlineFAQ, PageCTA } from '../components/PageSections';
import {
  CAMPUS_PROGRAM_STEPS,
  AMBASSADOR_PERKS,
  EVENTS,
  ECOSYSTEM_FAQS,
} from '../data/ecosystemData';
import '../styles/pages.css';

export default function CampusPage({ navigateTo }) {
  const campusSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Campus Chapters, Ambassadors & College Partnerships | NeoMinds Tech Hub',
    url: 'https://neominds.dev/campus',
    description:
      'Explore NeoMinds Campus Chapters, student ambassador leadership, college partnerships, and technical build sessions.',
  };

  return (
    <div className="nm-page campus-page" id="campus-page">
      <SEOHead
        title="Campus Ecosystem | Chapters, Ambassadors & Partnerships | NeoMinds Tech Hub"
        description="Build a NeoMinds Campus Chapter, apply as a Student Ambassador, or partner your college to launch hands-on engineering sprints and hackathons."
        canonicalUrl="/campus"
        schema={campusSchema}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Campus' }]}
        title="Campus tech hubs led by"
        accent="student builders."
        lead="NeoMinds Campus Chapters bring peer builder squads, technical workshops, mentor office hours, and industry project sprints directly inside college campuses."
        primaryCta={{ label: 'Partner Your Campus', path: '/join' }}
        secondaryCta={{ label: 'Become an Ambassador', path: '/campus/ambassadors' }}
        subnav={[
          { label: 'Overview', path: '/campus', active: true },
          { label: 'Campus Chapters', path: '/campus/chapters' },
          { label: 'Campus Ambassadors', path: '/campus/ambassadors' },
          { label: 'College Partnerships', path: '/campus/partnerships' },
        ]}
        navigateTo={navigateTo}
      />

      {/* Campus Pillars Index */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              How the campus ecosystem <span>operates.</span>
            </h2>
            <p className="nm-body">
              Three connected layers turn academic campuses into active engineering communities.
            </p>
          </div>

          <div className="nm-list-rows">
            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/campus/chapters')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/campus/chapters'); } }}
            >
              <span className="nm-row-num">01</span>
              <h3 className="nm-row-title">NeoMinds Campus Chapters</h3>
              <div className="nm-prose-stack" style={{ gap: '0.6rem' }}>
                <p className="nm-body">
                  Official student-run technical clubs hosting bi-weekly build sprints, peer code reviews, and collaborative problem briefs.
                </p>
                <span className="nm-text-link">Explore Chapter Structure <ArrowUpRight size={15} /></span>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/campus/ambassadors')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/campus/ambassadors'); } }}
            >
              <span className="nm-row-num">02</span>
              <h3 className="nm-row-title">Campus Ambassador Program</h3>
              <div className="nm-prose-stack" style={{ gap: '0.6rem' }}>
                <p className="nm-body">
                  Student leaders who direct campus workshops, onboard peers into diagnostic assessments, and coordinate hackathons.
                </p>
                <span className="nm-text-link">View Ambassador Role <ArrowUpRight size={15} /></span>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/campus/partnerships')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/campus/partnerships'); } }}
            >
              <span className="nm-row-num">03</span>
              <h3 className="nm-row-title">College Partnerships</h3>
              <div className="nm-prose-stack" style={{ gap: '0.6rem' }}>
                <p className="nm-body">
                  Structured MoU collaborations with zero fee barrier bringing industry-aligned labs and placement readiness tracking.
                </p>
                <span className="nm-text-link">View Partnership Model <ArrowUpRight size={15} /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Establishing a Chapter & Ambassador Benefits */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Establishing a chapter & <span>student leadership.</span>
            </h2>

            <div className="nm-prose-stack">
              <p className="nm-body">
                Partner colleges move from initial enquiry and discovery discussion to an official MoU partnership, chapter charter, ambassador appointment, and student onboarding for skill programs and live projects.
              </p>
              <ul className="nm-bullet-list">
                {CAMPUS_PROGRAM_STEPS.slice(0, 5).map((step) => (
                  <li key={step.step}>
                    <strong style={{ color: '#F5F5F5' }}>{step.title}:</strong> {step.desc}
                  </li>
                ))}
              </ul>
              <p className="nm-body" style={{ paddingTop: '0.5rem' }}>
                Appointed Campus Ambassadors receive {AMBASSADOR_PERKS.map((p) => p.title.toLowerCase()).join(', ')}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Workshops & Events List */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Workshops & <span>campus events.</span>
            </h2>
            <p className="nm-body">
              Scheduled hackathons, builder sprints, and technical masterclasses across partner campuses.
            </p>
          </div>

          <div className="nm-list-rows">
            {EVENTS.map((ev) => (
              <div key={ev.id} className="nm-list-row">
                <span className="nm-row-num">{ev.date}</span>
                <div>
                  <h3 className="nm-row-title">{ev.title}</h3>
                  <p className="nm-inline-meta" style={{ marginTop: '0.35rem' }}>
                    {ev.location} · {ev.time}
                  </p>
                </div>
                <p className="nm-body">{ev.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InlineFAQ faqs={ECOSYSTEM_FAQS.campus} />

      <PageCTA
        title="Bring NeoMinds to"
        accent="your campus."
        description="Submit a college partnership enquiry or apply to lead a NeoMinds chapter as a Campus Ambassador."
        primaryLabel="Partner Your Campus"
        primaryPath="/join"
        secondaryLabel="Contact Team"
        secondaryPath="/contact"
        navigateTo={navigateTo}
      />
    </div>
  );
}
