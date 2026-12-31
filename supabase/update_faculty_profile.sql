-- Update Prof. Kalbande's profile with complete details
-- Run this in Supabase SQL Editor to fix the faculty entry

UPDATE public.team_faculty
SET
  bio = 'Prof. Dhananjay R. Kalbande is the visionary behind the AI-DL Virtual Lab project. With extensive experience in computer science education and research, he has guided numerous students in exploring artificial intelligence and deep learning.',
  profile_image_url = '/placeholder-user.jpg',
  is_published = true,
  updated_at = now()
WHERE full_name = 'Prof. Dhananjay R. Kalbande';

-- Verify the update
SELECT
  full_name,
  designation,
  bio,
  profile_image_url,
  website_url,
  is_published
FROM public.team_faculty
WHERE full_name = 'Prof. Dhananjay R. Kalbande';
