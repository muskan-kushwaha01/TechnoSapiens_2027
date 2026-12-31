import React, { useState, useRef, useEffect } from 'react';
import MangaRobotAbout from './MangaRobotAbout';

const PILLARS = [
  {
    code: '01',
    title: 'INNOVATION IN ACTION',
    desc: 'Two days of hands-on engineering, live problem-solving, and emerging technology built and tested on campus.',
    telemetry: 'SYS // INNOVATION_ARENA_SYNC',
  },
  {
    code: '02',
    title: 'CREATIVITY & COLLABORATION',
    desc: 'A shared space for coders, designers, and makers to team up, exchange ideas, and bring bold concepts to life.',
    telemetry: 'COLLAB // CREATIVE_COHORT_SYNC',
  },
  {
    code: '03',
    title: 'THE FESTIVAL EXPERIENCE',
    desc: 'Taking place on 8–9 February 2027 at IITM Campus, New Delhi — uniting builders, showcases, and campus tech culture.',
    telemetry: 'FEST // FEB_8_9_2027_READY',
  },
];

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBoosted, setIsBoosted] = useState(false);
  const boostTimerRef = useRef(null);

  const activePillar = PILLARS[activeIndex] || PILLARS[0];

  const triggerBoost = () => {
    setIsBoosted(true);
    if (boostTimerRef.current) clearTimeout(boostTimerRef.current);
    boostTimerRef.current = setTimeout(() => {
      setIsBoosted(false);
    }, 520);
  };

  useEffect(() => {
    return () => {
      if (boostTimerRef.current) clearTimeout(boostTimerRef.current);
    };
  }, []);

  const handleSelectPillar = (idx) => {
    setActiveIndex(idx);
    triggerBoost();
  };

  const handleMechaClick = () => {
    setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    triggerBoost();
  };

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
              Returning on <strong>8–9 February 2027</strong>, TechnoSapiens 2027 is AIEC&apos;s upcoming flagship technology festival at IITM Campus, New Delhi — celebrating curiosity, creative engineering, and collaborative problem-solving.
            </p>

            {/* Interactive Pillars */}
            <div className="ts-about-pillars" role="tablist" aria-label="Festival pillars">
              {PILLARS.map((p, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={p.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-about-pillar-row ts-about-pillar-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => handleSelectPillar(idx)}
                  >
                    <span className="ts-pillar-num">[{p.code}]</span>
                    <div className="ts-pillar-info">
                      <h3 className="ts-pillar-title">{p.title}</h3>
                      <p className="ts-pillar-desc">{p.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Mecha Companion Showcase */}
          <div className="ts-about-right-visual">
            <button
              type="button"
              className={`ts-about-image-only ts-about-mecha-trigger${isBoosted ? ' is-boosted' : ''}`}
              onClick={handleMechaClick}
              aria-label={`Cycle pillar highlight (currently ${activePillar.title})`}
              title="Click to cycle pillar telemetry"
            >
              <div className="ts-about-mecha-top">
                <span className="ts-mecha-hud-code">UNIT // TS-{activePillar.code}</span>
                <span className="ts-mecha-hud-tap">TAP TO SCAN ↻</span>
              </div>
              <MangaRobotAbout activeCode={activePillar.code} isBoosted={isBoosted} />
              <div className="ts-about-mecha-bottom">
                <span className="ts-mecha-status-dot" aria-hidden="true" />
                <span className="ts-mecha-telemetry">{activePillar.telemetry}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
