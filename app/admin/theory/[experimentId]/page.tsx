import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import TheoryEditorClient from "@/components/admin/theory-editor-client";

export default async function TheoryEditorPage({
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
    redirect("/admin/theory");
  }

  // Get theory sections
  const { data: theorySections } = await supabase
    .from("cms_theory_sections")
    .select("*")
    .eq("experiment_id", experimentId)
    .order("sort_order", { ascending: true });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <TheoryEditorClient
        experiment={experiment}
        theorySections={theorySections || []}
      />
    </AdminLayout>
  );
}
