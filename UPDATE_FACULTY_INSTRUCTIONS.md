# Update Faculty Profile - Quick Fix

Since you already ran the migration, follow these steps to update Prof. Kalbande's profile:

## Step 1: Update Database

Run this SQL in Supabase Dashboard → SQL Editor:

```sql
UPDATE public.team_faculty
SET
  bio = 'Prof. Dhananjay R. Kalbande is the visionary behind the AI-DL Virtual Lab project. With extensive experience in computer science education and research, he has guided numerous students in exploring artificial intelligence and deep learning.',
  profile_image_url = '/placeholder-user.jpg',
  is_published = true,
  updated_at = now()
WHERE full_name = 'Prof. Dhananjay R. Kalbande';
```

**Or use the prepared file**: `supabase/update_faculty_profile.sql`

## Step 2: Add Prof. Kalbande's Photo

### Option A: Add photo to public folder (Recommended)

1. Create folder: `public/team/`
2. Add his photo as: `public/team/prof-kalbande.jpg`
3. Update the database:
   ```sql
   UPDATE public.team_faculty
   SET profile_image_url = '/team/prof-kalbande.jpg'
   WHERE full_name = 'Prof. Dhananjay R. Kalbande';
   ```

### Option B: Use photo from his website

If his website has a photo you can use:

1. Right-click on his photo at https://drkalbande.in
2. Copy image URL
3. Update the database:
   ```sql
   UPDATE public.team_faculty
   SET profile_image_url = 'https://drkalbande.in/path-to-photo.jpg'
   WHERE full_name = 'Prof. Dhananjay R. Kalbande';
   ```

### Option C: Use Admin Portal (Easiest)

1. Go to `/admin/team`
2. Click Faculty tab
3. Click Edit on Prof. Kalbande
4. Upload his photo URL
5. Verify bio is correct
6. Make sure "Published" is checked
7. Save

## Step 3: Verify Team Page

Visit `/team` - you should now see:
- Prof. Kalbande at the very top
- His photo, name, designation
- 2-3 lines of biography
- Website link
- Clean, simple page without extra sections

## Changes Made to Team Page

✅ **Removed**:
- "Built by educators and students" intro section
- Long descriptive paragraphs
- "Get Involved / Join our team" section at bottom

✅ **New Layout**:
```
[Navigation Bar]

FACULTY LEAD
Project Guidance & Mentorship
[Prof. Kalbande's Card - Prominent]

CURRENT TEAM
Active Contributors
[Development Team - 3 members]
[ML Team - 3 members]
[Content Team - 3 members]

PAST TEAM
Alumni Contributors
[20 past members in grid]
```

## What's Different

**Before**: Long intro text, then faculty section buried below
**After**: Faculty lead FIRST at top, clean and prominent, no fluff

The page now starts directly with Sir's profile in a hero-style layout!

---

**Files Updated**:
- `app/team/page.tsx` - Cleaned up page layout
- `supabase/update_faculty_profile.sql` - SQL to fix faculty profile

**Build Status**: ✅ Passing
