-- AI-DL Virtual Lab: Team Management System
-- Adds team member and faculty profiles for the Team page

-- Ensure pgcrypto extension is available
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create or replace the is_admin() function (in case it doesn't exist yet)
-- This function checks whether the current user has admin role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- 1. Faculty profiles (Sir and future faculty leads)
CREATE TABLE IF NOT EXISTS public.team_faculty (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  designation text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  profile_image_url text NOT NULL DEFAULT '',
  website_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  public_email text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Team members (students)
CREATE TABLE IF NOT EXISTS public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  team_category text NOT NULL DEFAULT 'development'
    CHECK (team_category IN ('development', 'ml', 'content_development')),
  membership_status text NOT NULL DEFAULT 'current'
    CHECK (membership_status IN ('current', 'past')),
  role text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  contribution text NOT NULL DEFAULT '',
  profile_image_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  public_email text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable row-level security
ALTER TABLE public.team_faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Public users can read published faculty profiles
CREATE POLICY "Public can read published faculty"
ON public.team_faculty
FOR SELECT
TO anon, authenticated
USING (is_published = true);

-- Admins can manage all faculty profiles
CREATE POLICY "Admins manage faculty"
ON public.team_faculty
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Public users can read published team members
CREATE POLICY "Public can read published members"
ON public.team_members
FOR SELECT
TO anon, authenticated
USING (is_published = true);

-- Admins can manage all team members
CREATE POLICY "Admins manage members"
ON public.team_members
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Grant table permissions
GRANT SELECT ON public.team_faculty TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.team_faculty TO authenticated;

GRANT SELECT ON public.team_members TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.team_members TO authenticated;

-- Useful indexes
CREATE INDEX IF NOT EXISTS team_faculty_published_idx
ON public.team_faculty(is_published, display_order);

CREATE INDEX IF NOT EXISTS team_members_status_idx
ON public.team_members(membership_status, is_published, display_order);

CREATE INDEX IF NOT EXISTS team_members_category_idx
ON public.team_members(team_category, membership_status);

-- Insert the 20 past team members from the previous website
INSERT INTO public.team_members
  (full_name, membership_status, team_category, is_published, display_order)
VALUES
  ('Rajas Bhope', 'past', 'development', true, 1),
  ('Karan Shah', 'past', 'development', true, 2),
  ('Vedant Jolly', 'past', 'development', true, 3),
  ('Mohsin Chougale', 'past', 'ml', true, 4),
  ('Sachin Bagoriya', 'past', 'ml', true, 5),
  ('Gauri Pethkar', 'past', 'content_development', true, 6),
  ('Pranati Bharadkar', 'past', 'content_development', true, 7),
  ('Guruprasad Parasnis', 'past', 'development', true, 8),
  ('Rishabh Jain', 'past', 'ml', true, 9),
  ('Adish Padalia', 'past', 'development', true, 10),
  ('Sara Gawade', 'past', 'content_development', true, 11),
  ('Jinang Gandhi', 'past', 'ml', true, 12),
  ('Shreya Oak', 'past', 'content_development', true, 13),
  ('Om Shah', 'past', 'development', true, 14),
  ('Rajat Shenoy', 'past', 'ml', true, 15),
  ('Arnab Ghorai', 'past', 'development', true, 16),
  ('Tania Rajabally', 'past', 'content_development', true, 17),
  ('Jeet Mishra', 'past', 'ml', true, 18),
  ('Aumkar Gadekar', 'past', 'development', true, 19),
  ('Riya Dichwalkar', 'past', 'content_development', true, 20)
ON CONFLICT DO NOTHING;

-- Create placeholder entries for 3 current members in each team (9 total)
-- Admin can edit these with actual names and information
INSERT INTO public.team_members
  (full_name, membership_status, team_category, role, is_published, display_order)
VALUES
  -- Development Team
  ('Development Member 1', 'current', 'development', 'Full Stack Developer', false, 101),
  ('Development Member 2', 'current', 'development', 'Frontend Developer', false, 102),
  ('Development Member 3', 'current', 'development', 'Backend Developer', false, 103),
  -- ML Team
  ('ML Member 1', 'current', 'ml', 'ML Engineer', false, 201),
  ('ML Member 2', 'current', 'ml', 'Data Scientist', false, 202),
  ('ML Member 3', 'current', 'ml', 'ML Researcher', false, 203),
  -- Content Development Team
  ('Content Member 1', 'current', 'content_development', 'Technical Writer', false, 301),
  ('Content Member 2', 'current', 'content_development', 'Content Developer', false, 302),
  ('Content Member 3', 'current', 'content_development', 'Educational Designer', false, 303)
ON CONFLICT DO NOTHING;

-- Create placeholder faculty entry for Sir with complete details
INSERT INTO public.team_faculty
  (full_name, designation, bio, profile_image_url, website_url, is_published, display_order)
VALUES
  (
    'Prof. Dhananjay R. Kalbande',
    'Founder & Mentor',
    'Prof. Dhananjay R. Kalbande is the visionary behind the AI-DL Virtual Lab project. With extensive experience in computer science education and research, he has guided numerous students in exploring artificial intelligence and deep learning. His mentorship and leadership have been instrumental in creating this comprehensive learning platform for SPIT students.',
    '/placeholder-user.jpg',
    'https://drkalbande.in',
    true,
    1
  )
ON CONFLICT DO NOTHING;
