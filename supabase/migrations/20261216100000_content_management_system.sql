-- AI-DL Virtual Lab: Comprehensive Content Management System
-- Document import, structured content sections, and publishing workflow

-- Content sections table: stores all experiment content by section type
CREATE TABLE IF NOT EXISTS public.cms_content_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid NOT NULL
    REFERENCES public.cms_experiments(id) ON DELETE CASCADE,
  section_type text NOT NULL
    CHECK (section_type IN (
      'aim', 'learning_objectives', 'prerequisites_detail', 'introduction',
      'theory', 'mathematical_background', 'equations', 'algorithm',
      'architecture', 'block_diagram', 'flowchart', 'required_inputs',
      'procedure', 'simulation_instructions', 'observation_table',
      'sample_calculations', 'results', 'discussion', 'applications',
      'advantages_limitations', 'conclusion', 'viva_questions', 'quiz', 'references'
    )),
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  rich_content jsonb DEFAULT '{}'::jsonb, -- For tables, formulas, structured data
  images jsonb DEFAULT '[]'::jsonb, -- Array of image URLs with captions
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  source_document_id uuid REFERENCES public.cms_source_documents(id) ON DELETE SET NULL,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Source documents table: tracks uploaded documents
CREATE TABLE IF NOT EXISTS public.cms_source_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id uuid REFERENCES public.cms_experiments(id) ON DELETE SET NULL,
  filename text NOT NULL,
  original_filename text NOT NULL,
  file_type text NOT NULL, -- pdf, docx, pptx, txt, etc.
  file_size bigint NOT NULL,
  storage_path text NOT NULL, -- Supabase Storage path
  upload_status text NOT NULL DEFAULT 'pending'
    CHECK (upload_status IN ('pending', 'processing', 'completed', 'failed')),
  extraction_status text NOT NULL DEFAULT 'pending'
    CHECK (extraction_status IN ('pending', 'in_progress', 'completed', 'failed', 'needs_review')),
  extraction_errors jsonb DEFAULT '[]'::jsonb, -- Array of error messages
  extracted_sections jsonb DEFAULT '[]'::jsonb, -- Which sections were found
  missing_sections jsonb DEFAULT '[]'::jsonb, -- Which sections are missing
  document_metadata jsonb DEFAULT '{}'::jsonb, -- Page count, etc.
  admin_notes text DEFAULT '',
  uploaded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Document content extracts: raw extracted content before admin review
CREATE TABLE IF NOT EXISTS public.cms_document_extracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_document_id uuid NOT NULL
    REFERENCES public.cms_source_documents(id) ON DELETE CASCADE,
  experiment_id uuid REFERENCES public.cms_experiments(id) ON DELETE SET NULL,
  section_type text NOT NULL,
  extracted_title text NOT NULL DEFAULT '',
  extracted_content text NOT NULL DEFAULT '',
  extracted_rich_content jsonb DEFAULT '{}'::jsonb,
  extracted_images jsonb DEFAULT '[]'::jsonb,
  source_page_numbers text DEFAULT '', -- e.g., "1-3, 5"
  confidence_score float DEFAULT 0.0, -- 0.0 to 1.0
  needs_review boolean DEFAULT false,
  review_notes text DEFAULT '',
  approved_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Media library: uploaded images, diagrams, etc.
CREATE TABLE IF NOT EXISTS public.cms_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  original_filename text NOT NULL,
  file_type text NOT NULL,
  file_size bigint NOT NULL,
  storage_path text NOT NULL,
  alt_text text DEFAULT '',
  caption text DEFAULT '',
  experiment_id uuid REFERENCES public.cms_experiments(id) ON DELETE SET NULL,
  source_document_id uuid REFERENCES public.cms_source_documents(id) ON DELETE SET NULL,
  uploaded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable row-level security
ALTER TABLE public.cms_content_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_source_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_document_extracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_media ENABLE ROW LEVEL SECURITY;

-- Public can read published content sections
CREATE POLICY "Public can read published content sections"
ON public.cms_content_sections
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

CREATE POLICY "Admins manage content sections"
ON public.cms_content_sections
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Only admins can access source documents
CREATE POLICY "Admins manage source documents"
ON public.cms_source_documents
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Only admins can access document extracts
CREATE POLICY "Admins manage document extracts"
ON public.cms_document_extracts
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Public can read published media
CREATE POLICY "Public can read media"
ON public.cms_media
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Admins manage media"
ON public.cms_media
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Grant permissions
GRANT SELECT ON public.cms_content_sections TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_content_sections TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.cms_source_documents TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cms_document_extracts TO authenticated;

GRANT SELECT ON public.cms_media TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cms_media TO authenticated;

-- Indexes
CREATE INDEX IF NOT EXISTS cms_content_sections_experiment_idx
ON public.cms_content_sections(experiment_id, section_type, sort_order);

CREATE INDEX IF NOT EXISTS cms_content_sections_status_idx
ON public.cms_content_sections(status);

CREATE INDEX IF NOT EXISTS cms_source_documents_experiment_idx
ON public.cms_source_documents(experiment_id);

CREATE INDEX IF NOT EXISTS cms_source_documents_status_idx
ON public.cms_source_documents(upload_status, extraction_status);

CREATE INDEX IF NOT EXISTS cms_document_extracts_source_idx
ON public.cms_document_extracts(source_document_id);

CREATE INDEX IF NOT EXISTS cms_media_experiment_idx
ON public.cms_media(experiment_id);

-- Storage buckets setup (run separately via Supabase Dashboard or API)
-- Bucket: cms-documents (private, admin only)
-- Bucket: cms-media (public read)

COMMENT ON TABLE public.cms_content_sections IS 'Structured content sections for experiments';
COMMENT ON TABLE public.cms_source_documents IS 'Tracks uploaded academic documents';
COMMENT ON TABLE public.cms_document_extracts IS 'Raw extracted content before admin review';
COMMENT ON TABLE public.cms_media IS 'Media library for images, diagrams, and figures';
