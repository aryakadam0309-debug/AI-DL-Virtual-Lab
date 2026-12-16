import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import Link from "next/link";

export default async function TheoryPage() {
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

  // Get all experiments with their theory sections
  const { data: experiments } = await supabase
    .from("cms_experiments")
    .select(`
      id,
      code,
      title,
      domain,
      status,
      theory_sections:cms_theory_sections(count)
    `)
    .order("code", { ascending: true });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <div>
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[#35252a]">
            Theory Content Editor
          </h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Manage educational theory, definitions, formulas, and explanations
          </p>
        </header>

        {/* Experiments List */}
        <div className="space-y-4">
          {experiments && experiments.length > 0 ? (
            experiments.map((experiment) => {
              const theoryCount = experiment.theory_sections?.[0]?.count || 0;

              return (
                <div
                  key={experiment.id}
                  className="rounded-xl border border-[#e7ddd3] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="inline-block rounded bg-[#f0ebe5] px-2 py-1 text-xs font-semibold text-[#76686b]">
                          {experiment.code}
                        </span>
                        <span className="text-xs text-[#918387]">
                          {experiment.domain}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-[#35252a]">
                        {experiment.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#76686b]">
                        {theoryCount} theory section{theoryCount !== 1 ? "s" : ""}
                      </p>
                    </div>

                    <div className="ml-4 flex gap-2">
                      <Link
                        href={`/admin/theory/${experiment.id}`}
                        className="rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
                      >
                        Edit Theory
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-[#e7ddd3] bg-white p-10 text-center">
              <p className="text-sm text-[#918387]">
                No experiments found. Please sync experiments first.
              </p>
              <Link
                href="/admin/experiments/sync"
                className="mt-4 inline-block rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
              >
                Sync Experiments
              </Link>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
