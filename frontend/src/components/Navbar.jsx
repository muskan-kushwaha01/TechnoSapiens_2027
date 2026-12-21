import React, { useEffect, useRef, useState } from 'react';

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenRegister,
  onOpenLogin,
  onOpenDashboard,
  onLogout,
  isAuthenticated = false,
  currentUser = null
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const drawerRef = useRef(null);
  const accountMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setIsScrolled(y > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'events', label: 'Events' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'faq', label: 'FAQ' },
  ];

  // Lock body scroll while the drawer is open, close on Escape.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape' || e.keyCode === 27) setDrawerOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  // Focus trap for accessibility
  useEffect(() => {
    if (drawerOpen && drawerRef.current) {
      drawerRef.current.focus();
    }
  }, [drawerOpen]);

  // Close account dropdown on outside click
  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleOutsideClick = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [accountMenuOpen]);

  const handleNavClick = (id) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className={`ts-navbar-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div
          className="ts-navbar-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
        <div className="ts-navbar-container">
          {/* LEFT: TS logo inside black square + TECHNOSAPIENS brand + 2027 in red */}
          <button
            type="button"
            className="ts-brand"
            onClick={() => handleNavClick('home')}
            aria-label="TECHNOSAPIENS 2027 — Go to Home"
          >
            <span className="ts-logo-box" aria-hidden="true">
              <img src="/techno%20logo2.jpeg" alt="" className="ts-logo-img" />
            </span>
            <span className="ts-brand-text">
              TECHNOSAPIENS
              <em className="ts-brand-year">2027</em>
            </span>
          </button>

          {/* CENTER: Desktop Navigation */}
          <nav className="ts-desktop-nav" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ts-nav-link${isActive ? ' is-active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                  <span className="ts-active-bar" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Login/Register OR Account Icon */}
          <div className="ts-nav-actions">
            {!isAuthenticated ? (
              <>
                {/* Desktop Login Button */}
                <button
                  type="button"
                  className="ts-btn-login"
                  onClick={onOpenLogin}
                  aria-label="Login or Sign Up to TechnoSapiens"
                >
                  LOGIN
                </button>

                {/* Desktop Register Button (hidden in mobile top bar, available in drawer) */}
                <button
                  type="button"
                  className="ts-btn-register ts-header-register-btn"
                  onClick={onOpenRegister}
                  aria-label="Register for Technosapiens 2027"
                >
                  <span>REGISTER</span>
                  <svg
                    className="ts-arrow-icon"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </button>
              </>
            ) : (
              /* Authenticated: Single Account Icon Button with Dropdown */
              <div className="ts-account-wrapper" ref={accountMenuRef}>
                <button
                  type="button"
                  className={`ts-btn-account ${accountMenuOpen ? 'is-active' : ''}`}
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  aria-label="Account Menu"
                  aria-expanded={accountMenuOpen}
                >
                  <span className="ts-account-avatar">
                    {currentUser?.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'U'}
                  </span>
                  <span className="ts-account-text">ACCOUNT</span>
                  <svg
                    className={`ts-account-chevron ${accountMenuOpen ? 'is-open' : ''}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {accountMenuOpen && (
                  <div className="ts-account-dropdown" role="menu">
                    <div className="ts-account-dropdown-header">
                      <strong className="ts-dropdown-user-name">
                        {currentUser?.fullName || 'Student Participant'}
                      </strong>
                      <span className="ts-dropdown-user-email">
                        {currentUser?.email || 'Logged In Candidate'}
                      </span>
                    </div>
                    <div className="ts-account-dropdown-divider" />
                    <button
                      type="button"
                      className="ts-dropdown-item"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        if (onOpenDashboard) onOpenDashboard();
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      <span>Student Dashboard</span>
                    </button>
                    <button
                      type="button"
                      className="ts-dropdown-item is-danger"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        if (onLogout) onLogout();
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hamburger Toggle (Mobile) */}
            <button
              type="button"
              className="ts-nav-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="ts-mobile-drawer"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`ts-drawer-backdrop${drawerOpen ? ' is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <div
        id="ts-mobile-drawer"
        ref={drawerRef}
        tabIndex={-1}
        className={`ts-nav-drawer${drawerOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation"
      >
        <div className="ts-drawer-head">
          <div className="ts-drawer-brand">
            <span className="ts-logo-box-sm" aria-hidden="true"><img src="/techno%20logo2.jpeg" alt="" className="ts-logo-img" /></span>
            <span className="ts-drawer-title">TECHNOSAPIENS <em>2027</em></span>
          </div>
          <button
            type="button"
            className="ts-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        </div>

        <div className="ts-drawer-nav-heading">NAVIGATION // 目次</div>
        <ul className="ts-drawer-links">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`ts-drawer-link${isActive ? ' is-active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="ts-drawer-active-dot" />}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Drawer Footer Actions */}
        <div className="ts-drawer-footer">
          {!isAuthenticated ? (
            <>
              <button
                type="button"
                className="ts-drawer-btn-login"
                onClick={() => {
                  setDrawerOpen(false);
                  if (onOpenLogin) onOpenLogin();
                }}
              >
                <span>LOGIN / SIGN UP</span>
              </button>

              <button
                type="button"
                className="ts-drawer-btn-register"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenRegister();
                }}
              >
                <span>REGISTER NOW</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </button>
            </>
          ) : (
            <>
              <div className="ts-drawer-user-info">
                <strong>{currentUser?.fullName || 'Participant'}</strong>
                <span>{currentUser?.email || 'Logged In Candidate'}</span>
              </div>

              <button
                type="button"
                className="ts-drawer-btn-dashboard"
                onClick={() => {
                  setDrawerOpen(false);
                  if (onOpenDashboard) onOpenDashboard();
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>MY DASHBOARD</span>
              </button>

              <button
                type="button"
                className="ts-drawer-btn-logout"
                onClick={() => {
                  setDrawerOpen(false);
                  if (onLogout) onLogout();
                }}
              >
                <span>LOGOUT</span>
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
