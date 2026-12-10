import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import FooterSection from './components/FooterSection';

// Dedicated Multi-Page Architecture
import HomePage from './pages/HomePage';
import ConnectPage from './pages/ConnectPage';
import ProgramsPage from './pages/ProgramsPage';
import ProgramDetailPage from './pages/ProgramDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import InternshipsPage from './pages/InternshipsPage';
import SkillAssessmentPage from './pages/SkillAssessmentPage';
import CommunityPage from './pages/CommunityPage';
import CampusPage from './pages/CampusPage';
import { CampusChaptersPage, CampusAmbassadorsPage, CampusPartnershipsPage } from './pages/CampusSubPages';
import FAQPage from './pages/FAQPage';
import AboutPage from './pages/AboutPage';
import JoinPage from './pages/JoinPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// Modals
import AssessmentModal from './components/AssessmentModal';
import CollegeDetailModal from './components/CollegeDetailModal';
import ProjectDemoModal from './components/ProjectDemoModal';
import ApplyModal from './components/ApplyModal';
import AuthModal from './components/AuthModal';

import { SKILL_ASSESSMENT_DATA } from './data/mockData';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  window.gsap = gsap;
  window.ScrollTrigger = ScrollTrigger;
}

import { saveCurrentScrollY, getSavedScrollY, checkIsReloadBelowHero } from './utils/scrollState';

/**
 * ScrollToTop Component
 * Immediately resets window scroll (instant, pre-paint) and clears GSAP ScrollTrigger memory on route change.
 */
function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;

    if (typeof ScrollTrigger.clearScrollMemory === 'function') {
      ScrollTrigger.clearScrollMemory();
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [pathname, search]);

  return null;
}

/**
 * Inner Application Component containing routing and layout
 */
function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  // Detect if visitor reloaded while scrolled down past the hero on home (initial mount only)
  const isReloadBelowHero = checkIsReloadBelowHero();
  const hasRestoredReloadRef = useRef(false);

  // Dynamic Assessment State
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(() => {
    return localStorage.getItem('neominds_assessment_done') === 'true';
  });
  const [currentScore, setCurrentScore] = useState(() => {
    const saved = localStorage.getItem('neominds_user_score');
    return saved ? Number(saved) : 0;
  });
  const [skillBreakdown, setSkillBreakdown] = useState(SKILL_ASSESSMENT_DATA.breakdown);

  // Track Hero animation on Home page (Defaults to true on interior pages or when reloaded below hero)
  const isHome = location.pathname === '/';
  const [isHeroAnimationComplete, setIsHeroAnimationComplete] = useState(() => !isHome || isReloadBelowHero);

  // Continuously record scroll position in sessionStorage
  useEffect(() => {
    let scrollRaf = null;
    const handleScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          saveCurrentScrollY();
          scrollRaf = null;
        });
      }
    };

    const handleBeforeUnload = () => {
      saveCurrentScrollY();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleBeforeUnload);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  // When reloading below hero on home, restore scroll once on initial mount
  useEffect(() => {
    if (!hasRestoredReloadRef.current && isHome && isReloadBelowHero) {
      hasRestoredReloadRef.current = true;
      const targetY = getSavedScrollY();
      if (targetY > 80) {
        ScrollTrigger.refresh();
        window.scrollTo({ top: targetY, behavior: 'instant' });

        const timer = setTimeout(() => {
          ScrollTrigger.refresh();
          window.scrollTo({ top: targetY, behavior: 'instant' });
        }, 80);

        return () => clearTimeout(timer);
      }
    }
  }, [isHome, isReloadBelowHero]);

  // Synchronize ScrollTrigger instances on load
  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);
    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(timer);
    };
  }, []);

  // Pin/lock page scrolling ONLY during genuine home hero intro animation
  useEffect(() => {
    if (isHome && !isHeroAnimationComplete && !isReloadBelowHero) {
      const originalOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const preventScroll = (e) => {
        e.preventDefault();
      };

      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });

      return () => {
        document.body.style.overflow = originalOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
      };
    }
  }, [isHome, isHeroAnimationComplete, isReloadBelowHero]);

  // Modals state
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [activeCollegeModal, setActiveCollegeModal] = useState(null);
  const [activeProjectDemo, setActiveProjectDemo] = useState(null);
  const [applyModalData, setApplyModalData] = useState(null);
  const [authModalState, setAuthModalState] = useState({ isOpen: false, mode: 'login' });
  const [user, setUser] = useState(null);

  const handleScoreUpdate = (newScore, newBreakdown) => {
    setCurrentScore(newScore);
    setSkillBreakdown(newBreakdown);
    setHasCompletedAssessment(true);
    try {
      localStorage.setItem('neominds_assessment_done', 'true');
      localStorage.setItem('neominds_user_score', String(newScore));
    } catch (e) {
      // LocalStorage access guard
    }
  };

  // On interior pages, navbar is always visible; on home it waits for hero
  const isNavbarVisible = !isHome || isHeroAnimationComplete;

  const handleNavigation = (path) => {
    if (!path) return;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    navigate(normalized);
  };

  return (
    <div className="neominds-app">
      <ScrollToTop />

      {/* Primary Sticky Header */}
      <Navbar
        currentRoute={location.pathname}
        navigateTo={handleNavigation}
        openJoinModal={() => navigate('/join')}
        isVisible={isNavbarVisible}
      />

      {/* Main Multi-Page Website Content (curtain-content over 3D footer) */}
      <main className="curtain-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                navigateTo={handleNavigation}
                openJoinModal={() => navigate('/join')}
                onSelectProgram={() => navigate('/programs')}
                onOpenDemo={(project) => setActiveProjectDemo(project)}
                onApplyInternship={(internship) =>
                  setApplyModalData({ item: internship, type: 'internship' })
                }
                hasCompletedAssessment={hasCompletedAssessment}
                currentScore={currentScore}
                skillBreakdown={skillBreakdown}
                onOpenAssessmentModal={() => setIsAssessmentOpen(true)}
                onHeroAnimationComplete={() => setIsHeroAnimationComplete(true)}
              />
            }
          />
          <Route
            path="/connect"
            element={<ConnectPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/programs"
            element={<ProgramsPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/programs/:slug"
            element={<ProgramDetailPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/campus"
            element={
              <CampusPage
                navigateTo={handleNavigation}
                onSelectCollege={(college) => setActiveCollegeModal(college)}
              />
            }
          />
          <Route
            path="/campus/chapters"
            element={<CampusChaptersPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/campus/ambassadors"
            element={<CampusAmbassadorsPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/campus/partnerships"
            element={<CampusPartnershipsPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/projects"
            element={
              <ProjectsPage
                navigateTo={handleNavigation}
                onOpenDemo={(project) => setActiveProjectDemo(project)}
              />
            }
          />
          <Route
            path="/projects/:slug"
            element={<ProjectDetailPage navigateTo={handleNavigation} />}
          />
          <Route
            path="/internships"
            element={
              <InternshipsPage
                navigateTo={handleNavigation}
                onApplyInternship={(internship) =>
                  setApplyModalData({ item: internship, type: 'internship' })
                }
                hasCompletedAssessment={hasCompletedAssessment}
                currentScore={currentScore}
                skillBreakdown={skillBreakdown}
                onOpenAssessmentModal={() => setIsAssessmentOpen(true)}
              />
            }
          />
          <Route
            path="/skill-assessment"
            element={
              <SkillAssessmentPage
                navigateTo={handleNavigation}
                hasCompletedAssessment={hasCompletedAssessment}
                currentScore={currentScore}
                skillBreakdown={skillBreakdown}
                onOpenAssessmentModal={() => setIsAssessmentOpen(true)}
              />
            }
          />
          <Route
            path="/community"
            element={
              <CommunityPage
                navigateTo={handleNavigation}
                onSelectCollege={(college) => setActiveCollegeModal(college)}
              />
            }
          />
          <Route path="/faq" element={<FAQPage />} />
          <Route
            path="/about"
            element={<AboutPage navigateTo={handleNavigation} openJoinModal={() => navigate('/join')} />}
          />
          <Route path="/join" element={<JoinPage navigateTo={handleNavigation} />} />
          <Route path="/contact" element={<ContactPage navigateTo={handleNavigation} />} />

          {/* Custom 404 Route */}
          <Route
            path="*"
            element={<NotFoundPage navigateTo={handleNavigation} />}
          />
        </Routes>
      </main>

      {/* Neo Minds Curtain Footer Layer (z-index: 1, sticky bottom: 0 across all 9 pages) */}
      <FooterSection navigateTo={handleNavigation} />

      {/* Interactive Global Modals */}
      <AssessmentModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        onCompleteScore={handleScoreUpdate}
        navigateTo={handleNavigation}
      />

      <CollegeDetailModal
        college={activeCollegeModal}
        onClose={() => setActiveCollegeModal(null)}
        onJoinCampus={() => {
          setActiveCollegeModal(null);
          setApplyModalData({
            item: { title: `${activeCollegeModal.name} Chapter` },
            type: 'campus',
          });
        }}
      />

      <ProjectDemoModal
        project={activeProjectDemo}
        onClose={() => setActiveProjectDemo(null)}
      />

      <ApplyModal
        item={applyModalData?.item}
        type={applyModalData?.type}
        onClose={() => setApplyModalData(null)}
      />

      <AuthModal
        isOpen={authModalState.isOpen}
        initialMode={authModalState.mode}
        onClose={() => setAuthModalState({ isOpen: false, mode: 'login' })}
        onAuthSuccess={(userProfile) => setUser(userProfile)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
