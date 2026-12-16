"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Experiment } from "@/lib/experiments";

type CMSExperiment = {
  id: string;
  slug: string;
  code: string;
  title: string;
  domain: string;
  level: string;
  description: string;
  objectives: string[];
  prerequisites: string[];
  learning_outcomes: string[];
  procedure: string[];
  image_url: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export default function ExperimentEditorClient({
  hardcodedExperiment,
  cmsExperiment,
  isNewExperiment,
}: {
  hardcodedExperiment: Experiment;
  cmsExperiment: CMSExperiment | null;
  isNewExperiment: boolean;
}) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Initialize form with CMS data or hardcoded data
  const [formData, setFormData] = useState({
    title: cmsExperiment?.title || hardcodedExperiment.title,
    description: cmsExperiment?.description || hardcodedExperiment.description,
    objectives: cmsExperiment?.objectives || hardcodedExperiment.objectives,
    learning_outcomes:
      cmsExperiment?.learning_outcomes || hardcodedExperiment.learningOutcomes,
    prerequisites:
      cmsExperiment?.prerequisites || hardcodedExperiment.prerequisites,
    procedure: cmsExperiment?.procedure || hardcodedExperiment.procedure,
    image_url: cmsExperiment?.image_url || "",
  });

  const handleArrayChange = (
    field: "objectives" | "learning_outcomes" | "prerequisites" | "procedure",
    index: number,
    value: string
  ) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const handleAddItem = (
    field: "objectives" | "learning_outcomes" | "prerequisites" | "procedure"
  ) => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ""],
    });
  };

  const handleRemoveItem = (
    field: "objectives" | "learning_outcomes" | "prerequisites" | "procedure",
    index: number
  ) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleSave = async (asDraft: boolean) => {
    setIsSaving(true);
    setMessage(null);

    try {
      const supabase = createClient();
      const status = asDraft ? "draft" : "published";

      const experimentData = {
        slug: hardcodedExperiment.slug,
        code: hardcodedExperiment.code,
        title: formData.title,
        domain: hardcodedExperiment.domain,
        level: hardcodedExperiment.level,
        description: formData.description,
        objectives: formData.objectives.filter((o) => o.trim()),
        prerequisites: formData.prerequisites.filter((p) => p.trim()),
        learning_outcomes: formData.learning_outcomes.filter((l) => l.trim()),
        procedure: formData.procedure.filter((p) => p.trim()),
        image_url: formData.image_url,
        status,
        updated_at: new Date().toISOString(),
      };

      if (isNewExperiment) {
        // Create new
        const { data, error } = await supabase
          .from("cms_experiments")
          .insert({
            ...experimentData,
            created_by: (await supabase.auth.getUser()).data.user?.id,
            created_at: new Date().toISOString(),
          })
          .select()
          .single();

        if (error) throw error;

        // Log activity
        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Created experiment ${hardcodedExperiment.code}`,
          entity_type: "cms_experiments",
          entity_id: data.id,
          details: {
            code: hardcodedExperiment.code,
            title: formData.title,
            status,
          },
        });

        setMessage({
          type: "success",
          text: `Experiment ${asDraft ? "created as draft" : "created and published"}!`,
        });
      } else {
        // Update existing
        const { error } = await supabase
          .from("cms_experiments")
          .update({
            ...experimentData,
            updated_by: (await supabase.auth.getUser()).data.user?.id,
          })
          .eq("id", cmsExperiment!.id);

        if (error) throw error;

        // Log activity
        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Updated experiment ${hardcodedExperiment.code}`,
          entity_type: "cms_experiments",
          entity_id: cmsExperiment!.id,
          details: {
            code: hardcodedExperiment.code,
            title: formData.title,
            status,
          },
        });

        setMessage({
          type: "success",
          text: asDraft ? "Saved as draft" : "Published successfully!",
        });
      }

      // Refresh page
      router.refresh();

      // After 2 seconds, redirect to experiments list
      setTimeout(() => {
        router.push("/admin/experiments");
      }, 2000);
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

  return (
    <div>
      <header className="mb-6">
        <div className="mb-2">
          <Link
            href="/admin/experiments"
            className="text-sm text-[#842b43] hover:underline"
          >
            ← Back to Experiments
          </Link>
        </div>
        <div className="mb-2 flex items-center gap-3">
          <span className="inline-block rounded bg-[#f0ebe5] px-2 py-1 text-xs font-semibold text-[#76686b]">
            {hardcodedExperiment.code}
          </span>
          <span className="text-sm text-[#918387]">
            {hardcodedExperiment.domain} · {hardcodedExperiment.level}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-[#35252a]">
          {isNewExperiment ? "Add Experiment to CMS" : "Edit Experiment"}
        </h1>
        <p className="mt-2 text-sm text-[#76686b]">
          {isNewExperiment
            ? "Create content for this experiment in the CMS"
            : "Update experiment metadata and content"}
        </p>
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

      <div className="rounded-xl border border-[#e7ddd3] bg-white p-6">
        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#35252a]">
              Experiment Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
              placeholder="Enter experiment title"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#35252a]">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
              placeholder="Brief description of the experiment"
            />
          </div>

          {/* Objectives */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-[#35252a]">
                Objectives
              </label>
              <button
                onClick={() => handleAddItem("objectives")}
                className="text-sm font-semibold text-[#842b43] hover:underline"
              >
                + Add Objective
              </button>
            </div>
            <div className="space-y-2">
              {formData.objectives.map((objective, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={objective}
                    onChange={(e) =>
                      handleArrayChange("objectives", index, e.target.value)
                    }
                    className="flex-1 rounded-lg border border-[#ded3cb] px-4 py-2.5 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder={`Objective ${index + 1}`}
                  />
                  <button
                    onClick={() => handleRemoveItem("objectives", index)}
                    className="rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Outcomes */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-[#35252a]">
                Learning Outcomes
              </label>
              <button
                onClick={() => handleAddItem("learning_outcomes")}
                className="text-sm font-semibold text-[#842b43] hover:underline"
              >
                + Add Outcome
              </button>
            </div>
            <div className="space-y-2">
              {formData.learning_outcomes.map((outcome, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={outcome}
                    onChange={(e) =>
                      handleArrayChange("learning_outcomes", index, e.target.value)
                    }
                    className="flex-1 rounded-lg border border-[#ded3cb] px-4 py-2.5 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder={`Learning outcome ${index + 1}`}
                  />
                  <button
                    onClick={() => handleRemoveItem("learning_outcomes", index)}
                    className="rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-[#35252a]">
                Prerequisites (Experiment Codes)
              </label>
              <button
                onClick={() => handleAddItem("prerequisites")}
                className="text-sm font-semibold text-[#842b43] hover:underline"
              >
                + Add Prerequisite
              </button>
            </div>
            <div className="space-y-2">
              {formData.prerequisites.map((prereq, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={prereq}
                    onChange={(e) =>
                      handleArrayChange("prerequisites", index, e.target.value)
                    }
                    className="flex-1 rounded-lg border border-[#ded3cb] px-4 py-2.5 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="e.g., MA-1"
                  />
                  <button
                    onClick={() => handleRemoveItem("prerequisites", index)}
                    className="rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Procedure Steps */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-[#35252a]">
                Procedure Steps
              </label>
              <button
                onClick={() => handleAddItem("procedure")}
                className="text-sm font-semibold text-[#842b43] hover:underline"
              >
                + Add Step
              </button>
            </div>
            <div className="space-y-2">
              {formData.procedure.map((step, index) => (
                <div key={index} className="flex gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0ebe5] text-sm font-semibold text-[#842b43]">
                    {index + 1}
                  </span>
                  <input
                    type="text"
                    value={step}
                    onChange={(e) =>
                      handleArrayChange("procedure", index, e.target.value)
                    }
                    className="flex-1 rounded-lg border border-[#ded3cb] px-4 py-2.5 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder={`Step ${index + 1}`}
                  />
                  <button
                    onClick={() => handleRemoveItem("procedure", index)}
                    className="rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#35252a]">
              Image URL (optional)
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) =>
                setFormData({ ...formData, image_url: e.target.value })
              }
              className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
              placeholder="https://example.com/image.png"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 border-t border-[#e7ddd3] pt-6">
            <button
              onClick={() => handleSave(true)}
              disabled={isSaving || !formData.title}
              className="rounded-lg border border-[#d9c9c1] bg-white px-5 py-2.5 text-sm font-semibold text-[#842b43] transition hover:bg-[#fbf5f2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Draft"}
            </button>

            <button
              onClick={() => handleSave(false)}
              disabled={isSaving || !formData.title}
              className="rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Publishing..." : "Publish"}
            </button>

            <Link
              href="/admin/experiments"
              className="rounded-lg border border-[#d9c9c1] bg-white px-5 py-2.5 text-sm font-semibold text-[#76686b] transition hover:bg-[#fbf5f2]"
            >
              Cancel
            </Link>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 rounded-xl border border-[#e7ddd3] bg-[#f9f5f2] p-5">
        <h3 className="mb-2 font-semibold text-[#35252a]">
          📝 Next Steps After Saving
        </h3>
        <ul className="space-y-1 text-sm text-[#76686b]">
          <li>• Go to <strong>Theory Content</strong> to add educational theory sections</li>
          <li>• Go to <strong>Assessments</strong> to create quiz questions</li>
          <li>• Go to <strong>Procedures</strong> to add detailed step-by-step instructions</li>
          <li>• Published content will appear on the student-facing experiment page</li>
        </ul>
      </div>
    </div>
  );
}
