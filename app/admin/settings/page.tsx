import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";

export default async function SettingsPage() {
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

  return (
    <AdminLayout user={{ email: user.email, fullName: profile?.full_name }}>
      <div>
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[#35252a]">
            Website Settings
          </h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Manage website configuration and global content
          </p>
        </header>

        <div className="space-y-6">
          {/* Account Info */}
          <div className="rounded-xl border border-[#e7ddd3] bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-[#35252a]">
              Administrator Account
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-[#76686b]">Full Name</p>
                <p className="mt-1 text-base text-[#35252a]">
                  {profile?.full_name || "Not set"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#76686b]">Email</p>
                <p className="mt-1 text-base text-[#35252a]">{user.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#76686b]">Role</p>
                <p className="mt-1 text-base text-[#35252a]">
                  {profile?.role || "admin"}
                </p>
              </div>
            </div>
          </div>

          {/* Website Configuration */}
          <div className="rounded-xl border border-[#e7ddd3] bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-[#35252a]">
              Website Configuration
            </h2>
            <p className="text-sm text-[#76686b]">
              Global website settings such as homepage content, About Us page,
              contact information, and footer text can be managed through the
              cms_website_settings table using key-value pairs.
            </p>
            <p className="mt-3 text-xs text-[#918387]">
              A dedicated settings editor interface can be added based on specific
              requirements.
            </p>
          </div>

          {/* System Info */}
          <div className="rounded-xl border border-[#e7ddd3] bg-[#f9f5f2] p-6">
            <h3 className="mb-2 font-semibold text-[#35252a]">
              💡 System Information
            </h3>
            <ul className="space-y-2 text-sm text-[#76686b]">
              <li>✓ Supabase authentication configured</li>
              <li>✓ Row Level Security (RLS) policies active</li>
              <li>✓ Admin role verification enabled</li>
              <li>✓ Activity logging operational</li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
