import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhatIsConnectSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PHASES = [
  {
    id: 'students',
    number: '01',
    heading: 'Students',
    description:
      'Start your engineering journey with practical learning, foundational skills, and opportunities to explore real-world technology.',
    offsetX: 0,
    fallStartX: -12,
    fallTilt: -5,
    restTilt: -0.4,
  },
  {
    id: 'chapters',
    number: '02',
    heading: 'Campus Chapters',
    description:
      'Join collaborative campus communities, lead technical initiatives, organize events, and build alongside other ambitious students.',
    offsetX: 11,
    fallStartX: 24,
    fallTilt: 6,
    restTilt: 0.9,
  },
  {
    id: 'mentors',
    number: '03',
    heading: 'Industry Mentors',
    description:
      'Learn directly from experienced engineers and industry professionals through practical guidance, technical feedback, and real-world insights.',
    offsetX: -8,
    fallStartX: -22,
    fallTilt: -5.5,
    restTilt: -1.2,
  },
  {
    id: 'partners',
    number: '04',
    heading: 'Verified Hiring Partners',
    description:
      'Connect your proven engineering capabilities with verified hiring partners, internship opportunities, placement pathways, and potential pre-placement offers.',
    offsetX: 7,
    fallStartX: 18,
    fallTilt: 4.8,
    restTilt: 1.0,
  },
];

export default function WhatIsConnectSection() {
  const sectionRef = useRef(null);
  const floorGlowRef = useRef(null);
  const boxRefs = useRef([]);
  const flapRefs = useRef([]); // Array of { front, back, left, right }
  const textRefs = useRef([]);
  const mobileHeadingRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const floorGlow = floorGlowRef.current;
    const boxes = boxRefs.current.filter(Boolean);
    const texts = textRefs.current.filter(Boolean);
    const mobileHeadings = mobileHeadingRefs.current.filter(Boolean);

    if (!section || boxes.length < 4 || texts.length < 4) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 768;
      const fallHeight = isMobile ? -260 : -640;
      const pxPerUnit = isMobile ? 330 : 430;

      // ── STRICT INITIAL STATE: Empty stack & empty middle text ──
      boxes.forEach((box, i) => {
        gsap.set(box, {
          y: fallHeight,
          x: PHASES[i].fallStartX,
          rotationZ: PHASES[i].fallTilt,
          opacity: 0,
        });

        // Flaps start mostly closed (subtle natural tension 6-10 deg)
        const flaps = flapRefs.current[i];
        if (flaps) {
          gsap.set(flaps.front, { rotationX: 8 });
          gsap.set(flaps.back, { rotationX: -10 });
          gsap.set(flaps.left, { rotationY: -6 });
          gsap.set(flaps.right, { rotationY: 7 });
        }
      });

      if (floorGlow) {
        gsap.set(floorGlow, { opacity: 0, scale: 0.65 });
      }

      gsap.set(texts, {
        opacity: 0,
        y: 22,
      });

      if (mobileHeadings.length > 0) {
        gsap.set(mobileHeadings, {
          opacity: 0,
          y: 10,
        });
      }

      // ── MASTER COORDINATED GSAP TIMELINE + SCROLLTRIGGER ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70px',
          end: () => `+=${Math.round(tl.duration() * pxPerUnit)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.55,
          refreshPriority: 10,
          invalidateOnRefresh: true,
        },
      });

      // Helper to choreograph each cardboard box's fall, air-drag flap swing, impact, bounce & settle
      const addBoxDrop = (idx, startTime, isFirst) => {
        const box = boxes[idx];
        const flaps = flapRefs.current[idx];
        const phase = PHASES[idx];

        const fallDur = 0.88;
        const landTime = startTime + fallDur;

        // 1. Box falls with gravity acceleration and slight trajectory drift
        tl.set(box, { opacity: 1 }, startTime).to(
          box,
          {
            y: 0,
            x: phase.offsetX,
            rotationZ: phase.restTilt,
            duration: fallDur,
            ease: 'power2.in',
          },
          startTime
        );

        // 2. Physical Flap Reaction during fall (staggered upward/outward swing from airflow)
        if (flaps) {
          // Left & Right dust flaps catch air slightly earlier
          tl.to(flaps.left, { rotationY: -50, duration: 0.52, ease: 'power2.out' }, startTime + 0.14)
            .to(flaps.right, { rotationY: 56, duration: 0.56, ease: 'power2.out' }, startTime + 0.17)
            // Back & Front major flaps swing upward & outward as box accelerates
            .to(flaps.back, { rotationX: -68, duration: 0.58, ease: 'power2.out' }, startTime + 0.20)
            .to(flaps.front, { rotationX: 60, duration: 0.54, ease: 'power2.out' }, startTime + 0.23);

          // 3. Impact response & rebound bounce on landing
          // Inner dust flaps drop first, bounce slightly, then settle closed
          tl.to(flaps.left, { rotationY: -8, duration: 0.18, ease: 'power2.in' }, landTime - 0.02)
            .to(flaps.left, { rotationY: -22, duration: 0.12, ease: 'power1.out' }, landTime + 0.16)
            .to(flaps.left, { rotationY: 0, duration: 0.22, ease: 'power2.out' }, landTime + 0.28)

            .to(flaps.right, { rotationY: 10, duration: 0.19, ease: 'power2.in' }, landTime)
            .to(flaps.right, { rotationY: 24, duration: 0.13, ease: 'power1.out' }, landTime + 0.19)
            .to(flaps.right, { rotationY: 0, duration: 0.24, ease: 'power2.out' }, landTime + 0.32)

            // Back & Front outer flaps react to impact, bounce slightly, and close over inner flaps
            .to(flaps.back, { rotationX: -12, duration: 0.20, ease: 'power2.in' }, landTime + 0.02)
            .to(flaps.back, { rotationX: -28, duration: 0.14, ease: 'power1.out' }, landTime + 0.22)
            .to(flaps.back, { rotationX: 0, duration: 0.26, ease: 'power2.out' }, landTime + 0.36)

            .to(flaps.front, { rotationX: 10, duration: 0.22, ease: 'power2.in' }, landTime + 0.04)
            .to(flaps.front, { rotationX: 24, duration: 0.14, ease: 'power1.out' }, landTime + 0.26)
            .to(flaps.front, { rotationX: 0, duration: 0.26, ease: 'power2.out' }, landTime + 0.40);
        }

        // 4. Subtle rigid-body landing rebound on the box itself
        if (isFirst && floorGlow) {
          tl.to(floorGlow, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }, landTime - 0.04);
        }

        tl.to(box, { y: -6, duration: 0.11, ease: 'power2.out' }, landTime)
          .to(box, { y: 0, duration: 0.15, ease: 'power2.inOut' }, landTime + 0.11);

        return landTime;
      };

      // ── SCROLL 01: BOX 01 FALLS -> FLAPS SETTLE -> STUDENTS APPEARS ──
      const land1 = addBoxDrop(0, 0.04, true);
      tl.to(texts[0], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land1 + 0.32);
      if (mobileHeadings[0]) tl.to(mobileHeadings[0], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land1 + 0.32);

      // ── SCROLL 02: STUDENTS EXITS -> BOX 02 FALLS -> FLAPS SETTLE -> CAMPUS CHAPTERS APPEARS ──
      tl.to(texts[0], { opacity: 0, y: -16, duration: 0.36, ease: 'power2.in' }, 2.15);
      if (mobileHeadings[0]) tl.to(mobileHeadings[0], { opacity: 0, y: -10, duration: 0.36, ease: 'power2.in' }, 2.15);
      const land2 = addBoxDrop(1, 2.25, false);
      tl.to(texts[1], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land2 + 0.32);
      if (mobileHeadings[1]) tl.to(mobileHeadings[1], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land2 + 0.32);

      // ── SCROLL 03: CAMPUS CHAPTERS EXITS -> BOX 03 FALLS -> FLAPS SETTLE -> INDUSTRY MENTORS APPEARS ──
      tl.to(texts[1], { opacity: 0, y: -16, duration: 0.36, ease: 'power2.in' }, 4.35);
      if (mobileHeadings[1]) tl.to(mobileHeadings[1], { opacity: 0, y: -10, duration: 0.36, ease: 'power2.in' }, 4.35);
      const land3 = addBoxDrop(2, 4.45, false);
      tl.to(texts[2], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land3 + 0.32);
      if (mobileHeadings[2]) tl.to(mobileHeadings[2], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land3 + 0.32);

      // ── SCROLL 04: INDUSTRY MENTORS EXITS -> BOX 04 FALLS -> FLAPS SETTLE -> VERIFIED HIRING PARTNERS APPEARS ──
      tl.to(texts[2], { opacity: 0, y: -16, duration: 0.36, ease: 'power2.in' }, 6.55);
      if (mobileHeadings[2]) tl.to(mobileHeadings[2], { opacity: 0, y: -10, duration: 0.36, ease: 'power2.in' }, 6.55);
      const land4 = addBoxDrop(3, 6.65, false);
      tl.to(texts[3], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land4 + 0.32);
      if (mobileHeadings[3]) tl.to(mobileHeadings[3], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, land4 + 0.32);

      // ── INTENTIONAL FINAL COMPLETED STACK HOLD ──
      tl.to({}, { duration: 1.45 }, land4 + 0.78);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const setFlapRef = (idx, side) => (el) => {
    if (!flapRefs.current[idx]) {
      flapRefs.current[idx] = {};
    }
    flapRefs.current[idx][side] = el;
  };

  return (
    <section className="stack-roadmap-section" id="how-it-works" ref={sectionRef}>
      <div id="what-is-connect" style={{ position: 'absolute', top: 0 }} aria-hidden="true" />

      <div className="stack-roadmap-container">
        {/* TOP: Section Heading (Remains visible while pinned) */}
        <header className="stack-roadmap-header">
          <h2 className="stack-roadmap-title">
            The Five-Phase <span className="stack-roadmap-title-orange">Engineering Roadmap</span>
          </h2>
        </header>

        {/* MOBILE ONLY: Fixed Phase Heading Slot directly below Section Title */}
        <div className="stack-mobile-heading-slot" aria-hidden="true">
          {PHASES.map((phase, idx) => (
            <div
              key={`mob-hd-${phase.id}`}
              ref={(el) => (mobileHeadingRefs.current[idx] = el)}
              className="stack-mobile-heading-item"
            >
              <span className="stack-phase-heading">{phase.heading}</span>
            </div>
          ))}
        </div>

        {/* MAIN STAGE: Left Physical Cardboard Box Stack + Middle Single Active Text + Right Negative Space */}
        <div className="stack-roadmap-stage">
          {/* LEFT: Four Matte Black Corrugated Cardboard Boxes */}
          <div className="stack-blocks-zone">
            <div className="stack-blocks-anchor">
              {/* Warm orange ambient floor reflection under Box 01 */}
              <div className="stack-floor-glow" ref={floorGlowRef} aria-hidden="true" />

              {PHASES.map((phase, idx) => (
                <div
                  key={phase.id}
                  ref={(el) => (boxRefs.current[idx] = el)}
                  className={`physical-box-wrapper physical-box--${idx + 1}`}
                  style={{ zIndex: idx + 1 }}
                >
                  <div className="cardboard-box-3d">
                    {/* Front Wall: Matte black corrugated paper, vertical edge creases, tape detail & orange number */}
                    <div className="box-face box-face--front">
                      <span className="cardboard-paper-grain" aria-hidden="true" />
                      <span className="box-tape-front" aria-hidden="true" />
                      <span className="box-number">{phase.number}</span>
                    </div>

                    {/* Back Wall: Solid matte cardboard */}
                    <div className="box-face box-face--back" aria-hidden="true">
                      <span className="cardboard-paper-grain" />
                    </div>

                    {/* Left Side Wall: Matte cardboard catching warm orange rim light */}
                    <div className="box-face box-face--left" aria-hidden="true">
                      <span className="cardboard-paper-grain" />
                    </div>

                    {/* Right Side Wall: Matte cardboard */}
                    <div className="box-face box-face--right" aria-hidden="true">
                      <span className="cardboard-paper-grain" />
                    </div>

                    {/* Top Opening Plane: Dark inner void + 4 independently hinged top flaps */}
                    <div className="box-top-plane" aria-hidden="true">
                      <div className="box-inner-void" />

                      {/* Inner Dust Flaps (Left & Right) */}
                      <div ref={setFlapRef(idx, 'left')} className="box-flap box-flap--left">
                        <span className="cardboard-paper-grain" />
                      </div>
                      <div ref={setFlapRef(idx, 'right')} className="box-flap box-flap--right">
                        <span className="cardboard-paper-grain" />
                      </div>

                      {/* Outer Major Flaps (Back & Front with central sealing tape) */}
                      <div ref={setFlapRef(idx, 'back')} className="box-flap box-flap--back">
                        <span className="cardboard-paper-grain" />
                      </div>
                      <div ref={setFlapRef(idx, 'front')} className="box-flap box-flap--front">
                        <span className="cardboard-paper-grain" />
                        <span className="box-tape-top" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MIDDLE: Single Fixed Active Editorial Heading & Detailed Description */}
          <div className="stack-text-zone">
            <div className="stack-text-anchor">
              {PHASES.map((phase, idx) => (
                <div
                  key={phase.id}
                  ref={(el) => (textRefs.current[idx] = el)}
                  className="stack-phase-panel"
                >
                  <h3 className="stack-phase-heading">{phase.heading}</h3>
                  <p className="stack-phase-desc">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Generous Negative Space */}
          <div className="stack-negative-space" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
