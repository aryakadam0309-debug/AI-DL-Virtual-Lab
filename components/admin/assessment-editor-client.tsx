"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Question = {
  id: string;
  experiment_id: string;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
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

export default function AssessmentEditorClient({
  experiment,
  questions: initialQuestions,
}: {
  experiment: Experiment;
  questions: Question[];
}) {
  const router = useRouter();
  const [questions, setQuestions] = useState(initialQuestions);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(
    initialQuestions[0] || null
  );
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [editForm, setEditForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correct_answer: 0,
    explanation: "",
  });

  const handleEditQuestion = (question: Question) => {
    setSelectedQuestion(question);
    const opts = question.options;
    setEditForm({
      question: question.question,
      option1: opts[0] || "",
      option2: opts[1] || "",
      option3: opts[2] || "",
      option4: opts[3] || "",
      correct_answer: question.correct_answer,
      explanation: question.explanation || "",
    });
    setIsEditing(true);
  };

  const handleNewQuestion = () => {
    setSelectedQuestion(null);
    setEditForm({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      correct_answer: 0,
      explanation: "",
    });
    setIsEditing(true);
  };

  const handleSave = async (asDraft: boolean) => {
    setIsSaving(true);
    setMessage(null);

    try {
      const supabase = createClient();
      const status = asDraft ? "draft" : "published";

      const options = [
        editForm.option1,
        editForm.option2,
        editForm.option3,
        editForm.option4,
      ].filter((opt) => opt.trim());

      if (options.length < 2) {
        setMessage({ type: "error", text: "At least 2 options are required" });
        setIsSaving(false);
        return;
      }

      if (editForm.correct_answer >= options.length) {
        setMessage({
          type: "error",
          text: "Correct answer index is out of range",
        });
        setIsSaving(false);
        return;
      }

      const questionData = {
        question: editForm.question,
        options,
        correct_answer: editForm.correct_answer,
        explanation: editForm.explanation,
        status,
      };

      if (selectedQuestion) {
        // Update existing question
        const { error } = await supabase
          .from("cms_test_questions")
          .update({
            ...questionData,
            updated_at: new Date().toISOString(),
          })
          .eq("id", selectedQuestion.id);

        if (error) throw error;

        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Updated question for ${experiment.code}`,
          entity_type: "cms_test_questions",
          entity_id: selectedQuestion.id,
          details: { experiment_code: experiment.code, status },
        });

        setMessage({
          type: "success",
          text: asDraft ? "Saved as draft" : "Published successfully",
        });
      } else {
        // Create new question
        const newSortOrder =
          questions.length > 0
            ? Math.max(...questions.map((q) => q.sort_order)) + 1
            : 0;

        const { data, error } = await supabase
          .from("cms_test_questions")
          .insert({
            experiment_id: experiment.id,
            ...questionData,
            sort_order: newSortOrder,
          })
          .select()
          .single();

        if (error) throw error;

        await supabase.from("admin_activity_logs").insert({
          admin_id: (await supabase.auth.getUser()).data.user?.id,
          action: `Created question for ${experiment.code}`,
          entity_type: "cms_test_questions",
          entity_id: data.id,
          details: { experiment_code: experiment.code, status },
        });

        setMessage({
          type: "success",
          text: "New question created successfully",
        });
      }

      // Refresh questions
      const { data: updatedQuestions } = await supabase
        .from("cms_test_questions")
        .select("*")
        .eq("experiment_id", experiment.id)
        .order("sort_order", { ascending: true });

      if (updatedQuestions) {
        setQuestions(updatedQuestions);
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

  const handleDelete = async (questionId: string) => {
    if (!confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("cms_test_questions")
        .delete()
        .eq("id", questionId);

      if (error) throw error;

      // Refresh questions
      const { data: updatedQuestions } = await supabase
        .from("cms_test_questions")
        .select("*")
        .eq("experiment_id", experiment.id)
        .order("sort_order", { ascending: true });

      if (updatedQuestions) {
        setQuestions(updatedQuestions);
      }

      setMessage({ type: "success", text: "Question deleted successfully" });
      setIsEditing(false);
      setSelectedQuestion(null);
      router.refresh();
    } catch (error) {
      console.error("Delete error:", error);
      setMessage({ type: "error", text: "Failed to delete question" });
    }
  };

  return (
    <div>
      <header className="mb-6 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Link
              href="/admin/assessments"
              className="text-sm text-[#842b43] hover:underline"
            >
              ← Back to Assessments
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
            Manage assessment questions for this experiment
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleNewQuestion}
            className="rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
          >
            + New Question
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
        {/* Questions List */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-[#e7ddd3] bg-white p-5">
            <h2 className="mb-4 font-semibold text-[#35252a]">
              Questions ({questions.length})
            </h2>

            <div className="space-y-2">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => handleEditQuestion(question)}
                  className={`w-full rounded-lg border p-3 text-left transition ${
                    selectedQuestion?.id === question.id
                      ? "border-[#842b43] bg-[#f9f3ed]"
                      : "border-[#e7ddd3] hover:bg-[#fbf7f3]"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#918387]">
                      Question {index + 1}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        question.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {question.status}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm text-[#35252a]">
                    {question.question}
                  </p>
                </button>
              ))}

              {questions.length === 0 && (
                <p className="py-4 text-center text-sm text-[#918387]">
                  No questions yet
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
                {selectedQuestion ? "Edit Question" : "New Question"}
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Question Text
                  </label>
                  <textarea
                    value={editForm.question}
                    onChange={(e) =>
                      setEditForm({ ...editForm, question: e.target.value })
                    }
                    rows={3}
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="Enter your question here"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-[#35252a]">
                    Answer Options
                  </label>

                  {["option1", "option2", "option3", "option4"].map(
                    (key, index) => (
                      <div key={key} className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="correct_answer"
                          checked={editForm.correct_answer === index}
                          onChange={() =>
                            setEditForm({ ...editForm, correct_answer: index })
                          }
                          className="h-4 w-4 text-[#842b43]"
                        />
                        <input
                          type="text"
                          value={editForm[key as keyof typeof editForm] as string}
                          onChange={(e) =>
                            setEditForm({ ...editForm, [key]: e.target.value })
                          }
                          className="flex-1 rounded-lg border border-[#ded3cb] px-4 py-2.5 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                          placeholder={`Option ${index + 1}`}
                        />
                      </div>
                    )
                  )}
                  <p className="text-xs text-[#918387]">
                    Select the radio button to mark the correct answer
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#35252a]">
                    Explanation (optional)
                  </label>
                  <textarea
                    value={editForm.explanation}
                    onChange={(e) =>
                      setEditForm({ ...editForm, explanation: e.target.value })
                    }
                    rows={3}
                    className="w-full rounded-lg border border-[#ded3cb] px-4 py-3 text-sm outline-none transition focus:border-[#8b2942] focus:ring-2 focus:ring-[#8b2942]/15"
                    placeholder="Explain why this answer is correct (shown after submission)"
                  />
                </div>

                <div className="flex gap-3 border-t border-[#e7ddd3] pt-5">
                  <button
                    onClick={() => handleSave(true)}
                    disabled={isSaving || !editForm.question}
                    className="rounded-lg border border-[#d9c9c1] bg-white px-5 py-2.5 text-sm font-semibold text-[#842b43] transition hover:bg-[#fbf5f2] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSaving ? "Saving..." : "Save Draft"}
                  </button>

                  <button
                    onClick={() => handleSave(false)}
                    disabled={isSaving || !editForm.question}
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

                  {selectedQuestion && (
                    <button
                      onClick={() => handleDelete(selectedQuestion.id)}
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
                Select a question to edit or create a new one
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
