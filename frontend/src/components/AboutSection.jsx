import React, { useState, useRef, useEffect } from 'react';
import MangaRobotAbout from './MangaRobotAbout';

const PILLARS = [
  {
    code: '01',
    title: 'REAL-WORLD CHALLENGES',
    desc: 'Live algorithms, real-time debugging, and hands-on hardware — built and tested live on campus.',
    telemetry: 'SYS // HARDWARE_ARENA_SYNC',
  },
  {
    code: '02',
    title: 'OPEN TO ALL',
    desc: '100% free entry for all undergraduate and postgraduate students nationwide. Pure merit, zero barriers.',
    telemetry: 'ACCESS // OPEN_PASSPORT_ACTIVE',
  },
  {
    code: '03',
    title: 'THE BUILDER COHORT',
    desc: 'Robotics builders, AI engineers, and design visionaries competing across six national arenas.',
    telemetry: 'LINK // COHORT_NETWORK_READY',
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
