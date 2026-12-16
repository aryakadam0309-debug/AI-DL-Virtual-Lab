-- AI-DL Virtual Lab: Create Administrator Account
-- Run this in Supabase SQL Editor AFTER creating the user in Supabase Auth

-- ============================================================================
-- INSTRUCTIONS:
-- 1. Go to Supabase Dashboard → Authentication → Users
-- 2. Click "Add User" (or "Invite User")
-- 3. Enter email and password (or send invite email)
-- 4. Enable "Auto Confirm User" if using manual password
-- 5. Copy the User ID (UUID) that appears
-- 6. Replace 'YOUR_USER_ID_HERE' below with that UUID
-- 7. Replace 'Full Name Here' with the actual administrator name
-- 8. Run this script in SQL Editor
-- ============================================================================

-- Method 1: If profile already exists (from trigger), just update the role
UPDATE public.profiles
SET
    role = 'admin',
    full_name = 'Full Name Here',  -- Replace with actual name
    updated_at = now()
WHERE id = 'YOUR_USER_ID_HERE';     -- Replace with actual user UUID

-- Method 2: If profile doesn't exist, create it with admin role
-- (This will run only if the UPDATE above affected 0 rows)
INSERT INTO public.profiles (id, full_name, role, created_at, updated_at)
VALUES (
    'YOUR_USER_ID_HERE',            -- Replace with actual user UUID
    'Full Name Here',               -- Replace with actual name
    'admin',
    now(),
    now()
)
ON CONFLICT (id) DO UPDATE
SET
    role = 'admin',
    full_name = EXCLUDED.full_name,
    updated_at = now();

-- Verify the admin account was created
SELECT
    id,
    full_name,
    role,
    created_at,
    updated_at
FROM public.profiles
WHERE id = 'YOUR_USER_ID_HERE';     -- Replace with actual user UUID

-- Expected output:
-- id: (your UUID)
-- full_name: (the name you entered)
-- role: admin
-- created_at: (timestamp)
-- updated_at: (timestamp)

-- ============================================================================
-- NEXT STEPS:
-- 1. Verify the query returned one row with role = 'admin'
-- 2. Share the login credentials with the administrator:
--    - URL: https://your-domain.com/admin/login
--    - Email: (the email from step 2 above)
--    - Password: (the password from step 3 above)
-- 3. Test the login
-- 4. Navigate to /admin/experiments and click "Sync All Experiments"
-- ============================================================================

-- Additional admin account (if needed)
-- Uncomment and modify the section below to create additional admins

/*
INSERT INTO public.profiles (id, full_name, role, created_at, updated_at)
VALUES (
    'SECOND_USER_ID_HERE',
    'Second Admin Name',
    'admin',
    now(),
    now()
)
ON CONFLICT (id) DO UPDATE
SET
    role = 'admin',
    full_name = EXCLUDED.full_name,
    updated_at = now();
*/

-- ============================================================================
-- REVOKE ADMIN ACCESS (if needed)
-- Run this to remove admin privileges from a user
-- ============================================================================

/*
UPDATE public.profiles
SET
    role = 'student',
    updated_at = now()
WHERE id = 'USER_ID_TO_DEMOTE';
*/

-- ============================================================================
-- LIST ALL ADMIN USERS
-- ============================================================================

SELECT
    p.id,
    p.full_name,
    p.role,
    p.created_at,
    au.email,
    au.email_confirmed_at,
    au.last_sign_in_at
FROM public.profiles p
LEFT JOIN auth.users au ON p.id = au.id
WHERE p.role = 'admin'
ORDER BY p.created_at DESC;
