import React, { useState, useEffect, useCallback } from 'react';
import './festival-motion.css';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EventCountdown from './components/EventCountdown';
import AboutSection from './components/AboutSection';
import EventDetails from './components/EventDetails';
import EventModal from './components/EventModal';
import Schedule from './components/Schedule';
import GalleryBook from './components/GalleryBook';
import SponsorsSection from './components/SponsorsSection';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import ParticipantRegistration from './components/participant/ParticipantRegistration';
import ParticipantProfile from './components/participant/ParticipantProfile';
import ParticipantLogin from './components/participant/ParticipantLogin';
import AdminDashboard from './components/participant/AdminDashboard';
import LegalPages from './components/LegalPages';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import CartModal from './components/CartModal';
import { participantService } from './services/participantService.js';

const CART_STORAGE_KEY = 'ts_event_cart_v1';

const SECTIONS = ['home', 'about', 'events', 'schedule', 'gallery', 'sponsors', 'faq'];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const handleLoaded = useCallback(() => setIsLoading(false), []);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedEventModal, setSelectedEventModal] = useState(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [preselectedEventForRegister, setPreselectedEventForRegister] = useState(null);
  const [cartEventsForRegister, setCartEventsForRegister] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [legalModalType, setLegalModalType] = useState(null);

  // View routing: 'home' | 'student-profile' | 'admin-dashboard'
  const [currentView, setCurrentView] = useState('home');

  // Authentication & Session State
  const [currentUser, setCurrentUser] = useState(() => participantService.getCurrentSession()?.user || null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => participantService.isAuthenticated());

  // Login / Sign-Up Modal State (Reference Screenshot 1)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginModalMode, setLoginModalMode] = useState('login'); // 'login' | 'signup' | 'admin' | 'recovery'
  const [registrationContext, setRegistrationContext] = useState(null);

  // Sync auth state on mount
  useEffect(() => {
    const session = participantService.getCurrentSession();
    if (session && session.user) {
      setCurrentUser(session.user);
      setIsAuthenticated(true);
    }
  }, []);

  // Track the section currently in view for the active nav state.
  useEffect(() => {
    if (currentView !== 'home') return;
    const sectionElements = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      {
        root: null,
        rootMargin: '-10% 0px -40% 0px',
        threshold: 0,
      }
    );
    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentView]);

  // Reveal individual elements as they enter the viewport. Keep the content
  // visible when motion is disabled or IntersectionObserver is unavailable.
  useEffect(() => {
    if (currentView !== 'home' || isLoading ||
        typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.querySelector('main');
    if (!main) return;
    const selectors = [
      '.ts-section-header-editorial', '.ts-about-pillar-row',
      '.ts-about-right-visual', '.se-card', '.se-toolbar',
      '.ts-cal-top-bar', '.ts-cal-row', '.ts-faq-item',
      '.ts-sponsors-marquee', '.ts-book-cover', '.ts-cta-box'
    ].join(',');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('festival-revealed');
        observer.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });

    const tracked = new Set();
    const prepare = () => {
      main.querySelectorAll(selectors).forEach((el) => {
        if (tracked.has(el) || el.closest('#home')) return;
        tracked.add(el);
        // Only delay elements below the fold. Visible content stays readable.
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) return;
        const siblings = Array.from(el.parentElement.children).filter((node) => node.matches(selectors));
        el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 55}ms`);
        el.classList.add('festival-pending');
        observer.observe(el);
      });
    };
    prepare();
    // Category filters and schedule tabs can replace cards after the first render.
    const mutations = new MutationObserver(prepare);
    mutations.observe(main, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      tracked.forEach((el) => {
        el.classList.remove('festival-pending', 'festival-revealed');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, [currentView, isLoading]);

  const handleNavigate = (id) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const elem = document.getElementById(id);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return;
    }

    setActiveSection(id);
    const hash = id === 'home' ? '' : `#${id}`;
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const elem = document.getElementById(id);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || currentView !== 'home') return;
    const elem = document.getElementById(hash);
    if (elem) {
      const timer = setTimeout(() => elem.scrollIntoView({ behavior: 'smooth' }), 50);
      return () => clearTimeout(timer);
    }
  }, [currentView]);

  // Persist cart items
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const handleAddToCart = (event) => {
    if (!event?.id) return;
    setCartItems((prev) => (prev.some((item) => item.id === event.id) ? prev : [...prev, event]));
  };

  const handleRemoveFromCart = (eventId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== eventId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenRegister = (event = null) => {
    setCartEventsForRegister(null);
    setPreselectedEventForRegister(event);
    setIsRegisterOpen(true);
  };

  const handleCloseRegister = () => {
    setIsRegisterOpen(false);
    setPreselectedEventForRegister(null);
    setCartEventsForRegister(null);
  };

  const handleProceedFromCart = () => {
    if (!cartItems.length) return;
    setIsCartOpen(false);
    setPreselectedEventForRegister(null);
    setCartEventsForRegister(cartItems);
    setIsRegisterOpen(true);
  };

  // Open the Login / Sign-Up Modal
  const handleOpenLoginModal = (mode = 'login', regContext = null) => {
    setLoginModalMode(mode);
    setRegistrationContext(regContext);
    setIsLoginModalOpen(true);
  };

  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  // Logout handler
  const handleLogout = async () => {
    await participantService.logout();
    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Student login success
  const handleStudentLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    setCurrentView('student-profile');
  };

  // Admin login success
  const handleAdminLoginSuccess = () => {
    setCurrentUser({ fullName: 'Administrator', email: 'admin@technosapiens.in', role: 'admin' });
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    setCurrentView('admin-dashboard');
  };

  // Profile navigation from Registration success
  const handleOpenProfileAfterRegistration = (candidateData) => {
    handleCloseRegister();
    if (participantService.isAuthenticated()) {
      const session = participantService.getCurrentSession();
      setCurrentUser(session?.user || candidateData);
      setIsAuthenticated(true);
      setCurrentView('student-profile');
    } else {
      handleOpenLoginModal('login', candidateData);
    }
  };

  // ESC handler: Only closes LegalPages and EventModal (DO NOT close Registration or Login modals on ESC)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape' && e.keyCode !== 27) return;
      if (legalModalType) {
        setLegalModalType(null);
      } else if (isCartOpen) {
        setIsCartOpen(false);
      } else if (selectedEventModal) {
        setSelectedEventModal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legalModalType, isCartOpen, selectedEventModal]);

  return (
    <div className={`app-root ${isLoading ? 'festival-booting' : 'festival-ready'}`}>
      {isLoading && <LoadingScreen onLoaded={handleLoaded} />}

      {/* VIEW 1: FULL-PAGE STUDENT PROFILE DASHBOARD (REFERENCE SCREENSHOT 2) */}
      {currentView === 'student-profile' && (
        <ParticipantProfile
          onReturnHome={() => setCurrentView('home')}
          onLogout={handleLogout}
          onExploreEvents={() => handleNavigate('events')}
        />
      )}

      {/* VIEW 2: PRIVATE ADMINISTRATOR DASHBOARD */}
      {currentView === 'admin-dashboard' && (
        <AdminDashboard
          onReturnHome={() => setCurrentView('home')}
          onLogout={handleLogout}
        />
      )}

      {/* VIEW 3: MAIN SUMMIT WEBSITE (DEFAULT) */}
      {currentView === 'home' && (
        <>
          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister(null)}
            onOpenLogin={() => handleOpenLoginModal('login')}
            onOpenDashboard={() => {
              if (currentUser?.role === 'admin') {
                setCurrentView('admin-dashboard');
              } else {
                setCurrentView('student-profile');
              }
            }}
            onLogout={handleLogout}
            isAuthenticated={isAuthenticated}
            currentUser={currentUser}
          />

          <ErrorBoundary>
            <main>
              {/* Section 01: Hero */}
              <HeroSection
                isReady={!isLoading}
                onOpenRegister={() => handleOpenRegister(null)}
                onExploreEvents={() => handleNavigate('events')}
              />

              {/* Section 02: Countdown Timer */}
              <EventCountdown isReady={!isLoading} />

              {/* Section 03: About */}
              <AboutSection />

              {/* Section 05: Events / Arenas */}
              <EventDetails
                cartIds={cartItems.map((item) => item.id)}
                onAddToCart={handleAddToCart}
                onOpenCart={() => setIsCartOpen(true)}
              />

              {/* Section 06: Schedule */}
              <Schedule />

              {/* Section 07: Memory Book Gallery */}
              <GalleryBook />

              {/* Section 08: Sponsors */}
              <SponsorsSection />

              {/* Section 09: FAQ */}
              <FaqSection />

              {/* Section 10: Final CTA */}
              <FinalCta
                onOpenRegister={() => handleOpenRegister(null)}
              />
            </main>
          </ErrorBoundary>

          {/* Section 11: Footer */}
          <Footer
            onNavigate={handleNavigate}
            onOpenLegal={setLegalModalType}
            onOpenRegister={() => handleOpenRegister(null)}
          />

          {/* Floating Circular Cart Icon */}
          <button
            type="button"
            className="ts-floating-cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open event cart (${cartItems.length} selected)`}
            title="View Event Cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartItems.length > 0 && (
              <span className="ts-floating-cart-badge">{cartItems.length}</span>
            )}
          </button>
        </>
      )}

      {/* EVENT CART MODAL */}
      {isCartOpen && (
        <CartModal
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onProceedToRegister={handleProceedFromCart}
          onBrowseEvents={() => {
            setIsCartOpen(false);
            handleNavigate('events');
          }}
        />
      )}

      {/* OVERLAYS & MODALS */}
      {selectedEventModal && (
        <EventModal
          event={selectedEventModal}
          onClose={() => setSelectedEventModal(null)}
          onRegisterEvent={(event) => {
            setSelectedEventModal(null);
            handleOpenRegister(event);
          }}
        />
      )}

      {/* REGISTRATION MODAL (SINGLE DROPDOWN OR MULTI-EVENT CART CHECKOUT, NO ESC CLOSING) */}
      {isRegisterOpen && (
        <ParticipantRegistration
          preselectedEvent={preselectedEventForRegister}
          cartEvents={cartEventsForRegister}
          onClearCart={handleClearCart}
          onClose={handleCloseRegister}
          onOpenProfile={handleOpenProfileAfterRegistration}
        />
      )}

      {/* LOGIN / SIGN-UP MODAL (REFERENCE SCREENSHOT 1, NO ESC CLOSING) */}
      {isLoginModalOpen && (
        <ParticipantLogin
          onClose={handleCloseLoginModal}
          initialMode={loginModalMode}
          registrationRef={registrationContext}
          onStudentLoginSuccess={handleStudentLoginSuccess}
          onAdminLoginSuccess={handleAdminLoginSuccess}
        />
      )}

      {legalModalType && (
        <LegalPages type={legalModalType} onClose={() => setLegalModalType(null)} />
      )}
    </div>
  );
}
