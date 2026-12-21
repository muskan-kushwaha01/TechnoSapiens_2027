import React from 'react';
import { EVENT_META } from '../data/eventData';

export default function LegalPages({ type, onClose }) {
  const isPrivacy = type === 'privacy';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(23,23,23,0.65)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 3000,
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
          maxWidth: '820px',
          maxHeight: '88vh',
          overflowY: 'auto',
          background: 'var(--paper-light)',
          border: '3.5px solid var(--ink)',
          boxShadow: 'var(--ink-shadow-xl)',
          padding: '26px 28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div
          className="modal-header"
          style={{
            borderBottom: '2.5px solid var(--ink)',
            paddingBottom: '14px',
            marginBottom: '20px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="manga-badge manga-badge-vermilion">
              {isPrivacy ? "PRIVACY // 個人情報" : "TERMS // 参加規約"}
            </span>
            <span style={{ fontFamily: 'var(--font-gothic)', fontSize: '1.05rem', color: 'var(--ink)', fontWeight: 900 }}>
              {isPrivacy ? "PRIVACY POLICY & DATA PROTECTION" : "TERMS OF SERVICE & PARTICIPATION RULES"}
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

        {/* Legal Body Content */}
        <div style={{ color: 'var(--ink-2)', fontSize: '0.9rem', lineHeight: 1.68, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              backgroundColor: 'var(--paper)',
              border: '2px solid var(--ink)',
              borderRadius: '3px',
              padding: '12px 16px'
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--vermilion)', fontWeight: 700 }}>
              ORGANIZATION: {EVENT_META.organizer} // {EVENT_META.institution}
            </span>
            <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)', marginTop: '2px' }}>
              DOCUMENT REF: LEGAL_IITM_TS_2027_V1.0 // EFFECTIVE: FEBRUARY 2027
            </span>
          </div>

          {isPrivacy ? (
            <>
              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  1. INFORMATION COLLECTION
                </h4>
                <p>
                  When registering for TechnoSapiens 2027, the Artificial Intelligence and Electronics Club (AIEC) at IITM collects basic personal details including candidate names, academic emails, university identity numbers, contact telephone numbers, and institutional affiliations.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  2. USE OF INFORMATION
                </h4>
                <p>
                  This information is used exclusively for event registration, participant verification, coordination, and certificate issuance. Details are processed solely by the AIEC core team and authorized IITM faculty for organizing and administering the festival.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  3. DATA RETENTION &amp; SECURITY
                </h4>
                <p>
                  AIEC and IITM adhere to rigorous security standards. Participant details are not sold, rented, or distributed to third-party commercial entities. Event records are archived in secure institutional databases solely for academic accreditation purposes.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  4. PHOTOGRAPHY &amp; AUDIO-VISUAL RECORDINGS
                </h4>
                <p>
                  By participating in the physical campus event, attendees consent to live documentary photography and video recording for AIEC post-event proceedings and institutional archives.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  1. CODE OF CONDUCT &amp; CAMPUS DISCIPLINE
                </h4>
                <p>
                  All participants must maintain academic decorum and discipline within the IITM campus premises. Harassment, physical or digital disruption, malicious damage to institute property or laboratory hardware, and unauthorized intrusion will result in immediate disqualification and campus debarment.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  2. INTELLECTUAL PROPERTY &amp; CODE OWNERSHIP
                </h4>
                <p>
                  Participants retain 100% intellectual property ownership of all software, hardware schematics, circuits, and designs created during TechnoSapiens 2027. Submissions must be original and free from unauthorized copyrighted components.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  3. JURY EVALUATION &amp; DISPUTE RESOLUTION
                </h4>
                <p>
                  Evaluations and score determinations conducted by the official academic and industry jury panels are final and binding. In case of any technical discrepancy, the decision of the AIEC Faculty Convenor shall prevail.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  4. PRIZE DISBURSEMENT PROTOCOL
                </h4>
                <p>
                  Cash awards will be processed via direct bank wire transfers to designated team leaders within 14 institutional working days following the conclusion of the summit, subject to tax and identity verification.
                </p>
              </div>
            </>
          )}

          <div
            style={{
              borderTop: '2px dashed var(--ink)',
              paddingTop: '14px',
              marginTop: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.74rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--ink-muted)',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <span>CONTACT: aiec@iitmipu.ac.in</span>
            <span>INSTITUTE OF INFORMATION TECHNOLOGY &amp; MANAGEMENT</span>
          </div>
        </div>
      </div>
    </div>
  );
}