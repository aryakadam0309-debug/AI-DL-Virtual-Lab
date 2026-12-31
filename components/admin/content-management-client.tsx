"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { detectDocumentType, identifyExperiment } from "@/lib/document-processor";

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
  upload_status: string;
  extraction_status: string;
  extraction_errors: string[];
  extracted_sections: string[];
  missing_sections: string[];
  admin_notes: string;
  created_at: string;
};

type Props = {
  experiments: Experiment[];
  recentDocuments: Document[];
  needsReview: Document[];
};

export default function ContentManagementClient({
  experiments,
  recentDocuments: initialRecent,
  needsReview: initialReview,
}: Props) {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [selectedExperiment, setSelectedExperiment] = useState<string>("");
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [uploadMessages, setUploadMessages] = useState<string[]>([]);
  const [recentDocuments, setRecentDocuments] = useState(initialRecent);
  const [needsReview, setNeedsReview] = useState(initialReview);

  const domains = ["all", "Mathematical Analysis", "Statistics", "Machine Learning", "Deep Learning", "Artificial Intelligence", "Soft Computing"];

  const filteredExperiments =
    selectedDomain === "all"
      ? experiments
      : experiments.filter((exp) => exp.domain === selectedDomain);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    if (uploadFiles.length === 0) {
      alert("Please select files to upload");
      return;
    }

    setUploading(true);
    setUploadMessages([]);
    setUploadProgress({});

    const supabase = createClient();

    for (const file of uploadFiles) {
      try {
        setUploadMessages((prev) => [
          ...prev,
          `📄 Processing ${file.name}...`,
        ]);

        // Detect document type
        const docType = detectDocumentType(file.name);
        if (!docType) {
          setUploadMessages((prev) => [
            ...prev,
            `❌ ${file.name}: Unsupported file type`,
          ]);
          continue;
        }

        // Read file content for text-based files (basic extraction)
        let textContent = "";
        if (docType === "txt") {
          textContent = await file.text();
        }

        // Try to identify experiment from filename or content
        const detectedExperimentCode = identifyExperiment(file.name, textContent);

        // Find experiment ID
        let assignedExperimentId = selectedExperiment || null;
        if (!assignedExperimentId && detectedExperimentCode) {
          const detectedExp = experiments.find(
            (exp) => exp.code === detectedExperimentCode
          );
          if (detectedExp) {
            assignedExperimentId = detectedExp.id;
            setUploadMessages((prev) => [
              ...prev,
              `✓ Auto-detected: ${detectedExperimentCode}`,
            ]);
          }
        }

        // Upload to Supabase Storage
        const fileName = `${Date.now()}-${file.name}`;
        const { data: storageData, error: storageError } = await supabase.storage
          .from("cms-documents")
          .upload(fileName, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (storageError) {
          throw storageError;
        }

        setUploadMessages((prev) => [
          ...prev,
          `✓ ${file.name}: Uploaded to storage`,
        ]);

        // Create document record
        const { data: docData, error: docError } = await supabase
          .from("cms_source_documents")
          .insert({
            experiment_id: assignedExperimentId,
            filename: fileName,
            original_filename: file.name,
            file_type: docType,
            file_size: file.size,
            storage_path: storageData.path,
            upload_status: "completed",
            extraction_status: assignedExperimentId ? "pending" : "needs_review",
            extraction_errors: [],
            extracted_sections: [],
            missing_sections: [],
            document_metadata: {
              uploadedAt: new Date().toISOString(),
              detectedExperiment: detectedExperimentCode,
            },
          })
          .select()
          .single();

        if (docError) {
          throw docError;
        }

        setUploadMessages((prev) => [
          ...prev,
          `✅ ${file.name}: Saved to database`,
        ]);

        if (!assignedExperimentId) {
          setUploadMessages((prev) => [
            ...prev,
            `⚠️ ${file.name}: Needs experiment assignment`,
          ]);
        }
      } catch (error) {
        console.error(`Error uploading ${file.name}:`, error);
        setUploadMessages((prev) => [
          ...prev,
          `❌ ${file.name}: ${error instanceof Error ? error.message : "Upload failed"}`,
        ]);
      }
    }

    setUploadMessages((prev) => [
      ...prev,
      "✅ Upload process complete",
    ]);

    setUploading(false);
    setUploadFiles([]);

    // Refresh document lists
    refreshDocuments();
  };

  const refreshDocuments = async () => {
    const supabase = createClient();

    const { data: recent } = await supabase
      .from("cms_source_documents")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    const { data: review } = await supabase
      .from("cms_source_documents")
      .select("*")
      .eq("extraction_status", "needs_review")
      .order("created_at", { ascending: false });

    if (recent) setRecentDocuments(recent);
    if (review) setNeedsReview(review);
  };

  const getExperimentInfo = (experimentId: string | null) => {
    if (!experimentId) return "Unassigned";
    const exp = experiments.find((e) => e.id === experimentId);
    return exp ? `${exp.code}: ${exp.title}` : "Unknown";
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      completed: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
      needs_review: "bg-orange-100 text-orange-800",
    };
    return styles[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Content Management</h1>
        <p className="text-gray-600">
          Upload and manage educational content documents
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h2 className="text-xl font-semibold">Upload Documents</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Domain Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Domain (optional filter)
            </label>
            <select
              value={selectedDomain}
              onChange={(e) => {
                setSelectedDomain(e.target.value);
                setSelectedExperiment("");
              }}
              className="w-full border rounded-md p-2"
            >
              {domains.map((domain) => (
                <option key={domain} value={domain}>
                  {domain === "all" ? "All Domains" : domain}
                </option>
              ))}
            </select>
          </div>

          {/* Experiment Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Assign to Experiment (optional)
            </label>
            <select
              value={selectedExperiment}
              onChange={(e) => setSelectedExperiment(e.target.value)}
              className="w-full border rounded-md p-2"
            >
              <option value="">Auto-detect or assign later</option>
              {filteredExperiments.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.code}: {exp.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Select Documents
          </label>
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
            onChange={handleFileSelect}
            disabled={uploading}
            className="w-full border rounded-md p-2"
          />
          <p className="text-sm text-gray-500 mt-1">
            Supported: PDF, DOC, DOCX, PPT, PPTX, TXT
          </p>
        </div>

        {uploadFiles.length > 0 && (
          <div className="bg-blue-50 p-4 rounded">
            <p className="font-medium mb-2">Selected Files:</p>
            <ul className="list-disc list-inside space-y-1">
              {uploadFiles.map((file, idx) => (
                <li key={idx} className="text-sm">
                  {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={uploading || uploadFiles.length === 0}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading..." : "Upload Documents"}
        </button>

        {uploadMessages.length > 0 && (
          <div className="bg-gray-50 p-4 rounded max-h-60 overflow-y-auto">
            <p className="font-medium mb-2">Upload Log:</p>
            <div className="space-y-1 text-sm font-mono">
              {uploadMessages.map((msg, idx) => (
                <div key={idx}>{msg}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Documents Needing Review */}
      {needsReview.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-orange-600">⚠️</span>
            Documents Needing Review ({needsReview.length})
          </h2>
          <div className="space-y-3">
            {needsReview.map((doc) => (
              <div key={doc.id} className="bg-white p-4 rounded shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{doc.original_filename}</p>
                    <p className="text-sm text-gray-600">
                      {getExperimentInfo(doc.experiment_id)}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Uploaded: {new Date(doc.created_at).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => window.location.href = `/admin/content/${doc.id}`}
                    className="bg-orange-600 text-white px-4 py-1 rounded text-sm hover:bg-orange-700"
                  >
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Documents */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Documents</h2>
        {recentDocuments.length === 0 ? (
          <p className="text-gray-500">No documents uploaded yet</p>
        ) : (
          <div className="space-y-3">
            {recentDocuments.map((doc) => (
              <div key={doc.id} className="border rounded p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">{doc.original_filename}</p>
                    <p className="text-sm text-gray-600">
                      {getExperimentInfo(doc.experiment_id)}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${getStatusBadge(
                          doc.extraction_status
                        )}`}
                      >
                        {doc.extraction_status.replace("_", " ")}
                      </span>
                      {doc.extracted_sections.length > 0 && (
                        <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                          {doc.extracted_sections.length} sections
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(doc.created_at).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => window.location.href = `/admin/content/${doc.id}`}
                    className="bg-blue-600 text-white px-4 py-1 rounded text-sm hover:bg-blue-700"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
