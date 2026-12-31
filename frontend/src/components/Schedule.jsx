import React from 'react';
import './ScheduleMotion.css';

export default function Schedule() {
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

        {/* Pre-Launch Schedule Announcement */}
        <div className="ts-cal-shell ts-schedule-coming-soon" role="region" aria-label="Schedule announcement">
          <div className="ts-cal-top-bar">
            <div className="ts-cal-month-meta">
              <span className="ts-cal-month-pill">FEBRUARY 8 – 9, 2027</span>
            </div>
            <span className="ts-sched-status-badge">TIMELINE // PRE-LAUNCH</span>
          </div>

          <div className="ts-schedule-coming-body">
            <p className="ts-schedule-coming-kicker">DAY 01 &amp; DAY 02 · IITM CAMPUS, NEW DELHI</p>
            <h3 className="ts-schedule-coming-title">
              SCHEDULE <span className="ts-title-red">REVEALING SOON</span>
            </h3>
            <p className="ts-schedule-coming-copy">
              Get ready for two days of technology, creativity, competitions, and exciting experiences. The complete event schedule, timings, and activity details will be announced soon. Stay tuned!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
