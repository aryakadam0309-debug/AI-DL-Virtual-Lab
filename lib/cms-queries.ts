import { createClient } from "@/lib/supabase/server";
import { CMSContentSection, ContentSectionType } from "./cms-content";

/**
 * Get published content sections for an experiment
 */
export async function getPublishedContentSections(
  experimentId: string
): Promise<CMSContentSection[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_content_sections")
    .select("*")
    .eq("experiment_id", experimentId)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data as CMSContentSection[];
}

/**
 * Get content sections by type for an experiment
 */
export async function getPublishedSectionsByType(
  experimentId: string,
  sectionType: ContentSectionType
): Promise<CMSContentSection[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_content_sections")
    .select("*")
    .eq("experiment_id", experimentId)
    .eq("section_type", sectionType)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data as CMSContentSection[];
}

/**
 * Check which sections have published content
 */
export async function getAvailableSections(
  experimentId: string
): Promise<Set<ContentSectionType>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_content_sections")
    .select("section_type")
    .eq("experiment_id", experimentId)
    .eq("status", "published");

  if (error || !data) {
    return new Set();
  }

  return new Set(data.map((row) => row.section_type as ContentSectionType));
}
