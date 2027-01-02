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
              {isPrivacy ? "PRIVACY POLICY & DATA PROTECTION" : "TERMS & CONDITIONS OF PARTICIPATION"}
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
              EVENT: TECHNOSAPIENS 2027 ({EVENT_META.dates}) // REF: LEGAL_IITM_TS_2027_V1.1
            </span>
          </div>

          {isPrivacy ? (
            <>
              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  1. INFORMATION WE COLLECT
                </h4>
                <p>
                  When you register for or interact with TechnoSapiens 2027 — the two-day annual tech fest hosted by the Artificial Intelligence Experience Centre (AIEC) at the Institute of Information Technology &amp; Management (IITM), Janakpuri, New Delhi — we may collect basic details including your name, email address, phone number, college or institution name, course/year, team details, selected events, and payment verification references where applicable.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  2. HOW WE USE YOUR INFORMATION
                </h4>
                <p>
                  Collected information is used exclusively to process event registrations, verify participant eligibility, coordinate competition schedules and festival announcements, issue certificates, and communicate regarding awards. Access is restricted to the AIEC organizing team and authorized IITM faculty coordinators.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  3. THIRD-PARTY PLATFORMS &amp; EXTERNAL LINKS
                </h4>
                <p>
                  Our website includes links to external services such as Instagram (@technosapiens.iitm), our WhatsApp community group, and Google Maps. Any information you share on those platforms is governed by their respective privacy policies.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  4. DATA RETENTION &amp; SECURITY
                </h4>
                <p>
                  AIEC and IITM do not sell, rent, or trade participant details to third-party commercial entities. Registration records are safeguarded and retained only as long as needed to run TechnoSapiens 2027, issue certificates, and maintain institutional event archives. For corrections or removal requests, write to {EVENT_META.contactEmail}.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  5. PHOTOGRAPHY &amp; EVENT MEDIA
                </h4>
                <p>
                  By attending TechnoSapiens 2027 on campus (February 8–9, 2027), participants acknowledge that photographs and video recordings may be captured during competitions, sessions, and ceremonies for the festival gallery, AIEC documentation, and official institutional or social media channels.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  1. ABOUT THE EVENT &amp; ELIGIBILITY
                </h4>
                <p>
                  TechnoSapiens 2027 is a two-day annual tech fest organized by the Artificial Intelligence Experience Centre (AIEC) at the Institute of Information Technology &amp; Management (IITM), D-29, Institutional Area, Janakpuri, New Delhi – 110058, on February 8–9, 2027. Participation is open to eligible students as specified for each event; a valid college/university ID card may be required during on-campus check-in.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  2. REGISTRATIONS, FEES &amp; SCHEDULING
                </h4>
                <p>
                  Registrations will open as announced on this website and official AIEC communication channels. Registration fees vary across events and will be published along with registration details. Participants may register for multiple events subject to individual event rules and non-overlapping schedules. AIEC reserves the right to revise event formats, timings, or guidelines when necessary.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  3. CODE OF CONDUCT &amp; CAMPUS DISCIPLINE
                </h4>
                <p>
                  All participants and visitors must maintain respectful behavior and discipline on IITM campus. Harassment, cheating, unfair play, disruption of competitions or gaming matches, damage to institute property or lab equipment, and failure to follow safety instructions may lead to immediate disqualification and removal from the venue.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  4. ORIGINAL WORK &amp; INTELLECTUAL PROPERTY
                </h4>
                <p>
                  Participants retain ownership of the original code, designs, projects, and creative submissions created for TechnoSapiens 2027. Submissions must be original and free from plagiarism or unauthorized copyrighted material. By presenting or submitting an entry, participants permit AIEC and IITM to feature non-confidential project highlights in event documentation and recaps.
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--ink)', fontFamily: 'var(--font-gothic)', fontSize: '0.96rem', fontWeight: 900, marginBottom: '4px' }}>
                  5. JUDGING, PRIZES &amp; DISPUTE RESOLUTION
                </h4>
                <p>
                  Evaluations and results declared by the official judges, coordinators, and faculty mentors across coding, emerging tech, creative challenges, and gaming events are final and binding. Prize pool details and award distributions will be announced officially and fulfilled after verification of participant identity and eligibility. In case of any discrepancy, the decision of the AIEC Faculty Coordinator shall prevail.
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
            <span>CONTACT: {EVENT_META.contactEmail}</span>
            <span>AIEC · IITM JANAKPURI, NEW DELHI</span>
          </div>
        </div>
      </div>
    </div>
  );
}