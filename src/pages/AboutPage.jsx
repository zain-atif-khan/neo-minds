import React from 'react';
import SEOHead from '../components/SEOHead';
import { PageHero, PageCTA } from '../components/PageSections';
import '../styles/pages.css';

export default function AboutPage({ navigateTo }) {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About NeoMinds Tech Hub | Bridging College to Industry',
    url: 'https://neominds.dev/about',
    description:
      'Learn about NeoMinds Tech Hub, our vision, mission, Connect architecture, and practical engineering philosophy.',
  };

  return (
    <div className="nm-page about-page" id="about-page">
      <SEOHead
        title="About NeoMinds Tech Hub | Vision, Mission & Ecosystem Architecture"
        description="Learn how NeoMinds Tech Hub bridges the gap between academic theory and industry engineering across students, campus chapters, mentors, and hiring partners."
        canonicalUrl="/about"
        schema={aboutSchema}
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
        title="Closing the gap between theory and"
        accent="production engineering."
        lead="NeoMinds Tech Hub is an engineering learning and industry-connect ecosystem built around verifiable project proof, campus chapters, and direct mentor evaluation."
        primaryCta={{ label: 'Join NeoMinds', path: '/join' }}
        secondaryCta={{ label: 'Contact Us', path: '/contact' }}
        navigateTo={navigateTo}
      />

      {/* Vision, Mission & Skills Gap */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            <h2 className="nm-h2">
              Why NeoMinds <span>exists.</span>
            </h2>

            <div className="nm-prose-stack">
              <p className="nm-body">
                Traditional engineering education emphasizes isolated syntax and written exams, while modern product teams ship autonomous workflows, REST/GraphQL APIs, relational schemas, and cloud deployments.
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Our Vision:</strong> An engineering ecosystem where students graduate with production software experience, verified system architecture proof, and direct access to real industry teams.
              </p>
              <p className="nm-body">
                <strong style={{ color: '#F5F5F5' }}>Our Mission:</strong> Equip students, colleges, and student leaders with practical toolchains, diagnostic skill benchmarks, and mentor-guided project builds that prepare talent for day-one contribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Our engineering <span>philosophy.</span>
            </h2>
            <p className="nm-body">
              Three core principles guide how cohorts learn, build, and transition into industry teams.
            </p>
          </div>

          <div className="nm-list-rows">
            <div className="nm-list-row">
              <span className="nm-row-num">01</span>
              <h3 className="nm-row-title">Practical Over Theory</h3>
              <p className="nm-body">
                Colleges teach computer science foundations, while industry runs on modern stacks: autonomous workflows, vector systems, and production serverless architectures.
              </p>
            </div>
            <div className="nm-list-row">
              <span className="nm-row-num">02</span>
              <h3 className="nm-row-title">Proof Over Resumes</h3>
              <p className="nm-body">
                Resumes with textbook bullet points do not convince modern engineering teams. Real code repositories, live hosted applications, and diagnostic skill benchmarks speak louder.
              </p>
            </div>
            <div className="nm-list-row">
              <span className="nm-row-num">03</span>
              <h3 className="nm-row-title">Campus to Career</h3>
              <p className="nm-body">
                By partnering directly with collegiate chapters and vetted tech employers, we build direct pipeline relationships where students move from learning to verified internship evaluations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Ecosystem Pillars */}
      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split" style={{ marginBottom: '2.25rem' }}>
            <h2 className="nm-h2">
              Four groups, one <span>connected loop.</span>
            </h2>
            <p className="nm-body">
              Each participant in NeoMinds Connect strengthens the pathway from campus learning to production engineering.
            </p>
          </div>

          <div className="nm-list-rows">
            <div className="nm-list-row">
              <span className="nm-row-num">01</span>
              <h3 className="nm-row-title">Students & Early Builders</h3>
              <p className="nm-body">
                Move beyond textbook exercises by taking diagnostic assessments, mastering modern stacks, and shipping deployed capstone applications.
              </p>
            </div>
            <div className="nm-list-row">
              <span className="nm-row-num">02</span>
              <h3 className="nm-row-title">Campus Chapters</h3>
              <p className="nm-body">
                Student-led college hubs organize build sprints, technical workshops, and peer accountability squads directly on campus.
              </p>
            </div>
            <div className="nm-list-row">
              <span className="nm-row-num">03</span>
              <h3 className="nm-row-title">Industry Mentors</h3>
              <p className="nm-body">
                Practicing engineers and technical leads conduct architecture critiques, code reviews, and office hours grounded in production standards.
              </p>
            </div>
            <div className="nm-list-row">
              <span className="nm-row-num">04</span>
              <h3 className="nm-row-title">Verified Hiring Partners</h3>
              <p className="nm-body">
                Startups and engineering teams evaluate pre-assessed candidates through live code portfolios, custom problem briefs, and structured internships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageCTA
        title="Collaborate with"
        accent="NeoMinds."
        description="Whether you are a student, institution, mentor, or hiring partner, connect with our team to get started."
        primaryLabel="Contact Us"
        primaryPath="/contact"
        secondaryLabel="Join Ecosystem"
        secondaryPath="/join"
        navigateTo={navigateTo}
      />
    </div>
  );
}
