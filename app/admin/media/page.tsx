import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminLayout from "@/components/admin-layout";

export default async function MediaPage() {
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
          <h1 className="text-3xl font-bold text-[#35252a]">Media Library</h1>
          <p className="mt-2 text-sm text-[#76686b]">
            Upload and manage images, diagrams, and educational resources
          </p>
        </header>

        <div className="rounded-xl border border-[#e7ddd3] bg-white p-10 text-center">
          <div className="mx-auto max-w-md">
            <div className="mb-4 text-5xl">📁</div>
            <h2 className="mb-3 text-xl font-semibold text-[#35252a]">
              Media Management
            </h2>
            <p className="mb-6 text-sm text-[#76686b]">
              To enable media uploads, configure Supabase Storage buckets with
              appropriate access policies. A complete file manager interface can
              be added with:
            </p>
            <ul className="mb-6 space-y-2 text-left text-sm text-[#76686b]">
              <li>• File upload with drag-and-drop</li>
              <li>• Image preview and thumbnail generation</li>
              <li>• Organized folders by experiment or domain</li>
              <li>• File search and filtering</li>
              <li>• Direct URL copying for content editors</li>
            </ul>
            <p className="text-xs text-[#918387]">
              For now, you can reference external image URLs in the theory and
              content editors.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
