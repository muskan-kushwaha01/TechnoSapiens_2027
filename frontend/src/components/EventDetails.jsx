import './EventDetails.css';

export default function EventDetails() {
  return (
    <section id="events" className="ts-events-section shirom-events ts-section-dark" aria-labelledby="se-heading">
      <div className="se-backdrop" aria-hidden="true" />
      <div className="ts-container">
        <div className="ts-section-header-editorial ts-header-dark">
          <div className="ts-editorial-eyebrow">
            <span className="ts-red-dash" aria-hidden="true" />
            <span className="ts-eyebrow-text">03 // COMPETITIONS &amp; ARENAS · 競技一覧</span>
          </div>
          <div className="ts-editorial-title-row">
            <h2 id="se-heading" className="ts-editorial-main-title">
              THE <span className="ts-title-red">COMPETITIONS</span>
            </h2>
          </div>
        </div>

        <div className="se-coming-soon-panel" role="region" aria-label="Competitions announcement">
          <div className="se-coming-soon-bar" aria-hidden="true">
            <span className="se-coming-soon-pill">
              <span className="se-coming-soon-dot" />
              ARENA LINEUP // 2027
            </span>
            <span className="se-coming-soon-date">FEB 8 – 9, 2027</span>
          </div>

          <div className="se-coming-soon-body">
            <p className="se-coming-soon-kicker">TECHNO SAPIENS // PRE-LAUNCH</p>
            <h3 className="se-coming-soon-title">
              EVENTS <span className="ts-title-red">REVEALING SOON</span>
            </h3>
            <p className="se-coming-soon-copy">
              From coding challenges and emerging technology showcases to creative competitions, tech-based challenges, and gaming tournaments, TechnoSapiens 2027 brings together innovation, creativity, and competition under one roof. The excitement is just getting started!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
