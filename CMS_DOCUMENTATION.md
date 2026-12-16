# AI-DL Virtual Labs - Content Management System Documentation

## Overview

This document describes the comprehensive Content Management System (CMS) built for the AI-DL Virtual Labs website. The CMS allows administrators to upload academic documents, extract content, review and edit sections, and publish educational materials to the experiment pages.

## Core Principles

1. **Accuracy First**: The CMS preserves source document content exactly as provided
2. **No Content Generation**: Missing sections display "Coming Soon" - never AI-generated content
3. **Source Tracking**: All content tracks its origin document and page numbers
4. **Review Workflow**: Draft → Review → Publish workflow ensures quality control
5. **Preservation**: Formulas, tables, diagrams, and terminology are preserved as-is

---

## System Architecture

### Database Schema

The CMS uses four main tables:

#### `cms_content_sections`
Stores all experiment content organized by section type.

**Supported Section Types:**
- `aim` - Experiment Aim
- `learning_objectives` - Learning Objectives
- `prerequisites_detail` - Prerequisites
- `introduction` - Introduction
- `theory` - Theory
- `mathematical_background` - Mathematical Background
- `equations` - Equations and Formulas
- `algorithm` - Algorithm
- `architecture` - Architecture / Model
- `block_diagram` - Block Diagram
- `flowchart` - Flowchart
- `required_inputs` - Required Inputs and Parameters
- `procedure` - Step-by-Step Procedure
- `simulation_instructions` - Interactive Simulation Instructions
- `observation_table` - Observation Table
- `sample_calculations` - Sample Calculations
- `results` - Results
- `discussion` - Discussion
- `applications` - Applications
- `advantages_limitations` - Advantages and Limitations
- `conclusion` - Conclusion
- `viva_questions` - Viva Questions
- `quiz` - MCQs / Quiz
- `references` - References

**Statuses:**
- `draft` - Visible only to admins
- `published` - Visible to all users
- `archived` - Hidden but preserved

#### `cms_source_documents`
Tracks uploaded academic documents.

**Fields:**
- Document metadata (filename, type, size)
- Storage path in Supabase Storage
- Experiment assignment
- Extraction status
- Detected sections (which were found)
- Missing sections (which weren't found)
- Admin notes

#### `cms_document_extracts`
Raw extracted content before admin review.

**Fields:**
- Extracted text content
- Source page numbers
- Confidence score
- Needs review flag
- Review notes

#### `cms_media`
Media library for images, diagrams, and figures.

---

## Admin Workflows

### Workflow 1: Upload New Document

1. Navigate to **Admin Portal → Content Management**
2. Select domain and experiment (optional - can be auto-detected)
3. Click "Select Documents" and choose PDF, DOC, DOCX, PPT, PPTX, or TXT files
4. Click "Upload Documents"
5. System uploads files and attempts to:
   - Identify the experiment from filename or content
   - Extract sections (if text-based format)
   - Track which sections are present/missing

6. Review upload log for status and warnings

### Workflow 2: Review Uploaded Document

1. Navigate to the document from the recent uploads list
2. Review **Document Info** panel:
   - File type and size
   - Upload and extraction status
   - Assigned experiment

3. **Assign Experiment** (if not auto-detected):
   - Select the correct experiment from dropdown
   - Click "Assign"

4. **Review Extracted Sections**:
   - Check detected sections and their content
   - Verify page numbers and confidence scores
   - Look for warnings about low confidence or unreadable content

5. **Save Sections as Drafts**:
   - Click "Save as Draft" for each section
   - Sections with existing content show update warning
   - All saves create drafts (not published)

6. **Note Missing Sections**:
   - System lists all sections not found in document
   - These will display "Coming Soon" until added manually

7. **Add Admin Notes**:
   - Document any extraction issues
   - Note which sections need manual review
   - Track source document details

### Workflow 3: Edit Experiment Content

1. Navigate to **Admin Portal → Content Management**
2. Find your experiment or navigate from document review
3. Access **Experiment Content Editor** via:
   - Direct link: `/admin/content/experiment/[experimentId]`
   - Or from experiments list

4. **View All Sections**:
   - All 24 section types are displayed
   - Sections with content show current drafts/published
   - Sections without content show "Coming Soon"

5. **Edit Existing Section**:
   - Click "Edit" on the section
   - Modify title or content
   - Click "Save" (saves as draft if already draft, maintains status otherwise)

6. **Add New Section**:
   - Click "+ Add Section" on any "Coming Soon" section
   - Enter title and content
   - Click "Save as Draft"

7. **Publish/Unpublish**:
   - Click "Publish" to make content visible to students
   - Click "Unpublish" to revert to draft

8. **Preview Mode**:
   - Click "👁️ Preview Mode" to see public-facing view
   - Published sections show content
   - Unpublished/missing sections show "Coming Soon"
   - Switch back to "📝 Edit Mode" to continue editing

### Workflow 4: Manage Media

1. Images extracted from documents are stored in `cms-media` bucket
2. Access via Supabase Storage dashboard or future Media Library page
3. Images can be referenced in content sections via URLs
4. All media tracks source document if applicable

---

## Public Experiment Pages

### Content Display Logic

For each experiment:

1. **System checks for CMS content** in `cms_experiments` and `cms_content_sections`
2. **For each section type:**
   - If published content exists → Display content
   - If no published content → Display "Coming Soon"

3. **Fallback behavior:**
   - If no CMS content at all → Use hardcoded experiment data
   - CMS content takes priority when available

### "Coming Soon" Display

```
┌─────────────────────────────────┐
│          Theory                 │
├─────────────────────────────────┤
│                                 │
│         Coming Soon             │
│                                 │
└─────────────────────────────────┘
```

**Rules:**
- No placeholder text beneath "Coming Soon"
- No AI-generated content
- Clear visual distinction from populated sections
- Consistent styling across all missing sections

---

## Document Processing

### Supported File Types

| Format | Extension | Extraction Capability |
|--------|-----------|----------------------|
| PDF | `.pdf` | Requires PDF.js or server-side tool |
| Word | `.doc`, `.docx` | Requires mammoth.js or server-side tool |
| PowerPoint | `.ppt`, `.pptx` | Requires server-side tool |
| Text | `.txt` | Native JavaScript |

### Automatic Extraction

The system attempts to:

1. **Identify experiment** from:
   - Filename patterns (e.g., "SC-1", "ML-3")
   - Document content (e.g., "Experiment SC-1")
   - Specific title patterns

2. **Detect section boundaries** using:
   - Heading patterns (e.g., "## Theory", "Aim:")
   - Common academic section names
   - Markdown-style formatting

3. **Extract content** between sections:
   - Preserve paragraphs and line breaks
   - Maintain lists and formatting
   - Track page numbers where possible

4. **Identify missing sections**:
   - Compare found sections against full section list
   - Report which sections are absent

### Manual Extraction

If automatic extraction fails:

1. Admin opens original document via "View Original Document"
2. Admin manually adds sections via "+ Add Section"
3. Admin copies content from document to CMS editor
4. Admin saves as draft and publishes after review

---

## Security and Permissions

### Admin-Only Operations

- Upload documents
- Assign experiments
- Edit content sections
- Publish/unpublish content
- Delete sections or documents
- View draft content
- Access source documents
- View admin notes

### Public Access

- View published content only
- View published media only
- Cannot access drafts
- Cannot access source documents
- Cannot see admin notes

### Row-Level Security (RLS)

All CMS tables enforce RLS:
- `is_admin()` function checks user role
- Admins have full access
- Public users see only published content
- Draft content is completely hidden from public

---

## Content Preservation Rules

### DO:
✅ Preserve equations exactly as written in source
✅ Maintain original terminology and variable names
✅ Keep table structures intact
✅ Preserve numerical values and units
✅ Track source page numbers
✅ Flag unreadable or uncertain content
✅ Display "Coming Soon" for missing sections

### DON'T:
❌ Generate missing content from AI knowledge
❌ Change equation symbols or notation
❌ Rewrite academic explanations
❌ Invent references or citations
❌ Guess at unreadable content
❌ Silently fix or modify source material
❌ Mix content from different documents

---

## Implementation Files

### Database

- `supabase/migrations/20261216100000_content_management_system.sql` - Main schema
- `supabase/storage-buckets-setup.sql` - Storage configuration

### Backend

- `lib/cms-content.ts` - Content section types and queries
- `lib/document-processor.ts` - Document extraction utilities
- `lib/experiment-content-integration.ts` - Public page integration

### Admin Pages

- `app/admin/content/page.tsx` - Main content management page
- `app/admin/content/[documentId]/page.tsx` - Document review page
- `app/admin/content/experiment/[experimentId]/page.tsx` - Content editor

### Admin Components

- `components/admin/content-management-client.tsx` - Upload interface
- `components/admin/document-review-client.tsx` - Review interface
- `components/admin/experiment-content-editor-client.tsx` - Content editor

### Public Integration

- Update `app/experiments/[slug]/page.tsx` to use new integration
- Update `components/lab-app.tsx` to display content sections

---

## Migration and Setup

### Step 1: Run Database Migration

```bash
# Apply CMS schema
psql -d your_database -f supabase/migrations/20261216100000_content_management_system.sql
```

Or via Supabase Dashboard:
1. Go to SQL Editor
2. Paste migration SQL
3. Execute

### Step 2: Create Storage Buckets

Via Supabase Dashboard:

1. Go to **Storage** → **New Bucket**
2. Create `cms-documents`:
   - Public: No (Private)
   - File size limit: 50MB
   - Allowed MIME types: PDF, DOC, DOCX, PPT, PPTX, TXT

3. Create `cms-media`:
   - Public: Yes
   - File size limit: 10MB
   - Allowed MIME types: JPEG, PNG, GIF, WEBP, SVG

4. Apply RLS policies as documented in `storage-buckets-setup.sql`

### Step 3: Verify Permissions

1. Ensure admin users have `role = 'admin'` in `profiles` table
2. Test `is_admin()` function returns true for admin users
3. Verify RLS policies block non-admin access to drafts

### Step 4: Test Upload

1. Log in as admin
2. Upload a sample document
3. Verify file appears in Storage
4. Verify record created in `cms_source_documents`
5. Test document review interface

---

## Testing Checklist

### Upload and Extraction
- [ ] Upload PDF document
- [ ] Upload DOCX document
- [ ] Upload TXT document
- [ ] Auto-detect experiment from filename
- [ ] Auto-detect experiment from content
- [ ] Manual experiment assignment
- [ ] Extract text sections
- [ ] Track detected sections
- [ ] Track missing sections
- [ ] Handle unreadable content gracefully

### Content Review
- [ ] View uploaded document
- [ ] Review extracted sections
- [ ] Check confidence scores
- [ ] Save sections as drafts
- [ ] Update existing sections
- [ ] Add admin notes
- [ ] View source document link

### Content Editor
- [ ] View all section types
- [ ] See "Coming Soon" for missing sections
- [ ] Add new section
- [ ] Edit existing section
- [ ] Publish section
- [ ] Unpublish section
- [ ] Delete section
- [ ] Preview mode shows correct display

### Public Display
- [ ] Published sections display correctly
- [ ] Missing sections show "Coming Soon"
- [ ] No draft content visible to public
- [ ] Formulas render correctly
- [ ] Tables display properly
- [ ] Images load correctly

### Security
- [ ] Public users cannot access admin routes
- [ ] Public users cannot see drafts
- [ ] Public users cannot access source documents
- [ ] Admin users can access all features
- [ ] RLS policies enforce correctly

---

## Troubleshooting

### Documents Not Uploading

**Problem:** Upload fails or times out

**Solutions:**
1. Check file size (must be under 50MB)
2. Verify file type is supported
3. Check Supabase storage quota
4. Verify storage bucket exists and has correct policies
5. Check browser console for errors

### Extraction Not Working

**Problem:** No sections detected from document

**Solutions:**
1. Check document format is readable (not scanned PDF)
2. Verify document has clear section headings
3. Use manual extraction via content editor
4. Check document_processor.ts patterns match your document structure

### "Coming Soon" Not Displaying

**Problem:** Missing sections show nothing or error

**Solutions:**
1. Verify integration code uses `getExperimentWithFullContent()`
2. Check public experiment page template displays all sections
3. Ensure "Coming Soon" logic is in place for empty sections

### Content Not Publishing

**Problem:** Content saved but not visible to public

**Solutions:**
1. Verify status is "published" not "draft"
2. Check RLS policies allow public read of published content
3. Verify experiment status is also "published"
4. Clear browser cache / hard refresh

---

## Future Enhancements

### Phase 1 (Current)
✅ Document upload
✅ Manual content entry
✅ Draft/publish workflow
✅ "Coming Soon" display

### Phase 2 (Planned)
- Advanced PDF extraction (equations, tables, images)
- DOCX parsing with mammoth.js
- PPTX slide extraction
- Bulk operations (publish all, import all)

### Phase 3 (Future)
- Rich text editor with equation support
- Drag-and-drop section reordering
- Content versioning and history
- Collaborative editing with conflict resolution
- LaTeX equation editor
- Table editor with import/export
- Image annotation tools

---

## Support and Maintenance

### Regular Tasks

**Weekly:**
- Review documents needing assignment
- Check extraction quality
- Monitor storage usage

**Monthly:**
- Audit published vs. draft content
- Review activity logs
- Clean up archived content

### Common Admin Questions

**Q: Can I bulk-publish all sections?**
A: Not yet. Currently publish section-by-section to ensure quality review.

**Q: What happens if I delete a source document?**
A: Content sections remain but lose source tracking. Document file is deleted from storage.

**Q: Can students see which sections are "Coming Soon"?**
A: Yes, all section types are displayed. Missing ones show "Coming Soon" label.

**Q: How do I update published content?**
A: Edit the section, save, then it updates immediately (stays published).

**Q: Can I unpublish a section temporarily?**
A: Yes, click "Unpublish" to revert to draft. Public will see "Coming Soon" until republished.

---

## Conclusion

This CMS provides a complete workflow for managing academic content while maintaining source fidelity and providing clear feedback about content availability. The system prioritizes accuracy over completeness and ensures students always know which content is authoritative versus placeholder.

For technical support or feature requests, contact the development team.

---

**Version:** 1.0
**Last Updated:** December 2024
**Status:** Production Ready
