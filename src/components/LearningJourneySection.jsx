import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LearningJourneySection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const JOURNEY_STAGES = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Explore tech opportunities',
    popupContent:
      'Explore technology tracks, campus opportunities, events, and pathways tailored to your baseline interests.',
    image: '/img1.jpeg',
    route: '/programs',
    posX: '15.6%',
    posY: '61.8%',
  },
  {
    number: '02',
    title: 'Assess',
    tagline: 'Evaluate current skill level',
    popupContent:
      'Understand your current proficiency across core computer science competencies and identify high-leverage growth areas.',
    image: '/img2.jpeg',
    route: '/programs',
    posX: '33.3%',
    posY: '46.8%',
  },
  {
    number: '03',
    title: 'Learn',
    tagline: 'Structured industry skills',
    popupContent:
      'Follow production-focused curriculum designed with engineering leaders to bridge academic knowledge and industry practice.',
    image: '/img3.jpeg',
    route: '/programs',
    posX: '50.7%',
    posY: '62.9%',
  },
  {
    number: '04',
    title: 'Build',
    tagline: 'Production-grade software',
    popupContent:
      'Work in agile teams to build, test, and deploy verified open-source and partner systems that prove your technical capability.',
    image: '/img4.jpeg',
    route: '/projects',
    posX: '69.5%',
    posY: '53.9%',
  },
  {
    number: '05',
    title: 'Intern',
    tagline: 'Paid industry placements',
    popupContent:
      'Transition directly into corporate and startup engineering internships with verified skill certificates and portfolio proof.',
    image: '/img5.jpeg',
    route: '/internships',
    posX: '87.4%',
    posY: '52.7%',
  },
];

// Desktop undulating wave Bézier path (-60 to 1500)
const desktopPathD =
  'M -60 110 C 30 112 130 235 220 235 C 310 235 340 160 430 165 C 520 170 560 270 650 260 C 740 250 790 195 880 205 C 970 215 1020 265 1110 260 C 1200 255 1250 180 1330 185 C 1380 190 1430 250 1500 260';

export default function LearningJourneySection({ navigateTo }) {
  const [activeStage, setActiveStage] = useState(0);
  const [activePopupStage, setActivePopupStage] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 390
  );

  useEffect(() => {
    let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 390;
    const handleResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) > 10) {
        lastWidth = window.innerWidth;
        if (window.innerWidth <= 768) {
          setViewportWidth(window.innerWidth);
        }
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Desktop refs
  const pinnedJourneyRef = useRef(null);
  const canvasStageRef = useRef(null);
  const svgPathRef = useRef(null);
  const orangeHeadCircleRef = useRef(null);
  const activePathRef = useRef(null);

  // Mobile refs
  const mobilePinnedRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const mobileSvgPathRef = useRef(null);
  const mobileActivePathRef = useRef(null);
  const mobileIndicatorGroupRef = useRef(null);

  // Mobile 1:1 coordinate geometry
  const w = viewportWidth;
  const x1 = 0.5 * w;
  const x2 = 1.5 * w;
  const x3 = 2.5 * w;
  const x4 = 3.5 * w;
  const x5 = 4.5 * w;

  const yCrest = 145;
  const yTrough = 275;
  const yMid = 210;
  const k = 0.45 * w;

  const dynamicMobilePathD = `M ${-0.3 * w} ${yMid} C ${-0.3 * w + k} ${yMid} ${x1 - k} ${yCrest} ${x1} ${yCrest} C ${x1 + k} ${yCrest} ${x2 - k} ${yTrough} ${x2} ${yTrough} C ${x2 + k} ${yTrough} ${x3 - k} ${yCrest} ${x3} ${yCrest} C ${x3 + k} ${yCrest} ${x4 - k} ${yTrough} ${x4} ${yTrough} C ${x4 + k} ${yTrough} ${x5 - k} ${yCrest} ${x5} ${yCrest} C ${x5 + k} ${yCrest} ${5.3 * w - k} ${yMid} ${5.3 * w} ${yMid}`
    .replace(/\s+/g, ' ')
    .trim();

  useEffect(() => {
    const mm = gsap.matchMedia();

    // ── DESKTOP (Width > 768px): Undulating wave with scrubbed drawing path & travelling orange head ──
    mm.add('(min-width: 769px)', () => {
      const el = pinnedJourneyRef.current;
      const path = svgPathRef.current;
      if (!el || !path) return;

      if (canvasStageRef.current) {
        gsap.set(canvasStageRef.current, { x: 0 });
      }

      const desktopTotalLength = path.getTotalLength ? path.getTotalLength() : 1660;

      if (activePathRef.current) {
        activePathRef.current.style.strokeDasharray = `${desktopTotalLength}`;
        activePathRef.current.style.strokeDashoffset = `${desktopTotalLength}`;
      }

      // Precompute 101 points along desktop path for 60fps performance
      const desktopLut = [];
      for (let i = 0; i <= 100; i++) {
        const len = (i / 100) * desktopTotalLength;
        try {
          const pt = path.getPointAtLength(len);
          desktopLut.push({ x: pt.x.toFixed(2), y: pt.y.toFixed(2) });
        } catch {
          desktopLut.push({ x: '0', y: '0' });
        }
      }

      if (orangeHeadCircleRef.current && desktopLut[0]) {
        orangeHeadCircleRef.current.setAttribute('cx', desktopLut[0].x);
        orangeHeadCircleRef.current.setAttribute('cy', desktopLut[0].y);
      }

      let lastDesktopStage = -1;

      // Master GSAP Timeline with generous scroll distance (1800px) and intentional FINAL HOLD
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 75px',
          end: '+=1800',
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.max(0, Math.min(self.progress, 1));

            // Map scroll progress (0.0 -> 0.80) to animation progress (0.0 -> 1.0)
            // 0.80 -> 1.0 is an intentional 360px FINAL HOLD where Stage 05 is fully active!
            const animP = Math.min(1, p / 0.80);
            const currentDist = animP * desktopTotalLength;

            if (activePathRef.current) {
              const offset = Math.max(0, desktopTotalLength - currentDist);
              activePathRef.current.style.strokeDashoffset = `${offset}`;
            }

            const idx = Math.min(100, Math.max(0, Math.round(animP * 100)));
            const pt = desktopLut[idx];
            if (orangeHeadCircleRef.current && pt) {
              orangeHeadCircleRef.current.setAttribute('cx', pt.x);
              orangeHeadCircleRef.current.setAttribute('cy', pt.y);
            }

            let stageIndex = 0;
            if (animP < 0.20) stageIndex = 0;
            else if (animP < 0.42) stageIndex = 1;
            else if (animP < 0.64) stageIndex = 2;
            else if (animP < 0.82) stageIndex = 3;
            else stageIndex = 4;

            if (stageIndex !== lastDesktopStage) {
              lastDesktopStage = stageIndex;
              setActiveStage(stageIndex);
            }
          },
        },
      });
    });

    // ── MOBILE (Width <= 768px): Dedicated horizontal translation track ──
    mm.add('(max-width: 768px)', () => {
      const pinEl = mobilePinnedRef.current;
      const trackEl = mobileTrackRef.current;
      const mPath = mobileSvgPathRef.current;
      const activePath = mobileActivePathRef.current;

      if (!pinEl || !trackEl || !mPath) return;

      const totalLength = mPath.getTotalLength ? mPath.getTotalLength() : 5.6 * w;
      if (activePath) {
        activePath.style.strokeDasharray = `${totalLength}`;
        activePath.style.strokeDashoffset = `${totalLength}`;
      }

      gsap.set(trackEl, { x: 0 });

      // Precompute 101 LUT points
      const mobileLut = [];
      for (let step = 0; step <= 100; step++) {
        const progress = step / 100;
        const targetX = x1 + progress * (x5 - x1);
        let low = 0;
        let high = totalLength;
        for (let i = 0; i < 20; i++) {
          const mid = (low + high) / 2;
          const pt = mPath.getPointAtLength(mid);
          if (pt.x < targetX) low = mid;
          else high = mid;
        }
        const dist = (low + high) / 2;
        const pt = mPath.getPointAtLength(dist);
        mobileLut.push({
          dist,
          x: pt.x.toFixed(1),
          y: pt.y.toFixed(1),
        });
      }

      let lastMobileStage = -1;

      const updateIndicator = (p) => {
        const idx = Math.min(100, Math.max(0, Math.round(p * 100)));
        const entry = mobileLut[idx];
        if (!entry) return;

        if (activePath) {
          activePath.style.strokeDashoffset = `${Math.max(0, totalLength - entry.dist)}`;
        }

        if (mobileIndicatorGroupRef.current) {
          mobileIndicatorGroupRef.current.setAttribute(
            'transform',
            `translate(${entry.x}, ${entry.y})`
          );
        }
      };

      updateIndicator(0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top 75px',
          end: '+=1800',
          pin: true,
          pinSpacing: true,
          scrub: 0.4,
          anticipatePin: 1,
          refreshPriority: 5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.max(0, Math.min(self.progress, 1));
            const animP = Math.min(1, p / 0.80);
            updateIndicator(animP);

            let stageIndex = 0;
            if (animP < 0.20) stageIndex = 0;
            else if (animP < 0.40) stageIndex = 1;
            else if (animP < 0.62) stageIndex = 2;
            else if (animP < 0.82) stageIndex = 3;
            else stageIndex = 4;

            if (stageIndex !== lastMobileStage) {
              lastMobileStage = stageIndex;
              setActiveStage(stageIndex);
            }
          },
        },
      });

      // Mobile track movement finishes at 80% with 20% final hold
      tl.to(trackEl, {
        x: () => -(4 * w),
        ease: 'none',
        duration: 0.8,
      }).to({}, { duration: 0.2 });
    });

    return () => {
      mm.revert();
    };
  }, [viewportWidth, w, x1, x5]);

  // Lock scroll when modal is active
  useEffect(() => {
    if (activePopupStage !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePopupStage]);

  const handleCardClick = (e, stage, idx) => {
    e.stopPropagation();
    setActiveStage(idx);
    setActivePopupStage(stage);
  };

  const closePopup = () => {
    setActivePopupStage(null);
  };

  return (
    <section className="learning-journey-root" id="learning-journey">
      <div id="learning-tracks" style={{ position: 'absolute', top: '-60px' }} aria-hidden="true" />
      {/* ── EDITORIAL HEADER (NO EYEBROW TEXT) ── */}
      <div className="learning-journey-header">
        <h2 className="learning-journey-heading">
          Five Stages of the <span className="highlight-orange">Learning Journey</span>
        </h2>
        <p className="learning-journey-subtext">
          A structured progression taking engineering students from diagnostic baseline evaluation
          to building enterprise applications and verified industry placement.
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          DESKTOP VIEW (> 768px): Undulating wave with alternating stages
          ══════════════════════════════════════════════════════════════════════ */}
      <div className="journey-desktop-view">
        <div ref={pinnedJourneyRef} className="journey-pinned-stage">
          <div ref={canvasStageRef} className="journey-canvas-stage">
            <svg
              className="journey-svg-canvas"
              viewBox="-60 0 1560 380"
              fill="none"
              preserveAspectRatio="none"
              style={{ overflow: 'visible' }}
            >
              <path ref={svgPathRef} d={desktopPathD} style={{ display: 'none' }} />
              <path className="journey-base-path" d={desktopPathD} />
              <path ref={activePathRef} className="journey-active-path" d={desktopPathD} />

              <g className="travelling-point-group">
                <circle
                  ref={orangeHeadCircleRef}
                  cx="-60"
                  cy="110"
                  r="8"
                  className="travelling-head-circle"
                />
              </g>
            </svg>

            <div className="journey-nodes-layer">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                const isAbove = idx === 1 || idx === 3; // 02 Assess and 04 Build are ABOVE

                return (
                  <div
                    key={stage.number}
                    className={`journey-stage-anchor stage-${stage.number} ${
                      isAbove ? 'pos-above' : 'pos-below'
                    } ${isActive ? 'stage-active' : 'stage-inactive'}`}
                    style={{ left: stage.posX, top: stage.posY }}
                    onClick={(e) => handleCardClick(e, stage, idx)}
                  >
                    {/* Anchor point directly on the SVG wave */}
                    <div className={`path-anchor-point ${isActive ? 'point-active' : ''}`}>
                      <span className="point-solid-core" />
                    </div>

                    {/* Vertical Connector Stem */}
                    <div className={`stage-vertical-stem ${isAbove ? 'stem-up' : 'stem-down'}`} />

                    {isAbove ? (
                      /* STAGE ABOVE THE WAVE (02 Assess, 04 Build) */
                      <div className="stage-composition layout-above">
                        <div className="stage-editorial-card card-above">
                          <div className="card-num">{stage.number}</div>
                          <h4 className="card-title">{stage.title}</h4>
                          <p className="card-sub">{stage.tagline}</p>
                        </div>
                        <div className="stage-circular-avatar">
                          <img src={stage.image} alt={stage.title} />
                        </div>
                      </div>
                    ) : (
                      /* STAGE BELOW THE WAVE (01 Discover, 03 Learn, 05 Intern) */
                      <div className="stage-composition layout-below">
                        <div className="stage-circular-avatar">
                          <img src={stage.image} alt={stage.title} />
                        </div>
                        <div className="stage-editorial-card card-below">
                          <div className="card-num">{stage.number}</div>
                          <h4 className="card-title">{stage.title}</h4>
                          <p className="card-sub">{stage.tagline}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE VIEW (<= 768px): Dedicated 500vw horizontal translation track
          ══════════════════════════════════════════════════════════════════════ */}
      <div className="journey-mobile-view">
        <div ref={mobilePinnedRef} className="journey-mobile-pinned">
          <div className="journey-mobile-viewport">
            <div ref={mobileTrackRef} className="journey-mobile-track">
              <svg
                className="journey-mobile-svg"
                viewBox={`0 0 ${5 * w} 430`}
                style={{ width: `${5 * w}px`, height: '430px' }}
                fill="none"
              >
                {/* Thin visible connectors */}
                <line x1={x1} y1={yCrest} x2={x1} y2={172} stroke="#FF6A00" strokeWidth="2" strokeLinecap="round" />
                <line x1={x2} y1={yTrough} x2={x2} y2={248} stroke="#FF6A00" strokeWidth="2" strokeLinecap="round" />
                <line x1={x3} y1={yCrest} x2={x3} y2={172} stroke="#FF6A00" strokeWidth="2" strokeLinecap="round" />
                <line x1={x4} y1={yTrough} x2={x4} y2={248} stroke="#FF6A00" strokeWidth="2" strokeLinecap="round" />
                <line x1={x5} y1={yCrest} x2={x5} y2={172} stroke="#FF6A00" strokeWidth="2" strokeLinecap="round" />

                <path
                  ref={mobileSvgPathRef}
                  d={dynamicMobilePathD}
                  stroke="rgba(255, 255, 255, 0.15)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  ref={mobileActivePathRef}
                  d={dynamicMobilePathD}
                  stroke="#FF6A00"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                  filter="drop-shadow(0 0 6px rgba(255, 106, 0, 0.75))"
                />

                <circle cx={x1} cy={yCrest} r="4.5" fill="#111111" stroke="#FF6A00" strokeWidth="2" />
                <circle cx={x2} cy={yTrough} r="4.5" fill="#111111" stroke="#FF6A00" strokeWidth="2" />
                <circle cx={x3} cy={yCrest} r="4.5" fill="#111111" stroke="#FF6A00" strokeWidth="2" />
                <circle cx={x4} cy={yTrough} r="4.5" fill="#111111" stroke="#FF6A00" strokeWidth="2" />
                <circle cx={x5} cy={yCrest} r="4.5" fill="#111111" stroke="#FF6A00" strokeWidth="2" />

                <g ref={mobileIndicatorGroupRef} pointerEvents="none">
                  <circle r="14" fill="rgba(255, 106, 0, 0.25)" />
                  <circle r="7" fill="#FF6A00" stroke="#080808" strokeWidth="2" />
                  <circle r="2.5" fill="#FFFFFF" />
                </g>
              </svg>

              {JOURNEY_STAGES.map((stage, idx) => {
                const isAbove = idx === 1 || idx === 3;
                return (
                  <div
                    key={stage.number}
                    className={`journey-mobile-panel ${activeStage === idx ? 'panel-active' : ''}`}
                    onClick={(e) => handleCardClick(e, stage, idx)}
                  >
                    {isAbove ? (
                      <div className="mobile-stage-unit unit-above">
                        <div className="stage-editorial-card mobile-card">
                          <div className="card-num">{stage.number}</div>
                          <h4 className="card-title">{stage.title}</h4>
                          <p className="card-sub">{stage.tagline}</p>
                        </div>
                        <div className="mobile-stage-avatar">
                          <img src={stage.image} alt={stage.title} />
                        </div>
                      </div>
                    ) : (
                      <div className="mobile-stage-unit unit-below">
                        <div className="mobile-stage-avatar">
                          <img src={stage.image} alt={stage.title} />
                        </div>
                        <div className="stage-editorial-card mobile-card">
                          <div className="card-num">{stage.number}</div>
                          <h4 className="card-title">{stage.title}</h4>
                          <p className="card-sub">{stage.tagline}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTEXTUAL POPUP MODAL ── */}
      {activePopupStage &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="stage-context-popup-overlay" onClick={closePopup}>
            <div className="stage-context-popup-card" onClick={(e) => e.stopPropagation()}>
              <div className="popup-top-row">
                <span className="popup-stage-mono">STAGE {activePopupStage.number}</span>
                <button
                  className="popup-close-btn"
                  onClick={closePopup}
                  type="button"
                  aria-label="Close details"
                >
                  <X size={16} />
                </button>
              </div>

              <h3 className="popup-card-title">{activePopupStage.title}</h3>
              <p className="popup-card-tagline">{activePopupStage.tagline}</p>
              <p className="popup-card-body">{activePopupStage.popupContent}</p>

              <div className="popup-footer-row">
                <button
                  className="popup-action-btn"
                  onClick={() => {
                    closePopup();
                    if (navigateTo) navigateTo(activePopupStage.route);
                  }}
                  type="button"
                >
                  Explore Pathway
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
