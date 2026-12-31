
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profileError || profile?.role !== "admin") {
    redirect("/");
  }

  const { count: totalExperiments } = await supabase
    .from("cms_experiments")
    .select("*", { count: "exact", head: true });

  const { count: publishedExperiments } = await supabase
    .from("cms_experiments")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: draftExperiments } = await supabase
    .from("cms_experiments")
    .select("*", { count: "exact", head: true })
    .eq("status", "draft");

  const { count: totalTheorySections } = await supabase
    .from("cms_theory_sections")
    .select("*", { count: "exact", head: true });

  const { count: publishedTheory } = await supabase
    .from("cms_theory_sections")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const { count: totalQuestions } = await supabase
    .from("cms_test_questions")
    .select("*", { count: "exact", head: true });

  // Recent activity
  const { data: recentActivity } = await supabase
    .from("admin_activity_logs")
    .select("*, admin:admin_id(id)")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <AdminLayout
      user={{ email: user.email, fullName: profile?.full_name }}
    >
      <div>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-[#35252a]">Dashboard</h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Welcome back, {profile.full_name || user.email || "Administrator"}
          </p>
        </header>

        {/* Overview Cards */}
        <section className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
            <p className="text-sm text-[#76686b]">Total Experiments</p>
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
              {totalTheorySections ?? 0}
            </p>
            <p className="mt-1 text-xs text-[#918387]">
              {publishedTheory ?? 0} published
            </p>
          </div>

          <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
            <p className="text-sm text-[#76686b]">Draft Content</p>
            <p className="mt-2 text-3xl font-bold text-[#a66a24]">
              {draftExperiments ?? 0}
            </p>
            <p className="mt-1 text-xs text-[#918387]">Awaiting publish</p>
          </div>

          <div className="rounded-2xl border border-[#e7ddd3] bg-white p-6">
            <p className="text-sm text-[#76686b]">Assessment Questions</p>
            <p className="mt-2 text-3xl font-bold text-[#6d2f8b]">
              {totalQuestions ?? 0}
            </p>
            <p className="mt-1 text-xs text-[#918387]">Across all experiments</p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-[#35252a]">
            Quick Actions
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/admin/experiments"
              className="group rounded-xl border border-[#e7ddd3] bg-white p-5 transition hover:border-[#c9a6ae] hover:shadow-sm"
            >
              <div className="mb-2 text-2xl">🧪</div>
              <h3 className="font-semibold text-[#35252a] group-hover:text-[#842b43]">
                Manage Experiments
              </h3>
              <p className="mt-1 text-xs text-[#76686b]">
                Edit titles and metadata
              </p>
            </Link>

            <Link
              href="/admin/theory"
              className="group rounded-xl border border-[#e7ddd3] bg-white p-5 transition hover:border-[#c9a6ae] hover:shadow-sm"
            >
              <div className="mb-2 text-2xl">📘</div>
              <h3 className="font-semibold text-[#35252a] group-hover:text-[#842b43]">
                Edit Theory
              </h3>
              <p className="mt-1 text-xs text-[#76686b]">
                Update educational content
              </p>
            </Link>

            <Link
              href="/admin/assessments"
              className="group rounded-xl border border-[#e7ddd3] bg-white p-5 transition hover:border-[#c9a6ae] hover:shadow-sm"
            >
              <div className="mb-2 text-2xl">📝</div>
              <h3 className="font-semibold text-[#35252a] group-hover:text-[#842b43]">
                Manage Tests
              </h3>
              <p className="mt-1 text-xs text-[#76686b]">
                Add and edit questions
              </p>
            </Link>

            <Link
              href="/admin/analytics"
              className="group rounded-xl border border-[#e7ddd3] bg-white p-5 transition hover:border-[#c9a6ae] hover:shadow-sm"
            >
              <div className="mb-2 text-2xl">📈</div>
              <h3 className="font-semibold text-[#35252a] group-hover:text-[#842b43]">
                View Analytics
              </h3>
              <p className="mt-1 text-xs text-[#76686b]">
                Track engagement
              </p>
            </Link>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="mb-4 text-xl font-bold text-[#35252a]">
            Recent Activity
          </h2>
          <div className="rounded-2xl border border-[#e7ddd3] bg-white">
            {recentActivity && recentActivity.length > 0 ? (
              <div className="divide-y divide-[#f0ebe5]">
                {recentActivity.map((log) => (
                  <div key={log.id} className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#35252a]">
                          {log.action}
                        </p>
                        <p className="mt-1 text-xs text-[#76686b]">
                          {log.entity_type} · {new Date(log.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center">
                <p className="text-sm text-[#918387]">
                  No recent activity recorded
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
