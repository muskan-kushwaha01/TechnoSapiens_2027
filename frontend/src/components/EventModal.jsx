import React from 'react';

export default function EventModal({ event, onClose, onRegisterEvent }) {
  if (!event) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(23,23,23,0.65)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="manga-panel modal-chassis"
        style={{
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--paper-light)',
          border: '3.5px solid var(--ink)',
          boxShadow: 'var(--ink-shadow-xl)',
          padding: '24px 28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div
          className="modal-header"
          style={{
            borderBottom: '2.5px solid var(--ink)',
            paddingBottom: '14px',
            marginBottom: '20px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="manga-badge manga-badge-vermilion" style={{ fontSize: '0.68rem' }}>
              {event.code}
            </span>
            <span className="manga-badge manga-badge-indigo" style={{ fontSize: '0.68rem' }}>
              {event.category}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-soft)', fontWeight: 700 }}>
              SPECIFICATION FOLIO // 詳細仕様書
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-manga btn-manga-secondary"
            style={{ padding: '6px 14px', fontSize: '0.78rem' }}
          >
            [ESC] ✕ CLOSE
          </button>
        </div>

        {/* Event Title Banner */}
        <div style={{ marginBottom: '22px' }}>
          <h2
            className="chrome-heading"
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              lineHeight: 1.05,
              marginBottom: '6px',
              color: 'var(--ink)'
            }}
          >
            {event.name}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-gothic)',
              fontSize: '1rem',
              color: 'var(--vermilion)',
              fontWeight: 900,
              letterSpacing: '0.04em'
            }}
          >
            {event.categoryLabel}
          </p>
          <p style={{ color: 'var(--ink-2)', fontSize: '0.96rem', marginTop: '8px', lineHeight: 1.6 }}>
            {event.shortDescription}
          </p>
        </div>

        {/* Telemetry Grid */}
        <div
          style={{
            backgroundColor: 'var(--paper)',
            border: '2px solid var(--ink)',
            borderRadius: '3px',
            padding: '16px 20px',
            marginBottom: '22px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '14px',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              SCHEDULE DATE
            </span>
            <strong style={{ color: 'var(--ink)' }}>{event.date}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              TIMING (IST)
            </span>
            <strong style={{ color: 'var(--ink)' }}>{event.time}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              OFFICIAL VENUE
            </span>
            <strong style={{ color: 'var(--ink)' }}>{event.location}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              PRIZE POOL
            </span>
            <strong style={{ color: 'var(--vermilion)', fontSize: '1rem', fontWeight: 900 }}>
              {event.prize}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              TEAM SPECIFICATION
            </span>
            <strong style={{ color: 'var(--ink)' }}>{event.teamSize}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.7rem', fontWeight: 700 }}>
              REGISTRATION STATUS
            </span>
            <strong style={{ color: 'var(--ink-2)' }}>{event.status} ({event.seatsRemaining})</strong>
          </div>
        </div>

        {/* Tracks & Problem Domains */}
        {event.tracks && (
          <div style={{ marginBottom: '22px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-gothic)',
                fontSize: '0.95rem',
                color: 'var(--ink)',
                letterSpacing: '0.04em',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '8px', height: '8px', background: 'var(--vermilion)', display: 'inline-block' }} />
              COMPETITION TRACKS &amp; DOMAINS // 競技分野
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '8px' }}>
              {event.tracks.map((track, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--paper-light)',
                    border: '1.5px solid var(--ink)',
                    borderLeft: '4px solid var(--vermilion)',
                    borderRadius: '2px',
                    padding: '8px 12px',
                    fontSize: '0.86rem',
                    color: 'var(--ink-2)',
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  <span style={{ color: 'var(--vermilion)', marginRight: '6px', fontWeight: 700 }}>
                    0{i + 1}.
                  </span>
                  {track}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Operating Rules */}
        {event.rules && (
          <div style={{ marginBottom: '22px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-gothic)',
                fontSize: '0.95rem',
                color: 'var(--ink)',
                letterSpacing: '0.04em',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '8px', height: '8px', background: 'var(--indigo)', display: 'inline-block' }} />
              OPERATING RULES &amp; REGULATIONS // 規律
            </h3>
            <div
              style={{
                background: 'var(--paper)',
                border: '2px solid var(--ink)',
                padding: '14px 18px',
                borderRadius: '3px'
              }}
            >
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {event.rules.map((rule, idx) => (
                  <li key={idx} style={{ fontSize: '0.86rem', color: 'var(--ink-2)', display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.55 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--vermilion)', fontWeight: 700, flexShrink: 0 }}>
                      [{idx + 1}]
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Prize Vault Breakdown */}
        {event.prizesBreakdown && (
          <div style={{ marginBottom: '22px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-gothic)',
                fontSize: '0.95rem',
                color: 'var(--ink)',
                letterSpacing: '0.04em',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '8px', height: '8px', background: 'var(--yellow)', border: '1px solid var(--ink)', display: 'inline-block' }} />
              PRIZE VAULT ALLOCATION // 賞金配分
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
              {event.prizesBreakdown.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px 14px',
                    background: 'var(--paper)',
                    border: '1.5px solid var(--ink)',
                    borderLeft: '4px solid var(--vermilion)',
                    borderRadius: '2px'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                    {p.position}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--vermilion)', fontWeight: 900 }}>
                    {p.amount}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: '2px' }}>
                    {p.perk}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Register CTA */}
        <div
          style={{
            borderTop: '2.5px solid var(--ink)',
            paddingTop: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <button
            type="button"
            className="btn-manga btn-manga-primary"
            onClick={() => onRegisterEvent(event)}
            style={{ padding: '12px 26px', fontSize: '0.9rem' }}
          >
            <span>REGISTER FOR {event.name} →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
