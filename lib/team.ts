import { createClient } from "@/lib/supabase/server";

export type TeamFaculty = {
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
  created_at: string;
  updated_at: string;
};

export type TeamMember = {
  id: string;
  full_name: string;
  team_category: 'development' | 'ml' | 'content_development';
  membership_status: 'current' | 'past';
  role: string;
  bio: string;
  contribution: string;
  profile_image_url: string;
  linkedin_url: string;
  public_email: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export const teamCategoryLabels: Record<string, string> = {
  development: 'Development Team',
  ml: 'Machine Learning Team',
  content_development: 'Content Development Team',
};

/**
 * Fetch all published faculty profiles
 */
export async function getPublishedFaculty(): Promise<TeamFaculty[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("team_faculty")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching faculty:", error);
    return [];
  }

  return data as TeamFaculty[];
}

/**
 * Fetch published team members by status and category
 */
export async function getPublishedTeamMembers(
  status?: 'current' | 'past',
  category?: string
): Promise<TeamMember[]> {
  const supabase = await createClient();

  let query = supabase
    .from("team_members")
    .select("*")
    .eq("is_published", true);

  if (status) {
    query = query.eq("membership_status", status);
  }

  if (category) {
    query = query.eq("team_category", category);
  }

  query = query.order("display_order", { ascending: true });

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching team members:", error);
    return [];
  }

  return data as TeamMember[];
}

/**
 * Fetch all team members (admin only)
 */
export async function getAllTeamMembers(): Promise<TeamMember[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching all team members:", error);
    return [];
  }

  return data as TeamMember[];
}

/**
 * Fetch all faculty profiles (admin only)
 */
export async function getAllFaculty(): Promise<TeamFaculty[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("team_faculty")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Error fetching all faculty:", error);
    return [];
  }

  return data as TeamFaculty[];
}

/**
 * Generate initials from full name for avatar
 */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
