import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import ExperimentContentEditorClient from "@/components/admin/experiment-content-editor-client";

export default async function ExperimentContentEditorPage({
  params,
}: {
  params: Promise<{ experimentId: string }>;
}) {
  const { experimentId } = await params;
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

  // Get experiment details
  const { data: experiment } = await supabase
    .from("cms_experiments")
    .select("*")
    .eq("id", experimentId)
    .single();

  if (!experiment) {
    redirect("/admin/content");
  }

  // Get all content sections
  const { data: contentSections } = await supabase
    .from("cms_content_sections")
    .select("*")
    .eq("experiment_id", experimentId)
    .order("section_type, sort_order");

  // Get source documents
  const { data: sourceDocuments } = await supabase
    .from("cms_source_documents")
    .select("*")
    .eq("experiment_id", experimentId)
    .order("created_at", { ascending: false });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <ExperimentContentEditorClient
        experiment={experiment}
        contentSections={contentSections || []}
        sourceDocuments={sourceDocuments || []}
      />
    </AdminLayout>
  );
}
