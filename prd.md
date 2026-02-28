# MediCore - Frontend PRD
# (For Antigravity AI Code Editor)

---

## WHAT IS MEDICORE

MediCore is a Clinic Management SaaS platform.
It has 4 user roles: Admin, Doctor, Receptionist, Patient.
Currently this is a complete frontend React application
built with React.js and Tailwind CSS.
Everything is mock/dummy data — no backend connected yet.

---

## PAGES THAT ARE BUILT

### 1. Landing Page
- Hero section with gradient background
- Features section (6 feature cards)
- Pricing section (Free vs Pro plans)
- Testimonials section
- Navbar with Login button
- Footer

### 2. Login Page
- Email + password form
- Role selector dropdown
- Demo credentials shown
- Loading state on button

### 3. Admin Dashboard
- Stats cards (Total Patients, Doctors, Appointments, Revenue)
- Bar chart: Monthly appointments
- Pie chart: Top diagnoses
- Line chart: Patient growth
- Manage Doctors page (table + add doctor modal)
- Manage Receptionists page
- Analytics page (full charts)
- Subscription Plans page (Free vs Pro cards)

### 4. Doctor Dashboard
- Stats cards (Today appointments, patients, prescriptions)
- Today's schedule timeline
- My Appointments page (filter by status)
- Patient Profile with Medical History Timeline
- Write Prescription page (dynamic medicine rows)
- AI Assistant page (Symptom Checker + Prescription Explainer)
- My Stats page (personal charts)

### 5. Receptionist Dashboard
- Stats cards
- Register Patient form
- Book Appointment (3 step form with progress bar)
- Daily Schedule timeline view
- Patient List with search

### 6. Patient Dashboard
- Welcome card
- My Profile page
- My Appointments page
- My Prescriptions page
- Download Prescription PDF button
- AI Explanation page

---

## CURRENT STATE OF FRONTEND

- All pages show hardcoded dummy data
- Login form does not actually authenticate
- Forms submit but data goes nowhere
- Charts show static numbers
- PDF downloads with dummy data
- No routing guards (any user can access any page)
- No real auth context

---

## DUMMY DATA BEING USED

### Patients:
Ahmed Ali, Fatima Khan, Muhammad Hassan, 
Sara Malik, Zainab Hussain, Omar Sheikh

### Doctors:
Dr. Aryan Malik (Cardiologist)
Dr. Sara Ahmed (General Physician)
Dr. Hassan Raza (Neurologist)
Dr. Nadia Khan (Pediatrician)

### Medicines:
Paracetamol 500mg, Amoxicillin 250mg, 
Metformin 500mg, Omeprazole 20mg

### Appointment Statuses:
pending (yellow badge)
confirmed (blue badge)
completed (green badge)
cancelled (red badge)

---

## DESIGN SYSTEM

- Primary Color: Deep Blue (#1e40af)
- Success Color: Emerald Green (#10b981)
- Background: Light Gray (#f8fafc)
- Sidebar: Dark Navy (#0f172a)
- Font: Inter
- Border Radius: rounded-xl on cards
- Shadows: subtle drop shadows
- Badges: color coded by status

---

## FOLDER STRUCTURE

/src
  /pages
    /auth
      Login.jsx
    /admin
      Dashboard.jsx
      ManageDoctors.jsx
      ManageReceptionists.jsx
      Analytics.jsx
      Plans.jsx
    /doctor
      Dashboard.jsx
      Appointments.jsx
      Patients.jsx
      WritePrescription.jsx
      AIAssistant.jsx
      MyStats.jsx
    /receptionist
      Dashboard.jsx
      RegisterPatient.jsx
      BookAppointment.jsx
      DailySchedule.jsx
      PatientList.jsx
    /patient
      Dashboard.jsx
      Profile.jsx
      Appointments.jsx
      Prescriptions.jsx
      AIExplanation.jsx
  /components
    Sidebar.jsx
    Navbar.jsx
    ProtectedRoute.jsx
    SkeletonLoader.jsx
    Toast.jsx
    PDFGenerator.jsx
    Timeline.jsx
    Charts.jsx
  /context
    AuthContext.jsx
  /lib
    supabase.js (empty for now)
  /utils
    helpers.js

---

## WHAT NEEDS TO BE DONE NEXT

Backend integration is pending.
For now just understand this frontend structure.
Do not change any UI or CSS.
Just read and understand the project.
Backend will be connected later via Supabase.