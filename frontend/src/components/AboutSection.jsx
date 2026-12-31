import React, { useEffect, useState } from 'react';
import MangaRobotAbout from './MangaRobotAbout';

const PILLARS = [
  {
    code: '01',
    title: 'INNOVATION IN ACTION',
    desc: 'Two days of hands-on engineering, live problem-solving, and emerging technology.',
    telemetry: 'SYS // INNOVATION_ARENA_SYNC',
  },
  {
    code: '02',
    title: 'CREATIVITY & COLLABORATION',
    desc: 'A shared space for coders, designers, and makers to build bold ideas together.',
    telemetry: 'COLLAB // CREATIVE_COHORT_SYNC',
  },
  {
    code: '03',
    title: 'THE FESTIVAL EXPERIENCE',
    desc: '8–9 February 2027 at IITM Campus, New Delhi — where builders and tech culture meet.',
    telemetry: 'FEST // FEB_8_9_2027_READY',
  },
];

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activePillar = PILLARS[activeIndex] || PILLARS[0];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % PILLARS.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="about" className="ts-about-section">
      <div className="ts-container">
        <div className="ts-about-layout">
          {/* LEFT: Editorial Interactive Content */}
          <div className="ts-about-left-editorial">
            <div className="ts-section-header-editorial ts-about-header">
              <div className="ts-editorial-eyebrow">
                <span className="ts-red-dash" aria-hidden="true" />
                <span className="ts-eyebrow-text">02 // ABOUT TECHNOSAPIENS · 概要</span>
              </div>

              <h2 className="ts-editorial-main-title ts-about-headline">
                BUILT FOR THE <span className="ts-title-red">CURIOUS.</span>
              </h2>
            </div>

            <p className="ts-about-lead-copy">
              On <strong>8–9 February 2027</strong>, TechnoSapiens brings AIEC&apos;s flagship tech festival to IITM Campus, New Delhi.
            </p>

            {/* Interactive Pillars */}
            <div className="ts-about-pillars" aria-label="Festival pillars">
              {PILLARS.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={p.code}
                    className={`ts-about-pillar-row ts-about-pillar-card${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className="ts-pillar-num">[{p.code}]</span>
                    <div className="ts-pillar-info">
                      <h3 className="ts-pillar-title">{p.title}</h3>
                      <p className="ts-pillar-desc">{p.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Mecha Companion Showcase */}
          <div className="ts-about-right-visual">
            <div className="ts-about-image-only ts-about-mecha-trigger">
              <div className="ts-about-mecha-top">
                <span className="ts-mecha-hud-code">UNIT // TS-{activePillar.code}</span>
                <span className="ts-mecha-hud-tap">AUTO SCAN ↻</span>
              </div>
              <MangaRobotAbout activeCode={activePillar.code} isBoosted={false} />
              <div className="ts-about-mecha-bottom">
                <span className="ts-mecha-status-dot" aria-hidden="true" />
                <span className="ts-mecha-telemetry">{activePillar.telemetry}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
