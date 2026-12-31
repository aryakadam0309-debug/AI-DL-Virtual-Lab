/**
 * Document Processing Utilities
 *
 * This module handles document upload, text extraction, and content parsing.
 * It DOES NOT generate missing content - it only extracts what's present.
 */

import { ContentSectionType, SECTION_LABELS } from './cms-content';

export type DocumentType = 'pdf' | 'docx' | 'pptx' | 'txt' | 'doc' | 'ppt';

export type ExtractionResult = {
  success: boolean;
  experimentId: string | null;
  experimentIdentifier: string | null; // e.g., "SC-1", "ML-3"
  detectedSections: Array<{
    sectionType: ContentSectionType;
    title: string;
    content: string;
    pageNumbers: string;
    confidence: number;
  }>;
  missingSections: ContentSectionType[];
  unreadablePages: Array<{ page: number; reason: string }>;
  images: Array<{
    data: string; // base64 or URL
    pageNumber: number;
    suggestedSection: ContentSectionType | null;
  }>;
  metadata: {
    pageCount: number;
    hasEquations: boolean;
    hasTables: boolean;
    hasDiagrams: boolean;
  };
  errors: Array<string>;
};

/**
 * Detect document type from filename
 */
export function detectDocumentType(filename: string): DocumentType | null {
  const ext = filename.toLowerCase().split('.').pop();
  if (!ext) return null;

  const typeMap: Record<string, DocumentType> = {
    'pdf': 'pdf',
    'doc': 'doc',
    'docx': 'docx',
    'ppt': 'ppt',
    'pptx': 'pptx',
    'txt': 'txt',
  };

  return typeMap[ext] || null;
}

/**
 * Identify experiment from document content or filename
 * Returns experiment code if found, null otherwise
 */
export function identifyExperiment(
  filename: string,
  content: string
): string | null {
  // Pattern 1: Look for experiment codes in filename (e.g., "SC-1", "ML-3")
  const filenameMatch = filename.match(/([A-Z]{2,3})-?(\d{1,2})/i);
  if (filenameMatch) {
    return `${filenameMatch[1].toUpperCase()}-${filenameMatch[2]}`;
  }

  // Pattern 2: Look for experiment codes in content
  const contentMatch = content.match(/Experiment\s+([A-Z]{2,3})-?(\d{1,2})/i);
  if (contentMatch) {
    return `${contentMatch[1].toUpperCase()}-${contentMatch[2]}`;
  }

  // Pattern 3: Look for specific experiment titles
  const titlePatterns = [
    { pattern: /MP-?Neuron/i, code: 'SC-1' },
    { pattern: /Activation\s+Function/i, code: 'SC-2' },
    { pattern: /Perceptron.*ADALINE/i, code: 'SC-3' },
    { pattern: /Backpropagation.*RBF/i, code: 'SC-4' },
    { pattern: /Self-?Organizing\s+Map|SOM/i, code: 'SC-5' },
    { pattern: /DHN.*BAM|Associative\s+Memory/i, code: 'SC-6' },
  ];

  for (const { pattern, code } of titlePatterns) {
    if (pattern.test(content)) {
      return code;
    }
  }

  return null;
}

/**
 * Detect section boundaries and extract content
 * This is a heuristic-based approach - actual implementation would use
 * more sophisticated NLP or document structure analysis
 */
export function detectSections(content: string): Array<{
  sectionType: ContentSectionType;
  title: string;
  content: string;
  startIndex: number;
  endIndex: number;
}> {
  const sections: Array<{
    sectionType: ContentSectionType;
    title: string;
    content: string;
    startIndex: number;
    endIndex: number;
  }> = [];

  // Section detection patterns
  const patterns: Array<{ type: ContentSectionType; patterns: RegExp[] }> = [
    {
      type: 'aim',
      patterns: [
        /^#*\s*Aim\s*:?\s*$/im,
        /^#*\s*Objective\s*:?\s*$/im,
        /^#*\s*Purpose\s*:?\s*$/im,
      ],
    },
    {
      type: 'learning_objectives',
      patterns: [
        /^#*\s*Learning\s+Objectives?\s*:?\s*$/im,
        /^#*\s*Objectives?\s*:?\s*$/im,
      ],
    },
    {
      type: 'prerequisites_detail',
      patterns: [/^#*\s*Prerequisites?\s*:?\s*$/im],
    },
    {
      type: 'introduction',
      patterns: [/^#*\s*Introduction\s*:?\s*$/im],
    },
    {
      type: 'theory',
      patterns: [
        /^#*\s*Theory\s*:?\s*$/im,
        /^#*\s*Theoretical\s+Background\s*:?\s*$/im,
      ],
    },
    {
      type: 'mathematical_background',
      patterns: [
        /^#*\s*Mathematical\s+Background\s*:?\s*$/im,
        /^#*\s*Mathematical\s+Foundation\s*:?\s*$/im,
      ],
    },
    {
      type: 'equations',
      patterns: [
        /^#*\s*Equations?\s*:?\s*$/im,
        /^#*\s*Formulas?\s*:?\s*$/im,
        /^#*\s*Mathematical\s+Equations?\s*:?\s*$/im,
      ],
    },
    {
      type: 'algorithm',
      patterns: [/^#*\s*Algorithm\s*:?\s*$/im],
    },
    {
      type: 'architecture',
      patterns: [
        /^#*\s*Architecture\s*:?\s*$/im,
        /^#*\s*Model\s*:?\s*$/im,
        /^#*\s*Network\s+Architecture\s*:?\s*$/im,
      ],
    },
    {
      type: 'procedure',
      patterns: [
        /^#*\s*Procedure\s*:?\s*$/im,
        /^#*\s*Steps?\s*:?\s*$/im,
        /^#*\s*Method\s*:?\s*$/im,
      ],
    },
    {
      type: 'observation_table',
      patterns: [
        /^#*\s*Observation\s+Table\s*:?\s*$/im,
        /^#*\s*Observations?\s*:?\s*$/im,
      ],
    },
    {
      type: 'results',
      patterns: [/^#*\s*Results?\s*:?\s*$/im],
    },
    {
      type: 'discussion',
      patterns: [/^#*\s*Discussion\s*:?\s*$/im],
    },
    {
      type: 'applications',
      patterns: [
        /^#*\s*Applications?\s*:?\s*$/im,
        /^#*\s*Real[- ]?World\s+Applications?\s*:?\s*$/im,
      ],
    },
    {
      type: 'advantages_limitations',
      patterns: [
        /^#*\s*Advantages?\s+and\s+Limitations?\s*:?\s*$/im,
        /^#*\s*Limitations?\s*:?\s*$/im,
      ],
    },
    {
      type: 'conclusion',
      patterns: [/^#*\s*Conclusion\s*:?\s*$/im],
    },
    {
      type: 'viva_questions',
      patterns: [
        /^#*\s*Viva\s+Questions?\s*:?\s*$/im,
        /^#*\s*Questions?\s*:?\s*$/im,
      ],
    },
    {
      type: 'quiz',
      patterns: [
        /^#*\s*Quiz\s*:?\s*$/im,
        /^#*\s*MCQ\s*:?\s*$/im,
        /^#*\s*Multiple\s+Choice\s*:?\s*$/im,
      ],
    },
    {
      type: 'references',
      patterns: [
        /^#*\s*References?\s*:?\s*$/im,
        /^#*\s*Bibliography\s*:?\s*$/im,
      ],
    },
  ];

  // Find all section headers
  const matches: Array<{
    type: ContentSectionType;
    title: string;
    index: number;
  }> = [];

  for (const { type, patterns: patternList } of patterns) {
    for (const pattern of patternList) {
      const match = pattern.exec(content);
      if (match) {
        matches.push({
          type,
          title: match[0].trim(),
          index: match.index,
        });
      }
    }
  }

  // Sort by position
  matches.sort((a, b) => a.index - b.index);

  // Extract content between headers
  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const next = matches[i + 1];
    const endIndex = next ? next.index : content.length;

    const sectionContent = content
      .substring(current.index, endIndex)
      .replace(current.title, '')
      .trim();

    if (sectionContent.length > 10) {
      // Minimum content length
      sections.push({
        sectionType: current.type,
        title: SECTION_LABELS[current.type],
        content: sectionContent,
        startIndex: current.index,
        endIndex,
      });
    }
  }

  return sections;
}

/**
 * Validate extracted content - DO NOT generate missing content
 */
export function validateExtraction(result: ExtractionResult): {
  isValid: boolean;
  warnings: string[];
  errors: string[];
} {
  const warnings: string[] = [];
  const errors: string[] = [];

  // Check if any content was extracted
  if (result.detectedSections.length === 0) {
    warnings.push('No content sections were detected in the document');
  }

  // Check if experiment could be identified
  if (!result.experimentIdentifier) {
    warnings.push(
      'Could not automatically identify the experiment. Admin must assign manually.'
    );
  }

  // Report unreadable pages
  if (result.unreadablePages.length > 0) {
    warnings.push(
      `${result.unreadablePages.length} page(s) could not be read reliably`
    );
  }

  // Report missing sections (this is expected and NOT an error)
  if (result.missingSections.length > 0) {
    // This is informational only - missing sections will show "Coming Soon"
    warnings.push(
      `${result.missingSections.length} section(s) not found in document (will show "Coming Soon")`
    );
  }

  // Check for low confidence extractions
  const lowConfidence = result.detectedSections.filter(
    (s) => s.confidence < 0.5
  );
  if (lowConfidence.length > 0) {
    warnings.push(
      `${lowConfidence.length} section(s) have low confidence and need admin review`
    );
  }

  return {
    isValid: errors.length === 0,
    warnings,
    errors,
  };
}

/**
 * Generate import summary for display
 */
export function generateImportSummary(result: ExtractionResult): string {
  const lines: string[] = [];

  lines.push('=== Document Import Summary ===\n');

  if (result.experimentIdentifier) {
    lines.push(`Experiment: ${result.experimentIdentifier}`);
  } else {
    lines.push('Experiment: Not identified - admin must assign');
  }

  lines.push(`\nSections Found: ${result.detectedSections.length}`);
  for (const section of result.detectedSections) {
    const confidence = Math.round(section.confidence * 100);
    lines.push(
      `  - ${section.title} (${section.pageNumbers}, ${confidence}% confidence)`
    );
  }

  if (result.missingSections.length > 0) {
    lines.push(`\nSections Missing (will show "Coming Soon"): ${result.missingSections.length}`);
    for (const type of result.missingSections) {
      lines.push(`  - ${SECTION_LABELS[type]}`);
    }
  }

  if (result.unreadablePages.length > 0) {
    lines.push(`\nUnreadable Pages: ${result.unreadablePages.length}`);
    for (const page of result.unreadablePages) {
      lines.push(`  - Page ${page.page}: ${page.reason}`);
    }
  }

  if (result.images.length > 0) {
    lines.push(`\nImages Extracted: ${result.images.length}`);
  }

  if (result.metadata.hasEquations) {
    lines.push('\nDocument contains equations (review for accuracy)');
  }

  if (result.metadata.hasTables) {
    lines.push('Document contains tables (review formatting)');
  }

  return lines.join('\n');
}
