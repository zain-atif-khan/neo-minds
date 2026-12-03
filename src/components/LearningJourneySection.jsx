import React, { useLayoutEffect, useEffect, useRef, useState, useCallback } from 'react';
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
    description: 'Explore tech opportunities.',
    position: 'below',
    highlighted: false,
  },
  {
    number: '02',
    title: 'Assess',
    description: 'Evaluate current skill level.',
    position: 'above',
    highlighted: false,
  },
  {
    number: '03',
    title: 'Learn',
    description: 'Structured industry skills.',
    position: 'below',
    highlighted: false,
  },
  {
    number: '04',
    title: 'Build',
    description: 'Production-grade software.',
    position: 'above',
    highlighted: false,
  },
  {
    number: '05',
    title: 'Intern',
    description: 'Paid industry placements.',
    position: 'below',
    highlighted: true,
  },
];

export default function LearningJourneySection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const cardsLayerRef = useRef(null);
  const mainPathRef = useRef(null);
  const cardRefs = useRef([]);
  const connectorRefs = useRef([]);
  const nodeRefs = useRef([]);

  const [geometry, setGeometry] = useState({
    width: 1200,
    height: 460,
    mainPathD: '',
    connectors: [], // [{ x1, y1, x2, y2, len }]
    nodes: [],      // [{ x, y }]
    isMobile: false,
  });

  const computeGeometry = useCallback(() => {
    const canvas = canvasRef.current;
    const cardsLayer = cardsLayerRef.current;
    if (!canvas || !cardsLayer) return;

    const cards = cardRefs.current.filter(Boolean);
    if (cards.length < 5) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;

    const isMobile = window.innerWidth <= 768;
    const layerLeft = cardsLayer.offsetLeft;
    const layerTop = cardsLayer.offsetTop;

    // Use layout offsetLeft/offsetTop so GSAP y transforms never skew resting connector endpoints
    const cardRects = cards.map((el) => {
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      const top = layerTop + el.offsetTop;
      const bottom = top + height;
      // On desktop, cards have transform: translateX(-50%) around their offsetLeft anchor
      const left = isMobile ? layerLeft + el.offsetLeft : layerLeft + el.offsetLeft - width / 2;
      const right = left + width;
      const cx = left + width / 2;
      const cy = top + height / 2;
      return { left, top, right, bottom, width, height, cx, cy };
    });

    if (isMobile) {
      // Mobile vertical progression: continuous vertical SVG line at x = 14 connecting left edge of each card
      const spineX = 14;
      const startY = Math.max(8, cardRects[0].cy - 32);
      const endY = Math.min(h - 8, cardRects[4].cy + 32);
      const mainPathD = `M ${spineX} ${startY.toFixed(1)} L ${spineX} ${endY.toFixed(1)}`;

      const nodes = cardRects.map((r) => ({ x: spineX, y: r.cy }));
      const connectors = cardRects.map((r) => ({
        x1: spineX,
        y1: r.cy,
        x2: r.left,
        y2: r.cy,
        len: Math.max(1, r.left - spineX),
      }));

      setGeometry({ width: w, height: h, mainPathD, connectors, nodes, isMobile: true });
      return;
    }

    // Desktop & Tablet: single continuous organic horizontal wave through 5 alternating junction nodes
    const midY = h / 2;
    const waveAmp = Math.min(30, h * 0.068);

    const nodes = cardRects.map((r, i) => ({
      x: r.cx,
      y: JOURNEY_STAGES[i].position === 'above' ? midY - waveAmp : midY + waveAmp,
    }));

    // Build smooth continuous cubic Bézier wave with horizontal tangents at each milestone
    const startPt = { x: 0, y: midY };
    const endPt = { x: w, y: midY };

    let d = `M ${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)}`;

    // Entry curve: Left edge -> Node 01
    const dxStart = nodes[0].x - startPt.x;
    d += ` C ${(startPt.x + dxStart * 0.45).toFixed(1)} ${startPt.y.toFixed(1)}, ${(nodes[0].x - dxStart * 0.45).toFixed(1)} ${nodes[0].y.toFixed(1)}, ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;

    // Curves between consecutive milestone nodes (01 -> 02 -> 03 -> 04 -> 05)
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const dx = b.x - a.x;
      d += ` C ${(a.x + dx * 0.48).toFixed(1)} ${a.y.toFixed(1)}, ${(b.x - dx * 0.48).toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }

    // Exit curve: Node 05 -> Right edge
    const last = nodes[nodes.length - 1];
    const dxEnd = endPt.x - last.x;
    d += ` C ${(last.x + dxEnd * 0.45).toFixed(1)} ${last.y.toFixed(1)}, ${(endPt.x - dxEnd * 0.45).toFixed(1)} ${endPt.y.toFixed(1)}, ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`;

    // Exact vertical connectors from each wave node (cx, waveY) to exact card border (cx, cardEdgeY)
    const connectors = cardRects.map((r, i) => {
      const node = nodes[i];
      const isAbove = JOURNEY_STAGES[i].position === 'above';
      const cardEdgeY = isAbove ? r.bottom : r.top;
      return {
        x1: node.x,
        y1: node.y,
        x2: node.x,
        y2: cardEdgeY,
        len: Math.max(1, Math.abs(cardEdgeY - node.y)),
      };
    });

    setGeometry({
      width: w,
      height: h,
      mainPathD: d,
      connectors,
      nodes,
      isMobile: false,
    });
  }, []);

  useLayoutEffect(() => {
    computeGeometry();

    const canvas = canvasRef.current;
    let resizeObserver = null;
    let timer = null;

    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(computeGeometry, 80);
    };

    if (canvas && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvas);
    }

    window.addEventListener('resize', handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computeGeometry);
    }
    const rafId = requestAnimationFrame(computeGeometry);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [computeGeometry]);

  // ── MASTER GSAP TIMELINE + SCROLLTRIGGER PINNING ──
  useEffect(() => {
    const section = sectionRef.current;
    const pathEl = mainPathRef.current;
    const cards = cardRefs.current.filter(Boolean);
    const connectors = connectorRefs.current.filter(Boolean);
    const nodes = nodeRefs.current.filter(Boolean);

    if (
      !section ||
      !pathEl ||
      !geometry.mainPathD ||
      cards.length < 5 ||
      connectors.length < 5 ||
      nodes.length < 5
    ) {
      return;
    }

    const totalLength = pathEl.getTotalLength ? pathEl.getTotalLength() : 0;
    if (!totalLength) return;

    // Sample arc lengths to find exact stop distance on main wave for each of the 5 nodes
    const samples = 450;
    const nodeStopLens = geometry.nodes.map((target) => {
      let minDistSq = Infinity;
      let bestLen = 0;
      for (let s = 0; s <= samples; s++) {
        const l = (s / samples) * totalLength;
        const pt = pathEl.getPointAtLength(l);
        const distSq = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
        if (distSq < minDistSq) {
          minDistSq = distSq;
          bestLen = l;
        }
      }
      return bestLen;
    });

    const ctx = gsap.context(() => {
      // Strict initial state: path hidden, connectors hidden, nodes hidden, cards hidden
      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      connectors.forEach((conn, i) => {
        const len = geometry.connectors[i]?.len || 40;
        gsap.set(conn, {
          opacity: 0,
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.set(nodes, {
        opacity: 0,
        scale: 0.3,
        transformOrigin: '50% 50%',
      });

      cards.forEach((card, i) => {
        const isAbove = !geometry.isMobile && JOURNEY_STAGES[i].position === 'above';
        gsap.set(card, {
          opacity: 0,
          y: isAbove ? -16 : 16,
        });
      });

      const pxPerUnit = geometry.isMobile ? 320 : 400;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 70px',
          end: () => `+=${Math.round(tl.duration() * pxPerUnit)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.5,
          refreshPriority: 5,
          invalidateOnRefresh: true,
        },
      });

      // Sequential scroll-driven drawing & card reveals
      let cursor = 0;
      for (let i = 0; i < 5; i++) {
        const segDur = i === 0 ? 0.55 : 0.72;
        tl.to(
          pathEl,
          {
            strokeDashoffset: Math.max(0, totalLength - nodeStopLens[i]),
            duration: segDur,
            ease: 'none',
          },
          cursor
        );

        const arriveTime = cursor + segDur;

        // Junction node activates -> connector stem draws to card -> card reveals
        tl.to(nodes[i], { opacity: 1, scale: 1, duration: 0.18, ease: 'power2.out' }, arriveTime)
          .set(connectors[i], { opacity: 1 }, arriveTime + 0.03)
          .to(connectors[i], { strokeDashoffset: 0, duration: 0.22, ease: 'power1.out' }, arriveTime + 0.04)
          .to(cards[i], { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }, arriveTime + 0.14);

        cursor = arriveTime + 0.30;
      }

      // Finish drawing the trailing segment of the main wave
      tl.to(pathEl, { strokeDashoffset: 0, duration: 0.45, ease: 'none' }, cursor)
        // Intentional final hold before unpinning
        .to({}, { duration: 1.05 }, cursor + 0.45);
    }, sectionRef);

    return () => ctx.revert();
  }, [geometry]);

  return (
    <section className="journey-section" id="learning-journey" ref={sectionRef}>
      <div id="learning-tracks" style={{ position: 'absolute', top: '-60px' }} aria-hidden="true" />

      <div className="journey-container">
        {/* Editorial Heading */}
        <header className="journey-header">
          <h2 className="journey-heading">
            Five Stages of the <span className="journey-heading-orange">Learning Journey</span>
          </h2>
          <p className="journey-subtext">
            A structured progression taking engineering students from diagnostic baseline evaluation
            to building production software and verified industry placement.
          </p>
        </header>

        {/* Shared-Coordinate Wave & Alternating Cards Canvas */}
        <div className="journey-canvas" ref={canvasRef}>
          <svg
            className="journey-svg"
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            width={geometry.width}
            height={geometry.height}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <filter id="journey-orange-glow" x="-10%" y="-25%" width="120%" height="150%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Continuous Flowing Orange Wave Path */}
            {geometry.mainPathD && (
              <path
                ref={mainPathRef}
                d={geometry.mainPathD}
                className="journey-main-path"
                filter={geometry.isMobile ? undefined : 'url(#journey-orange-glow)'}
              />
            )}

            {/* Exact Vertical/Horizontal Connectors from Wave Junction to Card Edge */}
            {geometry.connectors.map((conn, idx) => (
              <line
                key={idx}
                ref={(el) => (connectorRefs.current[idx] = el)}
                x1={conn.x1}
                y1={conn.y1}
                x2={conn.x2}
                y2={conn.y2}
                className="journey-connector-line"
              />
            ))}

            {/* Small Orange Connection Nodes at Junctions */}
            {geometry.nodes.map((pt, idx) => (
              <g key={idx} transform={`translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`}>
                <circle
                  ref={(el) => (nodeRefs.current[idx] = el)}
                  r="5.5"
                  className="journey-junction-node"
                />
              </g>
            ))}
          </svg>

          {/* Five Image-Free Editorial Information Cards */}
          <div className="journey-cards-layer" ref={cardsLayerRef}>
            {JOURNEY_STAGES.map((stage, idx) => (
              <div
                key={stage.number}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`journey-card journey-card--${idx + 1} journey-card--${stage.position} ${
                  stage.highlighted ? 'journey-card--highlighted' : ''
                }`}
              >
                <span className="journey-card-num">{stage.number}</span>
                <h3 className="journey-card-title">{stage.title}</h3>
                <p className="journey-card-desc">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
