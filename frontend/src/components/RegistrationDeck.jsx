import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { EVENTS_DATA, EVENT_META } from '../data/eventData';

export default function RegistrationDeck({ preselectedEvent, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    institution: '',
    studentId: '',
    selectedEventId: preselectedEvent ? preselectedEvent.id : 'all-access',
    agreedToRules: false
  });

  const [generatedPass, setGeneratedPass] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.institution || !formData.agreedToRules) {
      alert("Please fill all required fields and accept the participation protocol.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const serialNum = 'TS-' + Math.random().toString(16).substring(2, 8).toUpperCase() + '-2027';
      const eventObj = EVENTS_DATA.find((ev) => ev.id === formData.selectedEventId);

      const passData = {
        serial: serialNum,
        name: formData.fullName.toUpperCase(),
        email: formData.email,
        institution: formData.institution.toUpperCase(),
        studentId: formData.studentId ? formData.studentId.toUpperCase() : 'VERIFIED_IITM_NET',
        eventName: eventObj ? eventObj.name : 'ALL-ACCESS SUMMIT PASS',
        eventCategory: eventObj ? eventObj.category : 'FULL_CONFERENCE',
        venue: eventObj ? eventObj.location : 'IITM Main Campus, Janakpuri',
        date: eventObj ? eventObj.date : EVENT_META.dates,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' IST'
      };

      setGeneratedPass(passData);
      setIsSubmitting(false);

      try {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D94B45', '#315E91', '#DDBB53', '#478B83', '#171717', '#FFF8EB']
        });
      } catch {
        // ignore
      }
    }, 400);
  };

  const handlePrintPass = () => {
    window.print();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(23,23,23,0.65)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 2500,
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
          maxWidth: '840px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: 'var(--paper-light)',
          border: '3.5px solid var(--ink)',
          boxShadow: 'var(--ink-shadow-xl)',
          padding: '26px 28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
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
              {generatedPass ? "OFFICIAL PASS // 参加証" : "REGISTRATION // 参加登録"}
            </span>
            <span style={{ fontFamily: 'var(--font-gothic)', fontSize: '1rem', color: 'var(--ink)', fontWeight: 900 }}>
              {generatedPass ? "AUTHENTIC MANGA ADMISSION PASS" : "PARTICIPANT CREDENTIAL REGISTRATION"}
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

        {!generatedPass ? (
          <form onSubmit={handleSubmit}>
            <div
              style={{
                backgroundColor: 'var(--paper)',
                border: '2px solid var(--ink)',
                borderRadius: '3px',
                padding: '14px 18px',
                marginBottom: '20px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  color: 'var(--ink-soft)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <span>HOST: AIEC @ IITM NEW DELHI</span>
                <span style={{ color: 'var(--vermilion)', fontWeight: 900 }}>
                  REGISTRATION FEE: INR 0 (100% FREE ACCESS)
                </span>
              </div>
              <p style={{ color: 'var(--ink-2)', fontSize: '0.86rem', marginTop: '6px' }}>
                Fill in your candidate details below to lock in your credentials and print your official full-color TechnoSapiens event pass.
              </p>
            </div>

            <div className="registration-form-grid">
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  CANDIDATE FULL NAME *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="e.g. ARYAN SHARMA"
                  value={formData.fullName}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. aryan@university.edu.in"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  CONTACT TELEPHONE / WHATSAPP *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  COLLEGE / INSTITUTION NAME *
                </label>
                <input
                  type="text"
                  name="institution"
                  required
                  placeholder="e.g. IITM JANAKPURI / GGSIPU"
                  value={formData.institution}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  STUDENT ROLL NO. / ENROLLMENT ID
                </label>
                <input
                  type="text"
                  name="studentId"
                  placeholder="e.g. 04513702023"
                  value={formData.studentId}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink)', fontWeight: 700, marginBottom: '6px' }}>
                  TARGET ARENA SELECTION *
                </label>
                <select
                  name="selectedEventId"
                  value={formData.selectedEventId}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    background: 'var(--paper-light)',
                    border: '2px solid var(--ink)',
                    color: 'var(--ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    padding: '10px 12px',
                    outline: 'none',
                    borderRadius: '2px',
                    boxShadow: 'var(--ink-shadow-xs)'
                  }}
                >
                  <option value="all-access">ALL-ACCESS GENERAL SUMMIT PASS</option>
                  {EVENTS_DATA.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.code} // {ev.name} ({ev.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Protocol Agreement */}
            <div
              style={{
                marginBottom: '22px',
                background: 'var(--paper)',
                padding: '14px 18px',
                border: '2px solid var(--ink)',
                borderRadius: '3px'
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--ink)'
                }}
              >
                <input
                  type="checkbox"
                  name="agreedToRules"
                  checked={formData.agreedToRules}
                  onChange={handleChange}
                  required
                  style={{
                    accentColor: 'var(--vermilion)',
                    width: '18px',
                    height: '18px',
                    flexShrink: 0
                  }}
                />
                <span>
                  I confirm physical compliance with AIEC event guidelines, code of conduct, and campus safety protocol.
                </span>
              </label>
            </div>

            {/* Submit Action */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-manga btn-manga-primary"
                style={{ padding: '14px 32px', fontSize: '0.94rem' }}
              >
                <span>{isSubmitting ? "GENERATING PASS..." : "SUBMIT REGISTRATION & ISSUE PASS →"}</span>
              </button>
            </div>
          </form>
        ) : (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <span className="manga-badge manga-badge-vermilion" style={{ fontSize: '0.85rem', padding: '4px 14px' }}>
                STATUS: CONFIRMED // OFFICIAL ADMISSION PASS ISSUED 承認
              </span>
            </div>

            {/* The Printed Manga Admission Pass */}
            <div
              className="manga-panel"
              style={{
                maxWidth: '600px',
                margin: '0 auto 24px auto',
                padding: '24px 26px',
                background: 'var(--paper-light)',
                border: '3.5px solid var(--ink)',
                boxShadow: 'var(--ink-shadow-lg)',
                position: 'relative',
                borderTop: '8px solid var(--vermilion)'
              }}
            >
              {/* Pass Top Ribbon */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '2.5px dashed var(--ink)',
                  paddingBottom: '14px',
                  marginBottom: '16px',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.45rem',
                      fontWeight: 900,
                      color: 'var(--ink)',
                      letterSpacing: '0.04em'
                    }}
                  >
                    TECHNOSAPIENS 2027
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-soft)', fontWeight: 700 }}>
                    AIEC @ IITM NEW DELHI // 公式入場章
                  </div>
                </div>

                <div
                  className="lcd-digit"
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--vermilion)',
                    fontWeight: 900
                  }}
                >
                  {generatedPass.serial}
                </div>
              </div>

              {/* Pass Middle Body */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '14px',
                  marginBottom: '16px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem'
                }}
                className="pass-body-grid"
              >
                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.68rem', fontWeight: 700 }}>
                    ATTENDEE NAME // 氏名
                  </span>
                  <strong style={{ color: 'var(--ink)', fontSize: '1.02rem', fontFamily: 'var(--font-gothic)' }}>
                    {generatedPass.name}
                  </strong>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.68rem', fontWeight: 700 }}>
                    ALLOCATED ARENA // 所属
                  </span>
                  <strong style={{ color: 'var(--vermilion)', fontSize: '0.94rem' }}>
                    {generatedPass.eventName}
                  </strong>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.68rem', fontWeight: 700 }}>
                    AFFILIATED INSTITUTION // 機関
                  </span>
                  <strong style={{ color: 'var(--ink)' }}>
                    {generatedPass.institution}
                  </strong>
                </div>

                <div>
                  <span style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.68rem', fontWeight: 700 }}>
                    STUDENT ID // 登録番号
                  </span>
                  <strong style={{ color: 'var(--ink)' }}>
                    {generatedPass.studentId}
                  </strong>
                </div>
              </div>

              {/* Pass Venue & Date */}
              <div
                style={{
                  backgroundColor: 'var(--paper)',
                  border: '2px solid var(--ink)',
                  borderRadius: '3px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-mono)',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <span>VENUE: {generatedPass.venue}</span>
                <span style={{ color: 'var(--vermilion)', fontWeight: 900 }}>
                  {generatedPass.date}
                </span>
              </div>

              {/* Barcode & Japanese Inked Seal */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '2px dashed var(--ink)',
                  paddingTop: '12px',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}
              >
                <div className="barcode-strip">
                  <span className="bar bar-2" /><span className="bar bar-1" />
                  <span className="bar bar-3" /><span className="bar bar-2" />
                  <span className="bar bar-4" /><span className="bar bar-1" />
                  <span className="bar bar-3" /><span className="bar bar-2" />
                  <span className="bar bar-1" /><span className="bar bar-4" />
                  <span className="bar bar-2" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      border: '2px solid var(--vermilion)',
                      color: 'var(--vermilion)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-gothic)',
                      fontSize: '0.72rem',
                      fontWeight: 900,
                      borderRadius: '50%',
                      transform: 'rotate(-10deg)'
                    }}
                  >
                    印
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-soft)', fontWeight: 700 }}>
                    AIEC_PRESS // 2027.02
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-manga btn-manga-primary"
                onClick={handlePrintPass}
                style={{ padding: '12px 28px' }}
              >
                <span>PRINT / SAVE EVENT PASS 印刷</span>
              </button>
              <button
                type="button"
                className="btn-manga btn-manga-secondary"
                onClick={() => setGeneratedPass(null)}
                style={{ padding: '12px 22px' }}
              >
                <span>REGISTER ANOTHER PASS</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .registration-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 18px;
        }

        @media (max-width: 680px) {
          .registration-form-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .pass-body-grid {
            grid-template-columns: 1fr !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </div>
  );
}