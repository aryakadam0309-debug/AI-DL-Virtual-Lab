import { Experiment } from "@/lib/experiments";
import {
  getPublishedExperiment,
  getPublishedTheory,
  CMSExperiment,
  CMSTheorySection,
} from "@/lib/cms";

/**
 * Merge hardcoded experiment data with CMS content
 * CMS data takes precedence when available and published
 */
export async function getExperimentWithCMS(
  hardcodedExperiment: Experiment
): Promise<Experiment> {
  // Try to get CMS version
  const cmsExp = await getPublishedExperiment(hardcodedExperiment.code);

  if (!cmsExp) {
    // No CMS content, return hardcoded
    return hardcodedExperiment;
  }

  // Get theory sections from CMS
  const cmsTheory = await getPublishedTheory(cmsExp.id);

  // Merge data - CMS takes priority
  const merged: Experiment = {
    ...hardcodedExperiment,
    title: cmsExp.title || hardcodedExperiment.title,
    description: cmsExp.description || hardcodedExperiment.description,
    objectives: cmsExp.objectives?.length
      ? cmsExp.objectives
      : hardcodedExperiment.objectives,
    learningOutcomes: cmsExp.learning_outcomes?.length
      ? cmsExp.learning_outcomes
      : hardcodedExperiment.learningOutcomes,
    procedure: cmsExp.procedure?.length
      ? cmsExp.procedure
      : hardcodedExperiment.procedure,
    theorySections:
      cmsTheory.length > 0
        ? cmsTheory.map((section) => ({
            title: section.title,
            content: section.content,
          }))
        : hardcodedExperiment.theorySections,
  };

  return merged;
}

/**
 * Convert CMS theory sections to the format expected by the lab-app
 */
export function formatCMSTheory(
  sections: CMSTheorySection[]
): { title: string; content: string }[] {
  return sections.map((section) => ({
    title: section.title,
    content: section.content,
  }));
}
