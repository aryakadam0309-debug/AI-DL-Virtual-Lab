import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";

export default async function ActivityLogsPage() {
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

  // Get activity logs with admin info
  const { data: logs } = await supabase
    .from("admin_activity_logs")
    .select(`
      *,
      admin:profiles!admin_id(full_name)
    `)
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <div>
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[#35252a]">Activity Logs</h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Track all administrative actions and content changes
          </p>
        </header>

        {/* Logs Table */}
        <div className="rounded-xl border border-[#e7ddd3] bg-white">
          {logs && logs.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-[#e7ddd3] bg-[#f9f5f2]">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-[#76686b]">
                      Date & Time
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-[#76686b]">
                      Administrator
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-[#76686b]">
                      Action
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-[#76686b]">
                      Entity Type
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ebe5]">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#fbf7f3]">
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-[#35252a]">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#35252a]">
                        {log.admin?.full_name || "Administrator"}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#35252a]">
                        {log.action}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#76686b]">
                        <span className="inline-block rounded bg-[#f0ebe5] px-2 py-1 text-xs font-medium">
                          {log.entity_type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center">
              <p className="text-sm text-[#918387]">No activity logs yet</p>
              <p className="mt-2 text-xs text-[#918387]">
                Actions will be recorded here as you manage content
              </p>
            </div>
          )}
        </div>

        {logs && logs.length >= 100 && (
          <div className="mt-4 rounded-lg border border-[#e7ddd3] bg-[#f9f5f2] p-4 text-center">
            <p className="text-sm text-[#76686b]">
              Showing the most recent 100 entries
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
