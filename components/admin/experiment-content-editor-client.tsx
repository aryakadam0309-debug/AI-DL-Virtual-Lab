"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  SECTION_LABELS,
  ContentSectionType,
  CONTENT_SECTION_TYPES,
  CMSContentSection,
} from "@/lib/cms-content";

type Experiment = {
  id: string;
  code: string;
  title: string;
  domain: string;
  description: string;
  status: string;
};

type ContentSection = CMSContentSection;

type SourceDocument = {
  id: string;
  filename: string;
  original_filename: string;
  created_at: string;
};

type Props = {
  experiment: Experiment;
  contentSections: ContentSection[];
  sourceDocuments: SourceDocument[];
};

export default function ExperimentContentEditorClient({
  experiment,
  contentSections: initialSections,
  sourceDocuments,
}: Props) {
  const [sections, setSections] = useState(initialSections);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedSectionType, setSelectedSectionType] = useState<ContentSectionType | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const supabase = createClient();

  // Group sections by type
  const sectionsByType = new Map<ContentSectionType, ContentSection[]>();
  for (const section of sections) {
    const type = section.section_type as ContentSectionType;
    if (!sectionsByType.has(type)) {
      sectionsByType.set(type, []);
    }
    sectionsByType.get(type)!.push(section);
  }

  // Identify missing sections
  const missingSectionTypes = CONTENT_SECTION_TYPES.filter(
    (type) => !sectionsByType.has(type)
  );

  const handleEditSection = (section: ContentSection) => {
    setEditingSection(section.id);
    setEditTitle(section.title);
    setEditContent(section.content);
    setSelectedSectionType(section.section_type as ContentSectionType);
  };

  const handleAddSection = (sectionType: ContentSectionType) => {
    setEditingSection("new");
    setEditTitle(SECTION_LABELS[sectionType]);
    setEditContent("");
    setSelectedSectionType(sectionType);
  };

  const handleSaveSection = async () => {
    if (!editTitle.trim() || !editContent.trim() || !selectedSectionType) {
      alert("Please fill in both title and content");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const user = await supabase.auth.getUser();

      if (editingSection === "new") {
        // Create new section
        const { data, error } = await supabase
          .from("cms_content_sections")
          .insert({
            experiment_id: experiment.id,
            section_type: selectedSectionType,
            title: editTitle,
            content: editContent,
            sort_order: 0,
            status: "draft",
            created_by: user.data.user?.id,
            updated_by: user.data.user?.id,
          })
          .select()
          .single();

        if (error) throw error;

        setSections([...sections, data as ContentSection]);
        setMessage("✅ Section created successfully (draft)");
      } else {
        // Update existing section
        const { data, error } = await supabase
          .from("cms_content_sections")
          .update({
            title: editTitle,
            content: editContent,
            updated_by: user.data.user?.id,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editingSection)
          .select()
          .single();

        if (error) throw error;

        setSections(
          sections.map((s) => (s.id === editingSection ? (data as ContentSection) : s))
        );
        setMessage("✅ Section updated successfully");
      }

      setEditingSection(null);
      setEditTitle("");
      setEditContent("");
      setSelectedSectionType(null);

      // Log activity
      await supabase.from("admin_activity_logs").insert({
        admin_id: user.data.user?.id,
        action: `${editingSection === "new" ? "Created" : "Updated"} content section`,
        entity_type: "cms_content_sections",
        details: {
          experiment_id: experiment.id,
          section_type: selectedSectionType,
        },
      });
    } catch (error) {
      console.error("Error saving section:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handlePublishSection = async (sectionId: string) => {
    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("cms_content_sections")
        .update({
          status: "published",
          updated_at: new Date().toISOString(),
        })
        .eq("id", sectionId);

      if (error) throw error;

      setSections(
        sections.map((s) =>
          s.id === sectionId ? { ...s, status: "published" } : s
        )
      );
      setMessage("✅ Section published");
    } catch (error) {
      console.error("Error publishing section:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleUnpublishSection = async (sectionId: string) => {
    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("cms_content_sections")
        .update({
          status: "draft",
          updated_at: new Date().toISOString(),
        })
        .eq("id", sectionId);

      if (error) throw error;

      setSections(
        sections.map((s) => (s.id === sectionId ? { ...s, status: "draft" } : s))
      );
      setMessage("✅ Section unpublished");
    } catch (error) {
      console.error("Error unpublishing section:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSection = async (sectionId: string) => {
    if (!confirm("Are you sure you want to delete this section?")) {
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("cms_content_sections")
        .delete()
        .eq("id", sectionId);

      if (error) throw error;

      setSections(sections.filter((s) => s.id !== sectionId));
      setMessage("✅ Section deleted");
    } catch (error) {
      console.error("Error deleting section:", error);
      setMessage(`❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (status: string) => {
    return status === "published"
      ? "bg-green-100 text-green-800"
      : "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {experiment.code}: {experiment.title}
          </h1>
          <p className="text-gray-600 mt-1">{experiment.domain}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="text-blue-600 hover:underline"
          >
            {previewMode ? "📝 Edit Mode" : "👁️ Preview Mode"}
          </button>
          <button
            onClick={() => window.location.href = "/admin/content"}
            className="text-blue-600 hover:underline"
          >
            ← Back to Content
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded ${
            message.startsWith("✅")
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {message}
        </div>
      )}

      {/* Source Documents */}
      {sourceDocuments.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2">📄 Source Documents ({sourceDocuments.length})</h3>
          <div className="space-y-1 text-sm">
            {sourceDocuments.map((doc) => (
              <div key={doc.id}>
                <a
                  href={`/admin/content/${doc.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {doc.original_filename}
                </a>
                <span className="text-gray-500 ml-2">
                  ({new Date(doc.created_at).toLocaleDateString()})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewMode ? (
        /* Preview Mode */
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">Content Preview</h2>
          {CONTENT_SECTION_TYPES.map((sectionType) => {
            const sectionsOfType = sectionsByType.get(sectionType) || [];
            const publishedSections = sectionsOfType.filter(
              (s) => s.status === "published"
            );

            return (
              <div key={sectionType} className="mb-8 border-b pb-6">
                <h3 className="text-xl font-semibold mb-3">
                  {SECTION_LABELS[sectionType]}
                </h3>
                {publishedSections.length > 0 ? (
                  <div className="space-y-4">
                    {publishedSections.map((section) => (
                      <div key={section.id}>
                        <div className="prose max-w-none">
                          <div className="whitespace-pre-wrap">{section.content}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <p className="text-gray-500 font-medium">Coming Soon</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Edit Mode */
        <>
          {/* Existing Sections */}
          {CONTENT_SECTION_TYPES.map((sectionType) => {
            const sectionsOfType = sectionsByType.get(sectionType) || [];

            return (
              <div key={sectionType} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">
                    {SECTION_LABELS[sectionType]}
                  </h2>
                  {sectionsOfType.length === 0 && (
                    <button
                      onClick={() => handleAddSection(sectionType)}
                      disabled={editingSection !== null}
                      className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700 disabled:bg-gray-400"
                    >
                      + Add Section
                    </button>
                  )}
                </div>

                {sectionsOfType.length === 0 ? (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <p className="text-gray-500">Coming Soon</p>
                    <p className="text-xs text-gray-400 mt-1">
                      This section will be displayed with "Coming Soon" until content is added
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sectionsOfType.map((section) => (
                      <div key={section.id} className="border rounded-lg p-4">
                        {editingSection === section.id ? (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              placeholder="Section title"
                              className="w-full border rounded-md p-2"
                            />
                            <textarea
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              placeholder="Section content"
                              rows={12}
                              className="w-full border rounded-md p-2 font-mono text-sm"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={handleSaveSection}
                                disabled={saving}
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingSection(null)}
                                disabled={saving}
                                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-semibold">{section.title}</h3>
                                <span
                                  className={`text-xs px-2 py-1 rounded ${getStatusBadge(
                                    section.status
                                  )}`}
                                >
                                  {section.status}
                                </span>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEditSection(section)}
                                  disabled={editingSection !== null || saving}
                                  className="text-blue-600 hover:underline text-sm disabled:text-gray-400"
                                >
                                  Edit
                                </button>
                                {section.status === "draft" ? (
                                  <button
                                    onClick={() => handlePublishSection(section.id)}
                                    disabled={saving}
                                    className="text-green-600 hover:underline text-sm disabled:text-gray-400"
                                  >
                                    Publish
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleUnpublishSection(section.id)}
                                    disabled={saving}
                                    className="text-orange-600 hover:underline text-sm disabled:text-gray-400"
                                  >
                                    Unpublish
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDeleteSection(section.id)}
                                  disabled={saving}
                                  className="text-red-600 hover:underline text-sm disabled:text-gray-400"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded max-h-40 overflow-y-auto">
                              <pre className="whitespace-pre-wrap text-sm">
                                {section.content.substring(0, 300)}
                                {section.content.length > 300 && "..."}
                              </pre>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* New Section Editor (floating) */}
          {editingSection === "new" && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl w-full max-h-screen overflow-y-auto">
                <h2 className="text-xl font-semibold mb-4">
                  Add New Section: {selectedSectionType && SECTION_LABELS[selectedSectionType]}
                </h2>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Section title"
                    className="w-full border rounded-md p-2"
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="Section content"
                    rows={16}
                    className="w-full border rounded-md p-2 font-mono text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveSection}
                      disabled={saving}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                    >
                      Save as Draft
                    </button>
                    <button
                      onClick={() => {
                        setEditingSection(null);
                        setSelectedSectionType(null);
                      }}
                      disabled={saving}
                      className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
