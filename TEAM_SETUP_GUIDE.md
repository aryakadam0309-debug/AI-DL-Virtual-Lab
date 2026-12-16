# Team Feature - Quick Setup Guide

## Step 1: Apply Database Migration

You need to run the SQL migration in your Supabase project to create the team tables.

### Option A: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy the entire contents of:
   ```
   supabase/migrations/20261216000000_team_management.sql
   ```
5. Paste into the SQL Editor
6. Click **Run** (or press Ctrl+Enter)
7. Verify success message: "Success. No rows returned"

### Option B: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# From the project root directory
supabase db push
```

This will apply all pending migrations including the team management migration.

---

## Step 2: Verify Tables Created

In Supabase Dashboard → **Table Editor**, you should now see:

- `team_faculty` (1 row - Prof. Kalbande, unpublished)
- `team_members` (29 rows - 20 past members + 9 placeholder current members)

---

## Step 3: Access Team Management

1. Navigate to your website's admin portal: `/admin/login`
2. Sign in with admin credentials
3. Click **Team Management** in the sidebar
4. You should see two tabs: **Faculty** and **Team Members**

---

## Step 4: Edit Faculty Profile

1. In the **Faculty** tab, click the **Edit** button (pencil icon) next to Prof. Kalbande
2. Fill in or verify:
   - **Full Name**: Prof. Dhananjay R. Kalbande ✓
   - **Designation**: Founder & Mentor ✓
   - **Biography**: Add a description of his role and guidance
   - **Profile Image URL**: Upload his photo somewhere and paste the URL
   - **Website URL**: https://drkalbande.in ✓
   - **LinkedIn URL**: Add if available
   - **Public Email**: Add if he wants to display it publicly
   - **Published**: ✓ Check this box to make it visible
3. Click **Save Faculty**

---

## Step 5: Edit Current Team Members

The migration created 9 placeholder members (3 per team) that need actual information.

### For Each Current Team Member:

1. Go to **Team Members** tab
2. Use filters to find placeholder members:
   - Status: **Current**
   - Search: "Member"
3. Click **Edit** (pencil icon) on each placeholder
4. Replace with actual member information:
   - **Full Name**: Replace "Development Member 1" with actual name
   - **Team**: Keep or change (Development, ML, Content Development)
   - **Status**: Keep as "Current"
   - **Role**: e.g., "Full Stack Developer", "ML Engineer", "Technical Writer"
   - **Contribution**: Brief description of their work
   - **Profile Image URL**: Member's photo URL
   - **LinkedIn URL**: Member's LinkedIn profile (optional)
   - **Public Email**: Member's email (optional)
   - **Published**: ✓ Check to make visible
5. Click **Save Member**

---

## Step 6: Review Past Team Members

The migration already added all 20 past team members with published status.

**Optional**: Edit any past member to add:
- Profile photos
- LinkedIn URLs
- Roles or contributions (if known)

The past members are already visible on the Team page with their names.

---

## Step 7: View Public Team Page

1. Navigate to `/team` on your website
2. You should see:
   - Faculty section (if published)
   - Current Team sections (Development, ML, Content Development)
   - Past Team section with all 20 alumni

---

## Step 8: Managing Team Going Forward

### To Add a New Team Member:
1. Admin → Team Management → Team Members tab
2. Click **Add Member**
3. Fill in details
4. Set Status to "Current" or "Past"
5. Set Team category
6. Check **Published** if ready
7. Click **Save Member**

### To Remove a Member:
1. Find the member in Team Management
2. Click **Delete** (trash icon)
3. Confirm deletion

### To Move a Member to Past Team:
1. Edit the member
2. Change **Status** to "Past"
3. Click **Save Member**

### To Hide a Member Temporarily:
1. Edit the member
2. Uncheck **Published**
3. Click **Save Member**

---

## Common Issues

### "Faculty profile not showing on Team page"
- Make sure `is_published` is checked in the edit form
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)

### "Cannot edit team members"
- Verify you're logged in as admin
- Check your user has `role = 'admin'` in the profiles table

### "Profile images not loading"
- Ensure image URLs are publicly accessible
- Try opening the image URL directly in browser
- Use HTTPS URLs, not HTTP

---

## Image Upload Tips

Currently, profile images use URL-based upload. Here are some options:

1. **Supabase Storage** (Recommended for production):
   - Upload to your Supabase Storage bucket
   - Use the public URL

2. **Cloud Storage** (Google Drive, Dropbox, etc.):
   - Upload image
   - Get public share link
   - Use in profile

3. **Image Hosting** (Imgur, Cloudinary, etc.):
   - Upload to image hosting service
   - Copy direct image URL

4. **GitHub** (For development):
   - Add images to your repo's `public/team/` folder
   - Use `/team/filename.jpg` as the URL

---

## Need Help?

- Check `TEAM_FEATURE_DOCUMENTATION.md` for detailed information
- Review Activity Logs in Admin Portal for error details
- Check browser console for JavaScript errors
- Verify database tables in Supabase Table Editor

---

**Quick Checklist:**

- [ ] Database migration applied
- [ ] Tables created (team_faculty, team_members)
- [ ] Admin can access Team Management
- [ ] Faculty profile edited and published
- [ ] 9 current members edited with real information
- [ ] All members published
- [ ] Team page accessible at `/team`
- [ ] Team link appears in navigation
- [ ] Mobile layout tested
- [ ] No console errors

---

**Setup Complete!** Your Team page is now live and ready to showcase your team.
