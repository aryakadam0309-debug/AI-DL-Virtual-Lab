"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { SECTION_LABELS, ContentSectionType, CONTENT_SECTION_TYPES } from "@/lib/cms-content";

type Experiment = {
  id: string;
  code: string;
  title: string;
  domain: string;
};

type Document = {
  id: string;
  experiment_id: string | null;
  filename: string;
  original_filename: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  upload_status: string;
  extraction_status: string;
  extraction_errors: string[];
  extracted_sections: string[];
  missing_sections: string[];
  document_metadata: any;
  admin_notes: string;
  created_at: string;
};

type Extract = {
  id: string;
  source_document_id: string;
  experiment_id: string | null;
  section_type: string;
  extracted_title: string;
  extracted_content: string;
  extracted_rich_content: any;
  extracted_images: any[];
  source_page_numbers: string;
  confidence_score: number;
  needs_review: boolean;
  review_notes: string;
};

type ExistingSection = {
  id: string;
  experiment_id: string;
  section_type: string;
  title: string;
  content: string;
  status: string;
};

type Props = {
  document: Document;
  experiments: Experiment[];
  extracts: Extract[];
  existingSections: ExistingSection[];
};

export default function DocumentReviewClient({
  document: initialDocument,
  experiments,
  extracts: initialExtracts,
  existingSections,
}: Props) {
  const [document, setDocument] = useState(initialDocument);
  const [extracts] = useState(initialExtracts);
  const [selectedExperiment, setSelectedExperiment] = useState(
    document.experiment_id || ""
  );
  const [adminNotes, setAdminNotes] = useState(document.admin_notes || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const supabase = createClient();

  const selectedExp = experiments.find((exp) => exp.id === selectedExperiment);

  // Determine which sections are present, missing, and existing
  const extractedSectionTypes = new Set(extracts.map((e) => e.section_type));
  const existingSectionTypes = new Set(existingSections.map((s) => s.section_type));
  const missingSections = CONTENT_SECTION_TYPES.filter(
    (type) => !extractedSectionTypes.has(type)
  );

  const handleAssignExperiment = async () => {
    if (!selectedExperiment) {
      alert("Please select an experiment");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("cms_source_documents")
        .update({
          experiment_id: selectedExperiment,
          extraction_status: "completed",
        })
        .eq("id", document.id);

      if (error) throw error;

      setDocument({ ...document, experiment_id: selectedExperiment });
      setMessage("✅ Experiment assigned successfully");
    } catch (error) {
      console.error("Error assigning experiment:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveNotes = async () => {
    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("cms_source_documents")
        .update({
          admin_notes: adminNotes,
        })
        .eq("id", document.id);

      if (error) throw error;

      setMessage("✅ Notes saved");
    } catch (error) {
      console.error("Error saving notes:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handlePublishExtract = async (extract: Extract) => {
    if (!document.experiment_id) {
      alert("Please assign an experiment first");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      // Check if section already exists
      const existing = existingSections.find(
        (s) => s.section_type === extract.section_type
      );

      if (existing) {
        // Update existing section
        const { error } = await supabase
          .from("cms_content_sections")
          .update({
            content: extract.extracted_content,
            rich_content: extract.extracted_rich_content,
            images: extract.extracted_images,
            status: "draft",
            source_document_id: document.id,
            updated_by: (await supabase.auth.getUser()).data.user?.id,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existing.id);

        if (error) throw error;
        setMessage(`✅ Updated ${SECTION_LABELS[extract.section_type as ContentSectionType]} (saved as draft)`);
      } else {
        // Create new section
        const { error } = await supabase
          .from("cms_content_sections")
          .insert({
            experiment_id: document.experiment_id,
            section_type: extract.section_type,
            title: extract.extracted_title || SECTION_LABELS[extract.section_type as ContentSectionType],
            content: extract.extracted_content,
            rich_content: extract.extracted_rich_content,
            images: extract.extracted_images,
            sort_order: 0,
            status: "draft",
            source_document_id: document.id,
            created_by: (await supabase.auth.getUser()).data.user?.id,
            updated_by: (await supabase.auth.getUser()).data.user?.id,
          });

        if (error) throw error;
        setMessage(`✅ Created ${SECTION_LABELS[extract.section_type as ContentSectionType]} (saved as draft)`);
      }

      // Log activity
      await supabase.from("admin_activity_logs").insert({
        admin_id: (await supabase.auth.getUser()).data.user?.id,
        action: `Imported ${extract.section_type} from document`,
        entity_type: "cms_content_sections",
        details: {
          document_id: document.id,
          experiment_id: document.experiment_id,
          section_type: extract.section_type,
        },
      });
    } catch (error) {
      console.error("Error publishing extract:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleViewStoredFile = async () => {
    try {
      const { data } = await supabase.storage
        .from("cms-documents")
        .createSignedUrl(document.storage_path, 3600);

      if (data?.signedUrl) {
        window.open(data.signedUrl, "_blank");
      }
    } catch (error) {
      console.error("Error viewing file:", error);
      alert("Could not load file");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{document.original_filename}</h1>
          <p className="text-gray-600 text-sm mt-1">
            Uploaded: {new Date(document.created_at).toLocaleString()}
          </p>
        </div>
        <button
          onClick={() => window.location.href = "/admin/content"}
          className="text-blue-600 hover:underline"
        >
          ← Back to Content
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded ${message.startsWith('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message}
        </div>
      )}

      {/* Document Info */}
      <div className="bg-white rounded-lg shadow p-6 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-600">File Type</p>
          <p className="font-medium">{document.file_type.toUpperCase()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">File Size</p>
          <p className="font-medium">{(document.file_size / 1024).toFixed(1)} KB</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Upload Status</p>
          <p className="font-medium capitalize">{document.upload_status}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Extraction Status</p>
          <p className="font-medium capitalize">{document.extraction_status.replace("_", " ")}</p>
        </div>
        <div className="col-span-2">
          <button
            onClick={handleViewStoredFile}
            className="text-blue-600 hover:underline text-sm"
          >
            📄 View Original Document
          </button>
        </div>
      </div>

      {/* Experiment Assignment */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-xl font-semibold">Assign to Experiment</h2>
        <div className="flex gap-4">
          <select
            value={selectedExperiment}
            onChange={(e) => setSelectedExperiment(e.target.value)}
            disabled={saving}
            className="flex-1 border rounded-md p-2"
          >
            <option value="">Select experiment...</option>
            {experiments.map((exp) => (
              <option key={exp.id} value={exp.id}>
                {exp.code}: {exp.title} ({exp.domain})
              </option>
            ))}
          </select>
          <button
            onClick={handleAssignExperiment}
            disabled={saving || !selectedExperiment || selectedExperiment === document.experiment_id}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
          >
            Assign
          </button>
        </div>
        {selectedExp && (
          <div className="bg-blue-50 p-3 rounded text-sm">
            Selected: <strong>{selectedExp.code}</strong> - {selectedExp.title}
          </div>
        )}
      </div>

      {/* Extracted Sections */}
      {extracts.length > 0 ? (
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold">
            Extracted Content ({extracts.length} sections)
          </h2>
          {extracts.map((extract) => {
            const sectionLabel = SECTION_LABELS[extract.section_type as ContentSectionType] || extract.section_type;
            const existing = existingSections.find((s) => s.section_type === extract.section_type);
            const confidence = Math.round(extract.confidence_score * 100);

            return (
              <div key={extract.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{sectionLabel}</h3>
                    <p className="text-sm text-gray-600">
                      Pages: {extract.source_page_numbers || "Unknown"} | Confidence: {confidence}%
                    </p>
                    {existing && (
                      <p className="text-xs text-orange-600 mt-1">
                        ⚠️ This section already exists and will be updated
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => handlePublishExtract(extract)}
                    disabled={saving || !document.experiment_id}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 text-sm"
                  >
                    {existing ? "Update as Draft" : "Save as Draft"}
                  </button>
                </div>
                <div className="bg-gray-50 p-4 rounded max-h-60 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {extract.extracted_content.substring(0, 500)}
                    {extract.extracted_content.length > 500 && "..."}
                  </pre>
                </div>
                {extract.needs_review && (
                  <div className="bg-yellow-50 border border-yellow-200 p-3 rounded text-sm">
                    <strong>⚠️ Needs Review:</strong> {extract.review_notes || "Low confidence extraction"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">⚠️ No Content Extracted</h2>
          <p className="text-gray-700">
            No sections were automatically extracted from this document. You may need to:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
            <li>Manually extract content from the document</li>
            <li>Check if the document format is readable</li>
            <li>Ensure the document has clear section headings</li>
          </ul>
        </div>
      )}

      {/* Missing Sections */}
      {missingSections.length > 0 && (
        <div className="bg-gray-50 border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-3">
            Missing Sections ({missingSections.length})
          </h2>
          <p className="text-gray-600 mb-3 text-sm">
            These sections were not found in the document and will display "Coming Soon" until added:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {missingSections.map((type) => (
              <div key={type} className="bg-white border rounded p-2 text-sm">
                {SECTION_LABELS[type]}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin Notes */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-xl font-semibold">Admin Notes</h2>
        <textarea
          value={adminNotes}
          onChange={(e) => setAdminNotes(e.target.value)}
          placeholder="Add notes about this document, extraction issues, or review comments..."
          rows={4}
          className="w-full border rounded-md p-3"
        />
        <button
          onClick={handleSaveNotes}
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          Save Notes
        </button>
      </div>
    </div>
  );
}
