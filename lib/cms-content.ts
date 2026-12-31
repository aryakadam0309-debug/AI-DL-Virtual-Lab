// Content section types matching the database enum
export const CONTENT_SECTION_TYPES = [
  'aim',
  'learning_objectives',
  'prerequisites_detail',
  'introduction',
  'theory',
  'mathematical_background',
  'equations',
  'algorithm',
  'architecture',
  'block_diagram',
  'flowchart',
  'required_inputs',
  'procedure',
  'simulation_instructions',
  'observation_table',
  'sample_calculations',
  'results',
  'discussion',
  'applications',
  'advantages_limitations',
  'conclusion',
  'viva_questions',
  'quiz',
  'references',
] as const;

export type ContentSectionType = typeof CONTENT_SECTION_TYPES[number];

// Human-readable labels for each section type
export const SECTION_LABELS: Record<ContentSectionType, string> = {
  aim: 'Aim',
  learning_objectives: 'Learning Objectives',
  prerequisites_detail: 'Prerequisites',
  introduction: 'Introduction',
  theory: 'Theory',
  mathematical_background: 'Mathematical Background',
  equations: 'Equations and Formulas',
  algorithm: 'Algorithm',
  architecture: 'Architecture / Model',
  block_diagram: 'Block Diagram',
  flowchart: 'Flowchart',
  required_inputs: 'Required Inputs and Parameters',
  procedure: 'Step-by-Step Procedure',
  simulation_instructions: 'Interactive Simulation Instructions',
  observation_table: 'Observation Table',
  sample_calculations: 'Sample Calculations',
  results: 'Results',
  discussion: 'Discussion',
  applications: 'Applications',
  advantages_limitations: 'Advantages and Limitations',
  conclusion: 'Conclusion',
  viva_questions: 'Viva Questions',
  quiz: 'MCQs / Quiz',
  references: 'References',
};

export type CMSContentSection = {
  id: string;
  experiment_id: string;
  section_type: ContentSectionType;
  title: string;
  content: string;
  rich_content: Record<string, any>;
  images: Array<{ url: string; caption: string; alt: string }>;
  sort_order: number;
  status: 'draft' | 'published' | 'archived';
  source_document_id: string | null;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CMSSourceDocument = {
  id: string;
  experiment_id: string | null;
  filename: string;
  original_filename: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  upload_status: 'pending' | 'processing' | 'completed' | 'failed';
  extraction_status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'needs_review';
  extraction_errors: Array<string>;
  extracted_sections: Array<string>;
  missing_sections: Array<string>;
  document_metadata: Record<string, any>;
  admin_notes: string;
  uploaded_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CMSDocumentExtract = {
  id: string;
  source_document_id: string;
  experiment_id: string | null;
  section_type: string;
  extracted_title: string;
  extracted_content: string;
  extracted_rich_content: Record<string, any>;
  extracted_images: Array<{ url: string; caption: string; page: number }>;
  source_page_numbers: string;
  confidence_score: number;
  needs_review: boolean;
  review_notes: string;
  approved_by: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CMSMedia = {
  id: string;
  filename: string;
  original_filename: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  alt_text: string;
  caption: string;
  experiment_id: string | null;
  source_document_id: string | null;
  uploaded_by: string | null;
  created_at: string;
};

/**
 * Check which sections are missing (should show "Coming Soon")
 */
export function getMissingSections(
  availableSections: Set<ContentSectionType>
): ContentSectionType[] {
  return CONTENT_SECTION_TYPES.filter((type) => !availableSections.has(type));
}
