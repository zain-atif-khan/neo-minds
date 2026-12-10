import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export { BrandLogo };

const PRIMARY_NAV_ITEMS = [
  { id: 'home', label: 'HOME', path: '/' },
  { id: 'programs', label: 'PROGRAMS', path: '/programs' },
  { id: 'campus', label: 'CAMPUS', path: '/campus' },
  { id: 'internships', label: 'INTERNSHIPS', path: '/internships' },
  { id: 'projects', label: 'PROJECTS', path: '/projects' },
  { id: 'about', label: 'ABOUT', path: '/about' },
];

function getActiveNavIdForPath(pathname) {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
  if (normalized === '/') return 'home';
  if (normalized === '/programs' || normalized.startsWith('/programs/')) return 'programs';
  if (normalized === '/campus' || normalized.startsWith('/campus/') || normalized === '/community' || normalized === '/connect') return 'campus';
  if (normalized === '/internships' || normalized === '/skill-assessment') return 'internships';
  if (normalized === '/projects' || normalized.startsWith('/projects/')) return 'projects';
  if (normalized === '/about') return 'about';
  return '';
}

export default function Navbar({ currentRoute, navigateTo, openJoinModal, isVisible = true }) {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSmallMobile, setIsSmallMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Derive active navigation item directly from the actual current route/URL
  const activePath = location?.pathname || currentRoute || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const activeNavId = getActiveNavIdForPath(activePath);

  // Hide navbar whenever any popup/modal overlay is open in the DOM
  useEffect(() => {
    const checkModal = () => {
      const hasModal = Boolean(
        document.querySelector('.modal-backdrop, .ps-modal-backdrop, .stage-context-popup-overlay')
      );
      setIsModalOpen(hasModal);
      if (hasModal) setMobileMenuOpen(false);
    };
    checkModal();
    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const navRef = useRef(null);
  const itemRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });

  // Navigate to target route (ScrollToTop in App.jsx handles instant top-of-page reset)
  const handleNav = (path) => {
    setMobileMenuOpen(false);
    if (navigateTo) {
      navigateTo(path);
    } else if (typeof window !== 'undefined') {
      window.location.href = path;
    }
  };

  // Monitor screen width (<= 1023px triggers mobile/tablet layout, <= 375px triggers compact mobile)
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 1023);
      setIsSmallMobile(window.innerWidth <= 375);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Monitor prefers-reduced-motion
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handler);
    return () => motionQuery.removeEventListener('change', handler);
  }, []);

  // High-performance scroll-driven continuous scrub interpolation
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Progress 0 -> 1 smoothly mapped across 0px to 90px
          const progress = Math.min(Math.max(scrollY / 90, 0), 1);
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Evaluate top state immediately

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Position the sliding active pill highlight
  const updatePill = () => {
    if (!activeNavId) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const activeEl = itemRefs.current[activeNavId];
    if (activeEl) {
      setPillStyle({
        left: activeEl.offsetLeft,
        top: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        opacity: 1,
      });
    } else {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  useEffect(() => {
    updatePill();
    const timer = setTimeout(updatePill, 60);
    window.addEventListener('resize', updatePill);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePill);
    };
  }, [activeNavId, isMobile]);

  // Helper for linear interpolation
  const lerp = (start, end, t) => start + (end - start) * t;

  // Smoothstep function for the subtle golden border so it fades in continuously without pop-in
  const smoothStep = (t) => t * t * (3 - 2 * t);

  // Active progress value
  const p = prefersReducedMotion ? (scrollProgress > 0.5 ? 1 : 0) : scrollProgress;

  // ============================================================
  // 1. DIMENSIONS CONTINUOUS MORPH (0% -> 100%)
  // ============================================================
  // Top: height 90px, width 100%, top 0px, radius 0px
  // Scrolled: height 60px (58-64px), width 84% (approx 82-86vw, max 1320px), top 16px (14-18px), radius 31px (30-32px)
  const navHeight = isMobile ? lerp(72, 56, p) : lerp(90, 60, p);
  const navTop = isMobile ? lerp(0, 10, p) : lerp(0, 16, p);
  const navWidth = isMobile 
    ? (p === 0 ? '100%' : 'calc(100% - 20px)') 
    : (p === 0 ? '100%' : `${lerp(100, 84, p)}%`);
  const navMaxWidth = isMobile ? '100%' : (p === 0 ? '100%' : `${lerp(2200, 1320, p)}px`);
  const navRadius = isMobile ? lerp(0, 24, p) : lerp(0, 31, p);

  // ============================================================
  // 2. TRUE GLASSMORPHIC BACKGROUND (BLACK & CHARCOAL GLASS)
  // ============================================================
  // Top: #080808 (solid deep black)
  // Scrolled: rgba(17, 17, 17, 0.82)
  const r = Math.round(lerp(8, 17, p));
  const g = Math.round(lerp(8, 17, p));
  const b = Math.round(lerp(8, 17, p));
  const bgAlpha = lerp(1, 0.82, p).toFixed(3);
  const backgroundColor = p === 0 ? '#080808' : `rgba(${r}, ${g}, ${b}, ${bgAlpha})`;

  // Backdrop filter: blur(22px) saturate(145%)
  const blurVal = lerp(0, 22, p).toFixed(1);
  const satVal = Math.round(lerp(100, 145, p));
  const backdropFilter = blurVal > 0.2 ? `blur(${blurVal}px) saturate(${satVal}%)` : 'none';

  // ============================================================
  // 3 & 4. SUBTLE ORANGE BORDER (FADES IN ON SCROLL)
  // ============================================================
  const orangeAlpha = (0.28 * smoothStep(p)).toFixed(3);
  const border = p === 0 ? '1px solid rgba(255, 255, 255, 0.05)' : `1px solid rgba(255, 106, 0, ${orangeAlpha})`;

  // Box shadow: 0 12px 35px rgba(0, 0, 0, 0.6)
  const shadowAlpha = (lerp(0, 0.6, p)).toFixed(3);
  const boxShadow = p > 0.01 ? `0 12px 35px rgba(0, 0, 0, ${shadowAlpha})` : 'none';

  // Side padding: 0 6vw -> 0 28px
  const paddingVal = isMobile 
    ? (isSmallMobile ? '0 10px' : '0 12px') 
    : (p === 0 ? '0 6vw' : `0 ${lerp(48, 28, p)}px`);

  // ============================================================
  // 7. STABLE LOGO SCALING (GPU transform-based)
  // ============================================================
  // Initial: ~160px width, Scrolled: ~133px width (scale = 0.835)
  // On mobile: scale down appropriately to avoid cramping
  const logoScale = isMobile
    ? (isSmallMobile ? lerp(0.70, 0.64, p) : lerp(0.82, 0.74, p))
    : lerp(1, 0.835, p);

  // ============================================================
  // 8. JOIN NOW CTA BUTTON DIMENSIONS (VIBRANT ORANGE)
  // ============================================================
  // Proportional scaling integrated with shrinking navbar:
  // Desktop Initial: height 38px, width 114px, padding 0 14px, radius 12px, font 0.84rem
  // Scrolled: height 32px, width 102px, padding 0 12px, radius 10px, font 0.79rem
  const btnHeight = isMobile ? (isSmallMobile ? lerp(32, 28, p) : lerp(34, 30, p)) : lerp(38, 32, p);
  const btnWidth = isMobile ? 'auto' : `${lerp(114, 102, p)}px`;
  const btnPadding = isMobile ? (isSmallMobile ? '0 9px' : `0 ${lerp(12, 10, p)}px`) : `0 ${lerp(14, 12, p)}px`;
  const btnRadius = isMobile ? lerp(10, 8, p) : lerp(12, 10, p);
  const btnFontSize = isMobile ? (isSmallMobile ? '0.74rem' : `${lerp(0.80, 0.76, p)}rem`) : `${lerp(0.84, 0.79, p)}rem`;
  const btnGap = isMobile ? `${lerp(6, 5.5, p)}px` : `${lerp(7.5, 6.5, p)}px`;
  const arrowSize = isMobile ? 12 : Math.round(lerp(13, 12, p));

  const shouldShowNavbar = isVisible && !isModalOpen;

  const containerStyle = {
    position: 'fixed',
    top: `${navTop}px`,
    left: '50%',
    transform: shouldShowNavbar ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-20px)',
    opacity: shouldShowNavbar ? 1 : 0,
    pointerEvents: shouldShowNavbar ? 'auto' : 'none',
    width: navWidth,
    maxWidth: navMaxWidth,
    height: `${navHeight}px`,
    borderRadius: `${navRadius}px`,
    backgroundColor: backgroundColor,
    backdropFilter: backdropFilter,
    WebkitBackdropFilter: backdropFilter,
    border: border,
    boxShadow: boxShadow,
    padding: paddingVal,
    zIndex: 1000,
    display: 'grid',
    // 3-Zone fixed internal grid: navigation is locked to exact center without drift
    gridTemplateColumns: isMobile ? 'auto 1fr auto' : 'minmax(150px, 1fr) auto minmax(120px, 1fr)',
    alignItems: 'center',
    transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    willChange: 'width, height, top, border-radius, background-color, backdrop-filter, box-shadow, border-color, opacity, transform',
    boxSizing: 'border-box',
  };

  return (
    <>
      {/* 13. NO LAYOUT SHIFT: Top spacer reserves exact initial height on interior pages so content isn't covered by fixed navbar */}
      {activePath !== '/' && activePath !== 'home' && (
        <div style={{ height: isMobile ? '72px' : '90px', width: '100%', pointerEvents: 'none' }} />
      )}

      <header style={containerStyle} className="neominds-transforming-navbar" aria-label="Main Navigation">
        {/* ============================================================
            ZONE 1 (LEFT): Stable Brand Logo
            Scales smoothly via GPU transform without layout shift
            ============================================================ */}
        <div 
          style={{ 
            justifySelf: 'start', 
            display: 'flex', 
            alignItems: 'center', 
            flexShrink: 0, 
            overflow: 'visible',
            transform: `scale(${logoScale})`,
            transformOrigin: 'left center',
            willChange: 'transform'
          }}
        >
          <BrandLogo 
            width={188} 
            onClick={() => handleNav('/')} 
          />
        </div>

        {/* ============================================================
            ZONE 2 (CENTER): Desktop Primary Navigation
            Centered within internal grid; constant 30px gap prevents collapse
            ============================================================ */}
        {!isMobile ? (
          <nav 
            ref={navRef}
            className="desktop-nav-menu"
            style={{ 
              justifySelf: 'center',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(8px, 1.25vw, 20px)',
              position: 'relative',
              padding: '2px 0',
            }}
          >
            {/* 9. ACTIVE PAGE PILL: Soft orange glass highlight moves between items */}
            <span 
              className="nav-active-glass-pill"
              style={{
                position: 'absolute',
                left: `${pillStyle.left}px`,
                top: `${pillStyle.top}px`,
                width: `${pillStyle.width}px`,
                height: `${pillStyle.height}px`,
                opacity: pillStyle.opacity,
                background: 'rgba(255, 106, 0, 0.12)',
                border: '1px solid rgba(255, 106, 0, 0.22)',
                borderRadius: '11px',
                pointerEvents: 'none',
                transition: prefersReducedMotion 
                  ? 'none' 
                  : 'left 250ms cubic-bezier(0.25, 1, 0.5, 1), width 250ms cubic-bezier(0.25, 1, 0.5, 1), height 250ms cubic-bezier(0.25, 1, 0.5, 1), top 250ms cubic-bezier(0.25, 1, 0.5, 1), opacity 150ms ease',
                zIndex: 1,
              }}
            />

            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => (itemRefs.current[item.id] = el)}
                  className={`navbar-link-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleNav(item.path)}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '8px 11px',
                    border: 'none',
                    background: 'transparent',
                    borderRadius: '11px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: isActive ? '#FF6A00' : '#F5F5F5',
                    cursor: 'pointer',
                    transition: 'color 180ms ease, background-color 180ms ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        ) : <div />}

        {/* ============================================================
            ZONE 3 (RIGHT): Join Now CTA Button & Mobile Trigger
            Anchored to right side; smooth sizing without jumping
            ============================================================ */}
        <div 
          style={{ 
            justifySelf: 'end', 
            display: 'flex', 
            alignItems: 'center', 
            gap: isMobile ? (isSmallMobile ? '0.35rem' : '0.45rem') : '0.85rem', 
            flexShrink: 0 
          }}
        >
          <button 
            className="navbar-join-btn"
            onClick={() => handleNav('/join')}
            style={{
              background: '#FF6A00',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: `${btnRadius}px`,
              height: `${btnHeight}px`,
              width: btnWidth,
              minWidth: btnWidth,
              padding: btnPadding,
              fontSize: btnFontSize,
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              letterSpacing: '0.015em',
              lineHeight: 1,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: btnGap,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: '0 2px 10px rgba(255, 106, 0, 0.28)',
              transition: 'transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease',
              flexShrink: 0,
              boxSizing: 'border-box',
            }}
          >
            <span style={{ display: 'inline-block', lineHeight: 1 }}>Join Now</span>
          </button>

          {/* Responsive Mobile Menu Button */}
          {isMobile && (
            <button 
              className="btn-circle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              style={{ width: isSmallMobile ? '34px' : '38px', height: isSmallMobile ? '34px' : '38px', background: 'transparent', border: '1px solid rgba(255, 255, 255, 0.15)', color: '#F5F5F5' }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile Glass Floating Drawer */}
      {mobileMenuOpen && (
        <div 
          className="mobile-nav-drawer"
          style={{
            position: 'fixed',
            top: `${navTop + navHeight + 8}px`,
            left: '14px',
            right: '14px',
            background: 'rgba(14, 14, 14, 0.96)',
            backdropFilter: 'blur(24px) saturate(150%)',
            WebkitBackdropFilter: 'blur(24px) saturate(150%)',
            border: '1px solid rgba(255, 106, 0, 0.25)',
            borderRadius: '24px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
            padding: '1.25rem',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <button 
                key={item.id}
                className="mobile-nav-link" 
                onClick={() => handleNav(item.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: '11px',
                  background: isActive ? 'rgba(255, 106, 0, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(255, 106, 0, 0.25)' : '1px solid transparent',
                  color: isActive ? '#FF6A00' : '#F5F5F5',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                  transition: 'background 0.15s ease'
                }}
              >
                <span>{item.label}</span>
                {isActive && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FF6A00' }} />}
              </button>
            );
          })}

          <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 106, 0, 0.15)' }}>
            <button 
              className="btn" 
              style={{ width: '100%', height: '44px', borderRadius: '8px', fontSize: '0.92rem', background: '#FF6A00', color: '#FFFFFF', border: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }} 
              onClick={() => { setMobileMenuOpen(false); handleNav('/join'); }}
            >
              Join Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}
