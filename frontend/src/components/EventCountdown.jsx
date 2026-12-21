import React, { useEffect, useRef, useState } from 'react';
import { EVENT_COUNTDOWN } from '../data/eventData';
import './CountdownMobile.css';

const LEFT_TEXT = 'THE FEST';
const RIGHT_TEXT = 'STARTS IN';
const TYPE_SPEED_MS = 75;
const BETWEEN_TEXT_PAUSE_MS = 180;
const BEFORE_TIMER_PAUSE_MS = 220;

// Lightweight days/hours/minutes/seconds timer to the event date.
// Respects prefers-reduced-motion, clamps at zero, and uses explicit +05:30 offset.
const computeRemaining = () => {
  const now = new Date();
  const target = new Date(EVENT_COUNTDOWN.targetISO);
  const end = EVENT_COUNTDOWN.endISO ? new Date(EVENT_COUNTDOWN.endISO) : null;

  const nowMs = now.getTime();
  const targetMs = target.getTime();
  const endMs = end ? end.getTime() : null;

  if (endMs && nowMs >= endMs) {
    return { status: 'ENDED', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return { status: 'LIVE', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    status: 'COUNTING',
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export default function EventCountdown({ isReady = true }) {
  const sectionRef = useRef(null);
  const [remaining, setRemaining] = useState(computeRemaining);
  const [activeUnit, setActiveUnit] = useState('seconds');
  const [hasStarted, setHasStarted] = useState(false);
  const [leftCount, setLeftCount] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'left' | 'right' | 'done'

  useEffect(() => {
    const tick = () => setRemaining(computeRemaining);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') tick();
    };
    const timer = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Wait until loading screen finishes and the countdown section is visible
  useEffect(() => {
    if (!isReady || hasStarted) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setLeftCount(LEFT_TEXT.length);
      setRightCount(RIGHT_TEXT.length);
      setPhase('done');
      setHasStarted(true);
      return;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isReady, hasStarted]);

  // Run typewriter sequence: "THE FEST" -> "STARTS IN" -> center timer reveal
  useEffect(() => {
    if (!hasStarted || phase === 'done') return;

    const timers = [];
    let elapsed = 0;

    setLeftCount(0);
    setRightCount(0);
    setPhase('left');

    for (let i = 1; i <= LEFT_TEXT.length; i += 1) {
      elapsed += TYPE_SPEED_MS;
      timers.push(setTimeout(() => setLeftCount(i), elapsed));
    }

    elapsed += BETWEEN_TEXT_PAUSE_MS;
    timers.push(setTimeout(() => setPhase('right'), elapsed));

    for (let j = 1; j <= RIGHT_TEXT.length; j += 1) {
      elapsed += TYPE_SPEED_MS;
      timers.push(setTimeout(() => setRightCount(j), elapsed));
    }

    elapsed += BEFORE_TIMER_PAUSE_MS;
    timers.push(setTimeout(() => setPhase('done'), elapsed));

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
    // Intentionally trigger sequence once when hasStarted flips to true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasStarted]);

  if (!remaining) return null;

  const pad = (n) => String(n).padStart(2, '0');
  const showTimer = phase === 'done';

  if (remaining.status === 'ENDED' || remaining.status === 'LIVE') {
    return (
      <section ref={sectionRef} id="countdown" className="countdown-screen sec-black" aria-label="Countdown to event">
        <div className="ts-container">
          <div className="countdown-status-only">
            <h2 className="ts-editorial-main-title countdown-title">
              {remaining.status === 'LIVE' ? (
                <>THE FEST IS <span className="ts-title-red">LIVE!</span></>
              ) : (
                <>THE FEST HAS <span className="ts-title-red">ENDED</span></>
              )}
            </h2>
          </div>
        </div>
      </section>
    );
  }

  const units = [
    { key: 'days', value: pad(remaining.days), label: 'Days' },
    { key: 'hours', value: pad(remaining.hours), label: 'Hrs' },
    { key: 'minutes', value: pad(remaining.minutes), label: 'Min' },
    { key: 'seconds', value: pad(remaining.seconds), label: 'Sec' },
  ];

  return (
    <section ref={sectionRef} id="countdown" className="countdown-screen sec-black" aria-label="Countdown to event">
      <div className="countdown-ambient-glow" aria-hidden="true" />
      <div className="ts-container">
        <div className="countdown-stage">
          <h2 className="countdown-sr-only">The Fest Starts In</h2>

          <div className={`countdown-mobile-heading${hasStarted ? ' is-started' : ''}`} aria-hidden="true">
            {Array.from('THE FEST STARTS IN').map((letter, index) => (
              <span key={index} style={{ '--letter-index': index }}>{letter}</span>
            ))}
          </div>

          <div className="countdown-side countdown-side-left" aria-hidden="true">
            <span className="countdown-side-text">
              <span className="countdown-type-ghost countdown-left-face">{LEFT_TEXT}</span>
              <span className="countdown-type-live">
                <span className="countdown-left-face countdown-left-live">{LEFT_TEXT.slice(0, leftCount)}</span>
                {phase === 'left' && <span className="countdown-cursor" />}
              </span>
            </span>
          </div>

          <div className={`countdown-grid${showTimer ? ' is-revealed' : ''}`}>
            {units.map((u, idx) => {
              const isLit = activeUnit === u.key;
              return (
                <button
                  key={u.key}
                  type="button"
                  style={{ '--card-idx': idx }}
                  className={`count${isLit ? ' is-lit' : ''}${u.key === 'seconds' ? ' is-ticking' : ''}`}
                  onClick={() => setActiveUnit(u.key)}
                  onMouseEnter={() => setActiveUnit(u.key)}
                  aria-pressed={isLit}
                >
                  <span className="count-light-bar" aria-hidden="true" />
                  <b className="value">{u.value}</b>
                  <span className="unit">{u.label}</span>
                </button>
              );
            })}
          </div>

          <div className="countdown-side countdown-side-right" aria-hidden="true">
            <span className="countdown-side-text">
              <span className="countdown-type-ghost countdown-right-face">{RIGHT_TEXT}</span>
              <span className="countdown-type-live">
                <span className="countdown-right-face ts-countdown-starts">{RIGHT_TEXT.slice(0, rightCount)}</span>
                {phase === 'right' && <span className="countdown-cursor countdown-cursor-red" />}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
