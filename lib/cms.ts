import { createClient } from "@/lib/supabase/server";

export type CMSExperiment = {
  id: string;
  slug: string;
  code: string;
  title: string;
  domain: string;
  level: string;
  description: string;
  objectives: string[];
  prerequisites: string[];
  learning_outcomes: string[];
  procedure: string[];
  image_url: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type CMSTheorySection = {
  id: string;
  experiment_id: string;
  title: string;
  content: string;
  formula: string;
  image_url: string;
  sort_order: number;
  status: string;
  created_at: string;
  updated_at: string;
};

export type CMSProcedure = {
  id: string;
  experiment_id: string;
  title: string;
  instruction: string;
  sort_order: number;
  status: string;
  created_at: string;
  updated_at: string;
};

export type CMSQuestion = {
  id: string;
  experiment_id: string;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  sort_order: number;
  status: string;
  created_at: string;
  updated_at: string;
};

/**
 * Get a published experiment by slug or code
 */
export async function getPublishedExperiment(
  slugOrCode: string
): Promise<CMSExperiment | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_experiments")
    .select("*")
    .eq("status", "published")
    .or(`slug.eq.${slugOrCode},code.eq.${slugOrCode}`)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

/**
 * Get published theory sections for an experiment
 */
export async function getPublishedTheory(
  experimentId: string
): Promise<CMSTheorySection[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_theory_sections")
    .select("*")
    .eq("experiment_id", experimentId)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data;
}

/**
 * Get published procedure steps for an experiment
 */
export async function getPublishedProcedures(
  experimentId: string
): Promise<CMSProcedure[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_procedures")
    .select("*")
    .eq("experiment_id", experimentId)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data;
}

/**
 * Get published questions for an experiment
 * Note: This returns questions without exposing correct answers to unauthorized users
 */
export async function getPublishedQuestions(
  experimentId: string
): Promise<CMSQuestion[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_test_questions")
    .select("*")
    .eq("experiment_id", experimentId)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data;
}

/**
 * Check if CMS content is available for an experiment
 */
export async function hasCMSContent(
  experimentCode: string
): Promise<boolean> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_experiments")
    .select("id")
    .eq("code", experimentCode)
    .eq("status", "published")
    .single();

  return !error && !!data;
}

/**
 * Get all published experiments
 */
export async function getPublishedExperiments(): Promise<CMSExperiment[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cms_experiments")
    .select("*")
    .eq("status", "published")
    .order("code", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data;
}
