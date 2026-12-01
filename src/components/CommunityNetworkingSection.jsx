import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CommunityNetworkingSection.css';

const NETWORKING_PILLARS = [
  {
    id: 'squads',
    title: 'Cross-Campus Builder Squads',
    desc: 'Connect with driven engineering peers across 50+ collegiate chapters. Form squads, collaborate on open-source repositories, and build products for national hackathons.',
    offsetClass: 'ladder-step--1',
  },
  {
    id: 'mentors',
    title: 'Mentor Architecture Office Hours',
    desc: 'Direct access to engineering leads and system architects from startups and tech enterprises. Get code reviews, architectural feedback, and career guidance.',
    offsetClass: 'ladder-step--2',
  },
  {
    id: 'briefs',
    title: 'Collaborative Problem Briefs',
    desc: 'Work on actual engineering challenges provided by industry partners. Gain experience with production deployment, CI/CD pipelines, and vector systems.',
    offsetClass: 'ladder-step--3',
  },
  {
    id: 'roundtables',
    title: 'Direct Talent Roundtables',
    desc: 'Participate in exclusive showcase sessions where tech founders and engineering leaders evaluate student project proof directly for paid internship placement.',
    offsetClass: 'ladder-step--4',
  },
];

export default function CommunityNetworkingSection({ navigateTo }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const accordionRef = useRef(null);
  const panelRefs = useRef([]);
  const innerRefs = useRef([]);
  const minusRefs = useRef([]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (navigateTo) {
      navigateTo('/join');
    } else {
      window.location.href = '/join';
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      panelRefs.current.forEach((panel) => {
        if (panel) gsap.set(panel, { height: 0, overflow: 'hidden' });
      });
      innerRefs.current.forEach((inner) => {
        if (inner) gsap.set(inner, { opacity: 0, y: 12 });
      });
      minusRefs.current.forEach((minus) => {
        if (minus) gsap.set(minus, { opacity: 0, scale: 0.8 });
      });
    }, accordionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    NETWORKING_PILLARS.forEach((_, idx) => {
      const panel = panelRefs.current[idx];
      const inner = innerRefs.current[idx];
      const minus = minusRefs.current[idx];
      if (!panel || !inner || !minus) return;

      const isOpen = activeIndex === idx;
      gsap.killTweensOf([panel, inner, minus]);

      if (isOpen) {
        gsap.to(panel, {
          height: 'auto',
          duration: 0.42,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(inner, {
          opacity: 1,
          y: 0,
          duration: 0.34,
          delay: 0.08,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(minus, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          delay: 0.06,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else {
        gsap.to(inner, {
          opacity: 0,
          y: 8,
          duration: 0.18,
          ease: 'power2.in',
          overwrite: 'auto',
        });
        gsap.to(minus, {
          opacity: 0,
          scale: 0.8,
          duration: 0.18,
          ease: 'power2.in',
          overwrite: 'auto',
        });
        gsap.to(panel, {
          height: 0,
          duration: 0.36,
          ease: 'power3.inOut',
          overwrite: 'auto',
        });
      }
    });
  }, [activeIndex]);

  const isTouchDevice = () => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth <= 768 || window.matchMedia('(hover: none)').matches;
  };

  const handleMouseEnter = (idx) => {
    if (isTouchDevice()) return;
    setActiveIndex(idx);
  };

  const handleAccordionMouseLeave = () => {
    if (isTouchDevice()) return;
    setActiveIndex(null);
  };

  const handleRowClick = (idx) => {
    if (!isTouchDevice()) return;
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="community-networking-section" id="networking">
      <div className="networking-container">
        {/* Preserved Editorial Section Header */}
        <div className="networking-header">
          <div className="networking-header-left">
            <h2 className="networking-title">
              Connect with Builders, Mentors & <span className="networking-title-orange">Industry Leads.</span>
            </h2>
          </div>
          <div className="networking-header-right">
            <p className="networking-intro-text">
              Engineering is not a solitary endeavor. Neo Minds connects you to an active ecosystem
              of builders across institutions, verified mentors, and tech teams hiring for verified proof.
            </p>
            <button className="networking-header-btn" onClick={handleJoin}>
              <span>Join the Community</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Staggered Ladder Typography Section */}
      <div
        className="ladder-typo-list"
        ref={accordionRef}
        onMouseLeave={handleAccordionMouseLeave}
      >
        {NETWORKING_PILLARS.map((pillar, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={pillar.id}
              className={`ladder-row ${pillar.offsetClass} ${isOpen ? 'is-open' : ''}`}
              onMouseEnter={() => handleMouseEnter(idx)}
            >
              <div className="ladder-row-inner">
                <button
                  type="button"
                  className="ladder-row-trigger"
                  aria-expanded={isOpen}
                  onClick={() => handleRowClick(idx)}
                >
                  <span className="ladder-row-title">{pillar.title}</span>
                </button>

                <div
                  className="ladder-row-panel"
                  ref={(el) => (panelRefs.current[idx] = el)}
                >
                  <div
                    className="ladder-panel-content"
                    ref={(el) => (innerRefs.current[idx] = el)}
                  >
                    <p className="ladder-row-desc">{pillar.desc}</p>

                    {/* Solid Black Circular Minus Control on Right */}
                    <span
                      className="ladder-minus-circle"
                      ref={(el) => (minusRefs.current[idx] = el)}
                      aria-hidden="true"
                    >
                      <span className="ladder-minus-bar" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
