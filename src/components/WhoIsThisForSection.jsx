import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WhoIsThisForMobileCube from './WhoIsThisForMobileCube';
import './WhoIsThisForSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AUDIENCES = [
  {
    num: '01',
    title: 'Students & Early Builders',
    tag: 'LEARN & BUILD',
    summary:
      'Undergraduate students across engineering, computer science, and technical programs seeking practical, production-ready capabilities beyond classroom theory.',
    offerings: [
      'Diagnostic skill benchmarks',
      'Real-world capstone projects with GitHub proof',
      'Direct interview pipelines with startup partners',
    ],
    ctaText: 'Explore Programs',
    ctaLink: '/programs',
  },
  {
    num: '02',
    title: 'Colleges & Educational Institutions',
    tag: 'CAMPUS PARTNERSHIPS',
    summary:
      'University administrations, department heads, and training & placement officers wanting to modernize curriculum outcomes and establish verified industry placement channels.',
    offerings: [
      'Accredited on-campus tech hubs',
      'Industry-led hackathons & builder sprints',
      'Automated placement readiness tracking',
    ],
    ctaText: 'Partner Your Campus',
    ctaLink: '/join',
  },
  {
    num: '03',
    title: 'Student Communities & Campus Ambassadors',
    tag: 'STUDENT LEADERSHIP',
    summary:
      'Passionate student leaders, club presidents, and developer advocates eager to spearhead NeoMinds chapters, organize workshops, and mentor their peers.',
    offerings: [
      'Chapter leadership grants and perks',
      'Direct access to industry founder networks',
      'Accelerated fellowship & internship qualification',
    ],
    ctaText: 'Lead on Campus',
    ctaLink: '/internships',
  },
  {
    num: '04',
    title: 'Industry Mentors & Technical Leads',
    tag: 'GIVE BACK & GUIDE',
    summary:
      'Senior engineers, system architects, and technical founders looking to guide high-potential talent through code reviews, design critiques, and office hours.',
    offerings: [
      'Curated 1-on-1 architecture review sessions',
      'First-look access to vetted engineering talent',
      'Advisory and judging at national hackathons',
    ],
    ctaText: 'Become a Mentor',
    ctaLink: '/join',
  },
  {
    num: '05',
    title: 'Startups & Hiring Partners',
    tag: 'TALENT BENCH',
    summary:
      'High-growth tech startups, digital agencies, and enterprise engineering teams seeking pre-assessed, junior talent capable of contributing to production systems from Day 1.',
    offerings: [
      'Pre-screened candidates with live code portfolios',
      'Custom project briefs tailored to your engineering stack',
      'Zero-risk 8-to-12 week trial internships with PPO options',
    ],
    ctaText: 'Hire Verified Talent',
    ctaLink: '/join',
  },
];

export default function WhoIsThisForSection({ navigateTo }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const panelRefs = useRef([]);
  const stRef = useRef(null);
  const stopProgressRef = useRef([0, 0.22, 0.44, 0.66, 0.88]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobile(e.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
    } else {
      mql.addListener(onChange);
    }
    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener('change', onChange);
      } else {
        mql.removeListener(onChange);
      }
    };
  }, []);

  const handleAction = (link, e) => {
    e.preventDefault();
    if (navigateTo) {
      navigateTo(link);
    } else {
      window.location.href = link;
    }
  };

  // Optional click-to-jump directly to an audience's position in the pinned sequence
  const handleSelectIndex = (idx) => {
    const st = stRef.current;
    if (st) {
      const targetProgress = stopProgressRef.current[idx] ?? 0;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      setActiveIndex(idx);
    }
  };

  useLayoutEffect(() => {
    if (isMobile) return;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const items = itemRefs.current.filter(Boolean);
    const panels = panelRefs.current.filter(Boolean);

    if (!section || !track || items.length < 5 || panels.length < 5) return;

    const mm = gsap.matchMedia();

    // ── DESKTOP & TABLET (> 768px): Center-Focused Vertical Wheel + Staggered Right Content ──
    mm.add('(min-width: 769px)', () => {
      if (!viewport) return;

      // Measure actual DOM positions so movement works at any resolution without arbitrary px offsets
      const computeTargetYs = () => {
        const centerY = viewport.clientHeight / 2;
        return items.map((el) => centerY - (el.offsetTop + el.offsetHeight / 2));
      };

      const targetYs = computeTargetYs();

      // Initial state: Audience 01 centered & active, its right content 100% visible; 02-05 hidden
      gsap.set(track, { y: targetYs[0] });

      items.forEach((item, i) => {
        const isFirst = i === 0;
        gsap.set(item, {
          opacity: isFirst ? 1 : 0.38,
          scale: isFirst ? 1.03 : 0.94,
          transformOrigin: 'left center',
        });
      });

      panels.forEach((panel, i) => {
        const isFirst = i === 0;
        const heading = panel.querySelector('.selector-content-heading');
        const summary = panel.querySelector('.selector-content-desc');
        const benefits = panel.querySelectorAll('.selector-benefit-item');
        const cta = panel.querySelector('.selector-cta-wrap');

        gsap.set(panel, {
          autoAlpha: isFirst ? 1 : 0,
          pointerEvents: isFirst ? 'auto' : 'none',
        });

        if (isFirst) {
          gsap.set([heading, summary, benefits, cta], { opacity: 1, y: 0 });
        } else {
          gsap.set(heading, { opacity: 0, y: 18 });
          gsap.set(summary, { opacity: 0, y: 14 });
          gsap.set(benefits, { opacity: 0, y: 12 });
          gsap.set(cta, { opacity: 0, y: 10 });
        }
      });

      const stepDur = 1.4; // Consistent duration per audience transition
      const holdDur = 0.7; // Reading hold at each settled audience
      const totalStops = [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70px',
          end: () => `+=${Math.round(tl.duration() * 440)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.45,
          refreshPriority: 7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            // Track closest audience index for React active styling (number orange / indicator)
            const stops = stopProgressRef.current;
            let bestIdx = 0;
            let bestDist = Infinity;
            for (let k = 0; k < stops.length; k++) {
              const d = Math.abs(p - stops[k]);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = k;
              }
            }
            setActiveIndex((prev) => (prev !== bestIdx ? bestIdx : prev));
          },
        },
      });

      stRef.current = tl.scrollTrigger;

      // Stop 0: Hold Audience 01 briefly in center
      totalStops.push(0);
      tl.to({}, { duration: 0.45 });

      // Transitions 0 -> 1 -> 2 -> 3 -> 4
      for (let i = 0; i < AUDIENCES.length - 1; i++) {
        const tStart = tl.duration();
        const prevPanel = panels[i];
        const nextPanel = panels[i + 1];

        const nextHeading = nextPanel.querySelector('.selector-content-heading');
        const nextSummary = nextPanel.querySelector('.selector-content-desc');
        const nextBenefits = nextPanel.querySelectorAll('.selector-benefit-item');
        const nextCta = nextPanel.querySelector('.selector-cta-wrap');

        const prevHeading = prevPanel.querySelector('.selector-content-heading');
        const prevSummary = prevPanel.querySelector('.selector-content-desc');
        const prevBenefits = prevPanel.querySelectorAll('.selector-benefit-item');
        const prevCta = prevPanel.querySelector('.selector-cta-wrap');

        // 1. Move vertical list smoothly to center next audience
        tl.to(
          track,
          {
            y: () => computeTargetYs()[i + 1],
            duration: stepDur,
            ease: 'power2.inOut',
          },
          tStart
        );

        // 2. Previous list item returns to muted inactive; Next list item highlights in center
        tl.to(
          items[i],
          { opacity: 0.38, scale: 0.94, duration: stepDur * 0.6, ease: 'power2.out' },
          tStart
        ).to(
          items[i + 1],
          { opacity: 1, scale: 1.03, duration: stepDur * 0.6, ease: 'power2.out' },
          tStart + stepDur * 0.4
        );

        // 3. Previous right-side content transitions out cleanly (heading up & fade, then desc/benefits/CTA)
        tl.to(prevHeading, { opacity: 0, y: -14, duration: 0.34, ease: 'power2.in' }, tStart)
          .to([prevSummary, prevBenefits, prevCta], { opacity: 0, y: -8, duration: 0.30, ease: 'power2.in' }, tStart + 0.08)
          .set(prevPanel, { autoAlpha: 0, pointerEvents: 'none' }, tStart + 0.42);

        // 4. New right-side content enters with staggered editorial reveal
        const enterStart = tStart + 0.46;
        tl.set(nextPanel, { autoAlpha: 1, pointerEvents: 'auto' }, enterStart)
          .fromTo(
            nextHeading,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' },
            enterStart
          )
          .fromTo(
            nextSummary,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
            enterStart + 0.16
          )
          .fromTo(
            nextBenefits,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.34, stagger: 0.07, ease: 'power2.out' },
            enterStart + 0.30
          )
          .fromTo(
            nextCta,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' },
            enterStart + 0.54
          );

        // Record normalized stop time when this audience is settled
        totalStops.push(tStart + stepDur);

        // Hold before next transition (longer intentional final hold after Audience 05)
        const isLast = i + 1 === AUDIENCES.length - 1;
        tl.to({}, { duration: isLast ? 1.15 : holdDur });
      }

      const totalDur = tl.duration();
      stopProgressRef.current = totalStops.map((t) => Number((t / totalDur).toFixed(4)));

      return () => {
        stRef.current = null;
      };
    });

    // ── MOBILE (<= 768px): Dedicated Scrubbed GSAP Vertical Selector + Smooth Panel Transitions ──
    mm.add('(max-width: 768px)', () => {
      stRef.current = null;
      gsap.set(track, { y: 0 });
      items.forEach((item, i) => {
        gsap.set(item, {
          opacity: i === 0 ? 1 : 0.55,
          scale: 1,
          transformOrigin: 'left center',
        });
      });

      panels.forEach((panel, i) => {
        const isFirst = i === 0;
        const heading = panel.querySelector('.selector-content-heading');
        const summary = panel.querySelector('.selector-content-desc');
        const benefits = panel.querySelectorAll('.selector-benefit-item');
        const cta = panel.querySelector('.selector-cta-wrap');

        gsap.set(panel, {
          autoAlpha: isFirst ? 1 : 0,
          pointerEvents: isFirst ? 'auto' : 'none',
        });

        if (isFirst) {
          gsap.set([heading, summary, benefits, cta], { opacity: 1, y: 0 });
        } else {
          gsap.set(heading, { opacity: 0, y: 12 });
          gsap.set(summary, { opacity: 0, y: 10 });
          gsap.set(benefits, { opacity: 0, y: 8 });
          gsap.set(cta, { opacity: 0, y: 6 });
        }
      });

      const stepDur = 1.0;
      const holdDur = 0.55;
      const mobStops = [];

      const tlMob = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 68px',
          end: () => `+=${Math.round(tlMob.duration() * 240)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.45,
          refreshPriority: 7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const stops = stopProgressRef.current;
            let bestIdx = 0;
            let bestDist = Infinity;
            for (let k = 0; k < stops.length; k++) {
              const d = Math.abs(p - stops[k]);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = k;
              }
            }
            setActiveIndex((prev) => (prev !== bestIdx ? bestIdx : prev));
          },
        },
      });

      stRef.current = tlMob.scrollTrigger;

      // Hold Audience 01 briefly on entry
      mobStops.push(0);
      tlMob.to({}, { duration: 0.4 });

      for (let i = 0; i < AUDIENCES.length - 1; i++) {
        const tStart = tlMob.duration();
        const prevPanel = panels[i];
        const nextPanel = panels[i + 1];

        const prevHeading = prevPanel.querySelector('.selector-content-heading');
        const prevSummary = prevPanel.querySelector('.selector-content-desc');
        const prevBenefits = prevPanel.querySelectorAll('.selector-benefit-item');
        const prevCta = prevPanel.querySelector('.selector-cta-wrap');

        const nextHeading = nextPanel.querySelector('.selector-content-heading');
        const nextSummary = nextPanel.querySelector('.selector-content-desc');
        const nextBenefits = nextPanel.querySelectorAll('.selector-benefit-item');
        const nextCta = nextPanel.querySelector('.selector-cta-wrap');

        // Sequential selector highlight transition
        tlMob
          .to(items[i], { opacity: 0.55, duration: stepDur * 0.45, ease: 'power2.out' }, tStart)
          .to(items[i + 1], { opacity: 1, duration: stepDur * 0.45, ease: 'power2.out' }, tStart + stepDur * 0.25);

        // Previous audience info fades out upward
        tlMob
          .to(prevHeading, { opacity: 0, y: -10, duration: 0.26, ease: 'power2.in' }, tStart)
          .to([prevSummary, prevBenefits, prevCta], { opacity: 0, y: -6, duration: 0.24, ease: 'power2.in' }, tStart + 0.06)
          .set(prevPanel, { autoAlpha: 0, pointerEvents: 'none' }, tStart + 0.34);

        // Next audience info reveals below sticky selector
        const enterStart = tStart + 0.36;
        tlMob
          .set(nextPanel, { autoAlpha: 1, pointerEvents: 'auto' }, enterStart)
          .fromTo(nextHeading, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }, enterStart)
          .fromTo(nextSummary, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }, enterStart + 0.1)
          .fromTo(nextBenefits, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.26, stagger: 0.05, ease: 'power2.out' }, enterStart + 0.2)
          .fromTo(nextCta, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' }, enterStart + 0.36);

        mobStops.push(tStart + stepDur * 0.85);

        const isLast = i + 1 === AUDIENCES.length - 1;
        tlMob.to({}, { duration: isLast ? 0.9 : holdDur });
      }

      const totalMobDur = tlMob.duration();
      stopProgressRef.current = mobStops.map((t) => Number((t / totalMobDur).toFixed(4)));

      return () => {
        stRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, [isMobile]);

  if (isMobile) {
    return <WhoIsThisForMobileCube navigateTo={navigateTo} />;
  }

  return (
    <section className="who-selector-section" id="who-is-this-for" ref={sectionRef}>
      <div className="who-selector-container">
        {/* Clean Editorial Section Heading */}
        <header className="who-selector-header">
          <h2 className="who-selector-title">
            Who is <span className="who-selector-title-orange">this for?</span>
          </h2>
        </header>

        {/* Three-Part Editorial Selector Stage */}
        <div className="who-selector-stage">
          {/* LEFT / CENTER-LEFT: Moving Vertical Audience Index + Fixed Center Focus Point */}
          <div className="selector-wheel-column">
            {/* Fixed Center Active Selection Focus Line */}
            <div className="selector-center-focus" aria-hidden="true">
              <span className="selector-center-tick" />
            </div>

            <div className="selector-wheel-viewport" ref={viewportRef}>
              <div className="selector-wheel-track" ref={trackRef}>
                {AUDIENCES.map((audience, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={audience.num}
                      type="button"
                      ref={(el) => (itemRefs.current[idx] = el)}
                      className={`selector-list-item ${isActive ? 'is-active' : 'is-inactive'}`}
                      onClick={() => handleSelectIndex(idx)}
                    >
                      <span className="selector-item-num">{audience.num}</span>
                      <span className="selector-item-title">{audience.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Dedicated Fixed Active Audience Information Area */}
          <div className="selector-content-column">
            <div className="selector-content-anchor">
              {AUDIENCES.map((audience, idx) => (
                <div
                  key={audience.num}
                  ref={(el) => (panelRefs.current[idx] = el)}
                  className={`selector-content-panel ${
                    idx === activeIndex ? 'is-mobile-active' : ''
                  }`}
                >
                  <h3 className="selector-content-heading">{audience.title}</h3>
                  <p className="selector-content-desc">{audience.summary}</p>

                  <ul className="selector-benefits-list">
                    {audience.offerings.map((item, bIdx) => (
                      <li key={bIdx} className="selector-benefit-item">
                        <span className="selector-benefit-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="selector-cta-wrap">
                    <button
                      type="button"
                      className="selector-cta-btn"
                      onClick={(e) => handleAction(audience.ctaLink, e)}
                    >
                      <span>{audience.ctaText}</span>
                      <span className="selector-cta-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
