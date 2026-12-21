import React, { useEffect, useRef, useState } from 'react';
import { SCHEDULE_DATA } from '../data/eventData';
import './ScheduleMotion.css';

const CALENDAR_DAYS = [
  { dayIndex: 0, month: 'FEB', dateNum: '02', weekday: 'Tuesday', label: 'Day 01' },
  { dayIndex: 1, month: 'FEB', dateNum: '03', weekday: 'Wednesday', label: 'Day 02' },
];

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(SCHEDULE_DATA[0]?.items?.[0]?.slot || null);
  const agendaRef = useRef(null);
  const markerRef = useRef(null);

  const activeDay = SCHEDULE_DATA[selectedDay] || SCHEDULE_DATA[0];

  useEffect(() => {
    const agenda = agendaRef.current;
    const marker = markerRef.current;
    if (!agenda || !marker || !marker.animate) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animation;
    let inView = false;
    let trackingFrame;
    let lastIndex = -1;
    const items = SCHEDULE_DATA[selectedDay]?.items || [];

    const trackCard = () => {
      if (!inView) return;
      if (animation && animation.currentTime !== null && items.length) {
        const cycle = items.length * 1200;
        const elapsed = Number(animation.currentTime) % cycle;
        const index = Math.min(items.length - 1, Math.floor(elapsed / 1200));
        if (index !== lastIndex) {
          lastIndex = index;
          setSelectedSlot(items[index].slot);
        }
      }
      trackingFrame = requestAnimationFrame(trackCard);
    };

    const startTracking = () => {
      if (trackingFrame !== undefined) cancelAnimationFrame(trackingFrame);
      if (inView && animation && !motion.matches) {
        trackingFrame = requestAnimationFrame(trackCard);
      }
    };

    const buildRoute = () => {
      // Card sizing can change as the highlight moves. Preserve playback
      // position when rebuilding the route so it never jumps back to card one.
      const previousTime = animation?.currentTime;
      animation?.cancel();
      animation = undefined;
      lastIndex = -1;
      if (trackingFrame !== undefined) cancelAnimationFrame(trackingFrame);
      if (motion.matches) return;
      const bounds = agenda.getBoundingClientRect();
      const points = Array.from(agenda.querySelectorAll('.ts-cal-dot'))
        .filter((dot) => dot.getClientRects().length)
        .map((dot) => {
          const rect = dot.getBoundingClientRect();
          return {
            x: rect.left - bounds.left + rect.width / 2 - 7,
            y: rect.top - bounds.top + rect.height / 2 - 7,
          };
        });
      if (points.length < 2) return;

      // Pause briefly at each card, then travel to the next marker.
      const duration = points.length * 1200;
      const frames = [];
      points.forEach((point, index) => {
        const transform = `translate(${point.x}px, ${point.y}px)`;
        const start = index * 1200;
        frames.push({
          transform,
          opacity: index === 0 ? 0 : 1,
          offset: start / duration,
        });
        if (index === 0) {
          frames.push({ transform, opacity: 1, offset: 180 / duration });
        }
        frames.push({
          transform,
          opacity: 1,
          offset: (start + 500) / duration,
          easing: 'cubic-bezier(.4, 0, .2, 1)',
        });
      });
      frames.push({
        transform: `translate(${points.at(-1).x}px, ${points.at(-1).y}px)`,
        opacity: 0,
        offset: 1,
      });
      animation = marker.animate(frames, { duration, iterations: Infinity });
      if (previousTime != null) {
        animation.currentTime = Number(previousTime) % duration;
      }
      if (!inView) animation.pause();
      startTracking();
    };

    const visibility = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          animation?.play();
          startTracking();
        } else {
          animation?.pause();
          if (trackingFrame !== undefined) cancelAnimationFrame(trackingFrame);
        }
      }
    );
    inView = !visibility;
    buildRoute();
    visibility?.observe(agenda);
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(buildRoute);
    resize?.observe(agenda);
    window.addEventListener('resize', buildRoute);
    motion.addEventListener('change', buildRoute);
    return () => {
      animation?.cancel();
      if (trackingFrame !== undefined) cancelAnimationFrame(trackingFrame);
      visibility?.disconnect();
      resize?.disconnect();
      window.removeEventListener('resize', buildRoute);
      motion.removeEventListener('change', buildRoute);
    };
  }, [selectedDay]);

  const handleDayChange = (idx) => {
    setSelectedDay(idx);
    const firstSlot = SCHEDULE_DATA[idx]?.items?.[0]?.slot || null;
    setSelectedSlot(firstSlot);
  };

  return (
    <section id="schedule" className="ts-schedule-section">
      <div className="ts-container">
        {/* Section Header */}
        <div className="ts-section-header-editorial">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">04 // FESTIVAL SCHEDULE · 進行日程</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 className="ts-editorial-main-title">
              FESTIVAL <span className="ts-title-red">SCHEDULE</span>
            </h2>
          </div>
        </div>

        {/* Calendar Shell */}
        <div className="ts-cal-shell">
          {/* Calendar Top Bar & Interactive Date Cards */}
          <div className="ts-cal-top-bar">
            <div className="ts-cal-month-meta">
              <span className="ts-cal-month-pill">FEBRUARY 2027</span>
            </div>

            <div className="ts-cal-date-switcher" role="tablist" aria-label="Select Festival Day">
              {CALENDAR_DAYS.map((cal, idx) => {
                const isActive = selectedDay === idx;
                const count = SCHEDULE_DATA[idx]?.items?.length || 0;
                return (
                  <button
                    key={cal.dateNum}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-cal-day-tile${isActive ? ' is-active' : ''}`}
                    onClick={() => handleDayChange(idx)}
                  >
                    <span className="ts-cal-tile-month">{cal.month}</span>
                    <div className="ts-cal-tile-body">
                      <span className="ts-cal-tile-num">{cal.dateNum}</span>
                      <div className="ts-cal-tile-info">
                        <span className="ts-cal-tile-day">{cal.label} · {cal.weekday}</span>
                        <span className="ts-cal-tile-count">{count} events</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calendar Agenda Grid */}
          <div className="ts-cal-agenda" ref={agendaRef}>
            <span className="ts-cal-traveler" ref={markerRef} aria-hidden="true" />
            {activeDay.items.map((item) => {
              const isSelected = selectedSlot === item.slot;
              const startTime = item.time.split(' - ')[0].replace(' IST', '');
              const fullTime = item.time.replace(' IST', '');
              return (
                <div
                  key={item.slot}
                  className={`ts-cal-row${isSelected ? ' is-expanded' : ''}`}
                >
                  {/* Time Gutter */}
                  <div className="ts-cal-time-gutter">
                    <span className="ts-cal-hour">{startTime}</span>
                    <span className="ts-cal-dot" aria-hidden="true" />
                  </div>

                  {/* Calendar Event Block */}
                  <article className={`ts-cal-event ts-cal-type-${item.type.toLowerCase()}`}>
                    <div className="ts-cal-event-trigger">
                      <div className="ts-cal-event-main">
                        <div className="ts-cal-event-meta">
                          <span className="ts-tl-type-pill">{item.type}</span>
                          <time className="ts-cal-range">{fullTime}</time>
                          <span className="ts-tl-loc-badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {item.location}
                          </span>
                        </div>
                        <h3 className="ts-sched-title">{item.title}</h3>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
