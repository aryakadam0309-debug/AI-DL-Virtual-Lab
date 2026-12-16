# AI-DL Virtual Lab Admin Portal - Setup Guide

## Overview

This document explains how to set up and use the Admin Portal for managing the AI-DL Virtual Lab content.

---

## 1. Administrator Account Setup

### Creating the First Admin Account

The admin portal uses Supabase authentication with role-based access control. To create an administrator account:

#### Step 1: Create User in Supabase Auth

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Navigate to **Authentication** → **Users**
3. Click **Add User**
4. Enter:
   - **Email**: Your teacher's email (e.g., sir@spit.ac.in)
   - **Password**: A secure password (minimum 8 characters)
   - **Auto Confirm User**: Enable this checkbox
5. Click **Create User**
6. Copy the generated User ID (UUID)

#### Step 2: Set Admin Role in Database

1. In Supabase dashboard, go to **SQL Editor**
2. Run this query (replace `USER_ID` with the copied UUID):

```sql
UPDATE public.profiles
SET role = 'admin', full_name = 'Your Name'
WHERE id = 'USER_ID';
```

If the profile doesn't exist yet, create it manually:

```sql
INSERT INTO public.profiles (id, full_name, role)
VALUES ('USER_ID', 'Your Name', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin', full_name = 'Your Name';
```

#### Step 3: Verify Admin Access

1. Visit your website's admin portal: `https://your-site.com/admin/login`
2. Sign in with the email and password
3. You should be redirected to the admin dashboard

### Password Reset

If Sir forgets the password:

1. Go to Supabase Dashboard → Authentication → Users
2. Find the user and click **...** (more options)
3. Click **Send password recovery email**
4. Sir will receive an email with a reset link

---

## 2. Using the Admin Portal

### Accessing the Portal

- URL: `/admin/login`
- After login, you'll see the main dashboard

### Dashboard Overview

The dashboard shows:
- Total experiments in the system
- Published vs. draft content counts
- Theory sections count
- Assessment questions count
- Recent administrative activity

### Navigation Menu

**Dashboard**: Overview and quick stats
**Experiments**: Manage experiment metadata
**Theory Content**: Edit educational theory sections
**Procedures**: Manage step-by-step instructions
**Assessments**: Create and edit quiz questions
**Media Library**: Upload images and files (placeholder - requires Supabase Storage setup)
**Analytics**: View content statistics
**Activity Logs**: Track all admin actions
**Settings**: View account and system info

---

## 3. Content Management Workflow

### Initial Setup: Sync Experiments

Before editing content, sync the hardcoded experiments to the database:

1. Go to **Experiments**
2. Click **Sync All Experiments**
3. Wait for the sync to complete
4. All 46 experiments should now appear in the CMS

### Editing Theory Content

1. Navigate to **Theory Content**
2. Click on an experiment (e.g., SC-1 MP-Neuron)
3. Click **+ New Section** or select an existing section
4. Fill in:
   - **Section Title**: e.g., "Introduction", "Mathematical Foundation"
   - **Content**: Main theory text (supports markdown)
   - **Formula** (optional): Mathematical equations
   - **Image URL** (optional): Link to diagrams or figures
5. Choose:
   - **Save Draft**: Saves privately, not visible to students
   - **Publish**: Makes the content live immediately
6. Repeat for all theory sections

**Draft vs. Published Workflow**:
- **Draft**: Content is saved but NOT visible on the student-facing website
- **Published**: Content appears immediately on the experiment page
- You can edit published content by saving as draft first, then republishing

### Managing Assessment Questions

1. Go to **Assessments**
2. Select an experiment
3. Click **+ New Question**
4. Enter:
   - **Question Text**
   - **Answer Options** (up to 4 options)
   - Select the **correct answer** using the radio button
   - **Explanation** (optional): Shown after submission
5. **Save Draft** or **Publish**

**Security Note**: Students can only see published questions. Correct answers are NEVER exposed to students before they submit their answers (enforced by RLS policies).

### Managing Procedures

1. Navigate to **Procedures**
2. Select an experiment
3. Add step-by-step instructions
4. Each step can be saved as draft or published

### Experiment Metadata

1. Go to **Experiments**
2. Click **Edit** on an experiment
3. Update:
   - Title
   - Description
   - Objectives
   - Prerequisites
   - Learning outcomes
4. Changes take effect immediately when saved

---

## 4. Content Publication Process

### Recommended Workflow

1. **Create Draft Content**
   - Write and save all sections as drafts
   - Review for accuracy and formatting

2. **Preview** (use the student-facing pages)
   - Publish temporarily to preview
   - Check formatting, images, equations

3. **Final Publication**
   - Review all sections
   - Publish when ready
   - Published content appears immediately to students

4. **Update Published Content**
   - Edit the published version
   - Save as draft if you need time for major changes
   - Republish when complete

---

## 5. Student-Facing Integration

### How CMS Content Appears to Students

When students visit an experiment page (e.g., `/experiments/sc-1-mp-neuron-and-logic-gates`):

1. The system checks if CMS content exists for that experiment
2. If published CMS content is found, it **replaces** the hardcoded content
3. If no CMS content, the original hardcoded content displays
4. Theory sections, procedures, and assessments come from the CMS when available

### Content Priority

**CMS published content** > **Hardcoded content**

This means you can gradually migrate content to the CMS experiment by experiment.

---

## 6. Analytics and Activity Logs

### Analytics Page

Shows:
- Content coverage (how many experiments are published)
- Theory section counts
- Assessment question counts
- Student counts

**Note**: Advanced analytics (page views, time spent, quiz completion rates) require additional event tracking implementation.

### Activity Logs

Every admin action is recorded:
- Content creation
- Content updates
- Publishing/unpublishing
- Deletions

View logs at **Activity Logs** in the admin menu.

---

## 7. Security Features

### Authentication & Authorization

✅ **Supabase Auth**: Industry-standard authentication
✅ **Role-Based Access**: Only users with `role = 'admin'` can access the portal
✅ **Middleware Protection**: All `/admin/*` routes are protected
✅ **Session Management**: Automatic session refresh and expiration

### Database Security

✅ **Row Level Security (RLS)**: Enabled on all CMS tables
✅ **Admin-only writes**: Only admins can create/edit content
✅ **Public reads**: Students can only read published content
✅ **Answer protection**: Correct answers hidden from students until submission
✅ **Draft privacy**: Draft content is never exposed publicly

### Best Practices

- ❌ **Never hardcode passwords** in code
- ✅ Use Supabase dashboard for password management
- ✅ Change passwords periodically
- ✅ Review activity logs regularly
- ✅ Keep the anon key in `.env.local` (never commit secrets to git)

---

## 8. Database Schema

### Key Tables

**cms_experiments**
- Stores experiment metadata (title, description, objectives)
- Status: 'draft' or 'published'

**cms_theory_sections**
- Theory content sections
- Linked to experiments via experiment_id
- Ordered by sort_order

**cms_procedures**
- Step-by-step instructions
- Linked to experiments

**cms_test_questions**
- Assessment questions
- Options stored as JSON array
- Correct answer stored as index (0-3)

**admin_activity_logs**
- Audit trail of all admin actions

**profiles**
- User profiles with role (student/admin/instructor)

---

## 9. Troubleshooting

### Cannot Access Admin Portal

**Problem**: "Access denied" or redirect to home page

**Solutions**:
1. Verify the user's role in the `profiles` table is set to 'admin'
2. Clear browser cache and cookies
3. Sign out and sign in again
4. Check Supabase Auth user is confirmed

### Content Not Appearing for Students

**Problem**: Updated content doesn't show on experiment page

**Solutions**:
1. Ensure content status is 'published' (not 'draft')
2. Verify experiment exists in cms_experiments table
3. Check RLS policies are enabled
4. Hard refresh the student page (Ctrl+F5 or Cmd+Shift+R)

### Sync Experiments Not Working

**Problem**: Sync button doesn't create experiments

**Solutions**:
1. Check Supabase connection in `.env.local`
2. Verify admin has proper permissions
3. Check browser console for errors
4. Run database migrations if tables don't exist

---

## 10. Required Environment Variables

Ensure `.env.local` contains:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**Never commit** `.env.local` to git (it's already in `.gitignore`).

---

## 11. Next Steps & Future Enhancements

### Implemented ✅
- Secure admin authentication
- Experiment metadata management
- Theory content editor
- Assessment question editor
- Draft/publish workflow
- Activity logging
- RLS policies
- Student-facing CMS integration

### Not Yet Implemented (Future Work)
- **Media Library**: File upload with Supabase Storage
- **Procedure Editor**: Individual step management (similar to theory)
- **Rich Text Editor**: WYSIWYG editor for formatted content
- **Advanced Analytics**: Page view tracking, engagement metrics, heatmaps
- **Content Versioning**: Full revision history and restore
- **Bulk Operations**: Import/export content via CSV or JSON
- **Admin User Management**: Add/remove admin users from the portal
- **Email Notifications**: Alert admins when content is updated

---

## 12. Contact & Support

For technical issues or feature requests:
1. Check the Activity Logs for error details
2. Verify database schema matches the migration files
3. Review Supabase logs in the dashboard
4. Contact the development team

---

## Summary

The Admin Portal provides a complete content management system for the AI-DL Virtual Lab. Sir can now:

✅ Log in securely with administrator credentials
✅ Manage educational content without editing code
✅ Create and edit theory sections, procedures, and assessments
✅ Use draft/publish workflow for safe content updates
✅ Track all changes via activity logs
✅ View analytics and content coverage

All changes are stored in Supabase and protected by Row Level Security policies.

**Admin Portal URL**: `/admin/login`

**First-Time Setup Checklist**:
- [ ] Create admin user in Supabase Auth
- [ ] Set role to 'admin' in profiles table
- [ ] Log in to admin portal
- [ ] Sync all experiments
- [ ] Add theory content for SC-1 through SC-6
- [ ] Create assessment questions
- [ ] Publish content when ready

---

**Document Version**: 1.0
**Last Updated**: December 2024
