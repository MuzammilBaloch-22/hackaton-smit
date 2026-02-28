-- MediCore Database Schema for Supabase
-- Copy this entire script and paste in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- Table 1: users (Main users table)
-- =============================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'doctor', 'receptionist', 'patient')),
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 2: doctors
-- =============================================
CREATE TABLE doctors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    specialization TEXT NOT NULL,
    qualification TEXT NOT NULL,
    experience_years INTEGER NOT NULL,
    consultation_fee NUMERIC(10, 2) NOT NULL,
    available_days TEXT[] DEFAULT ARRAY['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 3: patients
-- =============================================
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date_of_birth DATE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    blood_group TEXT,
    address TEXT,
    emergency_contact TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 4: receptionists
-- =============================================
CREATE TABLE receptionists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    shift_timing TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 5: appointments
-- =============================================
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    reason TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 6: prescriptions
-- =============================================
CREATE TABLE prescriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
    diagnosis TEXT NOT NULL,
    medicines JSONB NOT NULL,
    instructions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Table 7: medical_history
-- =============================================
CREATE TABLE medical_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    condition TEXT NOT NULL,
    diagnosed_date DATE NOT NULL,
    treatment TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- Indexes for better performance
-- =============================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_doctors_user_id ON doctors(user_id);
CREATE INDEX idx_patients_user_id ON patients(user_id);
CREATE INDEX idx_appointments_patient_id ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor_id ON appointments(doctor_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_prescriptions_patient_id ON prescriptions(patient_id);
CREATE INDEX idx_prescriptions_doctor_id ON prescriptions(doctor_id);
CREATE INDEX idx_medical_history_patient_id ON medical_history(patient_id);

-- =============================================
-- Updated_at trigger function
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- Row Level Security (RLS) Policies
-- =============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE receptionists ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_history ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view their own data" ON users
    FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "Admins can view all users" ON users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin'
        )
    );

-- Doctors table policies
CREATE POLICY "Anyone can view doctors" ON doctors FOR SELECT USING (true);

CREATE POLICY "Admins can manage doctors" ON doctors
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin'
        )
    );

-- Patients table policies
CREATE POLICY "Patients can view their own data" ON patients
    FOR SELECT USING (
        user_id::text = auth.uid()::text
    );

CREATE POLICY "Doctors can view their patients" ON patients
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('doctor', 'admin', 'receptionist')
        )
    );

-- Appointments table policies
CREATE POLICY "Users can view their own appointments" ON appointments
    FOR SELECT USING (
        patient_id IN (SELECT id FROM patients WHERE user_id::text = auth.uid()::text)
        OR doctor_id IN (SELECT id FROM doctors WHERE user_id::text = auth.uid()::text)
        OR EXISTS (SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('admin', 'receptionist'))
    );

CREATE POLICY "Receptionists and admins can create appointments" ON appointments
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('admin', 'receptionist')
        )
    );

CREATE POLICY "Authorized users can update appointments" ON appointments
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('admin', 'receptionist', 'doctor')
        )
    );

-- Prescriptions table policies
CREATE POLICY "Users can view their own prescriptions" ON prescriptions
    FOR SELECT USING (
        patient_id IN (SELECT id FROM patients WHERE user_id::text = auth.uid()::text)
        OR doctor_id IN (SELECT id FROM doctors WHERE user_id::text = auth.uid()::text)
        OR EXISTS (SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin')
    );

CREATE POLICY "Doctors can create prescriptions" ON prescriptions
    FOR INSERT WITH CHECK (
        doctor_id IN (SELECT id FROM doctors WHERE user_id::text = auth.uid()::text)
        OR EXISTS (SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin')
    );

-- Medical history policies
CREATE POLICY "Patients can view their own medical history" ON medical_history
    FOR SELECT USING (
        patient_id IN (SELECT id FROM patients WHERE user_id::text = auth.uid()::text)
        OR EXISTS (SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('doctor', 'admin'))
    );

CREATE POLICY "Doctors and admins can manage medical history" ON medical_history
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role IN ('doctor', 'admin')
        )
    );

-- =============================================
-- Insert dummy/seed data
-- =============================================

-- Insert admin user
INSERT INTO users (email, password, full_name, role, phone) VALUES
('admin@medicore.com', 'admin123', 'Admin User', 'admin', '+92-300-1234567');

-- Insert doctors
INSERT INTO users (email, password, full_name, role, phone) VALUES
('aryan.malik@medicore.com', 'doctor123', 'Dr. Aryan Malik', 'doctor', '+92-300-1111111'),
('sara.ahmed@medicore.com', 'doctor123', 'Dr. Sara Ahmed', 'doctor', '+92-300-2222222'),
('hassan.raza@medicore.com', 'doctor123', 'Dr. Hassan Raza', 'doctor', '+92-300-3333333'),
('nadia.khan@medicore.com', 'doctor123', 'Dr. Nadia Khan', 'doctor', '+92-300-4444444');

-- Insert doctor details
INSERT INTO doctors (user_id, specialization, qualification, experience_years, consultation_fee) 
SELECT id, 'Cardiologist', 'MBBS, MD Cardiology', 10, 2000 FROM users WHERE email = 'aryan.malik@medicore.com';

INSERT INTO doctors (user_id, specialization, qualification, experience_years, consultation_fee) 
SELECT id, 'General Physician', 'MBBS', 5, 1000 FROM users WHERE email = 'sara.ahmed@medicore.com';

INSERT INTO doctors (user_id, specialization, qualification, experience_years, consultation_fee) 
SELECT id, 'Neurologist', 'MBBS, MD Neurology', 12, 2500 FROM users WHERE email = 'hassan.raza@medicore.com';

INSERT INTO doctors (user_id, specialization, qualification, experience_years, consultation_fee) 
SELECT id, 'Pediatrician', 'MBBS, DCH', 8, 1500 FROM users WHERE email = 'nadia.khan@medicore.com';

-- Insert receptionist
INSERT INTO users (email, password, full_name, role, phone) VALUES
('receptionist@medicore.com', 'recep123', 'Ayesha Receptionist', 'receptionist', '+92-300-5555555');

INSERT INTO receptionists (user_id, shift_timing)
SELECT id, 'Morning (8 AM - 4 PM)' FROM users WHERE email = 'receptionist@medicore.com';

-- Insert patients
INSERT INTO users (email, password, full_name, role, phone) VALUES
('ahmed.ali@patient.com', 'patient123', 'Ahmed Ali', 'patient', '+92-301-1111111'),
('fatima.khan@patient.com', 'patient123', 'Fatima Khan', 'patient', '+92-301-2222222'),
('muhammad.hassan@patient.com', 'patient123', 'Muhammad Hassan', 'patient', '+92-301-3333333'),
('sara.malik@patient.com', 'patient123', 'Sara Malik', 'patient', '+92-301-4444444');

-- Insert patient details
INSERT INTO patients (user_id, date_of_birth, gender, blood_group, address, emergency_contact)
SELECT id, '1990-05-15', 'Male', 'O+', 'Karachi, Pakistan', '+92-302-1111111' FROM users WHERE email = 'ahmed.ali@patient.com';

INSERT INTO patients (user_id, date_of_birth, gender, blood_group, address, emergency_contact)
SELECT id, '1985-08-22', 'Female', 'A+', 'Lahore, Pakistan', '+92-302-2222222' FROM users WHERE email = 'fatima.khan@patient.com';

INSERT INTO patients (user_id, date_of_birth, gender, blood_group, address, emergency_contact)
SELECT id, '1995-03-10', 'Male', 'B+', 'Islamabad, Pakistan', '+92-302-3333333' FROM users WHERE email = 'muhammad.hassan@patient.com';

INSERT INTO patients (user_id, date_of_birth, gender, blood_group, address, emergency_contact)
SELECT id, '1992-11-30', 'Female', 'AB+', 'Karachi, Pakistan', '+92-302-4444444' FROM users WHERE email = 'sara.malik@patient.com';

-- Success message
SELECT 'Database schema created successfully! All tables, policies, and seed data inserted.' AS status;
