import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PageHero } from '../components/PageSections';
import '../styles/pages.css';

export default function NotFoundPage({ navigateTo }) {
  return (
    <div className="nm-page" id="not-found-page">
      <SEOHead
        title="Page Not Found (404) | NeoMinds Tech Hub"
        description="The requested page on NeoMinds Tech Hub could not be found."
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: '404' }]}
        title="404 — Page not"
        accent="found."
        lead="The route you visited does not exist or may have moved. Use the links below to navigate the NeoMinds platform."
        primaryCta={{ label: 'Return Home', path: '/' }}
        secondaryCta={{ label: 'Explore Programs', path: '/programs' }}
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-list-rows">
            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/programs')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/programs'); } }}
            >
              <span className="nm-row-num">01</span>
              <h2 className="nm-row-title">Programs</h2>
              <span className="nm-text-link">AI & Automation, Digital Marketing, Web & Software, Emerging Tech <ArrowUpRight size={15} /></span>
            </div>
            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/campus')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/campus'); } }}
            >
              <span className="nm-row-num">02</span>
              <h2 className="nm-row-title">Campus</h2>
              <span className="nm-text-link">Campus Chapters, Ambassadors, and College Partnerships <ArrowUpRight size={15} /></span>
            </div>
            <div
              role="button"
              tabIndex={0}
              className="nm-list-row nm-list-row--clickable"
              onClick={() => navigateTo('/internships')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('/internships'); } }}
            >
              <span className="nm-row-num">03</span>
              <h2 className="nm-row-title">Internships</h2>
              <span className="nm-text-link">Five-phase engineering roadmap, skill assessment, and 5-gate qualification <ArrowUpRight size={15} /></span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
