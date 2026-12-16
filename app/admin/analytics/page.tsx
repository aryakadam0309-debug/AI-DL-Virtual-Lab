import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";

export default async function AnalyticsPage() {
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

  // Get content statistics
  const { count: totalExperiments } = await supabase
    .from("cms_experiments")
    .select("*", { count: "exact", head: true });

  const { count: publishedExperiments } = await supabase
    .from("cms_experiments")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: totalTheory } = await supabase
    .from("cms_theory_sections")
    .select("*", { count: "exact", head: true });

  const { count: publishedTheory } = await supabase
    .from("cms_theory_sections")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: totalQuestions } = await supabase
    .from("cms_test_questions")
    .select("*", { count: "exact", head: true });

  const { count: publishedQuestions } = await supabase
    .from("cms_test_questions")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: studentCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "student");

  // Get recent activity count
  const { count: activityCount } = await supabase
    .from("admin_activity_logs")
    .select("*", { count: "exact", head: true });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <div>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-[#35252a]">Analytics</h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Website content and engagement overview
          </p>
        </header>

        {/* Content Statistics */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#35252a]">
            Content Statistics
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
              <p className="text-sm text-[#76686b]">Experiments</p>
              <p className="mt-2 text-3xl font-bold text-[#35252a]">
                {totalExperiments ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#918387]">
                {publishedExperiments ?? 0} published
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
              <p className="text-sm text-[#76686b]">Theory Sections</p>
              <p className="mt-2 text-3xl font-bold text-[#28734b]">
                {totalTheory ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#918387]">
                {publishedTheory ?? 0} published
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
              <p className="text-sm text-[#76686b]">Assessment Questions</p>
              <p className="mt-2 text-3xl font-bold text-[#6d2f8b]">
                {totalQuestions ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#918387]">
                {publishedQuestions ?? 0} published
              </p>
            </div>

            <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
              <p className="text-sm text-[#76686b]">Registered Students</p>
              <p className="mt-2 text-3xl font-bold text-[#a66a24]">
                {studentCount ?? 0}
              </p>
              <p className="mt-1 text-xs text-[#918387]">Total users</p>
            </div>
          </div>
        </section>

        {/* Admin Activity */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#35252a]">
            Admin Activity Summary
          </h2>
          <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-[#76686b]">Total Admin Actions</p>
                <p className="mt-2 text-3xl font-bold text-[#35252a]">
                  {activityCount ?? 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#76686b]">Content Coverage</p>
                <p className="mt-2 text-3xl font-bold text-[#35252a]">
                  {publishedExperiments && totalExperiments
                    ? Math.round((publishedExperiments / totalExperiments) * 100)
                    : 0}
                  %
                </p>
                <p className="mt-1 text-xs text-[#918387]">
                  Experiments published
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Note about advanced analytics */}
        <section>
          <div className="rounded-2xl border border-[#e7ddd3] bg-[#f9f5f2] p-6">
            <h3 className="mb-2 font-semibold text-[#35252a]">
              📊 Advanced Analytics
            </h3>
            <p className="text-sm text-[#76686b]">
              To track student engagement, experiment views, quiz completion rates,
              and time spent on experiments, implement event tracking in the
              student-facing pages. Analytics events can be stored in a dedicated
              table and visualized here with charts.
            </p>
            <p className="mt-2 text-xs text-[#918387]">
              Current metrics show content availability only.
            </p>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
