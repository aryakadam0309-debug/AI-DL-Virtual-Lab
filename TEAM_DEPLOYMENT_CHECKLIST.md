# Team Feature - Deployment Checklist

Use this checklist to ensure the Team feature is properly deployed and configured.

---

## Pre-Deployment Checklist

### ✅ Code Verification

- [x] All files created successfully
- [x] Production build passes (`npm run build`)
- [x] TypeScript compilation passes (`npx tsc --noEmit`)
- [x] No console errors in development
- [x] Existing pages still work (About, Contact, Experiments)
- [x] Navigation updated with Team link

### ✅ Files Created

- [x] `supabase/migrations/20261216000000_team_management.sql`
- [x] `lib/team.ts`
- [x] `app/team/page.tsx`
- [x] `app/admin/team/page.tsx`
- [x] `components/admin/team-management-client.tsx`
- [x] Documentation files (3)

### ✅ Files Modified

- [x] `components/lab-app.tsx` (added Team link)
- [x] `components/admin-layout.tsx` (added Team Management)

---

## Deployment Steps

### Step 1: Review Changes ⬜

- [ ] Review all new files
- [ ] Review all modified files
- [ ] Verify no unintended changes
- [ ] Check git status shows correct files

### Step 2: Git Operations ⬜

**Important**: You handle Git yourself. When ready:

```bash
# Review changes
git status
git diff

# Stage changes
git add supabase/migrations/20261216000000_team_management.sql
git add lib/team.ts
git add app/team/
git add app/admin/team/
git add components/admin/team-management-client.tsx
git add components/lab-app.tsx
git add components/admin-layout.tsx
git add TEAM_*.md

# Commit
git commit -m "Add Team page and Team Management admin feature

- Created public Team page at /team
- Added admin Team Management interface
- Pre-populated 20 past team members
- Added navigation links
- Full CRUD for faculty and team members
- Draft/publish workflow implemented"

# Push
git push origin complete-project
```

- [ ] Changes committed
- [ ] Changes pushed to repository

### Step 3: Database Migration ⬜

**In Production Supabase**:

1. Go to your Supabase project: https://supabase.com/dashboard
2. Select your project
3. Navigate to **SQL Editor**
4. Click **New Query**
5. Copy entire contents of `supabase/migrations/20261216000000_team_management.sql`
6. Paste into SQL Editor
7. Click **Run** (or Ctrl+Enter)
8. Wait for "Success. No rows returned"

**Verify Migration**:
- [ ] Migration executed successfully
- [ ] No errors in Supabase logs
- [ ] Tables created: `team_faculty`, `team_members`
- [ ] RLS policies enabled
- [ ] Data pre-populated (30 rows total)

**Check in Table Editor**:
- [ ] `team_faculty`: 1 row (Prof. Kalbande, unpublished)
- [ ] `team_members`: 29 rows (20 past published, 9 current unpublished)

### Step 4: Deploy Application ⬜

**Push to hosting platform** (Vercel/Netlify/etc.):

- [ ] Code deployed successfully
- [ ] Build completed without errors
- [ ] Environment variables preserved (`.env.local`)
- [ ] No deployment warnings

### Step 5: Verify Production Admin ⬜

**Test Admin Access**:

1. Navigate to: `https://your-domain.com/admin/login`
2. Sign in with admin credentials
3. Click **Team Management** in sidebar

**Verify Faculty Tab**:
- [ ] Faculty tab loads
- [ ] Prof. Kalbande appears
- [ ] Can click Edit button
- [ ] Edit form opens
- [ ] Can modify fields
- [ ] Can Save changes

**Verify Members Tab**:
- [ ] Team Members tab loads
- [ ] 29 members appear (20 past + 9 current)
- [ ] Search box works
- [ ] Filter by Status works
- [ ] Filter by Team works
- [ ] Can edit members
- [ ] Can delete members (try with test entry)
- [ ] Publish toggle works

### Step 6: Populate Content ⬜

**Edit Faculty Profile**:
- [ ] Go to Faculty tab
- [ ] Click Edit on Prof. Kalbande
- [ ] Add biography text
- [ ] Add profile photo URL (if available)
- [ ] Verify website URL: https://drkalbande.in
- [ ] Add LinkedIn URL (if available)
- [ ] Add public email (if desired)
- [ ] Check "Published" checkbox
- [ ] Click "Save Faculty"
- [ ] Verify success message

**Edit Current Team Members** (9 members, 3 per team):

For each placeholder member:
- [ ] Click Edit button
- [ ] Replace name with actual name
- [ ] Verify team assignment (Dev/ML/Content)
- [ ] Confirm Status is "Current"
- [ ] Add role/designation
- [ ] Add contribution description
- [ ] Add profile photo URL (if available)
- [ ] Add LinkedIn URL (optional)
- [ ] Add public email (optional)
- [ ] Check "Published" checkbox
- [ ] Click "Save Member"
- [ ] Verify success message

**Repeat for all 9 current members**:

Development Team:
- [ ] Member 1 edited and published
- [ ] Member 2 edited and published
- [ ] Member 3 edited and published

ML Team:
- [ ] Member 1 edited and published
- [ ] Member 2 edited and published
- [ ] Member 3 edited and published

Content Team:
- [ ] Member 1 edited and published
- [ ] Member 2 edited and published
- [ ] Member 3 edited and published

**Optional - Enhance Past Members**:
- [ ] Add profile photos (if available)
- [ ] Add LinkedIn URLs (if known)
- [ ] Add roles/contributions (if known)

### Step 7: Verify Public Team Page ⬜

**Navigate to**: `https://your-domain.com/team`

**Check Page Load**:
- [ ] Page loads without errors
- [ ] No console errors (F12 → Console)
- [ ] No 404 errors
- [ ] Styling looks correct

**Check Faculty Section**:
- [ ] Faculty section appears
- [ ] Prof. Kalbande name displayed
- [ ] Designation displayed
- [ ] Biography displayed (if added)
- [ ] Profile photo displays (or initials avatar)
- [ ] Website link works
- [ ] LinkedIn link works (if added)
- [ ] Email link works (if added)

**Check Current Team Sections**:
- [ ] "Current Team" heading visible
- [ ] Development Team section appears
- [ ] Development Team has 3 members
- [ ] ML Team section appears
- [ ] ML Team has 3 members
- [ ] Content Team section appears
- [ ] Content Team has 3 members
- [ ] All member names visible
- [ ] All member roles visible
- [ ] Profile photos display (or initials)
- [ ] Member cards look good

**Check Past Team Section**:
- [ ] "Past Team" heading visible
- [ ] 20 past members visible
- [ ] All 20 names are correct
- [ ] Grid layout looks good
- [ ] Cards display properly

**Check Navigation**:
- [ ] "Team" link appears in navbar
- [ ] Link is between "About" and "Contact"
- [ ] Clicking Team link goes to `/team`
- [ ] Team link highlights when on Team page

### Step 8: Mobile Testing ⬜

**Test on Mobile Device or Responsive View**:

- [ ] Team page loads on mobile
- [ ] Faculty section readable
- [ ] Current teams stack vertically
- [ ] Past team grid responsive
- [ ] No horizontal scrolling
- [ ] Touch targets large enough
- [ ] Images scale properly
- [ ] Text readable (not too small)

**Test on Tablet**:
- [ ] Team page loads on tablet
- [ ] 2-column layout for teams
- [ ] Grid adjusts appropriately
- [ ] Everything readable

### Step 9: Cross-Browser Testing ⬜

**Test in Multiple Browsers**:
- [ ] Chrome: Team page works
- [ ] Firefox: Team page works
- [ ] Safari: Team page works (if available)
- [ ] Edge: Team page works
- [ ] Admin interface works in all browsers

### Step 10: Performance Check ⬜

**Check Performance**:
- [ ] Team page loads quickly (< 2 seconds)
- [ ] Images load without delay
- [ ] No layout shift (CLS)
- [ ] Smooth scrolling
- [ ] Hover effects smooth

### Step 11: Security Verification ⬜

**Test Security**:

**Public Access**:
- [ ] Non-admin users can view `/team`
- [ ] Non-admin users CANNOT access `/admin/team`
- [ ] Logged-out users can view `/team`
- [ ] Logged-out users CANNOT access `/admin/team`

**Draft Privacy**:
- [ ] Unpublished profiles do NOT appear on public page
- [ ] Published profiles DO appear on public page
- [ ] Toggle publish/unpublish updates visibility

**Admin-Only Operations**:
- [ ] Only admins can edit team
- [ ] Only admins can delete team members
- [ ] Activity logs record actions

### Step 12: Integration Testing ⬜

**Verify Existing Features Still Work**:

- [ ] Home page loads: `/`
- [ ] About page works: `/about`
- [ ] Contact page works: `/contact`
- [ ] Domains page works: `/domains`
- [ ] Experiments page works: `/experiments`
- [ ] Individual experiment pages work
- [ ] Admin login works: `/admin/login`
- [ ] Admin dashboard works: `/admin`
- [ ] Admin experiments work: `/admin/experiments`
- [ ] Admin theory works: `/admin/theory`
- [ ] Admin assessments work: `/admin/assessments`
- [ ] User profile page works: `/profile`
- [ ] Sign in/register work

### Step 13: Final Checks ⬜

**Documentation**:
- [ ] `TEAM_FEATURE_DOCUMENTATION.md` reviewed
- [ ] `TEAM_SETUP_GUIDE.md` reviewed
- [ ] `TEAM_IMPLEMENTATION_SUMMARY.md` reviewed

**Activity Logging**:
- [ ] Admin actions appear in Activity Logs
- [ ] Log entries are accurate
- [ ] Timestamps correct

**Analytics** (if applicable):
- [ ] Team page tracked in analytics
- [ ] Page views recording

---

## Post-Deployment Verification

### Day 1
- [ ] Check Team page still loads
- [ ] Monitor Supabase logs for errors
- [ ] Check analytics for traffic
- [ ] Verify no user complaints

### Week 1
- [ ] Review activity logs
- [ ] Check for any performance issues
- [ ] Gather user feedback
- [ ] Update content as needed

---

## Troubleshooting

### Team page not loading
1. Check browser console for errors
2. Verify deployment succeeded
3. Check Supabase connection
4. Verify RLS policies enabled

### Admin can't edit team
1. Verify user has `role = 'admin'` in profiles table
2. Check Supabase Auth user is active
3. Clear browser cache and try again
4. Check Activity Logs for error details

### Profiles not showing on public page
1. Verify `is_published = true` in database
2. Check RLS policies allow public read
3. Hard refresh browser (Ctrl+F5)
4. Check database connection

### Images not displaying
1. Verify image URLs are publicly accessible
2. Try opening image URL directly in browser
3. Check CORS headers on image host
4. Use HTTPS URLs only

---

## Success Indicators

✅ **All checkboxes above are checked**
✅ **Team page is live and accessible**
✅ **Admin can manage team members**
✅ **Past team members visible (all 20 names)**
✅ **Current team sections populated**
✅ **Faculty profile displays correctly**
✅ **No errors in production**
✅ **Existing features still work**
✅ **Mobile/tablet responsive**
✅ **Security policies enforced**

---

## Maintenance

### Regular Tasks

**Monthly**:
- [ ] Review team member status
- [ ] Update photos if needed
- [ ] Check for broken links
- [ ] Update roles/contributions

**Quarterly**:
- [ ] Archive graduated members to Past Team
- [ ] Add new team members
- [ ] Update faculty information
- [ ] Review analytics

**Annually**:
- [ ] Full content review
- [ ] Update all profile photos
- [ ] Verify all links still work
- [ ] Review team structure

---

## Rollback Plan

If critical issues arise:

1. **Revert Code**:
   ```bash
   git revert <commit-hash>
   git push origin complete-project
   ```

2. **Rollback Database** (if needed):
   - Drop tables: `team_faculty`, `team_members`
   - Or disable via RLS policies

3. **Remove Navigation**:
   - Remove "Team" from `components/lab-app.tsx`
   - Remove "Team Management" from admin sidebar

4. **Redeploy**:
   - Push changes
   - Verify site works

---

## Support Contacts

**For Issues**:
- Check documentation files
- Review Activity Logs
- Check Supabase logs
- Consult development team

**Documentation Reference**:
- Technical: `TEAM_FEATURE_DOCUMENTATION.md`
- Setup: `TEAM_SETUP_GUIDE.md`
- Summary: `TEAM_IMPLEMENTATION_SUMMARY.md`

---

**Deployment Date**: _______________
**Deployed By**: _______________
**Production URL**: https://_______________
**All Checks Passed**: ⬜ YES

---

✅ **Use this checklist to ensure a smooth deployment of the Team feature.**
