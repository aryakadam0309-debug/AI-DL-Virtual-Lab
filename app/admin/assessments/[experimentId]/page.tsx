import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import AssessmentEditorClient from "@/components/admin/assessment-editor-client";

export default async function AssessmentEditorPage({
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
    redirect("/admin/assessments");
  }

  // Get questions
  const { data: questions } = await supabase
    .from("cms_test_questions")
    .select("*")
    .eq("experiment_id", experimentId)
    .order("sort_order", { ascending: true });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <AssessmentEditorClient
        experiment={experiment}
        questions={questions || []}
      />
    </AdminLayout>
  );
}
