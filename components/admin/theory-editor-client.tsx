"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

type TheorySection = {
  id: string;
  experiment_id: string;
  title: string;
  content: string;
  formula: string;
  image_url: string;
  sort_order: number;
  status: string;
  created_at: string;
  updated_at: string;
};

type Experiment = {
  id: string;
  code: string;
  title: string;
  domain: string;
  status: string;
};

export default function TheoryEditorClient({
  experiment,
  theorySections: initialSections,
}: {
  experiment: Experiment;
  theorySections: TheorySection[];
}) {
  const router = useRouter();
  const [sections, setSections] = useState(initialSections);
  const [selectedSection, setSelectedSection] = useState<TheorySection | null>(
    initialSections[0] || null
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [editForm, setEditForm] = useState({
    title: "",
    content: "",
    formula: "",
    image_url: "",
  });

  const handleEditSection = (section: TheorySection) => {
    setSelectedSection(section);
    setEditForm({
      title: section.title,
      content: section.content,
      formula: section.formula || "",
      image_url: section.image_url || "",
    });
    setIsEditing(true);
  };

  const handleNewSection = () => {
    const newSortOrder = sections.length > 0
      ? Math.max(...sections.map((s) => s.sort_order)) + 1
      : 0;

    setSelectedSection(null);
    setEditForm({
      title: "",
      content: "",
      formula: "",
      image_url: "",
    });
    setIsEditing(true);
  };

  const handleSave = async (asDraft: boolean) => {
    setIsSaving(true);
    setMessage(null);

    try {
      const supabase = createClient();
      const status = asDraft ? "draft" : "published";

      if (selectedSection) {
        // Update existing section
        const { error } = await supabase
          .from("cms_theory_sections")
          .update({
            ...editForm,
            status,
            updated_at: new Date().toISOString(),
          })
          .eq("id", selectedSection.id);

        if (error) throw error;

        // Log activity
        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Updated theory section: ${editForm.title}`,
          entity_type: "cms_theory_sections",
          entity_id: selectedSection.id,
          details: { experiment_code: experiment.code, status },
        });

        setMessage({
          type: "success",
          text: asDraft ? "Saved as draft" : "Published successfully",
        });
      } else {
        // Create new section
        const newSortOrder = sections.length > 0
          ? Math.max(...sections.map((s) => s.sort_order)) + 1
          : 0;

        const { data, error } = await supabase
          .from("cms_theory_sections")
          .insert({
            experiment_id: experiment.id,
            ...editForm,
            sort_order: newSortOrder,
            status,
          })
          .select()
          .single();

        if (error) throw error;

        // Log activity
        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Created theory section: ${editForm.title}`,
          entity_type: "cms_theory_sections",
          entity_id: data.id,
          details: { experiment_code: experiment.code, status },
        });

        setMessage({
          type: "success",
          text: "New section created successfully",
        });
      }

      // Refresh sections
      const { data: updatedSections } = await supabase
        .from("cms_theory_sections")
        .select("*")
        .eq("experiment_id", experiment.id)
        .order("sort_order", { ascending: true });

      if (updatedSections) {
        setSections(updatedSections);
      }

      setIsEditing(false);
      router.refresh();
    } catch (error) {
      console.error("Save error:", error);
      setMessage({
        type: "error",
        text: "Failed to save. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (sectionId: string) => {
    if (!confirm("Are you sure you want to delete this section?")) {
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("cms_theory_sections")
        .delete()
        .eq("id", sectionId);

      if (error) throw error;

      // Refresh sections
      const { data: updatedSections } = await supabase
        .from("cms_theory_sections")
        .select("*")
        .eq("experiment_id", experiment.id)
        .order("sort_order", { ascending: true });

      if (updatedSections) {
        setSections(updatedSections);
      }

      setMessage({ type: "success", text: "Section deleted successfully" });
      setIsEditing(false);
      setSelectedSection(null);
      router.refresh();
    } catch (error) {
      console.error("Delete error:", error);
      setMessage({ type: "error", text: "Failed to delete section" });
    }
  };

  return (
    <div>
      <header className="mb-6 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Link
              href="/admin/theory"
              className="text-sm text-[#842b43] hover:underline"
            >
              ← Back to Theory
            </Link>
          </div>
          <div className="mb-2 flex items-center gap-3">
            <span className="inline-block rounded bg-[#f0ebe5] px-2 py-1 text-xs font-semibold text-[#76686b]">
              {experiment.code}
            </span>
            <span className="text-sm text-[#918387]">{experiment.domain}</span>
          </div>
          <h1 className="text-3xl font-bold text-[#35252a]">
            {experiment.title}
          </h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Manage theory sections for this experiment
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleNewSection}
            className="rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
          >
            + New Section
          </button>
        )}
      </header>

      {message && (
        <div
          className={`mb-6 rounded-lg p-4 ${
            message.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sections List */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-[#e7ddd3] bg-white p-5">
            <h2 className="mb-4 font-semibold text-[#35252a]">
              Theory Sections ({sections.length})
            </h2>

            <div className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleEditSection(section)}
                  className={`w-full rounded-lg border p-3 text-left transition ${
                    selectedSection?.id === section.id
                      ? "border-[#842b43] bg-[#f9f3ed]"
                      : "border-[#e7ddd3] hover:bg-[#fbf7f3]"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#918387]">
                      Section {section.sort_order + 1}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        section.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {section.status}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#35252a]">
                    {section.title}
                  </p>
                </button>
              ))}

              {sections.length === 0 && (
                <p className="py-4 text-center text-sm text-[#918387]">
                  No sections yet
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-2">
          {isEditing ? (
            <div className="rounded-xl border border-[#e7ddd3] bg-white p-6">
              <h2 className="mb-6 text-xl font-semibold text-[#35252a]">
                {selectedSection ? "Edit Section" : "New Section"}
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Section Title
                  </label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="e.g., Introduction, Theory, Mathematical Foundation"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Content
                  </label>
                  <textarea
                    value={editForm.content}
                    onChange={(e) =>
                      setEditForm({ ...editForm, content: e.target.value })
                    }
                    rows={12}
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="Enter theory content, definitions, and explanations. Supports markdown formatting."
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Formula (optional)
                  </label>
                  <textarea
                    value={editForm.formula}
                    onChange={(e) =>
                      setEditForm({ ...editForm, formula: e.target.value })
                    }
                    rows={3}
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 font-mono text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="LaTeX or plain text formula"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Image URL (optional)
                  </label>
                  <input
                    type="url"
                    value={editForm.image_url}
                    onChange={(e) =>
                      setEditForm({ ...editForm, image_url: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="https://example.com/image.png"
                  />
                </div>

                <div className="flex gap-3 border-t border-[#e7ddd3] pt-5">
                  <button
                    onClick={() => handleSave(true)}
                    disabled={isSaving || !editForm.title || !editForm.content}
                    className="rounded-lg border border-[#d9c9c1] bg-white px-5 py-2.5 text-sm font-semibold text-[#842b43] transition hover:bg-[#fbf5f2] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSaving ? "Saving..." : "Save Draft"}
                  </button>

                  <button
                    onClick={() => handleSave(false)}
                    disabled={isSaving || !editForm.title || !editForm.content}
                    className="rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSaving ? "Publishing..." : "Publish"}
                  </button>

                  <button
                    onClick={() => setIsEditing(false)}
                    disabled={isSaving}
                    className="rounded-lg border border-[#d9c9c1] bg-white px-5 py-2.5 text-sm font-semibold text-[#76686b] transition hover:bg-[#fbf5f2] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  {selectedSection && (
                    <button
                      onClick={() => handleDelete(selectedSection.id)}
                      disabled={isSaving}
                      className="ml-auto rounded-lg border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#e7ddd3] bg-white p-10 text-center">
              <p className="text-sm text-[#918387]">
                Select a section to edit or create a new one
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
