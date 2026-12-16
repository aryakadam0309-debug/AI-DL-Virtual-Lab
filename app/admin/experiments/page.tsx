import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import Link from "next/link";
import { experiments } from "@/lib/experiments";

export default async function ExperimentsPage() {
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

  // Get CMS experiments
  const { data: cmsExperiments } = await supabase
    .from("cms_experiments")
    .select("*")
    .order("code", { ascending: true });

  // Create a map for quick lookup
  const cmsMap = new Map(cmsExperiments?.map((exp) => [exp.code, exp]) || []);

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <div>
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#35252a]">
              Experiment Management
            </h1>
            <p className="mt-2 text-sm text-[#76686b]">
              Manage experiment metadata and content structure
            </p>
          </div>
          <Link
            href="/admin/experiments/sync"
            className="rounded-lg bg-[#842b43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
          >
            Sync All Experiments
          </Link>
        </header>

        {/* Experiments Grid */}
        <div className="space-y-4">
          {experiments.map((experiment) => {
            const cmsData = cmsMap.get(experiment.code);
            const inDatabase = !!cmsData;
            const isPublished = cmsData?.status === "published";

            return (
              <div
                key={experiment.code}
                className="rounded-xl border border-[#e7ddd3] bg-white p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <span className="inline-block rounded bg-[#f0ebe5] px-2 py-1 text-xs font-semibold text-[#76686b]">
                        {experiment.code}
                      </span>
                      <span
                        className={`inline-block rounded px-2 py-1 text-xs font-semibold ${
                          isPublished
                            ? "bg-green-100 text-green-800"
                            : inDatabase
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {isPublished
                          ? "Published"
                          : inDatabase
                            ? "Draft"
                            : "Not in CMS"}
                      </span>
                      <span className="text-xs text-[#918387]">
                        {experiment.domain}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#35252a]">
                      {experiment.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#76686b]">
                      {experiment.description}
                    </p>

                    {cmsData && (
                      <div className="mt-3 flex gap-4 text-xs text-[#918387]">
                        <span>
                          Updated:{" "}
                          {new Date(cmsData.updated_at).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex gap-2">
                    {inDatabase ? (
                      <Link
                        href={`/admin/experiments/${experiment.code}`}
                        className="rounded-lg border border-[#d9c9c1] bg-white px-4 py-2 text-sm font-semibold text-[#842b43] transition hover:bg-[#fbf5f2]"
                      >
                        Edit
                      </Link>
                    ) : (
                      <Link
                        href={`/admin/experiments/${experiment.code}`}
                        className="rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6d2035]"
                      >
                        Add to CMS
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 rounded-xl border border-[#e7ddd3] bg-[#f9f5f2] p-5">
          <p className="text-sm text-[#76686b]">
            <strong>{cmsExperiments?.length || 0}</strong> of{" "}
            <strong>{experiments.length}</strong> experiments are in the CMS
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
