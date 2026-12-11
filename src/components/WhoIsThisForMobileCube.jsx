import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WhoIsThisForMobileCube.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CUBE_AUDIENCES = [
  {
    num: '01',
    title: 'Students & Early Builders',
    summary: 'Build production-ready engineering skills beyond classroom theory.',
    benefits: [
      'Diagnostic skill benchmarks',
      'Real capstone projects with GitHub proof',
      'Direct startup interview pipelines',
    ],
    ctaText: 'Explore Programs',
    ctaLink: '/programs',
  },
  {
    num: '02',
    title: 'Colleges & Educational Institutions',
    summary: 'Modernize campus outcomes with accredited hubs and verified placement channels.',
    benefits: [
      'Accredited on-campus tech hubs',
      'Industry-led hackathons & sprints',
      'Placement readiness tracking',
    ],
    ctaText: 'Partner Your Campus',
    ctaLink: '/join',
  },
  {
    num: '03',
    title: 'Student Communities & Campus Ambassadors',
    summary: 'Spearhead NeoMinds chapters, host workshops, and mentor peer builders.',
    benefits: [
      'Chapter leadership grants & perks',
      'Direct founder network access',
      'Accelerated internship qualification',
    ],
    ctaText: 'Lead on Campus',
    ctaLink: '/internships',
  },
  {
    num: '04',
    title: 'Industry Mentors & Technical Leads',
    summary: 'Guide high-potential builders through code reviews and architecture critiques.',
    benefits: [
      '1-on-1 architecture review sessions',
      'First-look at vetted talent',
      'National hackathon judging',
    ],
    ctaText: 'Become a Mentor',
    ctaLink: '/join',
  },
  {
    num: '05',
    title: 'Startups & Hiring Partners',
    summary: 'Hire pre-assessed junior engineers ready for production systems from Day 1.',
    benefits: [
      'Pre-screened live code portfolios',
      'Custom stack project briefs',
      '8-to-12 week trial internships',
    ],
    ctaText: 'Hire Verified Talent',
    ctaLink: '/join',
  },
];

function wrapTextLines(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createFaceTexture(audience) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Transparent background so it blends onto the matte-black RoundedBoxGeometry
  ctx.clearRect(0, 0, size, size);

  const padX = 80;
  const maxW = size - padX * 2;
  let y = 76;

  // 1. Orange Audience Number + subtle underline
  ctx.font = '700 46px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FF6A00';
  ctx.textBaseline = 'top';
  ctx.fillText(audience.num, padX, y);
  y += 58;

  ctx.fillStyle = 'rgba(255, 106, 0, 0.85)';
  ctx.fillRect(padX, y, 64, 4);
  y += 32;

  // 2. Large White Condensed Display Heading
  ctx.font = '700 86px "Barlow Condensed", "Space Grotesk", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  const titleLines = wrapTextLines(ctx, audience.title, maxW);
  for (const tl of titleLines) {
    ctx.fillText(tl, padX, y);
    y += 84;
  }
  y += 28;

  // 3. Short Impactful Description
  ctx.font = 'italic 400 45px "Newsreader", "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#E4E4E4';
  const descLines = wrapTextLines(ctx, audience.summary, maxW);
  for (const dl of descLines) {
    ctx.fillText(dl, padX, y);
    y += 58;
  }
  y += 38;

  // 4. Three Concise Benefits with Orange Dash Markers
  ctx.font = '400 40px "Plus Jakarta Sans", sans-serif';
  for (const benefit of audience.benefits) {
    ctx.fillStyle = '#FF6A00';
    ctx.fillRect(padX, y + 21, 24, 3.5);
    ctx.fillStyle = '#D4D4D4';
    ctx.fillText(benefit, padX + 44, y);
    y += 64;
  }

  // 5. Bottom CTA Button Outline
  const btnW = Math.min(maxW, 640);
  const btnH = 112;
  const btnY = size - 178;
  drawRoundRect(ctx, padX, btnY, btnW, btnH, 20);
  ctx.fillStyle = 'rgba(255, 106, 0, 0.08)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 106, 0, 0.85)';
  ctx.stroke();

  ctx.font = '600 39px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${audience.ctaText}  →`, padX + 48, btnY + btnH / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createMatteGrainBumpTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 115 + Math.floor(Math.random() * 28);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export default function WhoIsThisForMobileCube({ navigateTo }) {
  const sectionRef = useRef(null);
  const mountRef = useRef(null);
  const [activeFace, setActiveFace] = useState(0);

  const handleCanvasTap = () => {
    const audience = CUBE_AUDIENCES[activeFace];
    if (!audience) return;
    if (navigateTo) {
      navigateTo(audience.ctaLink);
    } else {
      window.location.href = audience.ctaLink;
    }
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let rafId = 0;
    let isDisposed = false;
    let stCtx = null;

    const width = mount.clientWidth || 340;
    const height = mount.clientHeight || 340;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.08, 4.92);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    mount.appendChild(renderer.domElement);

    // Studio Lighting: Warm front key + right/top bevel illumination + balanced orange rim lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const topFillLight = new THREE.DirectionalLight(0xfff4eb, 1.38);
    topFillLight.position.set(-0.6, 3.2, 4.4);
    scene.add(topFillLight);

    const sideFillLight = new THREE.DirectionalLight(0xffdfc8, 0.72);
    sideFillLight.position.set(3.4, 1.0, 2.2);
    scene.add(sideFillLight);

    const topRimDir = new THREE.DirectionalLight(0xff6a00, 1.25);
    topRimDir.position.set(0.2, 3.4, -2.4);
    scene.add(topRimDir);

    const rightRimDir = new THREE.DirectionalLight(0xff7722, 1.05);
    rightRimDir.position.set(3.6, 0.5, -1.3);
    scene.add(rightRimDir);

    const rimTopRight = new THREE.PointLight(0xff6a00, 12, 11, 1.8);
    rimTopRight.position.set(2.3, 2.1, -1.1);
    scene.add(rimTopRight);

    const rimBottomLeft = new THREE.PointLight(0xff5a00, 8, 10, 1.8);
    rimBottomLeft.position.set(-2.3, -1.9, -1.0);
    scene.add(rimBottomLeft);

    const rimLeftEdge = new THREE.PointLight(0xff7722, 7, 9, 1.8);
    rimLeftEdge.position.set(-2.3, 0.6, 0.4);
    scene.add(rimLeftEdge);

    // Solid Beveled Matte-Black Cube Group:
    // studioGroup holds a subtle 3/4 studio offset so top & right depth read clearly while front face stays straight
    const studioGroup = new THREE.Group();
    const pitchGroup = new THREE.Group();
    const yawGroup = new THREE.Group();
    pitchGroup.add(yawGroup);
    studioGroup.add(pitchGroup);
    scene.add(studioGroup);

    const bumpTex = createMatteGrainBumpTexture();
    const cubeSize = 2.14;
    const bevelRadius = 0.16;
    const boxGeom = new RoundedBoxGeometry(cubeSize, cubeSize, cubeSize, 6, bevelRadius);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x171717,
      roughness: 0.52,
      metalness: 0.26,
      bumpMap: bumpTex,
      bumpScale: 0.008,
    });
    const cubeMesh = new THREE.Mesh(boxGeom, boxMat);
    yawGroup.add(cubeMesh);

    // Fine Orange Edge Illumination Frame hugging the cube bevels
    const edgeGeom = new RoundedBoxGeometry(cubeSize + 0.006, cubeSize + 0.006, cubeSize + 0.006, 2, bevelRadius);
    const wireGeom = new THREE.EdgesGeometry(edgeGeom, 28);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xff6a00,
      transparent: true,
      opacity: 0.22,
    });
    const edgeLines = new THREE.LineSegments(wireGeom, wireMat);
    yawGroup.add(edgeLines);

    // Face Decals integrated directly onto the 5 cube surfaces
    const faceOffset = cubeSize / 2 + 0.003;
    const facePlaneGeom = new THREE.PlaneGeometry(cubeSize - 0.14, cubeSize - 0.14);
    const faceConfigs = [
      { pos: [0, 0, faceOffset], rot: [0, 0, 0] }, // 01 Front
      { pos: [faceOffset, 0, 0], rot: [0, Math.PI / 2, 0] }, // 02 Right
      { pos: [0, 0, -faceOffset], rot: [0, Math.PI, 0] }, // 03 Back
      { pos: [-faceOffset, 0, 0], rot: [0, -Math.PI / 2, 0] }, // 04 Left
      { pos: [0, faceOffset, 0], rot: [-Math.PI / 2, 0, -Math.PI / 2] }, // 05 Top (upright after yaw=-1.5pi + pitch=+0.5pi)
    ];

    const faceTextures = [];
    const faceMaterials = [];

    const buildFaces = () => {
      faceConfigs.forEach((cfg, idx) => {
        const tex = createFaceTexture(CUBE_AUDIENCES[idx]);
        faceTextures.push(tex);
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
        });
        faceMaterials.push(mat);
        const plane = new THREE.Mesh(facePlaneGeom, mat);
        plane.position.set(...cfg.pos);
        plane.rotation.set(...cfg.rot);
        yawGroup.add(plane);
      });
    };

    // Subtle 3D studio angle (~4.5°) revealing top and right bevel depth while keeping front face straight & legible
    studioGroup.rotation.x = 0.08;
    studioGroup.rotation.y = -0.09;
    pitchGroup.rotation.x = 0;
    yawGroup.rotation.y = 0;

    // Create ScrollTrigger synchronously so pin order & ScrollTrigger.refresh() are deterministic
    stCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68px',
          end: '+=2400',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.55,
          refreshPriority: 7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            let idx = 0;
            if (p < 0.16) idx = 0;
            else if (p < 0.37) idx = 1;
            else if (p < 0.58) idx = 2;
            else if (p < 0.79) idx = 3;
            else idx = 4;
            setActiveFace((prev) => (prev !== idx ? idx : prev));
          },
        },
      });

      tl.to({}, { duration: 0.5 })
        .to(yawGroup.rotation, { y: -Math.PI / 2, duration: 1.0, ease: 'power2.inOut' })
        .to({}, { duration: 0.55 })
        .to(yawGroup.rotation, { y: -Math.PI, duration: 1.0, ease: 'power2.inOut' })
        .to({}, { duration: 0.55 })
        .to(yawGroup.rotation, { y: -Math.PI * 1.5, duration: 1.0, ease: 'power2.inOut' })
        .to({}, { duration: 0.55 })
        .to(pitchGroup.rotation, { x: Math.PI / 2, duration: 1.0, ease: 'power2.inOut' })
        .to({}, { duration: 0.85 });
    }, sectionRef);

    ScrollTrigger.refresh();

    // Build face textures immediately and refresh once web fonts finish loading
    buildFaces();
    renderer.render(scene, camera);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isDisposed) return;
        faceTextures.forEach((tex, idx) => {
          const fresh = createFaceTexture(CUBE_AUDIENCES[idx]);
          faceMaterials[idx].map = fresh;
          faceMaterials[idx].needsUpdate = true;
          tex.dispose();
          faceTextures[idx] = fresh;
        });
        renderer.render(scene, camera);
      }).catch(() => {});
    }

    const renderLoop = () => {
      if (isDisposed) return;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    const handleResize = () => {
      if (!mount || isDisposed) return;
      const w = mount.clientWidth || 340;
      const h = mount.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (stCtx) stCtx.revert();
      boxGeom.dispose();
      boxMat.dispose();
      edgeGeom.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      facePlaneGeom.dispose();
      bumpTex.dispose();
      faceTextures.forEach((t) => t.dispose());
      faceMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="who-cube-section" id="who-is-this-for" ref={sectionRef}>
      <div className="who-cube-container">
        <header className="who-cube-header">
          <h2 className="who-cube-section-title">
            Who is <span className="who-cube-title-orange">this for?</span>
          </h2>
          <span className="who-cube-progress-indicator" aria-hidden="true">
            {String(activeFace + 1).padStart(2, '0')} / 05
          </span>
        </header>

        <div className="who-cube-stage">
          <div
            className="who-cube-webgl-mount"
            ref={mountRef}
            onClick={handleCanvasTap}
            role="button"
            tabIndex={0}
            aria-label={`${CUBE_AUDIENCES[activeFace]?.title} — ${CUBE_AUDIENCES[activeFace]?.ctaText}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCanvasTap();
              }
            }}
          />
          <div className="who-cube-floor-shadow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
