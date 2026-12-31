import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import ContentManagementClient from "@/components/admin/content-management-client";

export default async function ContentManagementPage() {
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

  // Get all experiments for assignment
  const { data: experiments } = await supabase
    .from("cms_experiments")
    .select("id, code, title, domain")
    .order("code", { ascending: true });

  // Get recent document uploads
  const { data: recentDocuments } = await supabase
    .from("cms_source_documents")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);

  // Get documents needing review
  const { data: needsReview } = await supabase
    .from("cms_source_documents")
    .select("*")
    .eq("extraction_status", "needs_review")
    .order("created_at", { ascending: false });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <ContentManagementClient
        experiments={experiments || []}
        recentDocuments={recentDocuments || []}
        needsReview={needsReview || []}
      />
    </AdminLayout>
  );
}
