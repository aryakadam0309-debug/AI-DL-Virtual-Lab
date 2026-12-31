import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";
import TeamManagementClient from "@/components/admin/team-management-client";

export default async function AdminTeamPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    redirect("/");
  }

  // Fetch all faculty
  const { data: faculty } = await supabase
    .from("team_faculty")
    .select("*")
    .order("display_order", { ascending: true });

  // Fetch all team members
  const { data: members } = await supabase
    .from("team_members")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <AdminLayout user={{ email: user.email, fullName: profile.full_name }}>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#35252a]">Team Management</h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Manage faculty profiles and team member information for the Team page
          </p>
        </div>

        <TeamManagementClient
          initialFaculty={faculty || []}
          initialMembers={members || []}
        />
      </div>
    </AdminLayout>
  );
}
