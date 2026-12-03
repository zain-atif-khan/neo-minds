import React from 'react';
import { useParams } from 'react-router-dom';
import { ExternalLink, Code2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PageHero, PageCTA } from '../components/PageSections';
import { DETAILED_PROJECTS } from '../data/ecosystemData';
import '../styles/pages.css';

export default function ProjectDetailPage({ navigateTo }) {
  const { slug } = useParams();
  const project = DETAILED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="nm-page">
        <SEOHead
          title="Project Not Found | NeoMinds Tech Hub"
          description="The requested NeoMinds project case study could not be found."
          canonicalUrl={`/projects/${slug || ''}`}
        />
        <PageHero
          breadcrumbs={[
            { label: 'Home', path: '/' },
            { label: 'Projects', path: '/projects' },
            { label: 'Not Found' },
          ]}
          title="Project not"
          accent="found."
          lead="The requested project case study is unavailable."
          primaryCta={{ label: 'Browse All Projects', path: '/projects' }}
          navigateTo={navigateTo}
        />
      </div>
    );
  }

  return (
    <div className="nm-page">
      <SEOHead
        title={`${project.title} | Projects | NeoMinds Tech Hub`}
        description={project.shortDesc}
        canonicalUrl={`/projects/${project.slug}`}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Projects', path: '/projects' },
          { label: project.title },
        ]}
        title={project.title}
        lead={project.shortDesc}
        navigateTo={navigateTo}
      />

      {/* Visual Showcase & Repository Links */}
      <section className="nm-section">
        <div className="nm-container">
          {project.image && (
            <div className="nm-media-frame" style={{ marginBottom: '1.75rem' }}>
              <img src={project.image} alt={project.title} />
            </div>
          )}

          <div className="nm-actions">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="nm-btn-primary"
              >
                <Code2 size={16} />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="nm-btn-secondary"
              >
                <ExternalLink size={16} />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Problem & <span>solution.</span>
            </h2>
            <div className="nm-prose-stack">
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Problem:</strong> {project.problem}
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Solution:</strong> {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture, Technologies & Team */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Architecture & <span>stack.</span>
            </h2>

            <div className="nm-prose-stack">
              <ul className="nm-bullet-list">
                {project.architecture.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Technologies:</strong> {project.tech.join(', ')}
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Contributors:</strong> {project.team}
              </p>
              {project.metrics && project.metrics.length > 0 && (
                <ul className="nm-bullet-list">
                  {project.metrics.map((m, idx) => (
                    <li key={idx}>
                      <strong style={{ color: '#FF6A00' }}>{m.value}</strong> — {m.label}: {m.desc}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title="Build projects like"
        accent="this."
        description="Join a NeoMinds program track or submit your own engineering build for review."
        primaryLabel="Submit Your Project"
        primaryPath="/join"
        secondaryLabel="All Projects"
        secondaryPath="/projects"
        navigateTo={navigateTo}
      />
    </div>
  );
}
