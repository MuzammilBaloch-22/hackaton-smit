-- Delete All Dummy Data from MediCore Database
-- This will remove all existing records from all tables
-- Run this in Supabase SQL Editor

-- Delete in correct order (child tables first, then parent tables)

-- Step 1: Delete medical history
DELETE FROM medical_history;

-- Step 2: Delete prescriptions
DELETE FROM prescriptions;

-- Step 3: Delete appointments
DELETE FROM appointments;

-- Step 4: Delete role-specific tables
DELETE FROM receptionists;
DELETE FROM patients;
DELETE FROM doctors;

-- Step 5: Delete all users (this will cascade delete everything due to foreign keys)
DELETE FROM users;

-- Verify deletion
SELECT 'All data deleted successfully!' AS status;

-- Check row counts (should all be 0)
SELECT 
  (SELECT COUNT(*) FROM users) as users_count,
  (SELECT COUNT(*) FROM doctors) as doctors_count,
  (SELECT COUNT(*) FROM patients) as patients_count,
  (SELECT COUNT(*) FROM receptionists) as receptionists_count,
  (SELECT COUNT(*) FROM appointments) as appointments_count,
  (SELECT COUNT(*) FROM prescriptions) as prescriptions_count,
  (SELECT COUNT(*) FROM medical_history) as medical_history_count;
