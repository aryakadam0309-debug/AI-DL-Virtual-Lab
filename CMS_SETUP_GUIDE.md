# Content Management System - Setup Guide

## Quick Start for Administrators

This guide walks you through setting up and using the CMS for the first time.

---

## Prerequisites

1. Admin account created in Supabase
2. Admin role assigned in `profiles` table
3. Database migrations applied
4. Storage buckets configured

If these aren't done yet, see **Initial Setup** below.

---

## Initial Setup (For Developers)

### Step 1: Apply Database Migration

**Option A: Via Supabase Dashboard**

1. Log into your Supabase project dashboard
2. Go to **SQL Editor**
3. Click **New Query**
4. Paste the contents of `supabase/migrations/20261216100000_content_management_system.sql`
5. Click **Run**
6. Verify: "Success. No rows returned"

**Option B: Via Command Line**

```bash
# Using Supabase CLI (if installed)
supabase db push

# Or using psql directly
psql -h your-db-host -U postgres -d postgres -f supabase/migrations/20261216100000_content_management_system.sql
```

### Step 2: Create Storage Buckets

1. Go to Supabase Dashboard → **Storage**
2. Click **New Bucket**

**Create `cms-documents` bucket:**
- Name: `cms-documents`
- Public: **No** (Private)
- File size limit: `52428800` (50MB)
- Allowed MIME types:
  ```
  application/pdf
  application/msword
  application/vnd.openxmlformats-officedocument.wordprocessingml.document
  application/vnd.ms-powerpoint
  application/vnd.openxmlformats-officedocument.presentationml.presentation
  text/plain
  ```

3. Click **Create Bucket**
4. Click on `cms-documents` → **Policies** → **New Policy**

**Policy 1: Admins can upload**
- Policy name: `Admin upload`
- Allowed operation: INSERT
- Target roles: `authenticated`
- USING expression:
  ```sql
  (bucket_id = 'cms-documents') AND (public.is_admin())
  ```

**Policy 2: Admins can read**
- Policy name: `Admin read`
- Allowed operation: SELECT
- Target roles: `authenticated`
- USING expression:
  ```sql
  (bucket_id = 'cms-documents') AND (public.is_admin())
  ```

**Policy 3: Admins can delete**
- Policy name: `Admin delete`
- Allowed operation: DELETE
- Target roles: `authenticated`
- USING expression:
  ```sql
  (bucket_id = 'cms-documents') AND (public.is_admin())
  ```

**Create `cms-media` bucket:**
- Name: `cms-media`
- Public: **Yes**
- File size limit: `10485760` (10MB)
- Allowed MIME types:
  ```
  image/jpeg
  image/png
  image/gif
  image/webp
  image/svg+xml
  ```

5. Click **Create Bucket**
6. Click on `cms-media` → **Policies** → **New Policy**

**Policy 1: Public can read**
- Policy name: `Public read`
- Allowed operation: SELECT
- Target roles: `anon`, `authenticated`
- USING expression:
  ```sql
  bucket_id = 'cms-media'
  ```

**Policy 2: Admins can upload**
- Policy name: `Admin upload`
- Allowed operation: INSERT
- Target roles: `authenticated`
- USING expression:
  ```sql
  (bucket_id = 'cms-media') AND (public.is_admin())
  ```

**Policy 3: Admins can delete**
- Policy name: `Admin delete`
- Allowed operation: DELETE
- Target roles: `authenticated`
- USING expression:
  ```sql
  (bucket_id = 'cms-media') AND (public.is_admin())
  ```

### Step 3: Sync Experiments

1. Log into Admin Portal
2. Go to **Experiments**
3. Click **Sync All Experiments** (if not already done)
4. Verify all 46 experiments appear in the database

### Step 4: Verify Setup

Run these checks in Supabase SQL Editor:

```sql
-- Check if cms_content_sections table exists
SELECT COUNT(*) FROM cms_content_sections;

-- Check if cms_source_documents table exists
SELECT COUNT(*) FROM cms_source_documents;

-- Verify is_admin() function works
SELECT is_admin();  -- Should return true when logged in as admin

-- Check storage buckets exist
SELECT * FROM storage.buckets WHERE id IN ('cms-documents', 'cms-media');
```

---

## Admin Quick Start Guide

### Your First Document Upload

**Step 1: Prepare Your Document**

Before uploading:
- Ensure document is PDF, DOCX, PPT, PPTX, or TXT
- Check file size is under 50MB
- Verify document has clear section headings (Aim, Theory, Procedure, etc.)
- Note which experiment it belongs to (e.g., SC-1, ML-3)

**Step 2: Upload**

1. Log into Admin Portal: `https://your-domain.com/admin/login`
2. Navigate to **Content Management**
3. (Optional) Select domain to filter experiments
4. (Optional) Select experiment to auto-assign
5. Click **Select Documents**
6. Choose your file(s)
7. Click **Upload Documents**

**Step 3: Monitor Upload**

Watch the upload log:
```
📄 Processing filename.pdf...
✓ Auto-detected: SC-1
✓ filename.pdf: Uploaded to storage
✅ filename.pdf: Saved to database
✅ Upload process complete
```

**Step 4: Review Document**

1. Click **View** on the uploaded document
2. **Assign Experiment** (if not auto-detected):
   - Select correct experiment from dropdown
   - Click **Assign**

3. **Review Extracted Sections**:
   - Check each detected section
   - Verify content is correct
   - Note confidence scores
   - Look for warnings

4. **Save Sections**:
   - Click **Save as Draft** for each good section
   - Review low-confidence sections carefully
   - Skip sections with extraction errors

5. **Note Missing Sections**:
   - System shows which sections weren't found
   - These will show "Coming Soon" until added

6. **Add Admin Notes**:
   - Document any issues
   - Note which sections need manual work
   - Save notes

### Edit Experiment Content

**Option A: From Document Review**

After saving sections as drafts, click on experiment name to open content editor.

**Option B: Direct Navigation**

1. Go to **Content Management**
2. Find your experiment in the list
3. Click **Edit Content**

**In the Content Editor:**

1. **View All Sections**:
   - Every section type is displayed
   - Existing content shows with status (draft/published)
   - Missing content shows "Coming Soon"

2. **Edit a Section**:
   - Click **Edit**
   - Modify title or content
   - Click **Save**

3. **Add Missing Section**:
   - Find the section showing "Coming Soon"
   - Click **+ Add Section**
   - Enter title and content
   - Click **Save as Draft**

4. **Publish When Ready**:
   - Review content in draft
   - Click **Publish** to make visible to students
   - Or use **Preview Mode** first

5. **Preview Mode**:
   - Click **👁️ Preview Mode**
   - See exactly what students will see
   - Published sections show content
   - Unpublished sections show "Coming Soon"
   - Switch back to edit when done

### Common Workflows

#### Workflow: Add Content from Your Own Notes

If you have notes that aren't in a formal document:

1. Go to **Content Management**
2. Navigate to the experiment
3. Click **Edit Content**
4. Find the section (e.g., "Theory")
5. Click **+ Add Section** (if empty) or **Edit** (if exists)
6. Paste your content
7. Click **Save as Draft**
8. Review in Preview Mode
9. Click **Publish** when satisfied

#### Workflow: Update Published Content

To fix or enhance published content:

1. Go to experiment content editor
2. Click **Edit** on the published section
3. Make your changes
4. Click **Save**
5. Content updates immediately (stays published)

#### Workflow: Temporarily Hide Content

To temporarily remove content from public view:

1. Go to experiment content editor
2. Find the published section
3. Click **Unpublish**
4. Section reverts to draft
5. Public sees "Coming Soon" until republished

#### Workflow: Handle Multiple Documents

If you have multiple documents for one experiment (e.g., theory doc + procedure doc):

1. Upload both documents separately
2. Assign both to the same experiment
3. Review each document
4. Save sections from both
5. System merges into one content view
6. Each section tracks its source document

---

## Document Upload Best Practices

### Naming Conventions

Good filename examples:
- `SC-1-MP-Neuron-Theory.pdf`
- `ML-3-K-Means-Lab-Manual.docx`
- `Experiment-SC-2-Activation-Functions.pdf`

These help auto-detection work correctly.

### Document Preparation

**For best results:**

1. **Clear Structure**: Use consistent heading styles
2. **Section Headers**: Label sections clearly (Aim:, Theory:, Procedure:)
3. **Text-Based**: Avoid scanned PDFs when possible
4. **Readable Fonts**: Use standard fonts, not handwritten
5. **Proper Formatting**: Maintain paragraph breaks and lists

**What works well:**
✅ Word documents with heading styles
✅ PowerPoint with clear slide titles
✅ Text-based PDFs with structure
✅ Markdown or plain text files

**What may need manual work:**
⚠️ Scanned PDFs (need OCR)
⚠️ Image-heavy documents
⚠️ Complex mathematical notation
⚠️ Hand-drawn diagrams

### Handling Extraction Issues

**If automatic extraction fails:**

1. Download the document via "View Original Document"
2. Manually copy content from the PDF/DOC
3. Use **+ Add Section** in content editor
4. Paste content directly
5. Format as needed
6. Save as draft

**For equations and special characters:**

1. Copy equation from source
2. Paste into content editor
3. Verify display in Preview Mode
4. If formatting breaks, consider:
   - Using plain text representation
   - Uploading equation as image
   - Adding LaTeX notation in comments

---

## Content Guidelines

### Writing for Students

**Do:**
- Use clear, educational language
- Maintain academic terminology from source documents
- Structure content logically
- Include examples and explanations
- Preserve formulas and equations exactly

**Don't:**
- Simplify technical terms unnecessarily
- Remove important details
- Change variable names or notation
- Skip sections just because they're complex

### "Coming Soon" vs. Empty Content

**Use "Coming Soon" when:**
- Content hasn't been received yet
- Document is pending but not uploaded
- Section is planned but not written
- Waiting for review or approval

**Display "Coming Soon" in public view:**
- Clearly labeled
- Visually distinct from populated sections
- No placeholder text beneath it
- Students know content is forthcoming

### Publishing Checklist

Before publishing a section:

- [ ] Content is accurate and complete
- [ ] Spelling and grammar checked
- [ ] Formulas display correctly
- [ ] Tables formatted properly
- [ ] Images load and have captions
- [ ] No sensitive information included
- [ ] Source document verified
- [ ] Previewed in Preview Mode
- [ ] Appropriate for student audience

---

## Troubleshooting

### "Cannot upload files"

**Check:**
1. Are you logged in as admin?
2. Does storage bucket exist?
3. Are RLS policies configured?
4. Is file size under 50MB?
5. Is file type supported?

**Solution:**
- Verify admin role in profiles table
- Check Supabase Storage dashboard
- Review storage policies
- Try smaller file or different format

### "No sections detected"

**Common causes:**
1. Document is scanned PDF (not text-based)
2. Section headers don't match patterns
3. File is corrupted
4. Extraction not yet implemented for format

**Solution:**
- Use manual content entry
- Check document is text-searchable
- Try converting to different format
- Use "View Original Document" and copy manually

### "Experiment not auto-detected"

**Common causes:**
1. Filename doesn't include experiment code
2. Document doesn't mention experiment ID
3. Content doesn't match title patterns

**Solution:**
- Manually assign experiment in review page
- Use better filename next time
- Document will work fine after manual assignment

### "Content not showing on public page"

**Check:**
1. Is section status "published"?
2. Is experiment status "published"?
3. Did you hard refresh browser (Ctrl+F5)?
4. Are you viewing correct experiment page?

**Solution:**
- Verify status in content editor
- Publish section if still draft
- Clear browser cache
- Check URL matches experiment slug

---

## Tips and Tricks

### Keyboard Shortcuts

In content editor:
- `Ctrl+S` - Save (when implemented)
- `Ctrl+Z` - Undo in textarea
- `Esc` - Cancel editing

### Bulk Operations

To add multiple sections quickly:
1. Open content editor
2. Keep editor open in one tab
3. Open source document in another tab
4. Copy-paste sections one by one
5. Save each before moving to next

### Version Control

While editing:
1. Keep original document as backup
2. Save major changes immediately
3. Use admin notes to track revisions
4. Test in Preview Mode before publishing

### Collaboration

If multiple admins are editing:
1. Use admin notes to communicate
2. Check Activity Logs to see recent changes
3. Agree on section ownership
4. Publish only after peer review

---

## Getting Help

### Documentation

- **CMS_DOCUMENTATION.md** - Complete technical documentation
- **ADMIN_README.md** - General admin portal guide
- **ADMIN_SETUP.md** - Initial setup instructions

### Support Channels

1. Check documentation first
2. Review Activity Logs for errors
3. Check Supabase logs in dashboard
4. Contact development team

### Reporting Issues

When reporting problems, include:
- What you were trying to do
- Steps to reproduce
- Error messages (if any)
- Screenshots (if helpful)
- Document filename (if related to upload)
- Experiment code (if related to specific experiment)

---

## Next Steps

1. **Upload your first document**
2. **Review and save sections**
3. **Edit and enhance content**
4. **Preview before publishing**
5. **Publish to students**
6. **Monitor student access** (via Analytics)
7. **Update content as needed**

---

**Remember:** The CMS is designed to preserve your academic content exactly as provided. Missing sections will show "Coming Soon" until you add them. This maintains academic integrity and sets clear expectations for students.

---

**Version:** 1.0
**Last Updated:** December 2024
