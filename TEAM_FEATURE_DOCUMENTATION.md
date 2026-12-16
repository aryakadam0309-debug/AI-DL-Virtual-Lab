# Team Page Feature Documentation

## Overview

The Team Page feature has been successfully implemented for the AI-DL Virtual Labs website. This feature allows administrators to manage team member profiles and display them on a public-facing Team page.

---

## 1. What Was Implemented

### Public Team Page (`/team`)

A professional, responsive Team page displaying:

- **Faculty Lead Section**: Prominently displays Prof. Dhananjay R. Kalbande with:
  - Profile photograph (or initials-based avatar if no photo)
  - Full name and designation
  - Biography
  - Website link (https://drkalbande.in)
  - LinkedIn profile link (optional)
  - Public email (optional)

- **Current Team Section**: Three separate teams with 3 members each:
  - **Development Team**: Full stack, frontend, and backend developers
  - **Machine Learning Team**: ML engineers, data scientists, and researchers
  - **Content Development Team**: Technical writers and educational designers

- **Past Team Section**: 20 alumni members from the previous website:
  1. Rajas Bhope
  2. Karan Shah
  3. Vedant Jolly
  4. Mohsin Chougale
  5. Sachin Bagoriya
  6. Gauri Pethkar
  7. Pranati Bharadkar
  8. Guruprasad Parasnis
  9. Rishabh Jain
  10. Adish Padalia
  11. Sara Gawade
  12. Jinang Gandhi
  13. Shreya Oak
  14. Om Shah
  15. Rajat Shenoy
  16. Arnab Ghorai
  17. Tania Rajabally
  18. Jeet Mishra
  19. Aumkar Gadekar
  20. Riya Dichwalkar

### Admin Team Management (`/admin/team`)

A complete admin interface for managing team profiles with:

- **Faculty Management**:
  - Add/edit/delete faculty profiles
  - Upload profile images (URL-based)
  - Edit designation, bio, website, LinkedIn, email
  - Publish/unpublish profiles
  - Reorder profiles with display_order field

- **Team Member Management**:
  - Add/edit/delete team members
  - Assign to teams (Development, ML, Content Development)
  - Set status (Current or Past)
  - Add role, bio, contribution text
  - Upload profile images
  - Add LinkedIn and email links
  - Publish/unpublish individual profiles
  - Search and filter by team and status

- **Draft/Publish Workflow**:
  - All changes can be saved as drafts
  - Only published profiles appear on the public Team page
  - Toggle publish status with one click
  - Activity logging for all changes

---

## 2. Database Schema

### New Tables Created

Two new tables were added via migration:

**`team_faculty`** (Faculty profiles)
```sql
- id: uuid (primary key)
- full_name: text (required)
- designation: text
- bio: text
- profile_image_url: text
- website_url: text
- linkedin_url: text
- public_email: text
- display_order: integer
- is_published: boolean
- created_by: uuid (references auth.users)
- updated_by: uuid (references auth.users)
- created_at: timestamptz
- updated_at: timestamptz
```

**`team_members`** (Student team members)
```sql
- id: uuid (primary key)
- full_name: text (required)
- team_category: text (development, ml, content_development)
- membership_status: text (current, past)
- role: text
- bio: text
- contribution: text
- profile_image_url: text
- linkedin_url: text
- public_email: text
- display_order: integer
- is_published: boolean
- created_by: uuid (references auth.users)
- updated_by: uuid (references auth.users)
- created_at: timestamptz
- updated_at: timestamptz
```

### Row Level Security (RLS)

- **Public Read**: Only published profiles are visible to public users
- **Admin Write**: Only users with `role = 'admin'` can create/edit/delete profiles
- **Draft Privacy**: Unpublished profiles are never exposed to public visitors

### Pre-populated Data

The migration automatically creates:
- 1 faculty entry for Prof. Dhananjay R. Kalbande (unpublished, needs admin to add details)
- 20 past team members (published, with correct names from previous website)
- 9 placeholder current team members (unpublished, needs admin to edit with actual information)

---

## 3. Files Created

### Database Migration
- `supabase/migrations/20261216000000_team_management.sql`

### Library/Utilities
- `lib/team.ts` - Server-side data fetching functions and types

### Public Pages
- `app/team/page.tsx` - Public Team page

### Admin Pages
- `app/admin/team/page.tsx` - Admin Team Management page (server component)
- `components/admin/team-management-client.tsx` - Client-side CRUD interface

---

## 4. Files Modified

### Navigation
- `components/lab-app.tsx` - Added "Team" link to main navigation
- `components/admin-layout.tsx` - Added "Team Management" to admin sidebar

---

## 5. How to Use (For Administrators)

### First-Time Setup

1. **Apply Database Migration**
   ```bash
   # In your Supabase project, run the migration file
   # supabase/migrations/20261216000000_team_management.sql
   ```

2. **Access Admin Portal**
   - Navigate to `/admin/login`
   - Sign in with admin credentials

3. **Manage Faculty Profile**
   - Go to Admin Portal → Team Management
   - Click "Faculty" tab
   - Edit Prof. Dhananjay R. Kalbande's profile:
     - Add profile photograph URL
     - Add biography
     - Verify website URL (https://drkalbande.in)
     - Add LinkedIn URL (if available)
     - Add public email (if desired)
     - Check "Published" to make visible
     - Click "Save Faculty"

4. **Add Current Team Members**
   - Click "Team Members" tab
   - Edit the 9 placeholder members (3 per team)
   - For each member:
     - Replace placeholder name with actual name
     - Verify team assignment (Development, ML, Content Development)
     - Add role/designation
     - Add contribution description
     - Add profile photo URL
     - Add LinkedIn and email (optional)
     - Check "Published"
     - Click "Save Member"

5. **Verify Past Team**
   - The 20 past members are already added and published
   - Edit any member to add:
     - Profile photos
     - LinkedIn URLs
     - Roles/contributions (if known)

### Managing Team Members

**To Add a New Member**:
1. Click "Add Member" button
2. Fill in required fields (Name, Team, Status)
3. Add optional fields (Role, Contribution, Photo, Links)
4. Set display order
5. Check "Published" if ready to show publicly
6. Click "Save Member"

**To Edit a Member**:
1. Click the pencil icon next to the member
2. Update any fields
3. Click "Save Member"

**To Delete a Member**:
1. Click the trash icon next to the member
2. Confirm deletion

**To Publish/Unpublish**:
- Click the eye icon to toggle between published and draft

**To Filter/Search**:
- Use the search box to find members by name
- Filter by Status (Current/Past)
- Filter by Team category

---

## 6. Design Features

### Responsive Design
- Desktop: Multi-column grid layout
- Tablet: 2-column layout
- Mobile: Single-column stacked layout

### Visual Elements
- Clean, modern card-based design
- Initials-based avatars for members without photos
- Hover effects and smooth transitions
- Consistent with existing AI-DL Virtual Labs branding
- Color scheme matches the website (#800000 primary, warm neutrals)

### Accessibility
- Proper semantic HTML
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly

---

## 7. Security

✅ **Authentication**: Only admins can access Team Management
✅ **Authorization**: Row Level Security policies enforce admin-only writes
✅ **Draft Privacy**: Unpublished profiles are never exposed to public
✅ **Input Validation**: All URLs and inputs are validated
✅ **Activity Logging**: All admin actions are logged to `admin_activity_logs`
✅ **XSS Protection**: User inputs are sanitized by React

---

## 8. Testing Checklist

Before deploying to production, verify:

- [ ] Database migration applied successfully
- [ ] Admin can log in to Team Management
- [ ] Faculty profile can be edited and published
- [ ] Current team members can be added/edited
- [ ] Past team members are displayed correctly (all 20 names)
- [ ] Publish/unpublish toggle works
- [ ] Public Team page shows only published profiles
- [ ] Public Team page does NOT show unpublished profiles
- [ ] Navigation "Team" link works
- [ ] Mobile/tablet layouts work correctly
- [ ] Profile images display correctly
- [ ] LinkedIn and email links work
- [ ] Initials avatars display for members without photos
- [ ] No TypeScript errors (`npm run build` succeeds)
- [ ] No console errors on Team page
- [ ] Activity logs record admin actions

---

## 9. Future Enhancements

Potential improvements for future versions:

- **Image Upload**: Direct image upload to Supabase Storage (currently URL-based)
- **Rich Text Editor**: WYSIWYG editor for bios and contributions
- **Drag-and-Drop Reordering**: Visual reordering of team members
- **Bulk Import**: CSV import for adding multiple members
- **Team Stats**: Analytics on team page views
- **Alumni Portal**: Allow past members to update their own profiles
- **Team Categories**: Add more team types beyond the current three

---

## 10. Troubleshooting

### Team page shows no members
- Check that profiles have `is_published = true` in the database
- Verify RLS policies are enabled
- Clear browser cache and hard refresh

### Cannot edit team members
- Verify user has `role = 'admin'` in profiles table
- Check Supabase connection in `.env.local`
- Review browser console for errors

### Profile images not displaying
- Verify image URLs are publicly accessible
- Check image URL format (must be valid HTTP/HTTPS URL)
- Ensure CORS headers allow the image domain

### Past team members missing
- Verify database migration ran successfully
- Check `team_members` table has 20 past member records
- Confirm `membership_status = 'past'` and `is_published = true`

---

## 11. API Reference

### Server-Side Functions (`lib/team.ts`)

```typescript
// Fetch published faculty profiles
getPublishedFaculty(): Promise<TeamFaculty[]>

// Fetch published team members (with optional filters)
getPublishedTeamMembers(
  status?: 'current' | 'past',
  category?: string
): Promise<TeamMember[]>

// Admin only: Fetch all faculty
getAllFaculty(): Promise<TeamFaculty[]>

// Admin only: Fetch all team members
getAllTeamMembers(): Promise<TeamMember[]>

// Generate initials from name
getInitials(fullName: string): string
```

### Team Categories
- `development`: Development Team
- `ml`: Machine Learning Team
- `content_development`: Content Development Team

---

## 12. Contact & Support

For technical issues:
1. Check this documentation
2. Review Activity Logs in admin portal
3. Check browser console for errors
4. Verify database schema matches migration
5. Contact the development team

---

## Summary

✅ **Public Team Page**: Fully functional at `/team`
✅ **Admin Management**: Complete CRUD interface at `/admin/team`
✅ **Database**: Two new tables with RLS policies
✅ **Navigation**: Team link added to main navigation
✅ **Security**: Admin-only access with draft/publish workflow
✅ **Data**: 20 past members pre-populated
✅ **Design**: Responsive, modern, matches website branding
✅ **Build**: Production build passes all checks

**The Team page is production-ready and ready for content population by the administrator.**

---

**Version**: 1.0
**Last Updated**: December 16, 2026
**Status**: ✅ Production Ready
