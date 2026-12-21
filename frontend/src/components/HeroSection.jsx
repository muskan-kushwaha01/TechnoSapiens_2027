import React, { useEffect, useState } from 'react';
import MangaRobotHero from './MangaRobotHero';
import { EVENT_META } from '../data/eventData';

const PRIZE_AMOUNT = Number(EVENT_META.totalPrizePool.replace(/\D/g, ''));
const prizeFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

function PrizeAmount({ isReady }) {
  const [amount, setAmount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? PRIZE_AMOUNT
      : Math.min(20000, PRIZE_AMOUNT)
  );

  useEffect(() => {
    if (!isReady) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setAmount(PRIZE_AMOUNT));
      return () => cancelAnimationFrame(frame);
    }

    let frame;
    const startDelay = window.setTimeout(() => {
      let started;
      const tick = (time) => {
        if (started === undefined) started = time;
        const progress = Math.min((time - started) / 1700, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const start = Math.min(20000, PRIZE_AMOUNT);
        setAmount(Math.round(start + (PRIZE_AMOUNT - start) * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, 1750);

    return () => {
      window.clearTimeout(startDelay);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [isReady]);

  return (
    <strong className="hero-prize-amount">
      <span className="countdown-sr-only">₹{prizeFormatter.format(PRIZE_AMOUNT)}</span>
      <span aria-hidden="true">₹{prizeFormatter.format(amount)}</span>
    </strong>
  );
}

export default function HeroSection({ isReady = true, onOpenRegister, onExploreEvents }) {
  const handleScrollToEvents = () => {
    if (onExploreEvents) {
      onExploreEvents();
    } else {
      const el = document.getElementById('events');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="ts-hero-section">
      <div className="ts-hero-container">
        <div className="ts-hero-grid">
          {/* LEFT COLUMN: ~48% width */}
          <div className="ts-hero-left">
            {/* 1. Japanese eyebrow heading with short red horizontal line */}
            <div className="ts-hero-eyebrow">
              <span className="ts-red-dash" aria-hidden="true" />
              <span className="ts-eyebrow-text">テクノサピエンス // TECH FESTIVAL</span>
            </div>

            {/* 2. AIEC PRESENTS */}
            <p className="ts-hero-kicker">AIEC PRESENTS</p>

            {/* 3. TECHNOSAPIENS main heading */}
            <h1 className="ts-hero-title">
              <span className="ts-title-black">TECHNO</span>
              <span className="ts-title-red">SAPIENS</span>
            </h1>

            {/* 4. 2027 Year Heading */}
            <div className="ts-hero-year">
              <span className="hero-year-number">2027</span>
            </div>

            {/* 5. Powerful Original Tagline */}
            <h2 className="ts-hero-festival-title">
              WHERE TECHNOLOGY MEETS IMAGINATION
            </h2>

            {/* 6. Short Original Description */}
            <p className="ts-hero-tagline">
              A national tech festival for creators, coders, and engineers to build, compete, and bring ideas to life.
            </p>

            <div className="hero-prize-pool">
              <span className="hero-prize-icon" aria-hidden="true">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3h8v6a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v5m-4 3h8m-7-3h6" />
                </svg>
              </span>
              <div className="hero-prize-copy">
                <span className="hero-prize-label">TOTAL PRIZE POOL</span>
                <PrizeAmount isReady={isReady} />
              </div>
            </div>

            {/* 7. Verified Event Details */}
            <div className="ts-hero-event-details">
              <div className="ts-detail-item">
                <svg
                  className="ts-detail-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D7192D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>FEB 2 – 3, 2027</span>
              </div>

              <span className="ts-detail-separator" aria-hidden="true">|</span>

              <div className="ts-detail-item">
                <svg
                  className="ts-detail-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D7192D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>IITM CAMPUS, NEW DELHI</span>
              </div>
            </div>

            {/* 8. CTAs: Primary Register + Secondary Explore Events */}
            <div className="ts-hero-cta-wrapper">
              <button
                type="button"
                className="ts-hero-btn-register"
                onClick={onOpenRegister}
              >
                <span>REGISTER NOW</span>
                <span className="ts-btn-arrow" aria-hidden="true">↗</span>
              </button>

              <button
                type="button"
                className="ts-hero-btn-secondary"
                onClick={handleScrollToEvents}
              >
                <span>EXPLORE ARENAS</span>
                <span className="ts-btn-arrow-down" aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: ~52% width - Dominant Manga Mecha Composition */}
          <div className="ts-hero-right">
            <MangaRobotHero />
          </div>
        </div>
      </div>
    </section>
  );
}
