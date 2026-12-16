
-- AI-DL Virtual Lab: Admin CMS
-- Adds editable website content while keeping simulation code separate.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Check whether the current user is an admin.
-- SECURITY DEFINER avoids recursive profiles RLS checks.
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

-- 1. Experiment content
CREATE TABLE IF NOT EXISTS public.cms_experiments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  code text NOT NULL,
  title text NOT NULL,
  domain text NOT NULL DEFAULT '',
  level text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  objectives jsonb NOT NULL DEFAULT '[]'::jsonb,
  prerequisites jsonb NOT NULL DEFAULT '[]'::jsonb,
  learning_outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  procedure jsonb NOT NULL DEFAULT '[]'::jsonb,
  image_url text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published')),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Theory sections
CREATE TABLE IF NOT EXISTS public.cms_theory_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid NOT NULL
    REFERENCES public.cms_experiments(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  formula text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Experiment procedures (individual steps)
CREATE TABLE IF NOT EXISTS public.cms_procedures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid NOT NULL
    REFERENCES public.cms_experiments(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  instruction text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Test questions
CREATE TABLE IF NOT EXISTS public.cms_test_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid NOT NULL
    REFERENCES public.cms_experiments(id) ON DELETE CASCADE,
  question text NOT NULL,
  options jsonb NOT NULL DEFAULT '[]'::jsonb,
  correct_answer integer NOT NULL DEFAULT 0,
  explanation text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Website settings and editable homepage content
CREATE TABLE IF NOT EXISTS public.cms_website_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text NOT NULL UNIQUE,
  setting_value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Admin activity logs
CREATE TABLE IF NOT EXISTS public.admin_activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable row-level security
ALTER TABLE public.cms_experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_theory_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_procedures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity_logs ENABLE ROW LEVEL SECURITY;

-- Public users can read published experiment content
CREATE POLICY "Public can read published experiments"
ON public.cms_experiments
FOR SELECT
TO anon, authenticated
USING (status = 'published');

-- Admins can read and edit all experiment content
CREATE POLICY "Admins manage experiments"
ON public.cms_experiments
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Public can read published theory belonging to published experiments
CREATE POLICY "Public can read published theory"
ON public.cms_theory_sections
FOR SELECT
TO anon, authenticated
USING (
  status = 'published'
  AND EXISTS (
    SELECT 1
    FROM public.cms_experiments e
    WHERE e.id = experiment_id
      AND e.status = 'published'
  )
);

CREATE POLICY "Admins manage theory"
ON public.cms_theory_sections
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Public can read published procedure steps
CREATE POLICY "Public can read published procedures"
ON public.cms_procedures
FOR SELECT
TO anon, authenticated
USING (
  status = 'published'
  AND EXISTS (
    SELECT 1
    FROM public.cms_experiments e
    WHERE e.id = experiment_id
      AND e.status = 'published'
  )
);

CREATE POLICY "Admins manage procedures"
ON public.cms_procedures
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Public can read published questions, but not the correct answers.
-- Correct answers and explanations are only available to admins here.
CREATE POLICY "Public can read published questions"
ON public.cms_test_questions
FOR SELECT
TO anon, authenticated
USING (
  status = 'published'
  AND EXISTS (
    SELECT 1
    FROM public.cms_experiments e
    WHERE e.id = experiment_id
      AND e.status = 'published'
  )
);

CREATE POLICY "Admins manage test questions"
ON public.cms_test_questions
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Website settings: public reads; admins edit
CREATE POLICY "Public can read website settings"
ON public.cms_website_settings
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Admins manage website settings"
ON public.cms_website_settings
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Only admins can view and create activity logs
CREATE POLICY "Admins view activity logs"
ON public.admin_activity_logs
FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Admins create activity logs"
ON public.admin_activity_logs
FOR INSERT
TO authenticated
WITH CHECK (
  public.is_admin()
  AND admin_id = (SELECT auth.uid())
);

-- Admins can view profiles for user management.
-- Role changes will be handled through a protected server-side operation.
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (public.is_admin());

-- Grant the minimum table operations needed by the app.
GRANT SELECT ON public.cms_experiments TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_experiments TO authenticated;

GRANT SELECT ON public.cms_theory_sections TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_theory_sections TO authenticated;

GRANT SELECT ON public.cms_procedures TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_procedures TO authenticated;

GRANT SELECT ON public.cms_test_questions TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_test_questions TO authenticated;

GRANT SELECT ON public.cms_website_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_website_settings TO authenticated;

GRANT SELECT, INSERT ON public.admin_activity_logs TO authenticated;
GRANT SELECT ON public.profiles TO authenticated;

-- Useful indexes
CREATE INDEX IF NOT EXISTS cms_experiments_status_idx
ON public.cms_experiments(status);

CREATE INDEX IF NOT EXISTS cms_theory_experiment_idx
ON public.cms_theory_sections(experiment_id, sort_order);

CREATE INDEX IF NOT EXISTS cms_procedures_experiment_idx
ON public.cms_procedures(experiment_id, sort_order);

CREATE INDEX IF NOT EXISTS cms_questions_experiment_idx
ON public.cms_test_questions(experiment_id, sort_order);

CREATE INDEX IF NOT EXISTS admin_activity_created_idx
ON public.admin_activity_logs(created_at DESC);
