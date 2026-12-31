import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { experiments } from "@/lib/experiments";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    // Sync all experiments to database
    const results = {
      created: 0,
      updated: 0,
      errors: [] as string[],
    };

    for (const experiment of experiments) {
      // Check if experiment exists
      const { data: existing } = await supabase
        .from("cms_experiments")
        .select("id, slug")
        .eq("code", experiment.code)
        .single();

      const experimentData = {
        slug: experiment.slug,
        code: experiment.code,
        title: experiment.title,
        domain: experiment.domain,
        level: experiment.level,
        description: experiment.description,
        objectives: experiment.objectives,
        prerequisites: experiment.prerequisites,
        learning_outcomes: experiment.learningOutcomes,
        procedure: experiment.procedure,
        updated_by: user.id,
        updated_at: new Date().toISOString(),
      };

      if (existing) {
        // Update existing
        const { error } = await supabase
          .from("cms_experiments")
          .update(experimentData)
          .eq("id", existing.id);

        if (error) {
          results.errors.push(`${experiment.code}: ${error.message}`);
        } else {
          results.updated++;
        }
      } else {
        // Create new
        const { error } = await supabase
          .from("cms_experiments")
          .insert({
            ...experimentData,
            status: "draft",
            created_by: user.id,
            created_at: new Date().toISOString(),
          });

        if (error) {
          results.errors.push(`${experiment.code}: ${error.message}`);
        } else {
          results.created++;

          // Log activity
          await supabase.from("admin_activity_logs").insert({
            admin_id: user.id,
            action: `Created experiment ${experiment.code}`,
            entity_type: "cms_experiments",
            details: { code: experiment.code, title: experiment.title },
          });
        }
      }
    }

    return NextResponse.redirect(new URL("/admin/experiments", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));
  } catch (error) {
    console.error("Sync error:", error);
    return NextResponse.json(
      { error: "Failed to sync experiments" },
      { status: 500 }
    );
  }
}
