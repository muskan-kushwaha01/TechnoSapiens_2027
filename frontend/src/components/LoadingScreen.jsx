import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

/**
 * Japanese manga-inspired loading screen for Technosapiens.
 * Displays during initial application boot, locks scrolling, and fades
 * out gracefully to reveal the festival site once initialization completes.
 */
export default function LoadingScreen({ onLoaded }) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // 1. Lock body scrolling while the loading screen is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // 2. Check prefers-reduced-motion for instant/fast experience
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const fastTimer = setTimeout(() => {
        setIsFadingOut(true);
        setTimeout(() => {
          onLoaded?.();
        }, 150);
      }, 250);
      return () => {
        clearTimeout(fastTimer);
        document.body.style.overflow = originalOverflow;
      };
    }

    let isMounted = true;
    let fadeTimer = null;
    let finishTimer = null;

    const startTime = Date.now();
    const MIN_DISPLAY_TIME = 1200; // allows the manga opening sequence to play cleanly
    const MAX_TIMEOUT = 2500; // fail-safe: never blocks user access if assets hang

    const completeLoading = () => {
      if (!isMounted) return;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_TIME - elapsed);

      fadeTimer = setTimeout(() => {
        if (!isMounted) return;
        setIsFadingOut(true);

        finishTimer = setTimeout(() => {
          if (!isMounted) return;
          onLoaded?.();
        }, 450); // matches fade-out transition duration
      }, remaining);
    };

    // Check essential page readiness (document ready + fonts)
    const checkReadiness = async () => {
      try {
        if (document.readyState !== 'complete') {
          await new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
          });
        }
        if (document.fonts && document.fonts.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 800)),
          ]);
        }
      } catch {
        // Fall back gracefully on any error
      } finally {
        completeLoading();
      }
    };

    const safetyTimeout = setTimeout(completeLoading, MAX_TIMEOUT);
    checkReadiness();

    return () => {
      isMounted = false;
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
      clearTimeout(safetyTimeout);
      document.body.style.overflow = originalOverflow;
    };
  }, [onLoaded]);

  return (
    <aside
      className={`loading-screen${isFadingOut ? ' is-fading-out' : ''}`}
      aria-label="Festival loading screen"
      aria-live="polite"
      aria-busy={!isFadingOut}
      role="status"
    >
      <div className="loading-speed-field" aria-hidden="true" />
      <div className="loading-panel">
        <div className="loading-meta-top">
          <span className="chapter-tag">AIEC / IITM</span>
          <span>CHAPTER 00 · 序章</span>
        </div>

        <div className="loading-cover">
          <div className="loading-cover-copy">
            <p className="loading-cover-kicker">FESTIVAL PRELUDE</p>
            <h1 className="loading-title">TECHNO<span>SAPIENS</span></h1>
            <p className="loading-subtitle">2027</p>
          </div>
          <div className="loading-cover-art" aria-hidden="true">
            <svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="loader-dots" width="8" height="8" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="1.3" fill="#171512" opacity=".35" />
                </pattern>
              </defs>
              <path d="M0 0h260v220H0z" fill="#f5e6d7" />
              <path d="M0 0h260v220H0z" fill="url(#loader-dots)" />
              <circle cx="132" cy="108" r="82" fill="#d7192d" stroke="#171512" strokeWidth="3" />
              <circle cx="132" cy="108" r="91" stroke="#171512" strokeWidth="1.5" strokeDasharray="4 5" />
              <g stroke="#171512" strokeWidth="2">
                <path d="m0 35 57 24M0 53l42 17M0 174l52-24M0 189l65-32M260 23l-55 32m55-14-39 22m39 112-51-24m51 40-64-32" />
              </g>
              <path d="m142 26-72 91h49l-12 75 82-105h-53l6-61Z" fill="#171512" transform="translate(5 5)" />
              <path d="m142 26-72 91h49l-12 75 82-105h-53l6-61Z" fill="#fff8ed" stroke="#171512" strokeWidth="3" strokeLinejoin="round" />
              <path d="m142 26-23 91h-49l72-91Zm-35 166 29-105h53l-82 105Z" fill="#d7192d" opacity=".22" />
            </svg>
          </div>
        </div>

        <div className="loading-progress-block">
          <div className="loading-progress-label">
            <span className="loading-ink-dot" aria-hidden="true" />
            <span>OPENING THE FESTIVAL</span>
          </div>
          <div
            className="loading-progress-track"
            role="progressbar"
            aria-label="Loading festival"
          >
            <div className="loading-progress-fill" />
          </div>
        </div>
      </div>
    </aside>
  );
}

