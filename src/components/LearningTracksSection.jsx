import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';
import './LearningTracksSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LearningTracksSection({ navigateTo }) {
  const sectionRef = useRef(null);
  const pinnedStageRef = useRef(null);
  const canvasRef = useRef(null);
  const pathRef = useRef(null);
  const maskPathRef = useRef(null);
  const arrowRef = useRef(null);

  const cardRefs = useRef([]);
  const nodeRefs = useRef([]);

  const [pathD, setPathD] = useState('');
  const [totalLength, setTotalLength] = useState(0);
  const [nodeStopLengths, setNodeStopLengths] = useState([0, 0, 0, 0, 0]);

  // Compute organic ascending Bézier path
  const computePath = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cards = cardRefs.current.filter(Boolean);
    if (cards.length < 5) return;

    const nodes = cards.map((card) => ({
      x: card.offsetLeft + 2,
      y: card.offsetTop + card.offsetHeight / 2,
    }));

    const isMobile = window.innerWidth <= 768;
    let d = '';

    if (isMobile) {
      const startY = nodes[0].y - 20;
      d = `M ${nodes[0].x.toFixed(1)} ${startY.toFixed(1)}`;
      d += ` L ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;

      for (let i = 0; i < nodes.length - 1; i++) {
        const nA = nodes[i];
        const nB = nodes[i + 1];
        const dy = nB.y - nA.y;
        d += ` C ${(nA.x - 14).toFixed(1)} ${(nA.y + dy * 0.35).toFixed(1)}, ${(nB.x - 14).toFixed(1)} ${(nB.y - dy * 0.35).toFixed(1)}, ${nB.x.toFixed(1)} ${nB.y.toFixed(1)}`;
      }
    } else {
      const n0 = nodes[0];
      const n1 = nodes[1];
      const n2 = nodes[2];
      const n3 = nodes[3];
      const n4 = nodes[4];

      // Smooth approach
      const startX = n0.x - 30;
      const startY = n0.y + 15;
      d = `M ${startX.toFixed(1)} ${startY.toFixed(1)}`;
      d += ` C ${(startX + 12).toFixed(1)} ${(startY + 2).toFixed(1)}, ${(n0.x - 12).toFixed(1)} ${(n0.y + 6).toFixed(1)}, ${n0.x.toFixed(1)} ${n0.y.toFixed(1)}`;

      // Transition 0 -> 1: Gentle ascending S-curve
      const dx0 = n1.x - n0.x;
      const inflect0_x = n0.x + dx0 * 0.50;
      const inflect0_y = n0.y - 25;
      d += ` C ${(n0.x + dx0 * 0.20).toFixed(1)} ${(n0.y + 14).toFixed(1)}, ${(inflect0_x - dx0 * 0.15).toFixed(1)} ${(inflect0_y + 10).toFixed(1)}, ${inflect0_x.toFixed(1)} ${inflect0_y.toFixed(1)}`;
      d += ` C ${(inflect0_x + dx0 * 0.15).toFixed(1)} ${(inflect0_y - 10).toFixed(1)}, ${(n1.x - dx0 * 0.20).toFixed(1)} ${(n1.y + 12).toFixed(1)}, ${n1.x.toFixed(1)} ${n1.y.toFixed(1)}`;

      // Transition 1 -> 2: Sweeping curve
      const dx1 = n2.x - n1.x;
      d += ` C ${(n1.x + dx1 * 0.40).toFixed(1)} ${(n1.y - 8).toFixed(1)}, ${(n2.x - dx1 * 0.30).toFixed(1)} ${(n2.y + 22).toFixed(1)}, ${n2.x.toFixed(1)} ${n2.y.toFixed(1)}`;

      // Transition 2 -> 3: Gentle double curve
      const dx2 = n3.x - n2.x;
      const mid2_x = n2.x + dx2 * 0.52;
      const mid2_y = n2.y - 40;
      d += ` C ${(n2.x + dx2 * 0.20).toFixed(1)} ${(n2.y - 30).toFixed(1)}, ${(mid2_x - dx2 * 0.15).toFixed(1)} ${(mid2_y - 2).toFixed(1)}, ${mid2_x.toFixed(1)} ${mid2_y.toFixed(1)}`;
      d += ` C ${(mid2_x + dx2 * 0.16).toFixed(1)} ${(mid2_y + 4).toFixed(1)}, ${(n3.x - dx2 * 0.18).toFixed(1)} ${(n3.y - 12).toFixed(1)}, ${n3.x.toFixed(1)} ${n3.y.toFixed(1)}`;

      // Transition 3 -> 4: Graceful curve ending at Stage 5
      const dx3 = n4.x - n3.x;
      const mid3_x = n3.x + dx3 * 0.48;
      const mid3_y = n4.y + 35;
      d += ` C ${(n3.x + dx3 * 0.22).toFixed(1)} ${(n3.y - 18).toFixed(1)}, ${(mid3_x - dx3 * 0.15).toFixed(1)} ${(mid3_y + 10).toFixed(1)}, ${mid3_x.toFixed(1)} ${mid3_y.toFixed(1)}`;
      d += ` C ${(mid3_x + dx3 * 0.18).toFixed(1)} ${(mid3_y - 8).toFixed(1)}, ${(n4.x - 24).toFixed(1)} ${(n4.y + 4).toFixed(1)}, ${n4.x.toFixed(1)} ${n4.y.toFixed(1)}`;
    }

    setPathD(d);
  };

  useEffect(() => {
    computePath();
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(computePath, 120);
    };

    window.addEventListener('resize', handleResize);
    const initialTimer = setTimeout(computePath, 80);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(initialTimer);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Compute node arrival lengths
  useEffect(() => {
    if (!pathRef.current || !pathD) return;
    try {
      const len = pathRef.current.getTotalLength();
      setTotalLength(len);

      const cards = cardRefs.current.filter(Boolean);
      if (cards.length < 5) return;

      const nodes = cards.map((card) => ({
        x: card.offsetLeft + 2,
        y: card.offsetTop + card.offsetHeight / 2,
      }));

      const samples = 400;
      const stopLens = [];

      for (let i = 0; i < nodes.length; i++) {
        const target = nodes[i];
        let bestDist = 0;
        let minDistSq = Infinity;
        for (let s = 0; s <= samples; s++) {
          const l = (s / samples) * len;
          const pt = pathRef.current.getPointAtLength(l);
          const distSq = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
          if (distSq < minDistSq) {
            minDistSq = distSq;
            bestDist = l;
          }
        }
        stopLens.push(bestDist);
      }
      stopLens[stopLens.length - 1] = len;
      setNodeStopLengths(stopLens);
    } catch {
      // Geometry fallback
    }
  }, [pathD]);

  // GSAP ScrollTrigger Pinning and Line Drawing
  useEffect(() => {
    if (!pinnedStageRef.current || totalLength === 0 || nodeStopLengths.length < 5) return;

    const revealThresholds = [0.06, 0.28, 0.50, 0.72, 0.96];
    const L0 = nodeStopLengths[0];
    const L1 = nodeStopLengths[1];
    const L2 = nodeStopLengths[2];
    const L3 = nodeStopLengths[3];
    const L4 = nodeStopLengths[4];

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinnedStageRef.current,
        start: 'top 70px',
        end: '+=1500',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        refreshPriority: 8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));

          let currentDist = 0;
          if (p < 0.08) {
            currentDist = L0 * Math.min(Math.max(p / 0.06, 0), 1);
          } else if (p < 0.30) {
            currentDist = L0 + (L1 - L0) * Math.min(Math.max((p - 0.08) / 0.20, 0), 1);
          } else if (p < 0.52) {
            currentDist = L1 + (L2 - L1) * Math.min(Math.max((p - 0.30) / 0.20, 0), 1);
          } else if (p < 0.74) {
            currentDist = L2 + (L3 - L2) * Math.min(Math.max((p - 0.52) / 0.20, 0), 1);
          } else {
            currentDist = L3 + (L4 - L3) * Math.min(Math.max((p - 0.74) / 0.22, 0), 1);
          }

          if (p >= 0.96) {
            currentDist = totalLength;
          }

          // Animate mask strokeDashoffset
          if (maskPathRef.current) {
            const offset = Math.max(0, totalLength - currentDist);
            maskPathRef.current.style.strokeDashoffset = `${offset}`;
          }

          // Traveling arrowhead
          if (arrowRef.current && pathRef.current) {
            if (p < 0.015) {
              arrowRef.current.style.opacity = '0';
            } else {
              arrowRef.current.style.opacity = '1';
              const pt = pathRef.current.getPointAtLength(currentDist);
              const prevDist = Math.max(0, currentDist - 2);
              const prevPt = pathRef.current.getPointAtLength(prevDist);
              const nextDist = Math.min(totalLength, currentDist + 2);
              const nextPt = pathRef.current.getPointAtLength(nextDist);

              const dx = nextPt.x - prevPt.x || 1;
              const dy = nextPt.y - prevPt.y || 0;
              const angle = Math.atan2(dy, dx) * (180 / Math.PI);

              arrowRef.current.setAttribute(
                'transform',
                `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)})`
              );
            }
          }

          // Active stage management
          let currentActive = -1;
          if (p >= revealThresholds[4]) currentActive = 4;
          else if (p >= revealThresholds[3]) currentActive = 3;
          else if (p >= revealThresholds[2]) currentActive = 2;
          else if (p >= revealThresholds[1]) currentActive = 1;
          else if (p >= revealThresholds[0]) currentActive = 0;

          cardRefs.current.forEach((card, i) => {
            if (!card) return;
            const isRevealed = p >= revealThresholds[i];
            const isActive = isRevealed && i === currentActive;

            card.classList.toggle('is-revealed', isRevealed);
            card.classList.toggle('tracks-card--active', isActive);
            card.classList.toggle('tracks-card--inactive', isRevealed && !isActive);
          });

          nodeRefs.current.forEach((node, i) => {
            if (!node) return;
            const isRevealed = p >= revealThresholds[i];
            const isActive = isRevealed && i === currentActive;
            node.classList.toggle('tracks-node--active', isActive);
          });
        },
      });
    }, pinnedStageRef);

    return () => ctx.revert();
  }, [totalLength, nodeStopLengths]);

  return (
    <section className="learning-tracks-section" id="learning-tracks" ref={sectionRef}>
      {/* 1. Unpinned Editorial Header */}
      <div className="tracks-intro-block">
        <div className="tracks-intro-inner">
          <h2 className="tracks-title">
            Five Stages of the <span className="tracks-title-orange">Learning Journey</span>
          </h2>
          <p className="tracks-subtitle">
            A structured progression taking engineering students from diagnostic baseline
            evaluation to building enterprise applications and verified industry placement.
          </p>
        </div>
      </div>

      {/* 2. Pinned Staircase Animation Canvas */}
      <div className="tracks-pin-wrapper">
        <div className="tracks-pinned-stage" ref={pinnedStageRef}>
          <div className="tracks-canvas" ref={canvasRef}>
            <svg className="tracks-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <mask id="tracks-draw-mask">
                  {pathD && (
                    <path
                      ref={maskPathRef}
                      d={pathD}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        strokeDasharray: totalLength > 0 ? totalLength : 99999,
                        strokeDashoffset: totalLength > 0 ? totalLength : 99999,
                      }}
                    />
                  )}
                </mask>
              </defs>

              {/* Dotted animated orange path */}
              {pathD && (
                <path
                  ref={pathRef}
                  d={pathD}
                  fill="none"
                  stroke="#FF6A00"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  mask="url(#tracks-draw-mask)"
                  className="tracks-drawn-path"
                />
              )}

              {/* Traveling Arrowhead */}
              {pathD && (
                <g ref={arrowRef} className="tracks-arrowhead" style={{ opacity: 0 }}>
                  <polygon
                    points="-6,-3.5 5,0 -6,3.5 -3,0"
                    fill="#FF6A00"
                    stroke="#080808"
                    strokeWidth="0.8"
                  />
                </g>
              )}
            </svg>

            {/* Five Ascending Learning Track Cards */}
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`tracks-card tracks-card--${idx} tracks-card--inactive`}
              >
                {/* Glowing Entrance Node */}
                <div
                  ref={(el) => (nodeRefs.current[idx] = el)}
                  className="tracks-node"
                />

                {/* Left: Stage Number */}
                <div className="tracks-card-left">
                  <span className="tracks-card-num">{step.number}</span>
                </div>

                <div className="tracks-card-divider" />

                {/* Middle: Title & Tagline */}
                <div className="tracks-card-middle">
                  <h3 className="tracks-card-title">{step.title}</h3>
                  <p className="tracks-card-tagline">{step.tagline}</p>
                </div>

                {/* Right: Key Outcome */}
                <div className="tracks-card-right">
                  <span className="tracks-card-outcome">{step.outcomes[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

