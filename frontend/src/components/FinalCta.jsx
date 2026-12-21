import React from 'react';
import { EVENT_META } from '../data/eventData';
import ctaThemeRobot from '../assets/cta-theme-robot.jpg';

export default function FinalCta({ onOpenRegister }) {
  return (
    <section className="ts-final-cta-section" aria-labelledby="final-cta-heading">
      <div className="ts-container">
        <div className="ts-cta-box">
          <div className="ts-cta-content">
            <div className="ts-editorial-eyebrow">
              <span className="ts-red-dash" aria-hidden="true" />
              <span className="ts-eyebrow-text">08 // REGISTRATIONS OPEN · 参加登録</span>
            </div>

            <h2 id="final-cta-heading" className="ts-editorial-main-title ts-cta-title">
              YOUR NEXT IDEA <span className="ts-title-red">STARTS HERE</span>
            </h2>

            <p className="ts-editorial-lead-desc ts-cta-description">
              Two days of hackathons, autonomous robotics, speed coding, Web3 security, and design craft at IITM Campus. Entry is 100% free for all students.
            </p>

            <div className="ts-cta-meta-chips">
              <span className="ts-cta-chip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {EVENT_META.dates}
              </span>
              <span className="ts-cta-chip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                IITM JANAKPURI, NEW DELHI
              </span>
            </div>

            <div className="ts-cta-actions">
              <button
                type="button"
                className="ts-cta-btn-primary"
                onClick={onOpenRegister}
              >
                <span>REGISTER FOR TECHNOSAPIENS 2027</span>
                <span className="ts-btn-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Right Theme-Matched Cyber-Mecha Showcase Image */}
          <div className="ts-cta-illustration">
            <div className="ts-cta-robot-frame">
              <img
                src={ctaThemeRobot}
                alt="TechnoSapiens futuristic obsidian and crimson cyber-mecha showcase"
                className="ts-cta-robot-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
