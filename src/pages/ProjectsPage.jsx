import React from 'react';
import ProjectsSection from '../components/ProjectsSection';
import SEOHead from '../components/SEOHead';

export default function ProjectsPage({ navigateTo, onOpenDemo }) {
  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Student Technology Projects | Neo Minds Tech Hub',
    url: 'https://neominds.dev/projects',
    description:
      'Explore practical technology projects developed through Neo Minds, covering AI, automation, software, analytics and enterprise applications.',
    publisher: {
      '@type': 'Organization',
      name: 'Neo Minds Tech Hub',
      url: 'https://neominds.dev/',
    },
  };

  return (
    <div className="projects-page" id="projects-page">
      <SEOHead
        title="Student Technology Projects | Neo Minds Tech Hub"
        description="Explore practical technology projects developed through Neo Minds, covering AI, automation, software, analytics and enterprise applications."
        canonicalUrl="/projects"
        schema={projectsSchema}
      />

      {/* SECTION 7 — FEATURED PROJECTS */}
      <ProjectsSection
        navigateTo={navigateTo}
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}

