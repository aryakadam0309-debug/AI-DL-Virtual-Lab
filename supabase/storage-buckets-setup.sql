-- Storage Buckets Configuration for CMS
-- Run this in Supabase SQL Editor or create buckets via Dashboard

-- Note: Buckets are typically created via Supabase Dashboard or API
-- This file documents the required bucket configuration

/*
Required Storage Buckets:

1. cms-documents (PRIVATE)
   - For uploaded source documents (PDF, DOC, PPT, etc.)
   - Only accessible by admins
   - File size limit: 50MB
   - Allowed MIME types: application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document,
     application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation, text/plain

2. cms-media (PUBLIC)
   - For extracted images, diagrams, figures
   - Public read access, admin write
   - File size limit: 10MB
   - Allowed MIME types: image/jpeg, image/png, image/gif, image/webp, image/svg+xml

To create these buckets:
1. Go to Supabase Dashboard → Storage
2. Click "New Bucket"
3. Configure as described above
4. Set up RLS policies as shown below
*/

-- RLS Policies for cms-documents bucket
-- (Apply via Dashboard → Storage → cms-documents → Policies)

-- Policy: Admins can upload documents
-- Target roles: authenticated
-- Policy definition:
-- (bucket_id = 'cms-documents') AND (public.is_admin())

-- Policy: Admins can read documents
-- Target roles: authenticated
-- Policy definition:
-- (bucket_id = 'cms-documents') AND (public.is_admin())

-- Policy: Admins can delete documents
-- Target roles: authenticated
-- Policy definition:
-- (bucket_id = 'cms-documents') AND (public.is_admin())


-- RLS Policies for cms-media bucket
-- (Apply via Dashboard → Storage → cms-media → Policies)

-- Policy: Public can read media
-- Target roles: anon, authenticated
-- Policy definition:
-- (bucket_id = 'cms-media')

-- Policy: Admins can upload media
-- Target roles: authenticated
-- Policy definition:
-- (bucket_id = 'cms-media') AND (public.is_admin())

-- Policy: Admins can delete media
-- Target roles: authenticated
-- Policy definition:
-- (bucket_id = 'cms-media') AND (public.is_admin())
