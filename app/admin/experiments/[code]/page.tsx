import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import ExperimentEditorClient from "@/components/admin/experiment-editor-client";
import { experiments } from "@/lib/experiments";

export default async function ExperimentEditorPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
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

  // Get hardcoded experiment
  const hardcodedExp = experiments.find((e) => e.code === code);

  if (!hardcodedExp) {
    redirect("/admin/experiments");
  }

  // Check if experiment exists in CMS
  const { data: cmsExperiment } = await supabase
    .from("cms_experiments")
    .select("*")
    .eq("code", code)
    .single();

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <ExperimentEditorClient
        hardcodedExperiment={hardcodedExp}
        cmsExperiment={cmsExperiment}
        isNewExperiment={!cmsExperiment}
      />
    </AdminLayout>
  );
}
