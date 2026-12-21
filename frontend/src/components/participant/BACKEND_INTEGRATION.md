# TECHNOSAPIENS 2027 — PARTICIPANT & ADMIN BACKEND INTEGRATION SPECIFICATION

> **DOCUMENT STATUS:** PROPOSED API CONTRACT (AWAITING CONFIRMATION FROM BACKEND TEAM)  
> **SCOPE:** Frontend ↔ Backend Integration for Registration, Login Gateway, Student Profile & Admin Dashboard  
> **ORGANIZER:** Artificial Intelligence & Electronics Club (AIEC)  
> **INSTITUTION:** Institute of Information Technology & Management (IITM), Janakpuri, New Delhi  

---

## 1. ARCHITECTURE & DIVISION OF RESPONSIBILITIES

### FRONTEND (COMPLETED IN THIS PHASE):
- **Registration Deck:** Streamlined candidate registration with unified `CLASS AND SECTION`, event preselection, dynamic team sizing for all 6 official deployments, and `VISIT YOUR PROFILE` routing. Main registration does NOT collect phone numbers or photos.
- **Two-Option Login Gateway:** Compact modal offering `STUDENT LOGIN` and `ADMIN LOGIN`.
- **First-Time Student Account Setup:** Secure association of candidate's Indian mobile number (+91) and password creation.
- **Student Password Recovery (OTP):** Mobile number entry -> 6-digit OTP verification -> New password creation.
- **Admin Password Recovery:** Authorization challenge restricted strictly to the originally registered owner number.
- **Full-Page Student Profile:** Dedicated full-page view displaying ONLY the 5 permitted fields (Full Name, Email, Class and Section, Payment Status, Payment Method), plus `REGISTER FOR MORE EVENTS`.
- **Private Administrator Dashboard:** Master directory displaying all candidates, emails, class/section, registered events, payment status, and payment method, with loading, empty, and integration-pending states.
- **Service Layer:** `src/services/participantService.js` acting as the single backend bridge.

### BACKEND TEAM RESPONSIBILITIES (PENDING INTEGRATION):
- Persistent relational database storage for participant profiles and registrations.
- Server-side password hashing (Argon2id or bcrypt).
- Indian SMS gateway integration (e.g. Twilio, MSG91) for single-use, time-limited OTP delivery.
- Server-side JWT session token generation and secure HTTP-only cookie management.
- Administrator shared password verification and designated developer owner number verification.
- Verified UPI payment webhooks / provider verification (Google Pay, PhonePe, Paytm, BHIM).
- Role-based authorization guaranteeing students only access their own profile and only authenticated admins access the master participant directory.

---

## 2. API CONFIGURATION

In `src/services/participantService.js`, the service is wired to Vite environment variables:

```bash
# In .env or production environment:
VITE_API_BASE_URL=https://api.technosapiens2027.iitmipu.ac.in/v1
```

Set `useBackend: true` in `API_CONFIG` once endpoints are live.

---

## 3. PROPOSED API CONTRACTS

### 3.1 Event Registration (No Phone, No Photo)

#### `POST /v1/registrations`
- **Request Body (from Frontend):**
```json
{
  "fullName": "Aryan Sharma",
  "email": "aryan.sharma@iitmipu.ac.in",
  "institution": "Institute of Information Technology & Management (IITM)",
  "course": "B.Tech Computer Science & Engineering",
  "classAndSection": "3rd Year - CSE B",
  "eventId": "cyber-forge",
  "eventName": "CYBER_FORGE",
  "isTeam": true,
  "teamName": "CYBER_NEXUS",
  "teamLeader": "Aryan Sharma",
  "members": ["Aryan Sharma", "Rohan Mehta", "Ananya Verma"]
}
```
- **Proposed Response (201 Created):**
```json
{
  "success": true,
  "registrationId": "TS-CF-2027-A91B",
  "fullName": "Aryan Sharma",
  "email": "aryan.sharma@iitmipu.ac.in",
  "classAndSection": "3rd Year - CSE B",
  "eventId": "cyber-forge",
  "eventName": "CYBER_FORGE",
  "eventDate": "FEBRUARY 2-3, 2027",
  "venue": "Innovation Hub & Computing Lab 4, IITM",
  "paymentStatus": "Free Registration Verified",
  "paymentMethod": "Not Required — Free Summit Access"
}
```

---

### 3.2 Student Authentication & Account Setup

#### `POST /v1/auth/student/login`
- **Request Body:**
```json
{
  "mobile": "+91 9876543210",
  "password": "studentSecurePassword"
}
```
- **Proposed Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "STU_2027_0492",
    "fullName": "Aryan Sharma",
    "email": "aryan.sharma@iitmipu.ac.in",
    "classAndSection": "3rd Year - CSE B",
    "paymentStatus": "Successfully Paid",
    "paymentMethod": "Google Pay UPI"
  }
}
```

#### `POST /v1/auth/student/setup` (First-Time Account Setup)
- **Request Body:**
```json
{
  "mobile": "+91 9876543210",
  "password": "studentSecurePassword",
  "registrationRef": "TS-CF-2027-A91B"
}
```
- **Proposed Response (201 Created):**
```json
{
  "success": true,
  "message": "Student account successfully configured."
}
```

---

### 3.3 Student Password Recovery (OTP Flow)

#### 1. Request OTP: `POST /v1/auth/student/forgot-password`
- **Request Body:** `{ "mobile": "+91 9876543210" }`
- **Response (200 OK):** `{ "success": true, "message": "OTP dispatched via SMS." }`

#### 2. Verify OTP: `POST /v1/auth/student/verify-otp`
- **Request Body:** `{ "mobile": "+91 9876543210", "otp": "492018" }`
- **Response (200 OK):** `{ "success": true, "verified": true }`

#### 3. Reset Password: `POST /v1/auth/student/reset-password`
- **Request Body:**
```json
{
  "mobile": "+91 9876543210",
  "otp": "492018",
  "newPassword": "newStudentSecurePassword"
}
```
- **Response (200 OK):** `{ "success": true, "message": "Password updated successfully." }`

---

### 3.4 Administrator Authentication & Owner Recovery

#### `POST /v1/auth/admin/login`
- **Request Body (Password ONLY, NO mobile):**
```json
{
  "password": "sharedAdminPassword2027"
}
```
- **Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin"
}
```

#### `POST /v1/auth/admin/request-owner-reset`
- **Headers:** None (Dispatches SMS challenge solely to the pre-registered developer owner mobile number on server).
- **Response (200 OK):**
```json
{
  "success": true,
  "message": "Authorization challenge sent to the registered owner number."
}
```

---

### 3.5 Student Profile (5 Permitted Fields Only)

#### `GET /v1/student/profile`
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):**
```json
{
  "fullName": "Aryan Sharma",
  "email": "aryan.sharma@iitmipu.ac.in",
  "classAndSection": "3rd Year - CSE B",
  "paymentStatus": "Successfully Paid",
  "paymentMethod": "Google Pay UPI",
  "registeredEvents": [
    {
      "registrationId": "TS-CF-2027-A91B",
      "eventName": "CYBER_FORGE",
      "eventCode": "EVENT_01",
      "date": "FEBRUARY 2-3, 2027",
      "venue": "Innovation Hub & Computing Lab 4, IITM"
    }
  ]
}
```

---

### 3.6 Administrator Master Participant Directory

#### `GET /v1/admin/participants`
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response (200 OK):**
```json
[
  {
    "id": "TS-CF-2027-A91B",
    "fullName": "Aryan Sharma",
    "email": "aryan.sharma@iitmipu.ac.in",
    "classAndSection": "3rd Year - CSE B",
    "registeredEvents": ["CYBER_FORGE"],
    "paymentStatus": "Successfully Paid",
    "paymentMethod": "Google Pay UPI"
  }
]
```

---

## 4. CONTACT & COORDINATION
- **AIEC Lead Developer:** Institute of Information Technology & Management (IITM), Janakpuri, New Delhi
- **Support:** `aiec@iitmipu.ac.in`
