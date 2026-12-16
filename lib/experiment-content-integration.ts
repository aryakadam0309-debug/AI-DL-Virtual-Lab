import { Experiment } from "@/lib/experiments";
import {
  SECTION_LABELS,
  ContentSectionType,
  CONTENT_SECTION_TYPES,
  CMSContentSection,
} from "@/lib/cms-content";
import {
  getPublishedContentSections,
  getAvailableSections,
} from "@/lib/cms-queries";
import { getPublishedExperiment } from "@/lib/cms";

/**
 * Merge hardcoded experiment data with comprehensive CMS content
 * Shows "Coming Soon" for sections without published content
 */
export async function getExperimentWithFullContent(
  hardcodedExperiment: Experiment
): Promise<ExperimentWithContent> {
  // Try to get CMS version
  const cmsExp = await getPublishedExperiment(hardcodedExperiment.code);

  if (!cmsExp) {
    // No CMS content, return hardcoded with all sections as "Coming Soon"
    return {
      ...hardcodedExperiment,
      contentSections: createComingSoonSections(),
    };
  }

  // Get all published content sections
  const contentSections = await getPublishedContentSections(cmsExp.id);
  const availableSections = await getAvailableSections(cmsExp.id);

  // Merge data - CMS takes priority
  const merged: ExperimentWithContent = {
    ...hardcodedExperiment,
    title: cmsExp.title || hardcodedExperiment.title,
    description: cmsExp.description || hardcodedExperiment.description,
    objectives: cmsExp.objectives?.length
      ? cmsExp.objectives
      : hardcodedExperiment.objectives,
    learningOutcomes: cmsExp.learning_outcomes?.length
      ? cmsExp.learning_outcomes
      : hardcodedExperiment.learningOutcomes,
    contentSections: organizeContentSections(contentSections, availableSections),
  };

  return merged;
}

/**
 * Organize content sections by type, marking missing ones as "Coming Soon"
 */
function organizeContentSections(
  sections: CMSContentSection[],
  availableSections: Set<ContentSectionType>
): ContentSectionDisplay[] {
  const result: ContentSectionDisplay[] = [];

  for (const sectionType of CONTENT_SECTION_TYPES) {
    const sectionsOfType = sections.filter(
      (s) => s.section_type === sectionType
    );

    if (sectionsOfType.length > 0) {
      // Has content
      result.push({
        type: sectionType,
        label: SECTION_LABELS[sectionType],
        status: "available",
        sections: sectionsOfType.map((s) => ({
          id: s.id,
          title: s.title,
          content: s.content,
          richContent: s.rich_content,
          images: s.images,
        })),
      });
    } else {
      // Coming Soon
      result.push({
        type: sectionType,
        label: SECTION_LABELS[sectionType],
        status: "coming_soon",
        sections: [],
      });
    }
  }

  return result;
}

/**
 * Create all sections with "Coming Soon" status
 */
function createComingSoonSections(): ContentSectionDisplay[] {
  return CONTENT_SECTION_TYPES.map((type) => ({
    type,
    label: SECTION_LABELS[type],
    status: "coming_soon",
    sections: [],
  }));
}

export type ExperimentWithContent = Experiment & {
  contentSections: ContentSectionDisplay[];
};

export type ContentSectionDisplay = {
  type: ContentSectionType;
  label: string;
  status: "available" | "coming_soon";
  sections: Array<{
    id: string;
    title: string;
    content: string;
    richContent: Record<string, any>;
    images: Array<{ url: string; caption: string; alt: string }>;
  }>;
};

/**
 * Check if experiment has any published content
 */
export async function hasPublishedContent(experimentCode: string): Promise<boolean> {
  const cmsExp = await getPublishedExperiment(experimentCode);
  if (!cmsExp) return false;

  const contentSections = await getPublishedContentSections(cmsExp.id);
  return contentSections.length > 0;
}
