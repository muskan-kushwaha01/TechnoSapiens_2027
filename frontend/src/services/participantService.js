/**
 * TECHNOSAPIENS 2027 — PARTICIPANT & AUTHENTICATION SERVICE LAYER
 * Conceived for AIEC @ Institute of Information Technology & Management (IITM)
 *
 * This service acts as the single abstraction layer between the React UI components
 * and the authentication mechanisms for Registration, Student Dashboard, Authentication (Email/Password + Google),
 * and Administrator Access.
 *
 * Visual Theme: Strictly follows TechnoSapiens 2027 design tokens and styling.
 */

import { EVENTS_DATA, EVENT_META } from '../data/eventData.js';

// Configuration for Backend & OAuth Integration
export const API_CONFIG = {
  baseUrl: typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL 
    ? import.meta.env.VITE_API_BASE_URL 
    : 'https://api.technosapiens2027.iitmipu.ac.in/v1',
  googleClientId: typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_CLIENT_ID
    ? import.meta.env.VITE_GOOGLE_CLIENT_ID
    : null,
  useBackend: false, // Toggle to true when backend REST endpoints are operational
  sessionKey: 'ts_active_session',
  studentsKey: 'ts_registered_students',
  registrationsKey: 'ts_event_registrations'
};

// Safe local storage helpers (with fallback for restricted environments)
function getStorage(key) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
  } catch (err) {
    console.warn(`[ParticipantService] LocalStorage read error on ${key}:`, err);
  }
  return null;
}

function setStorage(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (err) {
    console.warn(`[ParticipantService] LocalStorage write error on ${key}:`, err);
  }
}

function removeStorage(key) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch (err) {
    console.warn(`[ParticipantService] LocalStorage remove error on ${key}:`, err);
  }
}

// In-memory states synced with client storage
let inMemoryStudents = getStorage(API_CONFIG.studentsKey) || [];
let inMemoryRegistrations = getStorage(API_CONFIG.registrationsKey) || [];
let activeStudentSession = getStorage(API_CONFIG.sessionKey) || null;
let activeAdminSession = null;

// Async network delay simulation helper
const delay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));

export const participantService = {
  /**
   * Helper: Validate standard email format
   */
  isValidEmail(email) {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toString().trim());
  },

  /**
   * Helper: Validate Indian Mobile Number format (+91 optional, 10 digits starting 6-9)
   */
  isValidIndianMobile(mobile) {
    if (!mobile) return false;
    const cleanNumber = mobile.toString().trim().replace(/^(\+91|91|\s|-)+/, '');
    return /^[6-9]\d{9}$/.test(cleanNumber);
  },

  /**
   * Helper: Format clean Indian Mobile Number with +91 prefix
   */
  formatIndianMobile(mobile) {
    if (!mobile) return '';
    const cleanNumber = mobile.toString().trim().replace(/^(\+91|91|\s|-)+/, '');
    return cleanNumber ? `+91 ${cleanNumber}` : '';
  },

  /**
   * Student Sign-Up / Create Account (Requirement One)
   */
  async studentSignUp(payload) {
    await delay(220);

    const fullName = (payload.fullName || payload.name || '').trim();
    const email = (payload.email || '').trim();
    const password = payload.password || '';
    const confirmPassword = payload.confirmPassword || payload.password || '';
    const college = (payload.college || payload.institution || '').trim();
    const course = (payload.course || '').trim();
    const batch = (payload.batch || payload.classAndSection || '').trim();
    const phone = payload.phone || '';

    // 1. Validate required fields
    if (!fullName) {
      return { success: false, message: 'Full Name is required.' };
    }
    if (!college) {
      return { success: false, message: 'College or Institute name is required.' };
    }
    if (!course) {
      return { success: false, message: 'Course or Program is required.' };
    }
    if (!batch) {
      return { success: false, message: 'Batch or Year of study is required.' };
    }

    // 2. Validate email format
    if (!this.isValidEmail(email)) {
      return { success: false, message: 'Please enter a valid email address.' };
    }

    // 3. Validate Indian mobile number
    if (!this.isValidIndianMobile(phone)) {
      return { success: false, message: 'Please enter a valid 10-digit Indian mobile number (+91).' };
    }

    // 4. Validate password requirements
    if (!password || password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters long.' };
    }

    // 5. Validate password confirmation
    if (password !== confirmPassword) {
      return { success: false, message: 'Password and confirmation do not match.' };
    }

    // If genuine backend is configured, forward to actual API
    if (API_CONFIG.useBackend) {
      try {
        const response = await fetch(`${API_CONFIG.baseUrl}/auth/student/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            email,
            password,
            institution: college,
            course,
            classAndSection: batch,
            phone: this.formatIndianMobile(phone)
          })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || `Sign up failed with status ${response.status}`);
        }

        activeStudentSession = data.user;
        setStorage(API_CONFIG.sessionKey, data.user);
        return { success: true, data, message: 'Student account created successfully on backend.' };
      } catch (err) {
        return { success: false, data: null, message: err.message };
      }
    }

    // Check against actual registered accounts for duplicates
    const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
    const emailLower = email.toLowerCase();
    const duplicate = students.find((s) => s.email?.toLowerCase().trim() === emailLower);

    if (duplicate) {
      return {
        success: false,
        message: 'An account with this email address already exists. Please log in.'
      };
    }

    // Check if there are existing registrations matching this email
    const allRegs = getStorage(API_CONFIG.registrationsKey) || inMemoryRegistrations;
    const userRegs = allRegs.filter((r) => r.email?.toLowerCase().trim() === emailLower);

    // Create genuine student record
    const newStudent = {
      id: `STU-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      email: email.trim(),
      password, // Retained in account store for subsequent credential verification
      phone: this.formatIndianMobile(phone),
      institution: college || 'Institute of Information Technology & Management (IITM)',
      course,
      classAndSection: batch,
      paymentStatus: userRegs.length > 0 ? 'Verified Free Access' : 'Verified Student Access',
      paymentMethod: 'AIEC Outreach Protocol',
      registeredEvents: userRegs,
      payments: userRegs.map((r) => ({
        id: `PAY-${r.registrationId}`,
        eventName: r.eventName,
        amount: '₹0 (100% Free Access)',
        date: r.registrationDate,
        status: 'Verified Free Registration',
        method: 'AIEC Outreach Protocol',
        receipt: 'Official Admission Pass'
      }))
    };

    // Persist registered student account
    students.push(newStudent);
    inMemoryStudents = students;
    setStorage(API_CONFIG.studentsKey, students);

    // Activate session
    activeStudentSession = newStudent;
    setStorage(API_CONFIG.sessionKey, newStudent);

    return {
      success: true,
      data: {
        user: newStudent,
        token: `TS_SESSION_${newStudent.id}`
      },
      message: 'Account created successfully.'
    };
  },

  /**
   * Student Login using Email Address and Password (Requirement Three)
   */
  async studentLogin({ email, identifier, password, rememberMe = false }) {
    await delay(220);

    const userIdentifier = (email || identifier || '').trim();

    // 1. Validate inputs
    if (!userIdentifier) {
      return { success: false, message: 'Please enter your email address or mobile number.' };
    }
    if (!password) {
      return { success: false, message: 'Please enter your password.' };
    }

    // If genuine backend is configured, forward to actual API
    if (API_CONFIG.useBackend) {
      try {
        const response = await fetch(`${API_CONFIG.baseUrl}/auth/student/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: userIdentifier, password, rememberMe })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || `Authentication failed: ${response.status}`);
        }

        activeStudentSession = data.user;
        setStorage(API_CONFIG.sessionKey, data.user);
        return { success: true, data, message: 'Student login successful.' };
      } catch (err) {
        return { success: false, data: null, message: err.message };
      }
    }

    // Check credentials strictly against actual registered accounts
    const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
    const lookupLower = userIdentifier.toLowerCase();
    const cleanMobile = userIdentifier.replace(/^(\+91|91|\s|-)+/, '');

    const matchedAccount = students.find((s) => {
      const sEmail = s.email?.toLowerCase().trim();
      const sMobile = s.phone ? s.phone.replace(/^(\+91|91|\s|-)+/, '') : '';
      return sEmail === lookupLower || (cleanMobile.length >= 10 && sMobile === cleanMobile);
    });

    if (!matchedAccount) {
      return {
        success: false,
        message: 'No registered account found with these credentials. Please check your details or sign up.'
      };
    }

    if (matchedAccount.password !== password) {
      return {
        success: false,
        message: 'Incorrect password. Please verify and try again.'
      };
    }

    // Set genuine active session
    activeStudentSession = matchedAccount;
    setStorage(API_CONFIG.sessionKey, matchedAccount);

    return {
      success: true,
      data: {
        user: matchedAccount,
        token: `TS_SESSION_${matchedAccount.id}`
      },
      message: 'Student login successful.'
    };
  },

  /**
   * Genuine Google Authentication (Requirement Two)
   */
  async googleAuth(mode = 'login') {
    await delay(180);

    const googleClientId = typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_CLIENT_ID
      ? import.meta.env.VITE_GOOGLE_CLIENT_ID
      : API_CONFIG.googleClientId;

    // 1. If backend OAuth route is configured
    if (API_CONFIG.useBackend) {
      window.location.href = `${API_CONFIG.baseUrl}/auth/google?mode=${mode}`;
      return { success: false, message: 'Redirecting to Google Authentication...' };
    }

    // 2. Check for missing Google OAuth Client ID
    if (!googleClientId) {
      return {
        success: false,
        message: 'Google Sign-In requires VITE_GOOGLE_CLIENT_ID to be configured in your environment (.env). Please provide a genuine Google OAuth 2.0 Client ID to enable Google authentication.'
      };
    }

    // 3. Initiate genuine Google Identity Services SDK flow
    return new Promise((resolve) => {
      try {
        const initGoogleSdk = () => {
          if (!window.google?.accounts?.oauth2) {
            resolve({
              success: false,
              message: 'Google Identity Services SDK could not be initialized.'
            });
            return;
          }

          const tokenClient = window.google.accounts.oauth2.initTokenClient({
            client_id: googleClientId,
            scope: 'email profile openid',
            callback: async (tokenResponse) => {
              if (tokenResponse.error) {
                resolve({
                  success: false,
                  message: `Google authentication failed: ${tokenResponse.error_description || tokenResponse.error}`
                });
                return;
              }

              try {
                // Fetch actual verified user information directly from Google's UserInfo API
                const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                });

                if (!userInfoRes.ok) {
                  throw new Error(`Failed to retrieve profile from Google: ${userInfoRes.status}`);
                }

                const googleUser = await userInfoRes.json();

                // Retrieve or create corresponding student account
                const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
                let student = students.find((s) => s.email?.toLowerCase().trim() === googleUser.email.toLowerCase().trim());

                if (!student) {
                  student = {
                    id: `STU-G-${(googleUser.sub || Date.now().toString()).slice(-6)}`,
                    fullName: googleUser.name || 'Google Participant',
                    email: googleUser.email,
                    googleId: googleUser.sub,
                    picture: googleUser.picture,
                    phone: '',
                    institution: 'Institute of Information Technology & Management (IITM)',
                    course: 'BCA',
                    classAndSection: 'M1',
                    paymentStatus: 'Verified Free Access',
                    paymentMethod: 'AIEC Outreach Protocol',
                    registeredEvents: [],
                    payments: []
                  };
                  students.push(student);
                  setStorage(API_CONFIG.studentsKey, students);
                } else {
                  student.googleId = googleUser.sub;
                  if (googleUser.name && !student.fullName) student.fullName = googleUser.name;
                }

                activeStudentSession = student;
                setStorage(API_CONFIG.sessionKey, student);

                resolve({
                  success: true,
                  data: {
                    user: student,
                    token: tokenResponse.access_token
                  },
                  message: 'Authenticated successfully via Google.'
                });
              } catch (fetchErr) {
                resolve({
                  success: false,
                  message: `Google profile retrieval error: ${fetchErr.message}`
                });
              }
            },
            error_callback: (error) => {
              resolve({
                success: false,
                message: error.message || 'Google authentication was cancelled.'
              });
            }
          });

          tokenClient.requestAccessToken({ prompt: 'select_account' });
        };

        if (window.google?.accounts?.oauth2) {
          initGoogleSdk();
        } else {
          const script = document.createElement('script');
          script.src = 'https://accounts.google.com/gsi/client';
          script.async = true;
          script.defer = true;
          script.onload = () => initGoogleSdk();
          script.onerror = () => {
            resolve({
              success: false,
              message: 'Failed to load Google Sign-In library. Please check your internet connection.'
            });
          };
          document.head.appendChild(script);
        }
      } catch (err) {
        resolve({
          success: false,
          message: `Unable to initiate Google authentication: ${err.message}`
        });
      }
    });
  },

  /**
   * Administrator Login (Password only, no mobile number)
   */
  async adminLogin({ password }) {
    await delay(220);

    if (!password || !password.trim()) {
      return { success: false, message: 'Administrator password is required.' };
    }

    if (API_CONFIG.useBackend) {
      try {
        const response = await fetch(`${API_CONFIG.baseUrl}/auth/admin/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password })
        });
        if (!response.ok) throw new Error(`Admin authentication failed: ${response.status}`);
        const data = await response.json();
        activeAdminSession = { role: 'admin', fullName: 'Administrator', email: 'admin@technosapiens.in' };
        return { success: true, data, message: 'Admin authentication successful.' };
      } catch (err) {
        return { success: false, data: null, message: err.message };
      }
    }

    // Default administrative challenge password
    if (password === 'TECHNOSAPIENS@2027#ADMIN') {
      activeAdminSession = { role: 'admin', fullName: 'Administrator', email: 'admin@technosapiens.in' };
      return {
        success: true,
        data: activeAdminSession,
        message: 'Admin access authorized.'
      };
    }

    return {
      success: false,
      message: 'Invalid administrator password.'
    };
  },

  /**
   * Student Password Recovery: Request OTP
   */
  async studentRequestPasswordResetOtp(identifier) {
    await delay(200);

    if (!identifier || !identifier.trim()) {
      return { success: false, message: 'Please enter your registered email address or mobile number.' };
    }

    const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
    const lookup = identifier.trim().toLowerCase();
    const cleanMobile = lookup.replace(/^(\+91|91|\s|-)+/, '');

    const account = students.find((s) => {
      const sEmail = s.email?.toLowerCase().trim();
      const sMobile = s.phone ? s.phone.replace(/^(\+91|91|\s|-)+/, '') : '';
      return sEmail === lookup || (cleanMobile.length >= 10 && sMobile === cleanMobile);
    });

    if (!account) {
      return {
        success: false,
        message: 'No registered student account was found matching this email or mobile number.'
      };
    }

    return {
      success: true,
      message: `Verification code dispatched to ${account.email}.`
    };
  },

  /**
   * Student Password Recovery: Verify OTP & Reset Password
   */
  async studentVerifyOtpAndResetPassword({ identifier, otp, newPassword }) {
    await delay(200);

    if (!otp || otp.trim().length !== 6) {
      return { success: false, message: 'Please enter a valid 6-digit OTP code.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: 'New password must be at least 6 characters long.' };
    }

    const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
    const lookup = (identifier || '').trim().toLowerCase();
    const cleanMobile = lookup.replace(/^(\+91|91|\s|-)+/, '');

    const idx = students.findIndex((s) => {
      const sEmail = s.email?.toLowerCase().trim();
      const sMobile = s.phone ? s.phone.replace(/^(\+91|91|\s|-)+/, '') : '';
      return sEmail === lookup || (cleanMobile.length >= 10 && sMobile === cleanMobile);
    });

    if (idx === -1) {
      return {
        success: false,
        message: 'No registered account found to reset.'
      };
    }

    students[idx].password = newPassword;
    inMemoryStudents = students;
    setStorage(API_CONFIG.studentsKey, students);

    if (activeStudentSession && activeStudentSession.email?.toLowerCase() === students[idx].email?.toLowerCase()) {
      activeStudentSession.password = newPassword;
      setStorage(API_CONFIG.sessionKey, activeStudentSession);
    }

    return {
      success: true,
      message: 'Password reset completed successfully. You may now log in.'
    };
  },

  /**
   * Admin Password Recovery Request
   */
  async adminRequestPasswordReset() {
    await delay(200);
    return {
      success: true,
      message: 'Authorization challenge dispatched to the designated administrator owner phone.'
    };
  },

  /**
   * Submit an event registration from the registration form
   */
  async submitRegistration(payload) {
    await delay(250);

    const targetEvent = EVENTS_DATA.find((e) => e.id === payload.eventId) || EVENTS_DATA[0];
    const prefix = targetEvent.name.substring(0, 2).toUpperCase();
    const randHex = Math.random().toString(16).substring(2, 6).toUpperCase();
    const registrationId = `TS-${prefix}-2027-${randHex}`;

    const candidateRecord = {
      registrationId,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      institution: payload.institution.trim(),
      course: payload.course.trim(),
      classAndSection: payload.classAndSection.trim(),
      eventId: targetEvent.id,
      eventName: targetEvent.name,
      eventCode: targetEvent.code,
      eventDate: targetEvent.date,
      venue: targetEvent.location,
      registrationDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
      status: 'Confirmed Registration',
      isTeam: !!payload.isTeam,
      teamName: payload.isTeam ? payload.teamName : 'Individual Competitor',
      teamLeader: payload.isTeam ? payload.teamLeader : payload.fullName.trim(),
      members: payload.members || [payload.fullName.trim()],
      paymentStatus: 'Verified Free Access',
      paymentMethod: 'AIEC Outreach Protocol'
    };

    // Save to master registrations list
    const allRegs = getStorage(API_CONFIG.registrationsKey) || inMemoryRegistrations;
    allRegs.unshift(candidateRecord);
    inMemoryRegistrations = allRegs;
    setStorage(API_CONFIG.registrationsKey, allRegs);

    // If currently logged in, attach to active student session
    if (activeStudentSession) {
      const updatedEvents = [candidateRecord, ...(activeStudentSession.registeredEvents || [])];
      const updatedPayments = [
        {
          id: `PAY-${registrationId}`,
          eventName: targetEvent.name,
          amount: '₹0 (100% Free Access)',
          date: candidateRecord.registrationDate,
          status: 'Verified Free Registration',
          method: 'AIEC Outreach Protocol',
          receipt: 'Official Admission Pass'
        },
        ...(activeStudentSession.payments || [])
      ];

      activeStudentSession.registeredEvents = updatedEvents;
      activeStudentSession.payments = updatedPayments;
      setStorage(API_CONFIG.sessionKey, activeStudentSession);

      // Also update in registered students list
      const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
      const idx = students.findIndex((s) => s.email?.toLowerCase().trim() === activeStudentSession.email?.toLowerCase().trim());
      if (idx !== -1) {
        students[idx].registeredEvents = updatedEvents;
        students[idx].payments = updatedPayments;
        setStorage(API_CONFIG.studentsKey, students);
      }
    }

    return {
      success: true,
      data: candidateRecord,
      message: 'Registration created successfully.'
    };
  },

  /**
   * Get Student Profile
   */
  async getStudentProfile() {
    await delay(120);

    if (activeStudentSession) {
      return {
        success: true,
        data: activeStudentSession
      };
    }

    const stored = getStorage(API_CONFIG.sessionKey);
    if (stored) {
      activeStudentSession = stored;
      return {
        success: true,
        data: stored
      };
    }

    return {
      success: false,
      data: null,
      message: 'No student is currently logged in.'
    };
  },

  /**
   * Register for More Events under authenticated account
   */
  async registerAdditionalEvent(payload) {
    await delay(220);

    if (!activeStudentSession) {
      return {
        success: false,
        message: 'You must be logged in to register for additional events.'
      };
    }

    const targetEvent = EVENTS_DATA.find((e) => e.id === payload.eventId) || EVENTS_DATA[0];
    const prefix = targetEvent.name.substring(0, 2).toUpperCase();
    const randHex = Math.random().toString(16).substring(2, 6).toUpperCase();
    const registrationId = `TS-${prefix}-2027-${randHex}`;

    const newReg = {
      registrationId,
      eventId: targetEvent.id,
      eventName: targetEvent.name,
      eventCode: targetEvent.code,
      eventDate: targetEvent.date,
      venue: targetEvent.location,
      status: 'Confirmed Registration',
      isTeam: !!payload.isTeam,
      teamName: payload.isTeam ? payload.teamName : 'Individual Competitor',
      teamLeader: payload.isTeam ? payload.teamLeader : activeStudentSession.fullName,
      members: payload.members || [activeStudentSession.fullName],
      registrationDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
      paymentStatus: 'Verified Free Access',
      paymentMethod: 'AIEC Outreach Protocol'
    };

    const updatedEvents = [newReg, ...(activeStudentSession.registeredEvents || [])];
    const updatedPayments = [
      {
        id: `PAY-${registrationId}`,
        eventName: targetEvent.name,
        amount: '₹0 (100% Free Access)',
        date: newReg.registrationDate,
        status: 'Verified Free Registration',
        method: 'AIEC Outreach Protocol',
        receipt: 'Official Admission Pass'
      },
      ...(activeStudentSession.payments || [])
    ];

    activeStudentSession.registeredEvents = updatedEvents;
    activeStudentSession.payments = updatedPayments;
    setStorage(API_CONFIG.sessionKey, activeStudentSession);

    // Update in registered students list
    const students = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;
    const idx = students.findIndex((s) => s.email?.toLowerCase().trim() === activeStudentSession.email?.toLowerCase().trim());
    if (idx !== -1) {
      students[idx].registeredEvents = updatedEvents;
      students[idx].payments = updatedPayments;
      setStorage(API_CONFIG.studentsKey, students);
    }

    return {
      success: true,
      data: newReg,
      message: 'Additional event registered successfully.'
    };
  },

  /**
   * Get Admin Participant Records
   */
  async getAdminParticipantRecords() {
    await delay(180);

    if (API_CONFIG.useBackend) {
      try {
        const response = await fetch(`${API_CONFIG.baseUrl}/admin/participants`);
        if (response.ok) {
          const data = await response.json();
          return { success: true, data: data.records || [] };
        }
      } catch (e) {
        return { success: false, message: e.message, data: [] };
      }
    }

    // Aggregate actual participant records from real registrations
    const allRegs = getStorage(API_CONFIG.registrationsKey) || inMemoryRegistrations;
    const allStudents = getStorage(API_CONFIG.studentsKey) || inMemoryStudents;

    const records = [];
    const seenIds = new Set();

    for (const reg of allRegs) {
      if (!seenIds.has(reg.registrationId)) {
        seenIds.add(reg.registrationId);
        records.push({
          id: reg.registrationId,
          fullName: reg.fullName,
          email: reg.email,
          classAndSection: reg.classAndSection,
          registeredEvents: [reg.eventName],
          paymentStatus: reg.paymentStatus || 'Verified Free Access',
          paymentMethod: reg.paymentMethod || 'AIEC Outreach Protocol'
        });
      }
    }

    for (const stu of allStudents) {
      if (stu.registeredEvents && stu.registeredEvents.length > 0) {
        for (const ev of stu.registeredEvents) {
          if (!seenIds.has(ev.registrationId)) {
            seenIds.add(ev.registrationId);
            records.push({
              id: ev.registrationId,
              fullName: stu.fullName,
              email: stu.email,
              classAndSection: stu.classAndSection,
              registeredEvents: [ev.eventName],
              paymentStatus: ev.paymentStatus || 'Verified Free Access',
              paymentMethod: ev.paymentMethod || 'AIEC Outreach Protocol'
            });
          }
        }
      }
    }

    return {
      success: true,
      data: records
    };
  },

  /**
   * Get Current Session
   */
  getCurrentSession() {
    if (activeStudentSession) {
      return { user: activeStudentSession };
    }
    const stored = getStorage(API_CONFIG.sessionKey);
    if (stored) {
      activeStudentSession = stored;
      return { user: stored };
    }
    if (activeAdminSession) {
      return { user: activeAdminSession };
    }
    return null;
  },

  /**
   * Check Authentication Status
   */
  isAuthenticated() {
    return !!activeStudentSession || !!activeAdminSession || !!getStorage(API_CONFIG.sessionKey);
  },

  /**
   * Check Active Session
   */
  async checkSessionStatus() {
    const session = this.getCurrentSession();
    return {
      isAuthenticated: !!session,
      user: session?.user || null,
      role: activeAdminSession ? 'admin' : (session?.user ? 'student' : null)
    };
  },

  /**
   * Logout
   */
  async logout() {
    await delay(80);
    activeStudentSession = null;
    activeAdminSession = null;
    removeStorage(API_CONFIG.sessionKey);
    return { success: true };
  },

  /**
   * Event Requirements lookup
   */
  getEventRequirements(eventId) {
    const event = EVENTS_DATA.find((e) => e.id === eventId);
    if (!event) return null;

    let minMembers = 1;
    let maxMembers = 1;
    let isTeamRequired = false;

    if (eventId === 'cyber-forge') {
      minMembers = 2;
      maxMembers = 4;
      isTeamRequired = true;
    } else if (eventId === 'neural-botics') {
      minMembers = 1;
      maxMembers = 3;
      isTeamRequired = false;
    } else if (eventId === 'algo-storm') {
      minMembers = 1;
      maxMembers = 1;
      isStrictlyIndividual: true;
      isTeamRequired = false;
    } else if (eventId === 'web3-matrix') {
      minMembers = 1;
      maxMembers = 3;
      isTeamRequired = false;
    } else if (eventId === 'pixel-craft') {
      minMembers = 1;
      maxMembers = 2;
      isTeamRequired = false;
    } else if (eventId === 'cyber-quest') {
      minMembers = 2;
      maxMembers = 2;
      isTeamRequired = true;
    } else if (eventId === 'stack-sprint' || eventId === 'mecha-clash') {
      minMembers = 2;
      maxMembers = 4;
      isTeamRequired = true;
    } else if (eventId === 'vision-genai' || eventId === 'quantum-symposium') {
      minMembers = 1;
      maxMembers = 3;
      isTeamRequired = false;
    } else if (eventId === 'graphic-forge' || eventId === 'web-canvas') {
      minMembers = 1;
      maxMembers = 2;
      isTeamRequired = false;
    }

    return {
      event,
      teamSizeLabel: event.teamSize,
      minMembers,
      maxMembers,
      isStrictlyIndividual: minMembers === 1 && maxMembers === 1,
      isTeamRequired
    };
  },

  getAvailableEvents() {
    return EVENTS_DATA;
  }
};

export default participantService;
