import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { EVENTS_DATA } from '../../data/eventData.js';
import { participantService } from '../../services/participantService.js';
import CustomSelect from './CustomSelect.jsx';
import './ParticipantPortal.css';

export default function ParticipantRegistration({
  preselectedEvent = null,
  cartEvents = null,
  onClearCart,
  onClose,
  onSuccessRegistration,
  onOpenProfile
}) {
  const [currentStep, setCurrentStep] = useState(1); // 1: Form & Event Selection, 2: Team (if team event), 3: Review, 4: Success
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submittedCandidate, setSubmittedCandidate] = useState(null);
  const [submittedRegistrations, setSubmittedRegistrations] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    institution: 'Institute of Information Technology & Management (IITM)',
    course: '',
    classAndSection: ''
  });

  // Single event dropdown selection
  const [selectedEventId, setSelectedEventId] = useState(
    preselectedEvent ? preselectedEvent.id : 'cyber-forge'
  );

  const [teamData, setTeamData] = useState({
    teamName: '',
    leaderName: '',
    members: ['']
  });

  const [agreedToProtocol, setAgreedToProtocol] = useState(false);

  useEffect(() => {
    if (preselectedEvent && preselectedEvent.id) {
      setSelectedEventId(preselectedEvent.id);
    }
  }, [preselectedEvent]);

  // Keep candidate name synced as member 1
  useEffect(() => {
    if (formData.fullName && (!teamData.members[0] || teamData.members[0] === '')) {
      setTeamData((prev) => {
        const nextMembers = [...prev.members];
        nextMembers[0] = formData.fullName;
        return {
          ...prev,
          members: nextMembers,
          leaderName: prev.leaderName || formData.fullName
        };
      });
    }
  }, [formData.fullName]);

  const singleEventReqs = participantService.getEventRequirements(selectedEventId);
  const activeEvent = singleEventReqs?.event || EVENTS_DATA[0];
  const isCartMode = Array.isArray(cartEvents) && cartEvents.length > 0;
  const eventsToRegister = isCartMode ? cartEvents : [activeEvent];
  const cartReqsList = eventsToRegister
    .map((ev) => participantService.getEventRequirements(ev.id))
    .filter(Boolean);
  const isStrictlyIndividual = cartReqsList.every((r) => r.isStrictlyIndividual);
  const isTeamRequired = cartReqsList.some((r) => r.isTeamRequired);
  const minMembers = isTeamRequired
    ? Math.max(...cartReqsList.filter((r) => r.isTeamRequired).map((r) => r.minMembers))
    : 1;
  const maxMembers = Math.max(1, ...cartReqsList.map((r) => r.maxMembers));
  const eventReqs = {
    event: activeEvent,
    isStrictlyIndividual,
    isTeamRequired,
    minMembers,
    maxMembers,
  };
  const teamEligibleEvents = eventsToRegister.filter(
    (ev) => !participantService.getEventRequirements(ev.id)?.isStrictlyIndividual
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleMemberChange = (index, value) => {
    const updated = [...teamData.members];
    const oldValue = updated[index];
    updated[index] = value;

    let updatedLeader = teamData.leaderName;
    if (oldValue === teamData.leaderName) {
      updatedLeader = value;
    }

    setTeamData((prev) => ({
      ...prev,
      members: updated,
      leaderName: updatedLeader
    }));
    if (errors.members) setErrors((prev) => ({ ...prev, members: null }));
  };

  const handleAddMember = () => {
    if (teamData.members.length >= (eventReqs?.maxMembers || 4)) return;
    setTeamData((prev) => ({
      ...prev,
      members: [...prev.members, '']
    }));
  };

  const handleRemoveMember = (index) => {
    if (teamData.members.length <= (eventReqs?.minMembers || 1)) return;
    const removed = teamData.members[index];
    const updated = teamData.members.filter((_, i) => i !== index);

    let updatedLeader = teamData.leaderName;
    if (removed === teamData.leaderName) {
      updatedLeader = updated[0] || formData.fullName;
    }

    setTeamData((prev) => ({
      ...prev,
      members: updated,
      leaderName: updatedLeader
    }));
  };

  const validateStep1 = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format.';
    }
    if (!formData.institution.trim()) errs.institution = 'College / Institution is required.';
    if (!formData.course || !formData.course.trim()) errs.course = 'Please select a Course.';
    if (!formData.classAndSection || !formData.classAndSection.trim()) {
      errs.classAndSection = 'Please select a Section.';
    }
    if (!isCartMode && !selectedEventId) {
      errs.event = 'Please select an event.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = {};
    if (eventReqs && !eventReqs.isStrictlyIndividual) {
      const validMembers = teamData.members.filter((m) => m && m.trim().length > 0);
      if (eventReqs.isTeamRequired && validMembers.length < eventReqs.minMembers) {
        errs.team = `Selected team event requires at least ${eventReqs.minMembers} members.`;
      } else if (validMembers.length > eventReqs.maxMembers) {
        errs.team = `Team size cannot exceed ${eventReqs.maxMembers} members.`;
      }

      if (validMembers.length > 1 && !teamData.teamName.trim()) {
        errs.teamName = 'Team name is required for team participation.';
      }

      if (validMembers.length > 1 && !teamData.leaderName.trim()) {
        errs.leader = 'Please select a designated team leader.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextToStep2 = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      if (eventReqs?.isStrictlyIndividual) {
        setCurrentStep(3);
      } else {
        setCurrentStep(2);
      }
    }
  };

  const handleNextToStep3 = (e) => {
    e.preventDefault();
    if (validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleFinalSubmit = async () => {
    if (!agreedToProtocol) {
      setErrors({ protocol: 'Please accept the participation rules to continue.' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const validMembers = teamData.members.filter((m) => m && m.trim().length > 0);
    const createdRecords = [];

    try {
      for (const targetEv of eventsToRegister) {
        const evReq = participantService.getEventRequirements(targetEv.id);
        const evIsTeam = !evReq?.isStrictlyIndividual && validMembers.length > 1;
        const payload = {
          eventId: targetEv.id,
          eventName: targetEv.name,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          institution: formData.institution.trim(),
          course: formData.course.trim(),
          classAndSection: formData.classAndSection.trim(),
          isTeam: evIsTeam,
          teamName: evIsTeam ? teamData.teamName.trim() : 'Individual Competitor',
          teamLeader: evIsTeam ? teamData.leaderName.trim() : formData.fullName.trim(),
          members: evIsTeam ? validMembers : [formData.fullName.trim()]
        };
        const response = await participantService.submitRegistration(payload);
        if (!response.success) {
          setErrors({ submit: response.message || 'Submission failed.' });
          return;
        }
        createdRecords.push(response.data);
      }

      setSubmittedRegistrations(createdRecords);
      setSubmittedCandidate(createdRecords[0] || null);
      setCurrentStep(4);
      if (isCartMode && onClearCart) onClearCart();
      if (onSuccessRegistration && createdRecords[0]) onSuccessRegistration(createdRecords[0]);

      try {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D7192D', '#111111', '#FCF3EA', '#203A56']
        });
      } catch {
        // ignore
      }
    } catch (err) {
      setErrors({ submit: err.message || 'Submission error.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ts-participant-backdrop" onClick={onClose}>
      <div className="ts-participant-modal ts-registration-chassis" onClick={(e) => e.stopPropagation()}>
        {/* PRESERVED EXACT HEADINGS WITH SMALL TOP-RIGHT X BUTTON (NO ESC INSTRUCTION) */}
        <div className="ts-participant-header">
          <div className="ts-participant-header-left">
            <span className="ts-participant-title">PARTICIPANT REGISTRATION PORTAL</span>
          </div>
          <button
            type="button"
            className="ts-auth-close-btn"
            onClick={onClose}
            aria-label="Close registration portal"
          >
            ✕
          </button>
        </div>

        {/* STEP 1: CANDIDATE INFO & SINGLE EVENT DROPDOWN */}
        {currentStep === 1 && (
          <form onSubmit={handleNextToStep2} className="ts-reg-step-form">
            <div className="ts-registration-form-grid">
              <div className="ts-registration-group">
                <label className="ts-registration-label" htmlFor="reg-fullName">
                  FULL NAME <span className="ts-registration-label-req">*</span>
                </label>
                <input
                  id="reg-fullName"
                  type="text"
                  name="fullName"
                  placeholder="e.g. Priya Sharma"
                  className={`ts-registration-input${errors.fullName ? ' is-error' : ''}`}
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
                {errors.fullName && <span className="ts-registration-error-msg">{errors.fullName}</span>}
              </div>

              <div className="ts-registration-group">
                <label className="ts-registration-label" htmlFor="reg-email">
                  EMAIL ADDRESS <span className="ts-registration-label-req">*</span>
                </label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  placeholder="e.g. student@example.com"
                  className={`ts-registration-input${errors.email ? ' is-error' : ''}`}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                {errors.email && <span className="ts-registration-error-msg">{errors.email}</span>}
              </div>

              <div className="ts-registration-group">
                <label className="ts-registration-label" htmlFor="reg-inst">
                  COLLEGE / INSTITUTION <span className="ts-registration-label-req">*</span>
                </label>
                <input
                  id="reg-inst"
                  type="text"
                  name="institution"
                  placeholder="e.g. IITM, Janakpuri"
                  className={`ts-registration-input${errors.institution ? ' is-error' : ''}`}
                  value={formData.institution}
                  onChange={handleInputChange}
                  required
                />
                {errors.institution && <span className="ts-registration-error-msg">{errors.institution}</span>}
              </div>

              <div className="ts-registration-group">
                <label className="ts-registration-label" htmlFor="reg-course">
                  COURSE <span className="ts-registration-label-req">*</span>
                </label>
                <CustomSelect
                  id="reg-course"
                  ariaLabel="Course"
                  placeholder="Select Course"
                  className="ts-registration-select"
                  hasError={Boolean(errors.course)}
                  value={formData.course}
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, course: val }));
                    if (errors.course) setErrors((prev) => ({ ...prev, course: null }));
                  }}
                  options={[
                    { value: 'BCA', label: 'BCA' },
                    { value: 'MCA', label: 'MCA' },
                    { value: 'BBA', label: 'BBA' },
                    { value: 'BJMC', label: 'BJMC' },
                    { value: 'MBA', label: 'MBA' },
                    { value: 'BCom', label: 'BCOM' },
                  ]}
                />
                {errors.course && <span className="ts-registration-error-msg">{errors.course}</span>}
              </div>

              {/* Select the participant's section; course is collected separately above. */}
              <div className="ts-registration-group ts-registration-fullwidth">
                <label className="ts-registration-label" htmlFor="reg-classAndSection">
                  SECTION <span className="ts-registration-label-req">*</span>
                </label>
                <CustomSelect
                  id="reg-classAndSection"
                  ariaLabel="Section"
                  placeholder="Select Section"
                  className="ts-registration-select"
                  hasError={Boolean(errors.classAndSection)}
                  value={formData.classAndSection}
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, classAndSection: val }));
                    if (errors.classAndSection) setErrors((prev) => ({ ...prev, classAndSection: null }));
                  }}
                  options={[
                    { value: 'M1', label: 'M1' },
                    { value: 'M2', label: 'M2' },
                    { value: 'E1', label: 'E1' },
                    { value: 'E2', label: 'E2' },
                  ]}
                />
                {errors.classAndSection && (
                  <span className="ts-registration-error-msg">{errors.classAndSection}</span>
                )}
              </div>

              {isCartMode ? (
                <div className="ts-registration-group ts-registration-fullwidth">
                  <span className="ts-registration-label">
                    SELECTED COMPETITIONS ({eventsToRegister.length})
                  </span>
                  <div className="ts-reg-cart-chips">
                    {eventsToRegister.map((ev) => (
                      <span key={ev.id} className="ts-reg-cart-chip">
                        <strong>{ev.code}</strong>
                        <span>{ev.name.replaceAll('_', ' ')}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="ts-registration-group ts-registration-fullwidth">
                  <label className="ts-registration-label" htmlFor="reg-event-dropdown">
                    SELECT EVENT <span className="ts-registration-label-req">*</span>
                  </label>
                  <CustomSelect
                    id="reg-event-dropdown"
                    ariaLabel="Select Event"
                    placeholder="Select Event"
                    className="ts-registration-select"
                    value={selectedEventId}
                    onChange={(val) => setSelectedEventId(val)}
                    options={EVENTS_DATA.map((ev) => ({
                      value: ev.id,
                      label: ev.name.replaceAll('_', ' '),
                    }))}
                  />
                </div>
              )}
            </div>

            <div className="ts-form-actions">
              <button type="button" className="ts-btn-manga-secondary" onClick={onClose}>
                CANCEL
              </button>
              <button type="submit" className="ts-btn-manga-primary">
                {eventReqs?.isStrictlyIndividual ? 'PROCEED TO REVIEW →' : 'CONFIGURE TEAM →'}
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: TEAM INFORMATION (FOR TEAM EVENTS) */}
        {currentStep === 2 && (
          <form onSubmit={handleNextToStep3} className="ts-reg-step-form">
            <div className="ts-team-section-box">
              <div className="ts-team-section-title">
                <span>
                  TEAM CONFIGURATION // {teamEligibleEvents.map((e) => e.name.replaceAll('_', ' ')).join(' · ')}
                </span>
                <span className="ts-participant-badge-red">
                  {eventReqs.minMembers}-{eventReqs.maxMembers} MEMBERS
                </span>
              </div>

              <div className="ts-registration-form-grid" style={{ marginBottom: '14px' }}>
                <div className="ts-registration-group">
                  <label className="ts-registration-label" htmlFor="ts-team-name">
                    TEAM NAME {eventReqs?.isTeamRequired && <span className="ts-registration-label-req">*</span>}
                  </label>
                  <input
                    id="ts-team-name"
                    type="text"
                    placeholder="e.g. CYBER_NEXUS"
                    className={`ts-registration-input${errors.teamName ? ' is-error' : ''}`}
                    value={teamData.teamName}
                    onChange={(e) => setTeamData((p) => ({ ...p, teamName: e.target.value }))}
                  />
                  {errors.teamName && <span className="ts-registration-error-msg">{errors.teamName}</span>}
                </div>

                <div className="ts-registration-group">
                  <label className="ts-registration-label" htmlFor="ts-team-leader">
                    DESIGNATED TEAM LEADER <span className="ts-registration-label-req">*</span>
                  </label>
                  <CustomSelect
                    id="ts-team-leader"
                    ariaLabel="Designated Team Leader"
                    placeholder="Select Team Leader"
                    className="ts-registration-select"
                    value={teamData.leaderName}
                    onChange={(val) => setTeamData((p) => ({ ...p, leaderName: val }))}
                    options={teamData.members
                      .filter((m) => m && m.trim().length > 0)
                      .map((m, idx) => ({
                        value: m,
                        label: idx === 0 ? `${m} (You)` : m,
                      }))}
                  />
                </div>
              </div>

              <label className="ts-registration-label" style={{ marginBottom: '8px' }}>
                TEAM MEMBER NAMES ({teamData.members.length} / {eventReqs?.maxMembers} MAX)
              </label>

              {teamData.members.map((member, idx) => (
                <div key={idx} className="ts-team-member-row">
                  <span className="ts-team-member-number">#{idx + 1}</span>
                  <input
                    type="text"
                    placeholder={idx === 0 ? `Member 1 (Candidate): ${formData.fullName}` : `Member ${idx + 1} Name`}
                    className="ts-registration-input"
                    value={member}
                    onChange={(e) => handleMemberChange(idx, e.target.value)}
                  />
                  {idx > 0 && (
                    <button
                      type="button"
                      className="ts-team-btn-remove"
                      onClick={() => handleRemoveMember(idx)}
                      title="Remove member"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              {teamData.members.length < (eventReqs?.maxMembers || 4) && (
                <button type="button" className="ts-team-btn-add" onClick={handleAddMember}>
                  + ADD TEAM MEMBER
                </button>
              )}

              {errors.team && <p className="ts-registration-error-msg" style={{ marginTop: '8px' }}>{errors.team}</p>}
            </div>

            <div className="ts-form-actions">
              <button
                type="button"
                className="ts-btn-manga-secondary"
                onClick={() => setCurrentStep(1)}
              >
                ← BACK
              </button>
              <button type="submit" className="ts-btn-manga-primary">
                PROCEED TO REVIEW →
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: REVIEW DETAILS */}
        {currentStep === 3 && (
          <div className="ts-reg-step-form">
            <div className="ts-review-folio">
              <div className="ts-review-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  {eventsToRegister.length === 1 ? (
                    <>
                      <span className="ts-participant-badge-red">{eventsToRegister[0].code}</span>
                      <strong style={{ fontFamily: 'var(--font-condensed)', fontSize: '1.2rem' }}>
                        {eventsToRegister[0].name.replaceAll('_', ' ')}
                      </strong>
                    </>
                  ) : (
                    <>
                      <span className="ts-participant-badge-red">{eventsToRegister.length} COMPETITIONS</span>
                      <strong style={{ fontFamily: 'var(--font-condensed)', fontSize: '1.1rem' }}>
                        {eventsToRegister.map((e) => e.name.replaceAll('_', ' ')).join(' · ')}
                      </strong>
                    </>
                  )}
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
                  FEE: ₹0 (100% FREE)
                </span>
              </div>

              <div className="ts-review-grid">
                <div className="ts-review-item">
                  <span className="ts-review-item-label">CANDIDATE</span>
                  <span className="ts-review-item-value">{formData.fullName}</span>
                </div>
                <div className="ts-review-item">
                  <span className="ts-review-item-label">EMAIL</span>
                  <span className="ts-review-item-value">{formData.email}</span>
                </div>
                <div className="ts-review-item">
                  <span className="ts-review-item-label">INSTITUTION</span>
                  <span className="ts-review-item-value">{formData.institution}</span>
                </div>
                <div className="ts-review-item">
                  <span className="ts-review-item-label">COURSE</span>
                  <span className="ts-review-item-value">{formData.course}</span>
                </div>
                <div className="ts-review-item">
                  <span className="ts-review-item-label">SECTION</span>
                  <span className="ts-review-item-value">{formData.classAndSection || '—'}</span>
                </div>
                <div className="ts-review-item">
                  <span className="ts-review-item-label">PARTICIPATION</span>
                  <span className="ts-review-item-value">
                    {!eventReqs.isStrictlyIndividual && teamData.members.length > 1
                      ? `Team (${teamData.teamName}) - Leader: ${teamData.leaderName}`
                      : 'Individual Competitor'}
                  </span>
                </div>
              </div>
            </div>

            <label className="ts-checkbox-wrapper">
              <input
                type="checkbox"
                checked={agreedToProtocol}
                onChange={(e) => setAgreedToProtocol(e.target.checked)}
                className="ts-checkbox-custom"
                required
              />
              <span className="ts-checkbox-label">
                I declare that my student credentials are valid and agree to the festival rules and competition guidelines.
              </span>
            </label>
            {errors.protocol && <p className="ts-registration-error-msg">{errors.protocol}</p>}
            {errors.submit && <p className="ts-registration-error-msg">{errors.submit}</p>}

            <div className="ts-form-actions">
              <button
                type="button"
                className="ts-btn-manga-secondary"
                onClick={() => setCurrentStep(eventReqs.isStrictlyIndividual ? 1 : 2)}
                disabled={isSubmitting}
              >
                ← BACK
              </button>
              <button
                type="button"
                className="ts-btn-manga-primary"
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'SUBMITTING...' : 'CONFIRM REGISTRATION 登録完了 →'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: INTERACTIVE DIGITAL PASS & CONFIRMATION */}
        {currentStep === 4 && submittedCandidate && (
          <div className="ts-reg-success-view">
            <div className="ts-reg-confirm-hero">
              <div className="ts-reg-confirm-pill">
                <span className="ts-reg-confirm-check" aria-hidden="true">✓</span>
                <span>REGISTRATION CONFIRMED</span>
              </div>
              <h2 className="ts-reg-confirm-title">YOU&apos;RE IN // TECHNOSAPIENS &apos;27</h2>
            </div>

<div className="ts-pass-ticket">
              {(submittedRegistrations.length ? submittedRegistrations : [submittedCandidate]).map((regItem) => (
                <div key={regItem.registrationId} className="ts-pass-banner">
                  <div className="ts-pass-banner-left">
                    <span className="ts-participant-badge-red">{regItem.eventCode}</span>
                    <span className="ts-pass-title">{regItem.eventName.replaceAll('_', ' ')}</span>
                  </div>
                  <button
                    type="button"
                    className={`ts-pass-copy-btn${copiedId === regItem.registrationId ? ' is-copied' : ''}`}
                    onClick={() => {
                      try {
                        navigator.clipboard?.writeText(regItem.registrationId);
                      } catch {
                        // ignore clipboard restrictions
                      }
                      setCopiedId(regItem.registrationId);
                      setTimeout(() => setCopiedId(null), 2000);
                    }}
                    title="Copy Pass ID"
                  >
                    <span className="ts-pass-id">{regItem.registrationId}</span>
                    <span className="ts-pass-copy-tag">{copiedId === regItem.registrationId ? 'COPIED ✓' : 'COPY ID'}</span>
                  </button>
                </div>
              ))}

              <div className="ts-pass-ticket-body">
                <div className="ts-pass-meta-grid">
                  <div className="ts-review-item">
                    <span className="ts-review-item-label">CANDIDATE</span>
                    <span className="ts-review-item-value">{submittedCandidate.fullName}</span>
                  </div>
                  <div className="ts-review-item">
                    <span className="ts-review-item-label">COURSE &amp; SECTION</span>
                    <span className="ts-review-item-value">
                      {[submittedCandidate.course, submittedCandidate.classAndSection].filter(Boolean).join(' · ') || '—'}
                    </span>
                  </div>
                  {submittedRegistrations.length <= 1 && (
                    <div className="ts-review-item ts-pass-meta-wide">
                      <span className="ts-review-item-label">DATE &amp; VENUE</span>
                      <span className="ts-review-item-value">{submittedCandidate.eventDate} · {submittedCandidate.venue}</span>
                    </div>
                  )}
                </div>

                <div className="ts-pass-perforation" aria-hidden="true" />

                <div className="ts-pass-stub-row">
                  <span className="ts-review-item-label">PASS STATUS</span>
                  <span className="ts-pass-free-pill">✓ VERIFIED · ₹0 FREE ENTRY</span>
                </div>
              </div>
            </div>

            <div className="ts-success-profile-cta-box">
              <p className="ts-success-profile-cta-text">
                Your event pass is saved. Manage your team and view details anytime in your dashboard.
              </p>
              <div className="ts-success-actions-row">
                <button
                  type="button"
                  className="ts-btn-manga-primary"
                  onClick={() => {
                    onClose();
                    if (onOpenProfile) onOpenProfile(submittedCandidate);
                  }}
                >
                  VISIT YOUR PROFILE →
                </button>
                <button
                  type="button"
                  className="ts-btn-manga-secondary"
                  onClick={onClose}
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
