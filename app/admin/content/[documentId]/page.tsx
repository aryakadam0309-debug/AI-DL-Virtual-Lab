import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import DocumentReviewClient from "@/components/admin/document-review-client";

export default async function DocumentReviewPage({
  params,
}: {
  params: Promise<{ documentId: string }>;
}) {
  const { documentId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect("/");
  }

  // Get document details
  const { data: document } = await supabase
    .from("cms_source_documents")
    .select("*")
    .eq("id", documentId)
    .single();

  if (!document) {
    redirect("/admin/content");
  }

  // Get all experiments for assignment
  const { data: experiments } = await supabase
    .from("cms_experiments")
    .select("id, code, title, domain")
    .order("code", { ascending: true });

  // Get extracted content
  const { data: extracts } = await supabase
    .from("cms_document_extracts")
    .select("*")
    .eq("source_document_id", documentId)
    .order("section_type", { ascending: true });

  // Get existing published sections for the experiment
  let existingSections: any[] = [];
  if (document.experiment_id) {
    const { data: sections } = await supabase
      .from("cms_content_sections")
      .select("*")
      .eq("experiment_id", document.experiment_id)
      .order("section_type, sort_order");

    existingSections = sections || [];
  }

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <DocumentReviewClient
        document={document}
        experiments={experiments || []}
        extracts={extracts || []}
        existingSections={existingSections}
      />
    </AdminLayout>
  );
}
