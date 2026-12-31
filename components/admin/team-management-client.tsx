"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Pencil, Trash2, Plus, Eye, EyeOff, ExternalLink, Mail, User, ArrowUp, ArrowDown } from "lucide-react";

/**
 * Generate initials from full name for avatar
 */
function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

type Faculty = {
  id: string;
  full_name: string;
  designation: string;
  bio: string;
  profile_image_url: string;
  website_url: string;
  linkedin_url: string;
  public_email: string;
  display_order: number;
  is_published: boolean;
};

type Member = {
  id: string;
  full_name: string;
  team_category: string;
  membership_status: string;
  role: string;
  bio: string;
  contribution: string;
  profile_image_url: string;
  linkedin_url: string;
  public_email: string;
  display_order: number;
  is_published: boolean;
};

const teamCategories = [
  { value: "development", label: "Development Team" },
  { value: "ml", label: "Machine Learning Team" },
  { value: "content_development", label: "Content Development Team" },
];

export default function TeamManagementClient({
  initialFaculty,
  initialMembers,
}: {
  initialFaculty: Faculty[];
  initialMembers: Member[];
}) {
  const [activeTab, setActiveTab] = useState<"faculty" | "members">("faculty");
  const [faculty, setFaculty] = useState<Faculty[]>(initialFaculty);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [isCreatingFaculty, setIsCreatingFaculty] = useState(false);
  const [isCreatingMember, setIsCreatingMember] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const supabase = createClient();

  // Faculty CRUD operations
  const handleSaveFaculty = async (facultyData: Faculty) => {
    setSaving(true);
    setMessage(null);

    try {
      if (facultyData.id) {
        // Update existing
        const { error } = await supabase
          .from("team_faculty")
          .update({
            full_name: facultyData.full_name,
            designation: facultyData.designation,
            bio: facultyData.bio,
            profile_image_url: facultyData.profile_image_url,
            website_url: facultyData.website_url,
            linkedin_url: facultyData.linkedin_url,
            public_email: facultyData.public_email,
            display_order: facultyData.display_order,
            is_published: facultyData.is_published,
            updated_at: new Date().toISOString(),
          })
          .eq("id", facultyData.id);

        if (error) throw error;

        setFaculty((prev) =>
          prev.map((f) => (f.id === facultyData.id ? { ...facultyData } : f))
        );
        setMessage({ type: "success", text: "Faculty profile updated successfully" });
      } else {
        // Create new
        const { data, error } = await supabase
          .from("team_faculty")
          .insert({
            full_name: facultyData.full_name,
            designation: facultyData.designation,
            bio: facultyData.bio,
            profile_image_url: facultyData.profile_image_url,
            website_url: facultyData.website_url,
            linkedin_url: facultyData.linkedin_url,
            public_email: facultyData.public_email,
            display_order: facultyData.display_order,
            is_published: facultyData.is_published,
          })
          .select()
          .single();

        if (error) throw error;

        setFaculty((prev) => [...prev, data]);
        setMessage({ type: "success", text: "Faculty profile created successfully" });
      }

      // Log activity
      await supabase.from("admin_activity_logs").insert({
        action: facultyData.id ? `Updated faculty: ${facultyData.full_name}` : `Created faculty: ${facultyData.full_name}`,
        entity_type: "team_faculty",
        entity_id: facultyData.id,
        details: { name: facultyData.full_name },
      });

      setEditingFaculty(null);
      setIsCreatingFaculty(false);
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to save faculty profile" });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFaculty = async (id: string) => {
    if (!confirm("Are you sure you want to delete this faculty profile?")) return;

    try {
      const { error } = await supabase.from("team_faculty").delete().eq("id", id);
      if (error) throw error;

      setFaculty((prev) => prev.filter((f) => f.id !== id));
      setMessage({ type: "success", text: "Faculty profile deleted" });

      await supabase.from("admin_activity_logs").insert({
        action: "Deleted faculty profile",
        entity_type: "team_faculty",
        entity_id: id,
      });
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to delete faculty profile" });
    }
  };

  // Member CRUD operations
  const handleSaveMember = async (memberData: Member) => {
    setSaving(true);
    setMessage(null);

    try {
      if (memberData.id) {
        // Update existing
        const { error } = await supabase
          .from("team_members")
          .update({
            full_name: memberData.full_name,
            team_category: memberData.team_category,
            membership_status: memberData.membership_status,
            role: memberData.role,
            bio: memberData.bio,
            contribution: memberData.contribution,
            profile_image_url: memberData.profile_image_url,
            linkedin_url: memberData.linkedin_url,
            public_email: memberData.public_email,
            display_order: memberData.display_order,
            is_published: memberData.is_published,
            updated_at: new Date().toISOString(),
          })
          .eq("id", memberData.id);

        if (error) throw error;

        setMembers((prev) =>
          prev.map((m) => (m.id === memberData.id ? { ...memberData } : m))
        );
        setMessage({ type: "success", text: "Team member updated successfully" });
      } else {
        // Create new
        const { data, error } = await supabase
          .from("team_members")
          .insert({
            full_name: memberData.full_name,
            team_category: memberData.team_category,
            membership_status: memberData.membership_status,
            role: memberData.role,
            bio: memberData.bio,
            contribution: memberData.contribution,
            profile_image_url: memberData.profile_image_url,
            linkedin_url: memberData.linkedin_url,
            public_email: memberData.public_email,
            display_order: memberData.display_order,
            is_published: memberData.is_published,
          })
          .select()
          .single();

        if (error) throw error;

        setMembers((prev) => [...prev, data]);
        setMessage({ type: "success", text: "Team member created successfully" });
      }

      // Log activity
      await supabase.from("admin_activity_logs").insert({
        action: memberData.id ? `Updated member: ${memberData.full_name}` : `Created member: ${memberData.full_name}`,
        entity_type: "team_members",
        entity_id: memberData.id,
        details: { name: memberData.full_name, team: memberData.team_category },
      });

      setEditingMember(null);
      setIsCreatingMember(false);
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to save team member" });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!confirm("Are you sure you want to delete this team member?")) return;

    try {
      const { error } = await supabase.from("team_members").delete().eq("id", id);
      if (error) throw error;

      setMembers((prev) => prev.filter((m) => m.id !== id));
      setMessage({ type: "success", text: "Team member deleted" });

      await supabase.from("admin_activity_logs").insert({
        action: "Deleted team member",
        entity_type: "team_members",
        entity_id: id,
      });
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to delete team member" });
    }
  };

  const handleTogglePublish = async (type: "faculty" | "member", id: string, currentStatus: boolean) => {
    try {
      const table = type === "faculty" ? "team_faculty" : "team_members";
      const { error } = await supabase
        .from(table)
        .update({ is_published: !currentStatus, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;

      if (type === "faculty") {
        setFaculty((prev) =>
          prev.map((f) => (f.id === id ? { ...f, is_published: !currentStatus } : f))
        );
      } else {
        setMembers((prev) =>
          prev.map((m) => (m.id === id ? { ...m, is_published: !currentStatus } : m))
        );
      }

      setMessage({
        type: "success",
        text: `${!currentStatus ? "Published" : "Unpublished"} successfully`,
      });
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to update publish status" });
    }
  };

  // Filter members
  const filteredMembers = members.filter((member) => {
    const matchesSearch = member.full_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || member.membership_status === filterStatus;
    const matchesCategory = filterCategory === "all" || member.team_category === filterCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div>
      {/* Message */}
      {message && (
        <div
          className={`mb-6 rounded-lg border p-4 ${
            message.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 flex gap-2 border-b border-[#e7ddd3]">
        <button
          onClick={() => setActiveTab("faculty")}
          className={`px-4 py-2 font-medium transition ${
            activeTab === "faculty"
              ? "border-b-2 border-[#842b43] text-[#842b43]"
              : "text-[#76686b] hover:text-[#35252a]"
          }`}
        >
          Faculty ({faculty.length})
        </button>
        <button
          onClick={() => setActiveTab("members")}
          className={`px-4 py-2 font-medium transition ${
            activeTab === "members"
              ? "border-b-2 border-[#842b43] text-[#842b43]"
              : "text-[#76686b] hover:text-[#35252a]"
          }`}
        >
          Team Members ({members.length})
        </button>
      </div>

      {/* Faculty Tab */}
      {activeTab === "faculty" && (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#35252a]">Faculty Profiles</h2>
            <button
              onClick={() => {
                setEditingFaculty({
                  id: "",
                  full_name: "",
                  designation: "",
                  bio: "",
                  profile_image_url: "",
                  website_url: "",
                  linkedin_url: "",
                  public_email: "",
                  display_order: faculty.length + 1,
                  is_published: false,
                });
                setIsCreatingFaculty(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d2336]"
            >
              <Plus className="size-4" />
              Add Faculty
            </button>
          </div>

          {(editingFaculty || isCreatingFaculty) && (
            <FacultyForm
              faculty={editingFaculty!}
              onSave={handleSaveFaculty}
              onCancel={() => {
                setEditingFaculty(null);
                setIsCreatingFaculty(false);
              }}
              saving={saving}
            />
          )}

          <div className="space-y-4">
            {faculty.map((f) => (
              <div
                key={f.id}
                className="rounded-lg border border-[#e7ddd3] bg-white p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {f.profile_image_url ? (
                      <img
                        src={f.profile_image_url}
                        alt={f.full_name}
                        className="size-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex size-16 items-center justify-center rounded-full bg-[#842b43] text-lg font-bold text-white">
                        {getInitials(f.full_name)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-[#35252a]">{f.full_name}</h3>
                        <p className="text-sm text-[#842b43]">{f.designation}</p>
                        {f.bio && (
                          <p className="mt-2 text-sm text-[#76686b]">{f.bio.substring(0, 150)}{f.bio.length > 150 ? "..." : ""}</p>
                        )}
                        <div className="mt-2 flex flex-wrap gap-2">
                          {f.website_url && (
                            <a
                              href={f.website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs text-[#76686b] hover:text-[#842b43]"
                            >
                              <ExternalLink className="size-3" />
                              Website
                            </a>
                          )}
                          {f.linkedin_url && (
                            <a
                              href={f.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs text-[#76686b] hover:text-[#842b43]"
                            >
                              <svg className="size-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                              </svg>
                              LinkedIn
                            </a>
                          )}
                          {f.public_email && (
                            <span className="flex items-center gap-1 text-xs text-[#76686b]">
                              <Mail className="size-3" />
                              {f.public_email}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleTogglePublish("faculty", f.id, f.is_published)}
                          className={`rounded p-2 text-sm ${
                            f.is_published
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                          }`}
                          title={f.is_published ? "Published" : "Draft"}
                        >
                          {f.is_published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                        </button>
                        <button
                          onClick={() => setEditingFaculty(f)}
                          className="rounded bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteFaculty(f.id)}
                          className="rounded bg-red-50 p-2 text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Members Tab */}
      {activeTab === "members" && (
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#35252a]">Team Members</h2>
            <button
              onClick={() => {
                setEditingMember({
                  id: "",
                  full_name: "",
                  team_category: "development",
                  membership_status: "current",
                  role: "",
                  bio: "",
                  contribution: "",
                  profile_image_url: "",
                  linkedin_url: "",
                  public_email: "",
                  display_order: members.length + 1,
                  is_published: false,
                });
                setIsCreatingMember(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d2336]"
            >
              <Plus className="size-4" />
              Add Member
            </button>
          </div>

          {/* Filters */}
          <div className="mb-6 grid gap-3 md:grid-cols-3">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            >
              <option value="all">All Status</option>
              <option value="current">Current</option>
              <option value="past">Past</option>
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            >
              <option value="all">All Teams</option>
              {teamCategories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {(editingMember || isCreatingMember) && (
            <MemberForm
              member={editingMember!}
              onSave={handleSaveMember}
              onCancel={() => {
                setEditingMember(null);
                setIsCreatingMember(false);
              }}
              saving={saving}
            />
          )}

          <div className="space-y-4">
            {filteredMembers.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-[#e7ddd3] bg-white p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {m.profile_image_url ? (
                      <img
                        src={m.profile_image_url}
                        alt={m.full_name}
                        className="size-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex size-14 items-center justify-center rounded-full bg-[#842b43] text-sm font-bold text-white">
                        {getInitials(m.full_name)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-[#35252a]">{m.full_name}</h3>
                        <div className="mt-1 flex flex-wrap gap-2 text-xs">
                          <span className="rounded bg-[#f9f5f2] px-2 py-1 text-[#842b43]">
                            {teamCategories.find((c) => c.value === m.team_category)?.label}
                          </span>
                          <span
                            className={`rounded px-2 py-1 ${
                              m.membership_status === "current"
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-50 text-gray-600"
                            }`}
                          >
                            {m.membership_status === "current" ? "Current" : "Past"}
                          </span>
                        </div>
                        {m.role && <p className="mt-1 text-sm text-[#76686b]">{m.role}</p>}
                        {m.contribution && (
                          <p className="mt-2 text-sm text-[#76686b]">
                            {m.contribution.substring(0, 100)}{m.contribution.length > 100 ? "..." : ""}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleTogglePublish("member", m.id, m.is_published)}
                          className={`rounded p-2 text-sm ${
                            m.is_published
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                          }`}
                          title={m.is_published ? "Published" : "Draft"}
                        >
                          {m.is_published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                        </button>
                        <button
                          onClick={() => setEditingMember(m)}
                          className="rounded bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMember(m.id)}
                          className="rounded bg-red-50 p-2 text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredMembers.length === 0 && (
              <p className="py-8 text-center text-sm text-[#76686b]">
                No team members found matching your filters.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Faculty Form Component
function FacultyForm({
  faculty,
  onSave,
  onCancel,
  saving,
}: {
  faculty: Faculty;
  onSave: (faculty: Faculty) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [formData, setFormData] = useState<Faculty>(faculty);

  return (
    <div className="mb-6 rounded-lg border border-[#e7ddd3] bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-[#35252a]">
        {faculty.id ? "Edit Faculty Profile" : "Add New Faculty"}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Designation <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.designation}
            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="e.g., Founder & Mentor"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Biography</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="Brief biography or project guidance description"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Profile Image URL
          </label>
          <input
            type="url"
            value={formData.profile_image_url}
            onChange={(e) => setFormData({ ...formData, profile_image_url: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="https://example.com/photo.jpg"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Website URL</label>
          <input
            type="url"
            value={formData.website_url}
            onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="https://example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">LinkedIn URL</label>
          <input
            type="url"
            value={formData.linkedin_url}
            onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="https://linkedin.com/in/username"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Public Email</label>
          <input
            type="email"
            value={formData.public_email}
            onChange={(e) => setFormData({ ...formData, public_email: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="contact@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Display Order</label>
          <input
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            min="0"
          />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-[#35252a]">
            <input
              type="checkbox"
              checked={formData.is_published}
              onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
              className="size-4 accent-[#842b43]"
            />
            Published (visible on Team page)
          </label>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onSave(formData)}
          disabled={saving || !formData.full_name || !formData.designation}
          className="rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d2336] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Faculty"}
        </button>
        <button
          onClick={onCancel}
          disabled={saving}
          className="rounded-lg border border-[#d9c9c1] px-4 py-2 text-sm font-semibold text-[#35252a] hover:bg-[#f9f5f2]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// Member Form Component
function MemberForm({
  member,
  onSave,
  onCancel,
  saving,
}: {
  member: Member;
  onSave: (member: Member) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [formData, setFormData] = useState<Member>(member);

  return (
    <div className="mb-6 rounded-lg border border-[#e7ddd3] bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-[#35252a]">
        {member.id ? "Edit Team Member" : "Add New Team Member"}
      </h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Team <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.team_category}
            onChange={(e) => setFormData({ ...formData, team_category: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
          >
            {teamCategories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.membership_status}
            onChange={(e) => setFormData({ ...formData, membership_status: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
          >
            <option value="current">Current</option>
            <option value="past">Past</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Role</label>
          <input
            type="text"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="e.g., Full Stack Developer"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Contribution</label>
          <textarea
            value={formData.contribution}
            onChange={(e) => setFormData({ ...formData, contribution: e.target.value })}
            rows={2}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="Brief description of their contributions"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={2}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="Optional longer biography"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">
            Profile Image URL
          </label>
          <input
            type="url"
            value={formData.profile_image_url}
            onChange={(e) => setFormData({ ...formData, profile_image_url: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="https://example.com/photo.jpg"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">LinkedIn URL</label>
          <input
            type="url"
            value={formData.linkedin_url}
            onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="https://linkedin.com/in/username"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Public Email</label>
          <input
            type="email"
            value={formData.public_email}
            onChange={(e) => setFormData({ ...formData, public_email: e.target.value })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            placeholder="member@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[#35252a]">Display Order</label>
          <input
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
            className="w-full rounded-lg border border-[#e7ddd3] px-3 py-2 text-sm outline-none focus:border-[#842b43]"
            min="0"
          />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-[#35252a]">
            <input
              type="checkbox"
              checked={formData.is_published}
              onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
              className="size-4 accent-[#842b43]"
            />
            Published (visible on Team page)
          </label>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onSave(formData)}
          disabled={saving || !formData.full_name}
          className="rounded-lg bg-[#842b43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6d2336] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Member"}
        </button>
        <button
          onClick={onCancel}
          disabled={saving}
          className="rounded-lg border border-[#d9c9c1] px-4 py-2 text-sm font-semibold text-[#35252a] hover:bg-[#f9f5f2]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
