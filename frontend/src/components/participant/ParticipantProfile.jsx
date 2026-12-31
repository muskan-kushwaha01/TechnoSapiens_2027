import React, { useState, useEffect } from 'react';
import { participantService } from '../../services/participantService.js';
import { EVENTS_DATA } from '../../data/eventData.js';
import CustomSelect from './CustomSelect.jsx';
import './ParticipantPortal.css';

export default function ParticipantProfile({
  onReturnHome,
  onLogout,
  onExploreEvents
}) {
  const [activeSection, setActiveSection] = useState('profile'); // 'profile' | 'events' | 'team' | 'payments'
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [isAdditionalRegisterOpen, setIsAdditionalRegisterOpen] = useState(false);
  const [selectedMoreEventId, setSelectedMoreEventId] = useState('algo-storm');
  const [additionalTeamName, setAdditionalTeamName] = useState('');
  const [additionalMembers, setAdditionalMembers] = useState(['']);
  const [additionalSubmitting, setAdditionalSubmitting] = useState(false);
  const [additionalSuccessMsg, setAdditionalSuccessMsg] = useState('');

  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await participantService.getStudentProfile();
      if (res.success && res.data) {
        setProfile(res.data);
      }
    } catch (err) {
      console.error('Failed to load student profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const eventReqs = participantService.getEventRequirements(selectedMoreEventId);
  const moreEvent = eventReqs?.event || EVENTS_DATA[0];

  const handleRegisterAdditionalSubmit = async (e) => {
    e.preventDefault();
    setAdditionalSubmitting(true);
    setAdditionalSuccessMsg('');

    try {
      const isTeam = !eventReqs?.isStrictlyIndividual && additionalMembers.length > 1;
      const payload = {
        eventId: moreEvent.id,
        isTeam,
        teamName: isTeam ? additionalTeamName : 'Individual Competitor',
        members: isTeam ? additionalMembers.filter(Boolean) : [profile?.fullName || 'Student Participant']
      };

      const res = await participantService.registerAdditionalEvent(payload);
      if (res.success) {
        setAdditionalSuccessMsg(`Successfully registered for ${moreEvent.name}!`);
        setIsAdditionalRegisterOpen(false);
        await loadProfile();
        setTimeout(() => setAdditionalSuccessMsg(''), 5000);
      }
    } catch (err) {
      console.error('Additional registration error:', err);
    } finally {
      setAdditionalSubmitting(false);
    }
  };

  const navItems = [
    {
      id: 'profile',
      label: 'MY PROFILE',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      )
    },
    {
      id: 'events',
      label: 'MY EVENTS',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      )
    },
    {
      id: 'team',
      label: 'MY TEAM',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      )
    },
    {
      id: 'payments',
      label: 'MY PAYMENTS',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
          <line x1="1" y1="10" x2="23" y2="10"></line>
        </svg>
      )
    }
  ];

  return (
    <div className="ts-fullpage-profile-root">
      {/* FULL-PAGE TOP NAVIGATION BAR */}
      <header className="ts-fullpage-header">
        <div className="ts-fullpage-header-container">
          <div className="ts-brand">
            <span className="ts-logo-box" aria-hidden="true"><img src="/techno%20logo2.jpeg" alt="" className="ts-logo-img" /></span>
            <span className="ts-brand-text">
              TECHNOSAPIENS
              <em className="ts-brand-year">2027</em>
            </span>
          </div>

          <div className="ts-fullpage-header-actions">
            <button
              type="button"
              className="ts-btn-manga-secondary ts-header-btn"
              onClick={onReturnHome}
            >
              ← BACK TO HOME
            </button>
            <button
              type="button"
              className="ts-btn-manga-primary ts-header-btn"
              onClick={onLogout}
            >
              LOGOUT
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER: SIDEBAR + CONTENT (REFERENCE SCREENSHOT 2) */}
      <div className="ts-dashboard-wrapper">
        {/* VERTICAL LEFT SIDEBAR */}
        <aside className="ts-dashboard-sidebar" aria-label="Student Dashboard Navigation">
          <div className="ts-dashboard-user-summary">
            <div className="ts-user-avatar-badge">
              {profile?.fullName ? profile.fullName.charAt(0).toUpperCase() : 'S'}
            </div>
            <div className="ts-user-info-text">
              <strong className="ts-user-name">{profile?.fullName || 'Student Participant'}</strong>
              <span className="ts-user-sub">{[profile?.course?.toUpperCase(), profile?.classAndSection].filter(Boolean).join(' · ') || 'AIEC Candidate'}</span>
            </div>
          </div>

          <nav className="ts-dashboard-nav-list" role="tablist">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeSection === item.id}
                className={`ts-dashboard-nav-item ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span className="ts-nav-item-icon">{item.icon}</span>
                <span className="ts-nav-item-label">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="ts-dashboard-sidebar-footer">
            <div className="ts-sidebar-tag">AIEC // TECH FEST 2027</div>
            <div className="ts-sidebar-serial">SYS-ID: {profile?.registeredEvents?.[0]?.registrationId || 'TS-2027-OK'}</div>
          </div>
        </aside>

        {/* RIGHT DASHBOARD CONTENT AREA */}
        <main className="ts-dashboard-content-area" role="tabpanel">
          {additionalSuccessMsg && (
            <div className="ts-login-alert is-info" style={{ marginBottom: '20px' }}>
              {additionalSuccessMsg}
            </div>
          )}

          {loading ? (
            <div className="ts-dashboard-panel-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>LOADING STUDENT DASHBOARD...</p>
            </div>
          ) : !profile ? (
            <div className="ts-dashboard-panel-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <p style={{ fontFamily: 'var(--font-mono)' }}>No student profile record found. Please sign in.</p>
            </div>
          ) : (
            <>
              {/* SECTION 1: MY PROFILE (REFERENCE SCREENSHOT 2) */}
              {activeSection === 'profile' && (
                <div className="ts-dashboard-panel-card">
                  <div className="ts-panel-card-header">
                    <div>
                      <span className="ts-participant-badge-red">OFFICIAL CREDENTIALS</span>
                      <h1 className="ts-panel-title">MY PROFILE</h1>
                    </div>
                    <span className="ts-participant-badge-cream">5-FIELD VERIFIED</span>
                  </div>

                  {/* STRICTLY THE 5 REQUIRED INFORMATION FIELDS */}
                  <div className="ts-profile-fields-grid">
                    {/* 1. Full Name */}
                    <div className="ts-profile-field-item">
                      <span className="ts-profile-field-label">1. FULL NAME</span>
                      <strong className="ts-profile-field-value">{profile.fullName}</strong>
                    </div>

                    {/* 2. Email Address */}
                    <div className="ts-profile-field-item">
                      <span className="ts-profile-field-label">2. EMAIL ADDRESS</span>
                      <strong className="ts-profile-field-value">{profile.email}</strong>
                    </div>

                    {/* 3. Course and Section */}
                    <div className="ts-profile-field-item">
                      <span className="ts-profile-field-label">3. COURSE &amp; SECTION</span>
                      <strong className="ts-profile-field-value">{[profile.course, profile.classAndSection].filter(Boolean).join(' · ') || '—'}</strong>
                    </div>

                    {/* 4. Payment Status */}
                    <div className="ts-profile-field-item">
                      <span className="ts-profile-field-label">4. PAYMENT STATUS</span>
                      <span className="ts-profile-status-badge is-verified">
                        ✓ {profile.paymentStatus || 'Successfully Paid'}
                      </span>
                    </div>

                    {/* 5. Payment Method */}
                    <div className="ts-profile-field-item">
                      <span className="ts-profile-field-label">5. PAYMENT METHOD</span>
                      <strong className="ts-profile-field-value">
                        {profile.paymentMethod || 'Google Pay UPI'}
                      </strong>
                    </div>
                  </div>

                  {/* EXTRA ACTION: REGISTER FOR MORE EVENTS */}
                  <div className="ts-profile-footer-actions">
                    <button
                      type="button"
                      className="ts-btn-manga-primary"
                      onClick={() => setIsAdditionalRegisterOpen(true)}
                    >
                      + REGISTER FOR MORE EVENTS →
                    </button>
                    {onExploreEvents && (
                      <button
                        type="button"
                        className="ts-btn-manga-secondary"
                        onClick={onExploreEvents}
                      >
                        EXPLORE EVENTS →
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* SECTION 2: MY EVENTS (REFERENCE SCREENSHOT 2) */}
              {activeSection === 'events' && (
                <div className="ts-dashboard-panel-card">
                  <div className="ts-panel-card-header">
                    <div>
                      <span className="ts-participant-badge-red">REGISTERED COMPETITIONS</span>
                      <h1 className="ts-panel-title">MY EVENTS</h1>
                    </div>
                    <span className="ts-participant-badge-cream">
                      {profile.registeredEvents?.length ?? 0} ENROLLED
                    </span>
                  </div>

                  <p className="ts-panel-description">
                    All events you have registered for or participated in.
                  </p>

                  {(profile.registeredEvents || []).length === 0 ? (
                    <div className="ts-team-empty-state" style={{ marginBottom: '14px' }}>
                      <h3 className="ts-team-empty-title">No Competitions Enrolled Yet</h3>
                      <p className="ts-team-empty-desc">
                        Browse the festival arenas or add an event below to get your digital pass.
                      </p>
                    </div>
                  ) : (
                  <div className="ts-events-cards-grid">
                    {(profile.registeredEvents || []).map((ev, i) => (
                      <div key={i} className="ts-event-summary-card">
                        <div className="ts-event-card-top">
                          <span className="ts-participant-badge-red">{ev.eventCode || 'EVENT'}</span>
                          <span className="ts-event-reg-id">REG ID: {ev.registrationId}</span>
                        </div>
                        <h3 className="ts-event-card-name">{ev.eventName}</h3>
                        <div className="ts-event-card-details">
                          <div className="ts-event-detail-item">
                            <span className="ts-detail-label">DATE & SCHEDULE:</span>
                            <span className="ts-detail-val">{ev.date || 'FEB 8-9, 2027'}</span>
                          </div>
                          <div className="ts-event-detail-item">
                            <span className="ts-detail-label">PARTICIPATION:</span>
                            <span className="ts-detail-val">{ev.isTeam ? 'Team Entry' : 'Individual Entry'}</span>
                          </div>
                          <div className="ts-event-detail-item">
                            <span className="ts-detail-label">STATUS:</span>
                            <span className="ts-status-verified" style={{ fontWeight: 700 }}>
                              Confirmed Registration
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  )}

                  {/* MANDATORY EXPLORE EVENTS BUTTON */}
                  <div className="ts-events-actions-bottom">
                    <button
                      type="button"
                      className="ts-btn-manga-primary ts-btn-explore-events"
                      onClick={() => {
                        if (onExploreEvents) {
                          onExploreEvents();
                        } else if (onReturnHome) {
                          onReturnHome();
                        }
                      }}
                    >
                      EXPLORE EVENTS →
                    </button>
                    <button
                      type="button"
                      className="ts-btn-manga-secondary"
                      onClick={() => setIsAdditionalRegisterOpen(true)}
                    >
                      + ADD ANOTHER EVENT
                    </button>
                  </div>
                </div>
              )}

              {/* SECTION 3: MY TEAM (REFERENCE SCREENSHOT 2) */}
              {activeSection === 'team' && (
                <div className="ts-dashboard-panel-card">
                  <div className="ts-panel-card-header">
                    <div>
                      <span className="ts-participant-badge-red">COLLABORATION ROSTER</span>
                      <h1 className="ts-panel-title">MY TEAM</h1>
                    </div>
                    <span className="ts-participant-badge-cream">
                      {profile.teamDetails ? 'ACTIVE SQUAD' : 'INDIVIDUAL'}
                    </span>
                  </div>

                  {profile.teamDetails ? (
                    <div className="ts-team-info-container">
                      <div className="ts-team-overview-row">
                        <div className="ts-team-metric">
                          <span className="ts-detail-label">TEAM NAME</span>
                          <strong className="ts-detail-val is-large">{profile.teamDetails.teamName}</strong>
                        </div>
                        <div className="ts-team-metric">
                          <span className="ts-detail-label">EVENT</span>
                          <span className="ts-detail-val">{profile.teamDetails.eventName}</span>
                        </div>
                        <div className="ts-team-metric">
                          <span className="ts-detail-label">TEAM SIZE</span>
                          <span className="ts-detail-val">{profile.teamDetails.size} Members</span>
                        </div>
                      </div>

                      <h3 className="ts-team-roster-title">REGISTERED TEAM MEMBERS</h3>
                      <div className="ts-team-members-list">
                        {(profile.teamDetails.members || []).map((member, idx) => (
                          <div key={idx} className="ts-team-member-item">
                            <span className="ts-member-index">0{idx + 1}</span>
                            <div className="ts-member-info">
                              <span className="ts-member-name">{member.name}</span>
                              <span className="ts-member-contact">{member.email || member.phone || 'Verified'}</span>
                            </div>
                            <span className={`ts-member-role-tag ${member.role === 'Leader' ? 'is-leader' : ''}`}>
                              {member.role || 'Member'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* CLEAN EMPTY STATE FOR INDIVIDUAL PARTICIPATION */
                    <div className="ts-team-empty-state">
                      <div className="ts-team-empty-icon" aria-hidden="true">👤</div>
                      <h3 className="ts-team-empty-title">Individual Participation — No Team Required</h3>
                      <p className="ts-team-empty-desc">
                        You are currently registered as an individual competitor. If you register for a team event such as Cyber Forge, Neural Botics, or Algo Storm, your team roster and teammates will be displayed here.
                      </p>
                      <button
                        type="button"
                        className="ts-btn-manga-primary"
                        onClick={() => setIsAdditionalRegisterOpen(true)}
                        style={{ marginTop: '16px' }}
                      >
                        JOIN OR REGISTER A TEAM →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 4: MY PAYMENTS (REFERENCE SCREENSHOT 2) */}
              {activeSection === 'payments' && (
                <div className="ts-dashboard-panel-card">
                  <div className="ts-panel-card-header">
                    <div>
                      <span className="ts-participant-badge-red">FINANCIAL LEDGER</span>
                      <h1 className="ts-panel-title">MY PAYMENTS</h1>
                    </div>
                    <span className="ts-participant-badge-cream">
                      {profile.payments?.length ?? 0} TRANSACTION(S)
                    </span>
                  </div>

                  <p className="ts-panel-description">
                    Official receipt records and verified payment transactions for TechnoSapiens 2027.
                  </p>

                  {/* NO BACKEND INTEGRATION PENDING WARNING BOX */}
                  {profile.payments && profile.payments.length > 0 ? (
                    <div className="ts-payments-table-container">
                      <table className="ts-payments-table">
                        <thead>
                          <tr>
                            <th>TXN ID</th>
                            <th>EVENT</th>
                            <th>AMOUNT</th>
                            <th>DATE</th>
                            <th>STATUS</th>
                            <th>METHOD</th>
                          </tr>
                        </thead>
                        <tbody>
                          {profile.payments.map((p, idx) => (
                            <tr key={idx}>
                              <td className="ts-table-mono">{p.transactionId || 'TXN-984210'}</td>
                              <td><strong>{p.eventName}</strong></td>
                              <td className="ts-table-amount">₹{p.amount}</td>
                              <td className="ts-table-mono">{p.date}</td>
                              <td>
                                <span className="ts-payment-status-badge is-verified">
                                  {p.status || 'Verified'}
                                </span>
                              </td>
                              <td>{p.method || 'Google Pay UPI'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="ts-team-empty-state">
                      <div className="ts-team-empty-icon" aria-hidden="true">💳</div>
                      <h3 className="ts-team-empty-title">No Payment Records Found</h3>
                      <p className="ts-team-empty-desc">
                        Your payment transactions will appear here once verified by the AIEC organizing committee.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* MODAL: REGISTER FOR MORE EVENTS */}
      {isAdditionalRegisterOpen && (
        <div className="ts-participant-backdrop" onClick={() => setIsAdditionalRegisterOpen(false)}>
          <div className="ts-participant-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="ts-participant-header">
              <div className="ts-participant-header-left">
                <span className="ts-participant-badge-red">ADDITIONAL REGISTRATION</span>
                <span className="ts-participant-title">REGISTER FOR MORE EVENTS</span>
              </div>
              <button
                type="button"
                className="ts-participant-close-btn"
                onClick={() => setIsAdditionalRegisterOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRegisterAdditionalSubmit}>
              <div className="ts-registration-group" style={{ marginBottom: '14px' }}>
                <label className="ts-registration-label">SELECT ADDITIONAL EVENT</label>
                <CustomSelect
                  id="profile-more-event"
                  ariaLabel="Select Additional Event"
                  placeholder="Select Event"
                  className="ts-registration-select"
                  value={selectedMoreEventId}
                  onChange={(val) => setSelectedMoreEventId(val)}
                  options={EVENTS_DATA.map((ev) => ({
                    value: ev.id,
                    label: `${ev.name.replaceAll('_', ' ')} (${ev.teamSize})`,
                  }))}
                />
              </div>

              {!eventReqs?.isStrictlyIndividual && (
                <div className="ts-team-section-box" style={{ marginBottom: '14px' }}>
                  <div className="ts-registration-group" style={{ marginBottom: '10px' }}>
                    <label className="ts-registration-label">TEAM NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. ALPHA_VANGUARD"
                      className="ts-registration-input"
                      value={additionalTeamName}
                      onChange={(e) => setAdditionalTeamName(e.target.value)}
                    />
                  </div>

                  <label className="ts-registration-label">TEAM MEMBERS</label>
                  {additionalMembers.map((m, idx) => (
                    <div key={idx} className="ts-team-member-row">
                      <span className="ts-team-member-number">#{idx + 1}</span>
                      <input
                        type="text"
                        placeholder={idx === 0 ? `Member 1: ${profile?.fullName}` : `Member ${idx + 1} Name`}
                        className="ts-registration-input"
                        value={m}
                        onChange={(e) => {
                          const updated = [...additionalMembers];
                          updated[idx] = e.target.value;
                          setAdditionalMembers(updated);
                        }}
                      />
                    </div>
                  ))}
                  {additionalMembers.length < (eventReqs?.maxMembers || 3) && (
                    <button
                      type="button"
                      className="ts-team-btn-add"
                      onClick={() => setAdditionalMembers([...additionalMembers, ''])}
                    >
                      + ADD MEMBER
                    </button>
                  )}
                </div>
              )}

              <div className="ts-form-actions">
                <button
                  type="button"
                  className="ts-btn-manga-secondary"
                  onClick={() => setIsAdditionalRegisterOpen(false)}
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="ts-btn-manga-primary"
                  disabled={additionalSubmitting}
                >
                  {additionalSubmitting ? 'PROCESSING...' : 'CONFIRM ADDITIONAL EVENT →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
