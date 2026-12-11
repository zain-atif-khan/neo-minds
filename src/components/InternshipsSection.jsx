import React, { useState, useRef } from 'react';
import { ECOSYSTEM_FAQS } from '../data/ecosystemData';
import './InternshipsMobileEditorial.css';

const GATES = [
  {
    step: '01',
    name: 'APPLY',
    subject: 'PROFILE + PORTFOLIO',
    items: [
      'Your background and course details',
      'Projects you have already built',
      'Links to your work',
      'Basic profile information',
    ],
    statusDesc: 'Submit your background and verified project links to enter the candidate pipeline.',
    cta: 'SUBMIT PROFILE & PROJECTS',
    note: 'Your actual project proof opens the door — not a resume keyword scan.',
  },
  {
    step: '02',
    name: 'ASSESS',
    subject: 'SKILL ASSESSMENT',
    items: [
      'Problem solving & algorithmic logic',
      'Technical understanding & code quality',
      'Practical engineering execution',
      'Communication of architectural tradeoffs',
    ],
    statusDesc: 'Complete a practical engineering assessment to benchmark your skills directly for company matching.',
    ctaPending: 'TAKE THE SKILL ASSESSMENT',
    ctaReady: 'RETAKE SKILL ASSESSMENT',
    note: 'The assessment is practical, not a trick quiz. We want to see how you build and think.',
  },
  {
    step: '03',
    name: 'SHORTLIST',
    subject: 'PROJECT REVIEW',
    items: [
      'Production code standards & architecture',
      'Verified real-world project outcomes',
      'Technical problem-solving depth',
      'Portfolio proof & live deployment',
    ],
    statusDesc: 'Companies review your verified project decisions directly from our talent bench.',
    ctaPending: 'COMPLETE ASSESSMENT FIRST',
    ctaReady: 'APPLY FOR SHORTLIST',
    note: 'Partner engineering teams evaluate your genuine commits and repository trade-offs.',
  },
  {
    step: '04',
    name: 'INTERVIEW',
    subject: 'TECHNICAL REVIEW',
    items: [
      'Technical discussion around your code',
      'Scenario-based engineering challenges',
      'Team communication & collaboration',
      'System design and architecture decisions',
    ],
    statusDesc: 'Direct conversation with lead engineers focusing on what you actually built.',
    cta: 'TECHNICAL PREPARATION GUIDE',
    note: 'A genuine discussion around your architecture tradeoffs with engineering founders.',
  },
  {
    step: '05',
    name: 'INTERNSHIP',
    subject: 'PRODUCTION PLACEMENT',
    items: [
      'Real client & production software work',
      'Dedicated senior mentor guidance',
      'Regular performance benchmarks & feedback',
      'Direct full-time conversion opportunities',
    ],
    statusDesc: 'Commercial engagements with senior leads guiding your production deliverables.',
    cta: 'EXPLORE PARTNER COMPANIES',
    note: 'Paid placements with top engineering teams and dedicated senior mentorship.',
  },
];

// Organic hand-drawn curved vertical divider lines between gates (exact curvature from reference screenshot)
const IDLE_BOUNDARY_CURVES = [
  // Divider 0 (between 01 and 02) — organic gentle right bow
  'M 15,22 C 14,90 21.5,170 21.5,250 C 21.5,330 14,410 15,478',
  // Divider 1 (between 02 and 03) — organic subtle wobble bow
  'M 15,22 C 15.5,95 22,180 21.5,260 C 21,340 14.5,415 15,478',
  // Divider 2 (between 03 and 04) — organic subtle wave
  'M 15,22 C 14.5,85 21.5,175 21,255 C 20.5,335 14,410 15,478',
  // Divider 3 (between 04 and 05)
  'M 15,22 C 14,90 21.5,170 21.5,250 C 21.5,330 14,410 15,478',
];

// Active blue boundary curve (distinctive hand-drawn S-wave curve bordering the active open gate)
const ACTIVE_BOUNDARY_CURVE =
  'M 15,16 C 14,80 22.5,150 22.5,225 C 22.5,300 10,370 11.5,430 C 12.5,455 16,470 15,484';


export default function InternshipsSection({
  navigateTo,
  onApplyInternship,
  hasCompletedAssessment = false,
  currentScore = 0,
  skillBreakdown,
  onOpenAssessmentModal,
}) {
  // Gate 01 (index 0) open initially matching requirement
  const [activeGateIndex, setActiveGateIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('right');
  const [mobileStageIdx, setMobileStageIdx] = useState(0);
  const [mobileTab, setMobileTab] = useState('process');
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const mobileViewportRef = useRef(null);
  const hoverTimerRef = useRef(null);

  const MOBILE_STAGES = [
    {
      step: '01',
      name: 'APPLY',
      desc: 'Share your background, projects and links to your work.',
      gateIdx: 0,
      items: GATES[0].items,
      note: GATES[0].note,
      subject: GATES[0].subject,
      cta: GATES[0].cta,
      hasDetailLink: true,
    },
    {
      step: '02',
      name: 'ASSESS',
      desc: 'Complete a practical project or task to evaluate your skills.',
      gateIdx: 1,
      items: GATES[1].items,
      note: GATES[1].note,
      subject: GATES[1].subject,
      cta: hasCompletedAssessment ? GATES[1].ctaReady : GATES[1].ctaPending,
      hasDetailLink: true,
    },
    {
      step: '03',
      name: 'REVIEW',
      desc: 'Our team reviews your work, approach and problem-solving.',
      gateIdx: 2,
      items: [...GATES[2].items.slice(0, 2), ...GATES[3].items.slice(0, 2)],
      note: GATES[2].note,
      subject: 'PROJECT & TECHNICAL REVIEW',
      cta: hasCompletedAssessment ? GATES[2].ctaReady : GATES[2].ctaPending,
      hasDetailLink: false,
    },
    {
      step: '04',
      name: 'ONBOARD',
      desc: 'Get selected and start your internship with our team.',
      gateIdx: 4,
      items: GATES[4].items,
      note: GATES[4].note,
      subject: GATES[4].subject,
      cta: GATES[4].cta,
      hasDetailLink: false,
    },
  ];

  const selectMobileStage = (idx) => {
    const clamped = Math.max(0, Math.min(MOBILE_STAGES.length - 1, idx));
    setMobileStageIdx(clamped);
  };

  const readinessOverall = hasCompletedAssessment ? (currentScore || 82) : 0;
  const skillsScore = hasCompletedAssessment ? (skillBreakdown?.[0]?.score || 86) : 0;
  const projectsScore = hasCompletedAssessment ? (skillBreakdown?.[4]?.score || 91) : 0;
  const assessmentScore = hasCompletedAssessment ? (currentScore || 78) : 0;
  const portfolioScore = hasCompletedAssessment ? Math.max(0, (skillBreakdown?.[1]?.score || 73)) : 0;

  const getGateProgression = (idx) => {
    if (hasCompletedAssessment) {
      if (idx === 0 || idx === 1) return 'available';
      if (idx === 2) return 'available';
      return 'waiting';
    } else {
      if (idx === 0 || idx === 1) return 'available';
      if (idx === 2 || idx === 3) return 'waiting';
      return 'locked';
    }
  };

  const openGate = (idx) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (idx === activeGateIndex) return;
    setSlideDirection(idx > activeGateIndex ? 'right' : 'left');
    setActiveGateIndex(idx);

    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setTimeout(() => {
        const el = document.getElementById(`mobile-gate-${GATES[idx]?.step}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 50);
    }
  };

  const handleGateMouseEnter = (idx) => {
    if (idx === activeGateIndex) return;
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setSlideDirection(idx > activeGateIndex ? 'right' : 'left');
      setActiveGateIndex(idx);
    }, 80);
  };

  const handleGateMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  const handleGateCta = (idx) => {
    if (idx === 0) {
      onOpenAssessmentModal ? onOpenAssessmentModal() : navigateTo && navigateTo('apply');
    } else if (idx === 1) {
      onOpenAssessmentModal ? onOpenAssessmentModal() : navigateTo && navigateTo('skill-assessment');
    } else if (idx === 2) {
      if (hasCompletedAssessment) {
        onApplyInternship ? onApplyInternship({ role: 'Shortlist Placement' }) : navigateTo && navigateTo('internships');
      } else {
        onOpenAssessmentModal ? onOpenAssessmentModal() : navigateTo && navigateTo('skill-assessment');
      }
    } else {
      navigateTo && navigateTo('internships');
    }
  };

  return (
    <section className="fg-section" id="internships">
      <div className="container">

        {/* SECTION HEADER — Preserved Editorial Intro */}
        <div className="fg-header">
          <div className="fg-header-left">
            <h2 className="fg-heading">
              Internships that move you <span className="fg-heading-blue">forward.</span>
            </h2>
          </div>
          <div className="fg-header-right">
            <p className="fg-subtext">
              You don&apos;t simply apply for an internship. You move through a clear qualification
              process where your actual work opens the door — not your CV.
            </p>
          </div>
        </div>

        {/*
          THE 5-GATE DESKTOP SYSTEM (UNTOUCHED FOR DESKTOP > 768px)
          ─────────────────────────────────────────────────────────────────
          - 5 gates BESIDE ONE ANOTHER in a single horizontal row (1-2-3-4-5)
          - Exactly 1 gate is OPEN, the other 4 are NARROW vertical strips.
          - Strictly locked container height (500px), never resizing or reflowing.
          ─────────────────────────────────────────────────────────────────
        */}
        <div className="ig-desktop-system">
          <div className="ig-system-wrapper">
            <div className="ig-system-container" aria-label="Internship Qualification Gates">
              {GATES.map((gate, idx) => {
                const isActive = activeGateIndex === idx;
                const progression = getGateProgression(idx);
                const hasRightBoundary = idx < GATES.length - 1;
                // Boundary line is active BLUE if it borders the active gate on left or right
                const isRightBoundaryActive = (activeGateIndex === idx) || (activeGateIndex === idx + 1);

                if (!isActive) {
                  /* ── NARROW CLOSED VERTICAL GATE STRIP (Beside one another) ── */
                  return (
                    <div
                      key={gate.step}
                      className={`ig-closed-lane ig-lane--${progression}`}
                      id={`gate-strip-${gate.step}`}
                      onClick={() => openGate(idx)}
                      onMouseEnter={() => handleGateMouseEnter(idx)}
                      onMouseLeave={handleGateMouseLeave}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openGate(idx)}
                      aria-label={`Open Gate ${gate.step}: ${gate.name}`}
                    >
                      {/* Step Number at Top (01, 02, 03, 04, 05) */}
                      <div className="ig-closed-num">
                        {gate.step}
                      </div>

                      {/* Rotated Name in Center (APPLY, ASSESS, SHORTLIST, INTERVIEW) */}
                      <div className="ig-closed-rail">
                        <span className="ig-closed-name">{gate.name}</span>
                      </div>

                      {/* Rotated Status at Bottom (AVAILABLE, WAITING, LOCKED) */}
                      <div className="ig-closed-status-rail">
                        <span className="ig-closed-status">{progression}</span>
                      </div>

                      {/* Vertical Divider Line to the next gate */}
                      {hasRightBoundary && (
                        <div
                          className={`ig-curve-boundary ${isRightBoundaryActive ? 'ig-curve--active' : 'ig-curve--idle'}`}
                          aria-hidden="true"
                        >
                          <svg className="ig-curve-svg" viewBox="0 0 30 500" preserveAspectRatio="none">
                            <path
                              d={isRightBoundaryActive ? ACTIVE_BOUNDARY_CURVE : IDLE_BOUNDARY_CURVES[idx]}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={isRightBoundaryActive ? '2.5' : '1.6'}
                              strokeLinecap="round"
                              vectorEffect="non-scaling-stroke"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                }

                /* ── OPEN EXPANDED GATE (Takes the remaining row space) ── */
                return (
                  <div
                    key={gate.step}
                    className="ig-open-lane"
                    id={`gate-open-${gate.step}`}
                    role="region"
                    aria-label={`Active Gate ${gate.step}: ${gate.name}`}
                  >
                    {/* Subtle directional slide animated content */}
                    <div
                      key={`content-${activeGateIndex}`}
                      className={`ig-open-inner ig-slide-${slideDirection}`}
                    >
                      {/* Large Faint Watermark Serif Number in background of right side */}
                      <div className="ig-watermark" aria-hidden="true">
                        {gate.step}
                      </div>

                      {/* Heading + Subtitle */}
                      <div className="ig-header-area">
                        <h3 className="ig-gate-title">{gate.step}. {gate.name}</h3>
                        <div className="ig-gate-subject">{gate.subject}</div>
                      </div>

                      {/* Two-Column Editorial Grid: Left Criteria + Right Status & Action */}
                      <div className="ig-body-grid">
                        {/* Left Column: What we look at + Numbered Items + Bottom Statement */}
                        <div className="ig-left-col">
                          <div className="ig-look-heading">What we look at:</div>
                          <div className="ig-items-list">
                            {gate.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="ig-item-row">
                                <span className="ig-item-num">
                                  {String(itemIdx + 1).padStart(2, '0')}
                                </span>
                                <span className="ig-item-text">{item}</span>
                              </div>
                            ))}
                          </div>
                          <div className="ig-closing-wrap">
                            <p className="ig-closing-text">{gate.note}</p>
                          </div>
                        </div>

                        {/* Right Column: Stage Status & Actions */}
                        <div className="ig-right-col">
                          <div className="ig-status-block">
                            <div className="ig-status-label">Stage Status</div>
                            <div className="ig-status-headline">
                              {idx === 1 && !hasCompletedAssessment
                                ? 'NOT ASSESSED'
                                : progression.toUpperCase()}
                            </div>
                            <p className="ig-status-desc">
                              {idx === 1 && !hasCompletedAssessment
                                ? 'We test algorithmic thinking, code organization, and technical explanations.'
                                : gate.statusDesc}
                            </p>

                            {/* Gate 02 Readiness Index Display if Assessment Done */}
                            {idx === 1 && hasCompletedAssessment && (
                              <div className="ig-readiness-block">
                                <div className="ig-readiness-header">
                                  <span className="ig-rb-title">READINESS INDEX</span>
                                  <span className="ig-rb-score">{readinessOverall}%</span>
                                </div>
                                <div className="ig-measurement-list">
                                  {[
                                    { label: 'Skills', val: skillsScore },
                                    { label: 'Projects', val: projectsScore },
                                    { label: 'Assessment', val: assessmentScore },
                                    { label: 'Portfolio', val: portfolioScore },
                                  ].map(({ label, val }) => (
                                    <div key={label} className="ig-measurement-row">
                                      <span className="ig-m-label">{label}</span>
                                      <span className="ig-m-rule">
                                        <span className="ig-m-fill" style={{ width: `${val}%` }} />
                                      </span>
                                      <span className="ig-m-val">{val}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* CTA Button Block */}
                          <div className="ig-action-block">
                            {idx === 0 && !hasCompletedAssessment ? (
                              <div className="ig-gate01-actions">
                                <button
                                  className="ig-submit-cta"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenAssessmentModal
                                      ? onOpenAssessmentModal()
                                      : navigateTo && navigateTo('skill-assessment');
                                  }}
                                  type="button"
                                >
                                  <span>TAKE THE SKILL ASSESSMENT</span>
                                  <span className="ig-cta-arrow">→</span>
                                </button>
                                <button
                                  type="button"
                                  className="ig-secondary-link-btn"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleGateCta(0);
                                  }}
                                >
                                  Or submit profile links directly →
                                </button>
                              </div>
                            ) : (
                              <button
                                className="ig-submit-cta"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleGateCta(idx);
                                }}
                                type="button"
                              >
                                <span>
                                  {idx === 1
                                    ? hasCompletedAssessment ? gate.ctaReady : gate.ctaPending
                                    : idx === 2
                                    ? hasCompletedAssessment ? gate.ctaReady : gate.ctaPending
                                    : gate.cta}
                                </span>
                                <span className="ig-cta-arrow">→</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Vertical Divider Line to the next gate if active gate is not the last */}
                    {hasRightBoundary && (
                      <div
                        className={`ig-curve-boundary ${isRightBoundaryActive ? 'ig-curve--active' : 'ig-curve--idle'}`}
                        aria-hidden="true"
                      >
                        <svg className="ig-curve-svg" viewBox="0 0 30 500" preserveAspectRatio="none">
                          <path
                            d={isRightBoundaryActive ? ACTIVE_BOUNDARY_CURVE : IDLE_BOUNDARY_CURVES[idx]}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={isRightBoundaryActive ? '2.5' : '1.6'}
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/*
          THE DEDICATED MOBILE EDITORIAL INTERNSHIP PROCESS (<= 768px ONLY)
          ─────────────────────────────────────────────────────────────────
          - Pure black background, thin grey rules, subtle dark grid
          - Oversized condensed headline + two numbered supporting blocks
          - Four staggered orange stage panels (APPLY, ASSESS, REVIEW, ONBOARD)
          - Functional Back / Next controls, More Detail drawer, and FAQ tab
          ─────────────────────────────────────────────────────────────────
        */}
        <div className="ig-mobile-gate-system" aria-label="Internship Process Mobile">
          <div className="ig-ed-root">
            {/* Continuous Black Canvas Composition */}
            <div className="ig-ed-grid-box">
              {mobileTab === 'process' ? (
                <>
                  {/* Asymmetric Main Headline */}
                  <h2 className="ig-ed-headline">
                    <span className="ig-ed-headline-line1">THE INTERNSHIP</span>
                    <span className="ig-ed-headline-line2">
                      JOURNEY AT <span className="ig-ed-orange">NEOMINDS</span>
                    </span>
                  </h2>

                  {/* Two Numbered Supporting Blocks (Right Column) */}
                  <div className="ig-ed-notes-wrap">
                    <div className="ig-ed-note-row">
                      <span className="ig-ed-note-num">[01]</span>
                      <p className="ig-ed-note-text">
                        A PRACTICAL, PROJECT-DRIVEN PROCESS THAT IDENTIFIES REAL TALENT.
                      </p>
                    </div>
                    <div className="ig-ed-note-row">
                      <span className="ig-ed-note-num">[02]</span>
                      <p className="ig-ed-note-text">
                        YOUR WORK, THINKING AND PROBLEM-SOLVING OPEN THE DOOR — NOT JUST YOUR CV.
                      </p>
                    </div>
                  </div>

                  {/* Four Staggered Orange Stage Panels */}
                  <div
                    ref={mobileViewportRef}
                    className="ig-ed-stages-viewport"
                    aria-label="Four internship stages"
                  >
                    <div className="ig-ed-stages-track">
                      {MOBILE_STAGES.map((stage, idx) => {
                        const isActive = mobileStageIdx === idx;
                        return (
                          <div
                            key={stage.step}
                            className={`ig-ed-stage-col ig-ed-stage-col--${idx} ${
                              isActive ? 'ig-ed-stage-col--active' : 'ig-ed-stage-col--inactive'
                            }`}
                          >
                            <div className="ig-ed-step-label">STEP {stage.step}</div>
                            <div
                              className="ig-ed-stage-panel"
                              onClick={() => selectMobileStage(idx)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  selectMobileStage(idx);
                                }
                              }}
                              aria-label={`Step ${stage.step}: ${stage.name}`}
                            >
                              <div>
                                <h3 className="ig-ed-stage-title">{stage.name}</h3>
                                <p className="ig-ed-stage-desc">{stage.desc}</p>
                              </div>
                              {stage.hasDetailLink && (
                                <button
                                  type="button"
                                  className="ig-ed-detail-link"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    selectMobileStage(idx);
                                    setMobileDetailOpen((prev) => (mobileStageIdx === idx ? !prev : true));
                                  }}
                                >
                                  {mobileDetailOpen && isActive ? 'HIDE DETAIL ↙' : 'MORE DETAIL ↗'}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Back & Next Controls (Bottom-Left) */}
                  <div className="ig-ed-controls">
                    <button
                      type="button"
                      className="ig-ed-ctrl-btn ig-ed-ctrl-btn--back"
                      onClick={() => selectMobileStage(mobileStageIdx - 1)}
                      disabled={mobileStageIdx === 0}
                    >
                      back
                    </button>
                    <button
                      type="button"
                      className="ig-ed-ctrl-btn ig-ed-ctrl-btn--next"
                      onClick={() => selectMobileStage(mobileStageIdx + 1)}
                      disabled={mobileStageIdx === MOBILE_STAGES.length - 1}
                    >
                      next
                    </button>
                  </div>

                  {/* Preserved Stage Details & Action CTA */}
                  {mobileDetailOpen && (
                    <div className="ig-ed-drawer">
                      <div className="ig-ed-drawer-head">
                        <span className="ig-ed-drawer-sub">
                          STEP {MOBILE_STAGES[mobileStageIdx].step} · {MOBILE_STAGES[mobileStageIdx].subject}
                        </span>
                        <button
                          type="button"
                          className="ig-ed-drawer-close"
                          onClick={() => setMobileDetailOpen(false)}
                        >
                          Close ✕
                        </button>
                      </div>
                      <ul className="ig-ed-drawer-items">
                        {MOBILE_STAGES[mobileStageIdx].items.map((item, iIdx) => (
                          <li key={iIdx}>
                            <span>{String(iIdx + 1).padStart(2, '0')}</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="ig-ed-drawer-note">{MOBILE_STAGES[mobileStageIdx].note}</p>
                      <button
                        type="button"
                        className="ig-ed-drawer-cta"
                        onClick={() => handleGateCta(MOBILE_STAGES[mobileStageIdx].gateIdx)}
                      >
                        {MOBILE_STAGES[mobileStageIdx].cta} →
                      </button>
                    </div>
                  )}
                </>
              ) : (
                /* Fallback Inline Internship FAQ View */
                <div>
                  <h2 className="ig-ed-headline" style={{ marginBottom: '0.85rem' }}>
                    <span className="ig-ed-headline-line1">INTERNSHIP</span>
                    <span className="ig-ed-headline-line2">
                      <span className="ig-ed-orange">FAQ</span> &amp; RULES
                    </span>
                  </h2>
                  <div className="ig-ed-faq-list">
                    {(ECOSYSTEM_FAQS?.internships || []).map((faq, fIdx) => (
                      <div key={fIdx} className="ig-ed-faq-item">
                        <h3 className="ig-ed-faq-q">{faq.q}</h3>
                        <p className="ig-ed-faq-a">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                  <div className="ig-ed-controls">
                    <button
                      type="button"
                      className="ig-ed-ctrl-btn ig-ed-ctrl-btn--back"
                      onClick={() => setMobileTab('process')}
                    >
                      ← back
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
