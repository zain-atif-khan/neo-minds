import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectsSection from '../components/ProjectsSection';
import SEOHead from '../components/SEOHead';
import { PageHero, PageCTA } from '../components/PageSections';
import { DETAILED_PROJECTS } from '../data/ecosystemData';
import '../styles/pages.css';

const CATEGORIES = ['All', 'AI & Automation', 'Software & Analytics', 'Web & Applications'];

export default function ProjectsPage({ navigateTo, onOpenDemo }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? DETAILED_PROJECTS
      : DETAILED_PROJECTS.filter((p) => p.category === selectedCategory);

  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Student Technology Projects | NeoMinds Tech Hub',
    url: 'https://neominds.dev/projects',
    description:
      'Explore practical engineering projects built through NeoMinds across AI & Automation, Software & Analytics, and Web Applications.',
  };

  return (
    <div className="nm-page projects-page" id="projects-page">
      <SEOHead
        title="Student Engineering Projects | AI, Software & Web | NeoMinds Tech Hub"
        description="Explore verified student engineering projects developed through NeoMinds across AI automation, analytics dashboards, and fullstack web applications."
        canonicalUrl="/projects"
        schema={projectsSchema}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Projects' }]}
        title="Proof built by"
        accent="real builders."
        lead="Every NeoMinds project solves an operational problem with production code, documented architecture, and live deployments."
        primaryCta={{ label: 'Submit Your Project', path: '/join' }}
        secondaryCta={{ label: 'Explore Internships', path: '/internships' }}
        navigateTo={navigateTo}
      />

      {/* Interactive Stacked Showcase (Desktop GSAP Stack + Mobile Swipe Showcase) */}
      <ProjectsSection navigateTo={navigateTo} onOpenDemo={onOpenDemo} />

      {/* Categorized Project Showcase Directory */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Project <span>directory.</span>
            </h2>
            <p className="nm-body">
              Filter by category and open any project to review its problem statement, system architecture, and implementation stack.
            </p>
          </div>

          <div className="nm-subnav" style={{ marginBottom: '2.5rem' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`nm-subnav-link ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="nm-showcase-grid">
            {filtered.map((proj) => (
              <article
                key={proj.slug}
                className="nm-showcase-item"
                onClick={() => navigateTo(`/projects/${proj.slug}`)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="nm-row-num">{proj.number}</span>
                  <span className="nm-inline-meta">{proj.category}</span>
                </div>
                <h3 className="nm-row-title">{proj.title}</h3>
                <p className="nm-body">{proj.shortDesc}</p>
                <p className="nm-inline-meta">{proj.tech.slice(0, 5).join(' · ')}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', paddingTop: '0.25rem' }}>
                  <span className="nm-inline-meta">{proj.team}</span>
                  <span className="nm-text-link">
                    Inspect Case Study <ArrowUpRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Have a build to"
        accent="showcase?"
        description="Submit your GitHub repository and live deployment for mentor evaluation and portfolio listing."
        primaryLabel="Submit Your Project"
        primaryPath="/join"
        secondaryLabel="Explore Programs"
        secondaryPath="/programs"
        navigateTo={navigateTo}
      />
    </div>
  );
}
