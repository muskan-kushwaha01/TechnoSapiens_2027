import React, { useCallback, useEffect, useRef, useState } from 'react';
import './ComingSoonModal.css';

const EXIT_DURATION_MS = 220;

export default function ComingSoonModal({ isOpen, onClose }) {
  const [isClosing, setIsClosing] = useState(false);
  const closeBtnRef = useRef(null);
  const exitTimerRef = useRef(null);

  const handleRequestClose = useCallback(() => {
    if (isClosing) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      onClose?.();
      return;
    }

    setIsClosing(true);
    exitTimerRef.current = setTimeout(() => {
      exitTimerRef.current = null;
      setIsClosing(false);
      onClose?.();
    }, EXIT_DURATION_MS);
  }, [isClosing, onClose]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Escape-key support & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.keyCode === 27) {
        handleRequestClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, handleRequestClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`ts-coming-soon-backdrop${isClosing ? ' is-closing' : ' is-open'}`}
      onClick={handleRequestClose}
      role="presentation"
    >
      <div
        className={`ts-coming-soon-dialog${isClosing ? ' is-closing' : ' is-open'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ts-coming-soon-title"
        aria-describedby="ts-coming-soon-desc"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Manga Command Bar */}
        <div className="ts-coming-soon-topbar">
          <div className="ts-coming-soon-eyebrow">
            <span className="ts-coming-soon-dot" aria-hidden="true" />
            <span>COMING SOON // 近日公開</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="ts-coming-soon-close"
            onClick={handleRequestClose}
            aria-label="Close modal"
          >
            <span className="ts-close-esc" aria-hidden="true">[ESC]</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Moving Comic Speed-Line Strip */}
        <div className="ts-coming-soon-speedstrip" aria-hidden="true" />

        {/* Main Cream Editorial Body */}
        <div className="ts-coming-soon-body">
          {/* Technical Grid & Halftone Backdrop */}
          <div className="ts-coming-soon-bg-pattern" aria-hidden="true" />

          {/* Corner Crop Marks */}
          <span className="ts-cs-corner ts-cs-corner--tl" aria-hidden="true" />
          <span className="ts-cs-corner ts-cs-corner--tr" aria-hidden="true" />
          <span className="ts-cs-corner ts-cs-corner--bl" aria-hidden="true" />
          <span className="ts-cs-corner ts-cs-corner--br" aria-hidden="true" />

          {/* Animated Manga Clock Emblem */}
          <div className="ts-coming-soon-icon-wrap" aria-hidden="true">
            <span className="ts-icon-spark ts-icon-spark--1" />
            <span className="ts-icon-spark ts-icon-spark--2" />
            <span className="ts-icon-spark ts-icon-spark--3" />
            <div className="ts-coming-soon-icon">
              <svg
                className="ts-clock-svg"
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle className="ts-clock-ring" cx="12" cy="12" r="9.5" />
                <line className="ts-clock-hand-hour" x1="12" y1="12" x2="12" y2="7.5" />
                <line className="ts-clock-hand-min" x1="12" y1="12" x2="15.5" y2="14" />
                <circle cx="12" cy="12" r="1.1" fill="currentColor" />
              </svg>
            </div>
          </div>

          <p className="ts-coming-soon-kicker">TECHNOSAPIENS 2027 // COMING SOON</p>

          <h2 id="ts-coming-soon-title" className="ts-coming-soon-title">
            REGISTRATIONS <span className="ts-title-red">OPENING SOON</span>
          </h2>

          <p id="ts-coming-soon-desc" className="ts-coming-soon-desc">
            We&apos;re preparing something exciting. Stay tuned!
          </p>

          {/* Distinctive Two-Tone Manga Date & Venue Strip */}
          <div className="ts-coming-soon-meta">
            <span className="ts-cs-meta-date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>FEB 8 – 9, 2027</span>
            </span>
            <span className="ts-cs-meta-venue">IITM CAMPUS, NEW DELHI</span>
          </div>

          <button
            type="button"
            className="ts-coming-soon-cta"
            onClick={handleRequestClose}
          >
            <span>STAY TUNED</span>
            <span className="ts-cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
