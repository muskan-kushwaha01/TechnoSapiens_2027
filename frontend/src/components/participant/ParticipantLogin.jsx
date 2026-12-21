import React, { useState } from 'react';
import { participantService } from '../../services/participantService.js';
import CustomSelect from './CustomSelect.jsx';
import './ParticipantPortal.css';

function PasswordEyeIcon({ visible }) {
  if (visible) {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function ParticipantLogin({
  onClose,
  onStudentLoginSuccess,
  onAdminLoginSuccess,
  initialMode = 'login', // 'login' | 'signup' | 'admin' | 'recovery'
  registrationRef = null
}) {
  const [activeTab, setActiveTab] = useState(initialMode === 'signup' ? 'signup' : 'login');
  const [subView, setSubView] = useState(
    initialMode === 'admin' ? 'admin' : initialMode === 'recovery' ? 'recovery' : 'main'
  ); // 'main' | 'admin' | 'recovery' | 'admin-recovery'

  // Student Login Fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Student Sign-Up Fields
  const [signUpData, setSignUpData] = useState({
    name: '',
    college: '',
    course: '',
    batch: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirm, setShowSignUpConfirm] = useState(false);

  // Admin Login Fields (Password ONLY)
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);

  // Student Password Recovery Flow Fields (Identifier -> OTP -> New Password)
  const [recoveryStep, setRecoveryStep] = useState(1); // 1: Identifier, 2: OTP, 3: New Password, 4: Done
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('');
  const [recoveryOtp, setRecoveryOtp] = useState('');
  const [recoveryNewPassword, setRecoveryNewPassword] = useState('');
  const [recoveryConfirmPassword, setRecoveryConfirmPassword] = useState('');
  const [showRecoveryPassword, setShowRecoveryPassword] = useState(false);

  // Status & Feedback States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const clearMessages = () => {
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleSignUpChange = (field, value) => {
    setSignUpData((prev) => ({ ...prev, [field]: value }));
  };

  // 1. Submit Student Login (Reference Screenshot 1 - Login Tab)
  const handleStudentLoginSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!loginEmail.trim()) {
      setErrorMsg('Please enter your email address or registered mobile number.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await participantService.studentLogin({
        identifier: loginEmail.trim(),
        password: loginPassword,
        rememberMe
      });
      if (res.success) {
        if (onStudentLoginSuccess) onStudentLoginSuccess(res.data.user);
        onClose();
      } else {
        setErrorMsg(res.message || 'Invalid credentials. Please verify and try again.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. Submit Student Sign-Up (Reference Screenshot 1 - Sign Up Tab)
  const handleStudentSignUpSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!signUpData.name.trim()) {
      setErrorMsg('Full Name is required.');
      return;
    }
    if (!signUpData.college.trim()) {
      setErrorMsg('College or Institute name is required.');
      return;
    }
    if (!signUpData.course.trim()) {
      setErrorMsg('Course or Program is required.');
      return;
    }
    if (!signUpData.batch.trim()) {
      setErrorMsg('Batch or Year of study is required.');
      return;
    }
    if (!participantService.isValidEmail(signUpData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!participantService.isValidIndianMobile(signUpData.phone)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number (+91).');
      return;
    }
    if (!signUpData.password || signUpData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (signUpData.password !== signUpData.confirmPassword) {
      setErrorMsg('Password and confirmation do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await participantService.studentSignUp(signUpData);
      if (res.success) {
        if (onStudentLoginSuccess) onStudentLoginSuccess(res.data.user);
        onClose();
      } else {
        setErrorMsg(res.message || 'Unable to create student account.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Sign-up error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Continue with Google (OAuth placeholder)
  const handleGoogleAuth = async (mode) => {
    clearMessages();
    setIsSubmitting(true);
    try {
      const res = await participantService.googleAuth(mode);
      if (res.success) {
        if (onStudentLoginSuccess) onStudentLoginSuccess(res.data.user);
        onClose();
      } else {
        setErrorMsg(res.message || 'Google authentication failed.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Google authentication error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. Submit Admin Login (Password Only, strictly no mobile)
  const handleAdminLoginSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!adminPassword) {
      setErrorMsg('Administrator password is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await participantService.adminLogin({ password: adminPassword });
      if (res.success) {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        onClose();
      } else {
        setErrorMsg(res.message || 'Invalid administrator password.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Administrator authentication error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. Student Recovery: Step 1 (Request OTP)
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!recoveryIdentifier.trim()) {
      setErrorMsg('Please enter your registered email address or 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await participantService.studentRequestPasswordResetOtp(recoveryIdentifier.trim());
      if (res.success) {
        setRecoveryStep(2);
        setInfoMsg(res.message || '6-digit OTP code dispatched. Check your email/SMS inbox.');
      } else {
        setErrorMsg(res.message || 'Unable to process OTP request.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to dispatch OTP request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 6. Student Recovery: Step 2 & 3 (Verify OTP and Reset Password)
  const handleVerifyOtpAndReset = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!recoveryOtp || recoveryOtp.trim().length !== 6) {
      setErrorMsg('Please enter a valid 6-digit OTP code.');
      return;
    }
    if (!recoveryNewPassword || recoveryNewPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters long.');
      return;
    }
    if (recoveryNewPassword !== recoveryConfirmPassword) {
      setErrorMsg('New password and confirmation do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await participantService.studentVerifyOtpAndResetPassword({
        identifier: recoveryIdentifier.trim(),
        otp: recoveryOtp.trim(),
        newPassword: recoveryNewPassword
      });

      if (res.success) {
        setRecoveryStep(4);
        setInfoMsg('Your password has been successfully reset. You may now log in.');
      } else {
        setErrorMsg(res.message || 'Password update failed.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Password update error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 7. Admin Password Recovery Request (Owner-verified challenge)
  const handleAdminRecoveryRequest = async (e) => {
    e.preventDefault();
    clearMessages();
    setIsSubmitting(true);

    try {
      const res = await participantService.adminRequestPasswordReset();
      if (res.success) {
        setInfoMsg('Authorization challenge dispatched to the designated administrator owner phone.');
      } else {
        setErrorMsg(res.message || 'Failed to dispatch owner authorization challenge.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Admin recovery error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ts-participant-backdrop ts-auth-backdrop" onClick={onClose}>
      <div
        className="ts-participant-modal ts-auth-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* COMPACT MODAL TOP BAR WITH SMALL CLOSE BUTTON (NO ESC LABEL) */}
        <div className="ts-auth-header-bar">
          <div className="ts-auth-badge">
            <span className="ts-auth-badge-dot"></span>
            AIEC // 2027 AUTH PORTAL
          </div>
          <button
            type="button"
            className="ts-auth-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* FEEDBACK BANNERS */}
        {errorMsg && (
          <div className="ts-login-alert is-error" role="alert">
            {errorMsg}
          </div>
        )}
        {infoMsg && (
          <div className="ts-login-alert is-info" role="status">
            {infoMsg}
          </div>
        )}

        {/* MAIN VIEW: LOGIN / SIGN-UP SWITCHER (REFERENCE SCREENSHOT 1) */}
        {subView === 'main' && (
          <div className="ts-auth-body">
            {/* TOP SWITCHING TABS */}
            <div className="ts-auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'login'}
                className={`ts-auth-tab-btn ${activeTab === 'login' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab('login');
                  clearMessages();
                }}
              >
                LOGIN
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'signup'}
                className={`ts-auth-tab-btn ${activeTab === 'signup' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab('signup');
                  clearMessages();
                }}
              >
                SIGN UP
              </button>
            </div>

            {/* TAB 1: LOGIN (REFERENCE SCREENSHOT 1) */}
            {activeTab === 'login' && (
              <form onSubmit={handleStudentLoginSubmit} className="ts-auth-form">
                <div className="ts-auth-title-block">
                  <h2 className="ts-auth-heading">Welcome Back!</h2>
                  <p className="ts-auth-subheading">
                  </p>
                </div>

                {/* Email Address */}
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="login-email">
                    Email Address <span className="ts-req-star">*</span>
                  </label>
                  <input
                    id="login-email"
                    type="text"
                    placeholder="student@example.com or +91 mobile"
                    className="ts-auth-input"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    autoComplete="username"
                  />
                </div>

                {/* Password with Visibility Toggle */}
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="login-password">
                    Password <span className="ts-req-star">*</span>
                  </label>
                  <div className="ts-auth-password-wrapper">
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      placeholder="••••••••••••"
                      className="ts-auth-input ts-auth-input-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="ts-auth-pwd-toggle"
                      onClick={() => setShowLoginPassword((v) => !v)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    >
                      <PasswordEyeIcon visible={showLoginPassword} />
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password Row */}
                <div className="ts-auth-row-between">
                  <label className="ts-auth-checkbox-label">
                    <input
                      type="checkbox"
                      className="ts-auth-checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="ts-auth-text-link"
                    onClick={() => {
                      clearMessages();
                      setRecoveryStep(1);
                      setRecoveryIdentifier(loginEmail);
                      setSubView('recovery');
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Prominent Login Button */}
                <button
                  type="submit"
                  className="ts-btn-auth-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'LOGGING IN...' : 'LOGIN'}
                </button>

                {/* Divider */}
                <div className="ts-auth-divider">
                  <span>OR</span>
                </div>

                {/* Continue with Google */}
                <button
                  type="button"
                  className="ts-btn-auth-google"
                  onClick={() => handleGoogleAuth('login')}
                  disabled={isSubmitting}
                >
                  <svg className="ts-google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                {/* Footer Link to Admin Login */}
                <div className="ts-auth-footer-note">
                  <span>Authorized Faculty or Staff? </span>
                  <button
                    type="button"
                    className="ts-auth-text-link is-accent"
                    onClick={() => {
                      clearMessages();
                      setSubView('admin');
                    }}
                  >
                    Admin Access →
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: SIGN UP (REFERENCE SCREENSHOT 1) */}
            {activeTab === 'signup' && (
              <form onSubmit={handleStudentSignUpSubmit} className="ts-auth-form">
                <div className="ts-auth-title-block">
                  <h2 className="ts-auth-heading">Create Account</h2>
                  <p className="ts-auth-subheading">
                  </p>
                </div>

                {/* Full Name */}
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="signup-name">
                    Full Name <span className="ts-req-star">*</span>
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    className="ts-auth-input"
                    value={signUpData.name}
                    onChange={(e) => handleSignUpChange('name', e.target.value)}
                    required
                  />
                </div>

                {/* College / Institute & Course / Program (2-col on desktop) */}
                <div className="ts-auth-row-2col">
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-college">
                      College / Institute <span className="ts-req-star">*</span>
                    </label>
                    <input
                      id="signup-college"
                      type="text"
                      placeholder="e.g. IITM Janakpuri"
                      className="ts-auth-input"
                      value={signUpData.college}
                      onChange={(e) => handleSignUpChange('college', e.target.value)}
                      required
                    />
                  </div>
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-course">
                      Course <span className="ts-req-star">*</span>
                    </label>
                    <CustomSelect
                      id="signup-course"
                      ariaLabel="Course"
                      placeholder="Select Course"
                      className="ts-auth-input ts-auth-select"
                      value={signUpData.course}
                      onChange={(val) => handleSignUpChange('course', val)}
                      options={[
                        { value: 'Bca', label: 'BCA' },
                        { value: 'Bba', label: 'BBA' },
                        { value: 'Bcom', label: 'BCOM' },
                        { value: 'Mca', label: 'MCA' },
                      ]}
                    />
                  </div>
                </div>

                {/* Section & Phone Number */}
                <div className="ts-auth-row-2col">
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-batch">
                      Section <span className="ts-req-star">*</span>
                    </label>
                    <CustomSelect
                      id="signup-batch"
                      ariaLabel="Section"
                      placeholder="Select Section"
                      className="ts-auth-input ts-auth-select"
                      value={signUpData.batch}
                      onChange={(val) => handleSignUpChange('batch', val)}
                      options={[
                        { value: 'M1', label: 'M1' },
                        { value: 'M2', label: 'M2' },
                        { value: 'E1', label: 'E1' },
                        { value: 'E2', label: 'E2' },
                      ]}
                    />
                  </div>
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-phone">
                      Mobile Number (+91) <span className="ts-req-star">*</span>
                    </label>
                    <div className="ts-input-prefix-wrapper">
                      <span className="ts-phone-prefix">+91</span>
                      <input
                        id="signup-phone"
                        type="tel"
                        placeholder="9876543210"
                        className="ts-auth-input ts-input-with-prefix"
                        value={signUpData.phone}
                        onChange={(e) =>
                          handleSignUpChange(
                            'phone',
                            e.target.value.replace(/\D/g, '').slice(0, 10)
                          )
                        }
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="signup-email">
                    Email Address <span className="ts-req-star">*</span>
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="student@example.com"
                    className="ts-auth-input"
                    value={signUpData.email}
                    onChange={(e) => handleSignUpChange('email', e.target.value)}
                    required
                  />
                </div>

                {/* Create Password & Confirm Password */}
                <div className="ts-auth-row-2col">
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-pwd">
                      Create Password <span className="ts-req-star">*</span>
                    </label>
                    <div className="ts-auth-password-wrapper">
                      <input
                        id="signup-pwd"
                        type={showSignUpPassword ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        className="ts-auth-input ts-auth-input-password"
                        value={signUpData.password}
                        onChange={(e) => handleSignUpChange('password', e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="ts-auth-pwd-toggle"
                        onClick={() => setShowSignUpPassword((v) => !v)}
                        aria-label={showSignUpPassword ? 'Hide password' : 'Show password'}
                      >
                        <PasswordEyeIcon visible={showSignUpPassword} />
                      </button>
                    </div>
                  </div>
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="signup-pwd-confirm">
                      Confirm Password <span className="ts-req-star">*</span>
                    </label>
                    <div className="ts-auth-password-wrapper">
                      <input
                        id="signup-pwd-confirm"
                        type={showSignUpConfirm ? 'text' : 'password'}
                        placeholder="Re-enter password"
                        className="ts-auth-input ts-auth-input-password"
                        value={signUpData.confirmPassword}
                        onChange={(e) => handleSignUpChange('confirmPassword', e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="ts-auth-pwd-toggle"
                        onClick={() => setShowSignUpConfirm((v) => !v)}
                        aria-label={showSignUpConfirm ? 'Hide password' : 'Show password'}
                      >
                        <PasswordEyeIcon visible={showSignUpConfirm} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Prominent Sign Up Button */}
                <button
                  type="submit"
                  className="ts-btn-auth-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'CREATING ACCOUNT...' : 'SIGN UP'}
                </button>

                {/* Divider */}
                <div className="ts-auth-divider">
                  <span>OR</span>
                </div>

                {/* Continue with Google */}
                <button
                  type="button"
                  className="ts-btn-auth-google"
                  onClick={() => handleGoogleAuth('signup')}
                  disabled={isSubmitting}
                >
                  <svg className="ts-google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Sign up with Google</span>
                </button>

                {/* Return to Login link */}
                <div className="ts-auth-footer-note">
                  <span>Already have an account? </span>
                  <button
                    type="button"
                    className="ts-auth-text-link is-accent"
                    onClick={() => {
                      clearMessages();
                      setActiveTab('login');
                    }}
                  >
                    Log In
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* SUBVIEW 1: ADMIN LOGIN (PASSWORD ONLY, NO MOBILE NUMBER) */}
        {subView === 'admin' && (
          <div className="ts-auth-body">
            <div className="ts-auth-title-block">
              <span className="ts-participant-badge-red">RESTRICTED ACCESS</span>
              <h2 className="ts-auth-heading" style={{ marginTop: '8px' }}>
                Administrator Authentication
              </h2>
              <p className="ts-auth-subheading">
                Password-only gateway for TechnoSapiens coordinators, faculty, and administration.
              </p>
            </div>

            <form onSubmit={handleAdminLoginSubmit} className="ts-auth-form">
              <div className="ts-auth-field-group">
                <div className="ts-label-with-action">
                  <label className="ts-auth-label" htmlFor="admin-pass-only">
                    Administrator Password <span className="ts-req-star">*</span>
                  </label>
                  <button
                    type="button"
                    className="ts-auth-text-link"
                    onClick={() => {
                      clearMessages();
                      setSubView('admin-recovery');
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="ts-auth-password-wrapper">
                  <input
                    id="admin-pass-only"
                    type={showAdminPassword ? 'text' : 'password'}
                    placeholder="Enter administrator secret password"
                    className="ts-auth-input ts-auth-input-password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                    autoFocus
                  />
                  <button
                    type="button"
                    className="ts-auth-pwd-toggle"
                    onClick={() => setShowAdminPassword((v) => !v)}
                    aria-label={showAdminPassword ? 'Hide password' : 'Show password'}
                  >
                    <PasswordEyeIcon visible={showAdminPassword} />
                  </button>
                </div>
              </div>

              <div className="ts-form-actions" style={{ marginTop: '20px' }}>
                <button
                  type="button"
                  className="ts-btn-manga-secondary"
                  onClick={() => {
                    clearMessages();
                    setSubView('main');
                  }}
                >
                  ← BACK
                </button>
                <button
                  type="submit"
                  className="ts-btn-manga-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'AUTHENTICATING...' : 'ADMIN LOGIN →'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SUBVIEW 2: STUDENT PASSWORD RECOVERY (OTP FLOW) */}
        {subView === 'recovery' && (
          <div className="ts-auth-body">
            <div className="ts-auth-title-block">
              <span className="ts-participant-badge-black">ACCOUNT RECOVERY</span>
              <h2 className="ts-auth-heading" style={{ marginTop: '8px' }}>
                Password Recovery
              </h2>
              <p className="ts-auth-subheading">
                Reset your student password via email or verified mobile number.
              </p>
            </div>

            {/* STEP 1: Enter Email or Mobile */}
            {recoveryStep === 1 && (
              <form onSubmit={handleRequestOtp} className="ts-auth-form">
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="recovery-id">
                    Registered Email or Mobile (+91) <span className="ts-req-star">*</span>
                  </label>
                  <input
                    id="recovery-id"
                    type="text"
                    placeholder="student@example.com or 9876543210"
                    className="ts-auth-input"
                    value={recoveryIdentifier}
                    onChange={(e) => setRecoveryIdentifier(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                <div className="ts-form-actions" style={{ marginTop: '20px' }}>
                  <button
                    type="button"
                    className="ts-btn-manga-secondary"
                    onClick={() => {
                      clearMessages();
                      setSubView('main');
                    }}
                  >
                    ← BACK
                  </button>
                  <button
                    type="submit"
                    className="ts-btn-manga-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'DISPATCHING...' : 'SEND OTP CODE →'}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: Enter OTP & New Password */}
            {recoveryStep === 2 && (
              <form onSubmit={handleVerifyOtpAndReset} className="ts-auth-form">
                <div className="ts-auth-field-group">
                  <label className="ts-auth-label" htmlFor="rec-otp-val">
                    6-Digit Verification OTP <span className="ts-req-star">*</span>
                  </label>
                  <input
                    id="rec-otp-val"
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    className="ts-auth-input ts-otp-input"
                    value={recoveryOtp}
                    onChange={(e) => setRecoveryOtp(e.target.value.replace(/\D/g, ''))}
                    required
                    autoFocus
                  />
                </div>

                <div className="ts-otp-resend-row">
                  <span>Didn't receive code? </span>
                  <button
                    type="button"
                    className="ts-auth-text-link is-accent"
                    onClick={handleRequestOtp}
                    disabled={isSubmitting}
                  >
                    Resend OTP
                  </button>
                </div>

                <div className="ts-auth-row-2col" style={{ marginTop: '12px' }}>
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="rec-new-pwd">
                      New Password <span className="ts-req-star">*</span>
                    </label>
                    <div className="ts-auth-password-wrapper">
                      <input
                        id="rec-new-pwd"
                        type={showRecoveryPassword ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        className="ts-auth-input ts-auth-input-password"
                        value={recoveryNewPassword}
                        onChange={(e) => setRecoveryNewPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="ts-auth-pwd-toggle"
                        onClick={() => setShowRecoveryPassword((v) => !v)}
                        aria-label={showRecoveryPassword ? 'Hide password' : 'Show password'}
                      >
                        <PasswordEyeIcon visible={showRecoveryPassword} />
                      </button>
                    </div>
                  </div>
                  <div className="ts-auth-field-group">
                    <label className="ts-auth-label" htmlFor="rec-conf-pwd">
                      Confirm Password <span className="ts-req-star">*</span>
                    </label>
                    <input
                      id="rec-conf-pwd"
                      type="password"
                      placeholder="Re-enter password"
                      className="ts-auth-input"
                      value={recoveryConfirmPassword}
                      onChange={(e) => setRecoveryConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="ts-form-actions" style={{ marginTop: '20px' }}>
                  <button
                    type="button"
                    className="ts-btn-manga-secondary"
                    onClick={() => setRecoveryStep(1)}
                  >
                    ← BACK
                  </button>
                  <button
                    type="submit"
                    className="ts-btn-manga-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'VERIFYING...' : 'SET NEW PASSWORD →'}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: Success Message */}
            {recoveryStep === 4 && (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', marginBottom: '20px', color: 'var(--text-secondary)' }}>
                  Your password has been successfully updated. You can now log in with your updated credentials.
                </p>
                <button
                  type="button"
                  className="ts-btn-manga-primary"
                  onClick={() => {
                    clearMessages();
                    setSubView('main');
                    setActiveTab('login');
                  }}
                >
                  RETURN TO LOGIN →
                </button>
              </div>
            )}
          </div>
        )}

        {/* SUBVIEW 3: ADMIN PASSWORD RECOVERY */}
        {subView === 'admin-recovery' && (
          <div className="ts-auth-body">
            <div className="ts-admin-owner-info-card">
              <span className="ts-participant-badge-black">OWNER AUTHORIZATION REQUIRED</span>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
                Administrator password recovery is restricted to the designated developer and faculty leads. Verification is transmitted directly to the authorized administrator security challenge.
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                SECURITY GATEWAY: AIEC Developer Security Lead (+91-XXXXX-XX882)
              </div>
            </div>

            <div className="ts-form-actions" style={{ marginTop: '20px' }}>
              <button
                type="button"
                className="ts-btn-manga-secondary"
                onClick={() => {
                  clearMessages();
                  setSubView('admin');
                }}
              >
                ← BACK TO ADMIN
              </button>
              <button
                type="button"
                className="ts-btn-manga-primary"
                onClick={handleAdminRecoveryRequest}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'DISPATCHING...' : 'REQUEST OWNER VERIFICATION →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
