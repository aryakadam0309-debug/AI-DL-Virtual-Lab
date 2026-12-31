
import { experimentTheory } from '@/lib/experiment-theory'
import { aiExperimentContent } from '@/lib/ai-content'
import { mlExperimentContent } from '@/lib/ml-content'
import { scExperimentContent } from '@/lib/sc-content'
import { maExperimentContent } from '@/lib/ma-content'
import { stExperimentContent } from '@/lib/st-content'
import { dlExperimentContent } from '@/lib/dl-content'

export const domains = [
  'Mathematics',
  'Statistics',
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Soft Computing',
] as const;

export type Domain = (typeof domains)[number];

export const levels = ['Beginner', 'Intermediate', 'Advanced'] as const;
export type Level = (typeof levels)[number];

export type ImplementationStatus = 'Coming Soon' | 'Available' | 'Interactive';
export type StudentProgress = 'Not Started' | 'In Progress' | 'Completed';

export interface Experiment {
  code: string;
  slug: string;
  title: string;
  domain: Domain;
  level: Level;
  status: ImplementationStatus;
  prerequisites: string[];
  description: string;
  objectives: string[];
  learningOutcomes: string[];
  theorySections: { title: string; content: string }[];
  procedure: string[];
  simulationDescription: string;
  implementationStatus: ImplementationStatus;
  studentProgress: StudentProgress;
  simulationComponentKey?: string;
  prerequisiteLabel?: string;
  unlockLabel?: string;
  aimDescription?: string;
  references?: string[];
  exercises?: { question: string; answer: string }[];
  vivaQuestions?: { question: string; answer: string }[];
  observationColumns?: string[];
  levelLabel?: string;
  assignments?: { title: string; prompt: string; focus: string }[];
}

const raw = ([
  ['MA-1', 'Linear Algebra Visualizer', 'Mathematics', 'Beginner', []],
  ['MA-2', 'Numerical Methods: Bisection and Newton-Raphson', 'Mathematics', 'Beginner', []],
  ['MA-3', 'Calculus and Gradient Descent', 'Mathematics', 'Beginner', ['MA-2']],
  ['MA-4', 'Eigenvalues and Eigenvectors', 'Mathematics', 'Intermediate', ['MA-1']],
  ['MA-5', 'Convex and Non-Convex Optimization', 'Mathematics', 'Advanced', ['MA-3']],
  ['MA-6', 'Backpropagation: The Chain Rule on a Computational Graph', 'Mathematics', 'Intermediate', ['MA-3']],

  ['ST-1', 'Probability Distributions Simulator', 'Statistics', 'Beginner', ['MA-3']],
  ['ST-2', 'Sampling Distribution and Central Limit Theorem', 'Statistics', 'Beginner', ['ST-1']],
  ['ST-3', 'Hypothesis Testing and Statistical Power', 'Statistics', 'Intermediate', ['ST-2']],
  ['ST-4', 'Bootstrap and Permutation Testing', 'Statistics', 'Intermediate', ['ST-2', 'ST-3']],
  ['ST-5', 'Bayesian Inference Simulator', 'Statistics', 'Intermediate', ['ST-1']],
  ['ST-6', 'Statistical Quality Control', 'Statistics', 'Intermediate', ['ST-2', 'ST-3']],
  ['ST-7', 'Design of Experiments', 'Statistics', 'Advanced', ['ST-3']],
  ['ST-8', 'Time Series Analysis and Forecasting', 'Statistics', 'Advanced', ['ST-2', 'MA-3']],
  ['ST-9', 'Linear and Multiple Linear Regression', 'Statistics', 'Intermediate', ['MA-1', 'ST-3']],

  ['ML-1', 'Model Evaluation and Cross-Validation', 'Machine Learning', 'Intermediate', ['ST-1', 'ST-2', 'ST-3', 'ST-4']],
  ['ML-2', 'Decision Tree Visualization and Overfitting', 'Machine Learning', 'Beginner', ['ML-1', 'ST-3']],
  ['ML-3', 'K-Nearest Neighbors (KNN)', 'Machine Learning', 'Beginner', ['ML-1', 'ST-1']],
  ['ML-4', 'K-Means Clustering', 'Machine Learning', 'Beginner', ['MA-1']],
  ['ML-5', 'Principal Component Analysis (PCA)', 'Machine Learning', 'Intermediate', ['MA-1', 'MA-4', 'ST-2']],
  ['ML-6', 'Missing Data Imputation', 'Machine Learning', 'Intermediate', ['ST-4', 'ML-3']],
  ['ML-7', 'Anomaly Detection', 'Machine Learning', 'Intermediate', ['ST-5', 'ST-6', 'ML-4']],
  ['ML-8', 'Logistic Regression', 'Machine Learning', 'Intermediate', ['MA-3', 'ST-9', 'ML-1']],
  ['ML-9', 'Support Vector Machine (SVM)', 'Machine Learning', 'Intermediate', ['MA-1', 'ML-8']],
  ['ML-10', 'Random Forest', 'Machine Learning', 'Intermediate', ['ML-2', 'ML-1']],
  ['ML-11', 'Ensemble Learning', 'Machine Learning', 'Advanced', ['ML-2', 'ML-1', 'ML-6', 'ML-10']],

  ['DL-1', 'Optimizers and Learning Rate Comparison', 'Deep Learning', 'Intermediate', ['SC-4', 'MA-5']],
  ['DL-2', 'Overfitting and Regularization', 'Deep Learning', 'Intermediate', ['ML-4', 'SC-4']],
  ['DL-3', 'Autoencoders', 'Deep Learning', 'Intermediate', ['ML-3', 'ML-5', 'SC-4', 'DL-2']],
  ['DL-4', 'CNN Feature Map Visualization', 'Deep Learning', 'Advanced', ['SC-4', 'DL-1', 'DL-2', 'MA-1']],
  ['DL-5', 'CNN Image Classification', 'Deep Learning', 'Advanced', ['DL-4']],
  ['DL-6', 'Inception-ResNet', 'Deep Learning', 'Advanced', ['DL-5']],
  ['DL-7', 'Attention Mechanism Visualizer', 'Deep Learning', 'Advanced', ['MA-1', 'SC-4', 'DL-4']],

  ['AI-1', 'Search Algorithms Visualizer: BFS, DFS and A*', 'Artificial Intelligence', 'Beginner', []],
  ['AI-2', 'Constraint Satisfaction Problems', 'Artificial Intelligence', 'Intermediate', ['AI-1']],
  ['AI-3', 'Fuzzy Logic Simulator', 'Artificial Intelligence', 'Intermediate', ['ST-1']],
  ['AI-4', 'Genetic Algorithm and Traveling Salesperson Problem', 'Artificial Intelligence', 'Intermediate', ['MA-5', 'ST-1', 'AI-2']],
  ['AI-5', 'Reinforcement Learning: Q-learning Gridworld', 'Artificial Intelligence', 'Advanced', ['ST-5', 'MA-3', 'SC-4', 'AI-1']],
  ['AI-6', 'Optical Character Recognition (OCR)', 'Artificial Intelligence', 'Advanced', ['DL-5']],
  ['AI-7', 'Pose Estimation with PoseNet', 'Artificial Intelligence', 'Advanced', ['DL-5']],
  ['AI-8', 'Object Detection with YOLO', 'Artificial Intelligence', 'Advanced', ['DL-5', 'DL-6']],

  ['SC-1', 'MP-Neuron and Logic Gates Building', 'Soft Computing', 'Beginner', []],
  ['SC-2', 'Activation Function Explorer', 'Soft Computing', 'Beginner', ['MA-3']],
  ['SC-3', 'Neural Network Training: Perceptron vs ADALINE', 'Soft Computing', 'Intermediate', ['SC-1', 'SC-2']],
  ['SC-4', 'Supervised Learning: Backpropagation and RBF', 'Soft Computing', 'Intermediate', ['MA-3', 'MA-6', 'ML-1']],
  ['SC-5', 'Unsupervised Learning: Self-Organizing Map (SOM)', 'Soft Computing', 'Intermediate', ['SC-3', 'SC-4']],
  ['SC-6', 'Associative Memory Network: DHN and BAM', 'Soft Computing', 'Intermediate', ['SC-1', 'SC-3']],
] as [string, string, Domain, Level, string[]][]).map(
  ([code, title, domain, level, prerequisites]) => ({
    code,
    title,
    domain,
    level,
    status: 'Coming Soon' as ImplementationStatus,
    prerequisites,
  })
);

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/\*/g, 'star')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const hasInteractiveSimulation = (code: string) =>
  ['MA-', 'ST-', 'DL-'].some((prefix) => code.startsWith(prefix));

const interactiveMachineLearningCodes = new Set([
  'ML-1',
  'ML-2',
  'ML-3',
  'ML-4',
  'ML-5',
  'ML-6',
  'ML-7',
  'ML-8',
  'ML-9',
  'ML-10',
  'ML-11',
]);

const interactiveArtificialIntelligenceCodes = new Set(['AI-1', 'AI-2', 'AI-3', 'AI-4', 'AI-5', 'AI-6', 'AI-7', 'AI-8']);

const interactiveSoftComputingCodes = new Set(['SC-1', 'SC-2', 'SC-3', 'SC-4', 'SC-5', 'SC-6']);

export const unresolvedPrerequisites: readonly {
  experimentCode: string;
  prerequisiteCode: string;
}[] = [];

const mlSimulationKeyOverrides: Record<string, string> = {
  'ML-1': 'ml4', // Model Evaluation and Cross-Validation -> Ml4Sim
  'ML-2': 'ml1', // Decision Tree Visualization and Overfitting -> Ml1Sim
  'ML-3': 'ml2', // K-Nearest Neighbors (KNN) -> Ml2Sim
  'ML-4': 'ml3', // K-Means Clustering -> Ml3Sim
  'DL-1': 'dl3', // Optimizers and Learning Rate Comparison -> Dl3Sim
  'DL-2': 'dl4', // Overfitting and Regularization -> Dl4Sim
  'DL-3': 'dl5', // Autoencoders -> Dl5Sim
  'DL-4': 'dl6', // CNN Feature Map Visualization -> Dl6Sim
  'DL-5': 'dl7', // CNN Image Classification -> Dl7Sim
  'DL-6': 'dl8', // Inception-ResNet -> Dl8Sim
  'DL-7': 'dl9', // Attention Mechanism Visualizer -> Dl9Sim
};

const mlDescriptions: Record<string, string> = {
  'ML-1': 'Evaluate classification on held-out data, compare cross-validation folds, and see how a decision threshold changes precision and recall.',
  'ML-3': 'Classify points by their nearest examples and explore how distance, voting, k, and feature scaling shape predictions.',
  'ML-4': 'Step through centroid assignment and updates, compare initialization strategies, and inspect clustering quality and inertia.',
  'ML-5': 'Compute principal directions from a data cloud and inspect explained variance and reconstruction loss under projection.',
  'ML-6': 'Compare mean, median, and nearest-neighbor imputations against hidden ground truth under random and feature-dependent missingness.',
  'ML-7': 'Compare a robust statistical rule with Isolation Forest and evaluate anomaly detection against known injected outliers.',
  'ML-8': 'Train logistic regression with gradient descent and explore probability thresholds, cross-entropy, precision, and recall.',
  'ML-9': 'Compare maximum-margin classifiers with linear, polynomial, and RBF kernels on separable and nonlinear datasets.',
  'ML-10': 'Build a randomized decision-tree forest and explore bootstrap sampling, out-of-bag error, and feature importance.',
  'ML-11': 'Compare Random Forest, AdaBoost, and Gradient Boosting using computed decision boundaries and test-error curves.',
};

export const experiments: Experiment[] = raw.map((item) => {
  const interactive =
    hasInteractiveSimulation(item.code) ||
    interactiveMachineLearningCodes.has(item.code) ||
    interactiveArtificialIntelligenceCodes.has(item.code) ||
    interactiveSoftComputingCodes.has(item.code);
  const implementationStatus: ImplementationStatus = interactive
    ? 'Interactive'
    : 'Coming Soon';
  const aiContent = aiExperimentContent[item.code];
  const mlContent = mlExperimentContent[item.code];
  const scContent = scExperimentContent[item.code];
  const dlContent = dlExperimentContent[item.code];
  const theoryDocContent = maExperimentContent[item.code] ?? stExperimentContent[item.code];

  if (theoryDocContent) {
    return {
      ...item,
      level: theoryDocContent.level,
      slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,
      status: implementationStatus,
      implementationStatus,
      description: theoryDocContent.aim,
      aimDescription: theoryDocContent.aim,
      prerequisiteLabel: theoryDocContent.prerequisiteLabel,
      unlockLabel: theoryDocContent.unlockLabel,
      objectives: theoryDocContent.learningObjectives,
      learningOutcomes: theoryDocContent.learningObjectives,
      theorySections: theoryDocContent.theorySections,
      procedure: [
        'Review the prerequisite concepts.',
        'Read the theory preview and define the key terms.',
        interactive
          ? 'Record predictions before using the interactive simulation.'
          : 'Record predictions before the simulation becomes available.',
        'Compare observations with the expected behavior and reflect on limitations.',
      ],
      references: theoryDocContent.references,
      simulationDescription: interactive
        ? `An interactive simulation for ${item.title} is available in the Simulation section.`
        : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,
      studentProgress: 'Not Started',
      ...(interactive
        ? {
            simulationComponentKey: item.code.toLowerCase().replace('-', ''),
          }
        : {}),
    };
  }

  if (dlContent) {
    return {
      ...item,
      level: dlContent.level,
      prerequisites: dlContent.prerequisites,
      slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,
      status: implementationStatus,
      implementationStatus,
      description: dlContent.aim,
      aimDescription: dlContent.aim,
      prerequisiteLabel: dlContent.prerequisiteLabel,
      unlockLabel: dlContent.unlockLabel,
      objectives: dlContent.learningObjectives,
      learningOutcomes: dlContent.learningObjectives,
      theorySections: dlContent.theorySections,
      procedure: dlContent.procedure,
      references: dlContent.references,
      exercises: dlContent.exercises,
      vivaQuestions: dlContent.vivaQuestions,
      simulationDescription: interactive
        ? `An interactive simulation for ${item.title} is available in the Simulation section.`
        : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,
      studentProgress: 'Not Started',
      ...(interactive
        ? {
            simulationComponentKey:
              mlSimulationKeyOverrides[item.code] ?? item.code.toLowerCase().replace('-', ''),
          }
        : {}),
    };
  }

  if (scContent) {
    return {
      ...item,
      level: scContent.level,
      prerequisites: scContent.prerequisites,
      slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,
      status: implementationStatus,
      implementationStatus,
      description: scContent.aim,
      aimDescription: scContent.aim,
      prerequisiteLabel: scContent.prerequisiteLabel,
      unlockLabel: scContent.unlockLabel,
      objectives: scContent.learningObjectives,
      learningOutcomes: scContent.learningObjectives,
      theorySections: scContent.theorySections,
      procedure: scContent.procedure,
      references: scContent.references,
      exercises: scContent.exercises,
      vivaQuestions: scContent.vivaQuestions,
      simulationDescription: interactive
        ? `An interactive simulation for ${item.title} is available in the Simulation section.`
        : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,
      studentProgress: 'Not Started',
      ...(interactive
        ? {
            simulationComponentKey: item.code.toLowerCase().replace('-', ''),
          }
        : {}),
    };
  }

  if (mlContent) {
    return {
      ...item,
      level: mlContent.level,
      levelLabel: mlContent.levelLabel,
      slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,
      status: implementationStatus,
      implementationStatus,
      description: mlContent.aim,
      aimDescription: mlContent.aim,
      prerequisiteLabel: mlContent.prerequisiteLabel,
      unlockLabel: mlContent.unlockLabel,
      objectives: mlContent.learningObjectives,
      learningOutcomes: mlContent.learningObjectives,
      theorySections: mlContent.theorySections,
      procedure: [
        'Review the prerequisite concepts.',
        'Read the theory preview and define the key terms.',
        interactive
          ? 'Record predictions before using the interactive simulation.'
          : 'Record predictions before the simulation becomes available.',
        'Compare observations with the expected behavior and reflect on limitations.',
      ],
      references: mlContent.references,
      exercises: mlContent.exercises,
      vivaQuestions: mlContent.vivaQuestions,
      simulationDescription: interactive
        ? `An interactive simulation for ${item.title} is available in the Simulation section.`
        : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,
      studentProgress: 'Not Started',
      ...(interactive
        ? {
            simulationComponentKey:
              mlSimulationKeyOverrides[item.code] ?? item.code.toLowerCase().replace('-', ''),
          }
        : {}),
    };
  }

  if (aiContent) {
    return {
      ...item,
      level: aiContent.level,
      prerequisites: aiContent.prerequisites,
      slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,
      status: implementationStatus,
      implementationStatus,
      description: aiContent.aim,
      aimDescription: aiContent.aim,
      prerequisiteLabel: aiContent.prerequisiteLabel,
      unlockLabel: aiContent.unlockLabel,
      objectives: aiContent.learningObjectives,
      learningOutcomes: aiContent.learningObjectives,
      theorySections: aiContent.theorySections,
      procedure: aiContent.procedure,
      observationColumns: aiContent.observationColumns,
      references: aiContent.references,
      exercises: aiContent.exercises,
      vivaQuestions: aiContent.vivaQuestions,
      simulationDescription: interactive
        ? `An interactive simulation for ${item.title} is available in the Simulation section.`
        : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,
      studentProgress: 'Not Started',
      ...(interactive
        ? {
            simulationComponentKey:
              mlSimulationKeyOverrides[item.code] ?? item.code.toLowerCase().replace('-', ''),
          }
        : {}),
    };
  }

  return {
    ...item,

    slug: `${item.code.toLowerCase()}-${slugify(item.title)}`,

    status: implementationStatus,
    implementationStatus,

    description:
      mlDescriptions[item.code] ??
      `Build a practical understanding of ${item.title.toLowerCase()} through guided concepts, visual reasoning, and structured lab work.`,

    objectives: [
      `Understand the core ideas behind ${item.title}.`,
      'Connect mathematical or conceptual assumptions to observable behavior.',
      'Interpret findings using precise technical vocabulary.',
    ],

    learningOutcomes: [
      `Explain the main principles of ${item.title}.`,
      'Identify important parameters, assumptions, and trade-offs.',
      'Communicate observations from the lab activity.',
    ],

    theorySections: [
      {
        title: 'Concept preview',
        content: `This experiment introduces the foundations of ${item.title}, placing the topic in the broader AI and data-learning workflow.`,
      },
      {
        title: 'What to look for',
        content: interactive
          ? 'Pay attention to how inputs, parameters, and assumptions influence the behavior of the method. Use the interactive simulation to test a prediction and compare the resulting behavior.'
          : 'Pay attention to how inputs, parameters, and assumptions influence the behavior of the method. The interactive simulation will be added when this experiment is implemented.',
      },
    ],

    procedure: [
      'Review the prerequisite concepts.',
      'Read the theory preview and define the key terms.',
      interactive
        ? 'Record predictions before using the interactive simulation.'
        : 'Record predictions before the simulation becomes available.',
      'Compare observations with the expected behavior and reflect on limitations.',
    ],

    simulationDescription: interactive
      ? `An interactive simulation for ${item.title} is available in the Simulation section.`
      : `A subject-specific interactive simulation for ${item.title} is planned for a future implementation phase.`,

    studentProgress: 'Not Started',

    ...(interactive
      ? {
          simulationComponentKey: item.code.toLowerCase().replace('-', ''),
        }
      : {}),
  };
});

export const experimentByCode = new Map(
  experiments.map((experiment) => [experiment.code, experiment])
);

export const experimentBySlug = new Map(
  experiments.map((experiment) => [experiment.slug, experiment])
);

export function validateExperiments() {
 if (experiments.length !== 47)
  throw new Error('Experiment registry must contain exactly 47 experiments');

if (new Set(experiments.map((e) => e.code)).size !== 47)
  throw new Error('Experiment codes must be unique');

if (new Set(experiments.map((e) => e.slug)).size !== 47)
  throw new Error('Experiment slugs must be unique');
  const expected = {
    Mathematics: 6,
    Statistics: 9,
    'Machine Learning': 11,
    'Deep Learning': 7,
    'Artificial Intelligence': 8,
    'Soft Computing': 6,
  };

  for (const domain of domains) {
    if (
      experiments.filter((e) => e.domain === domain).length !== expected[domain]
    ) {
      throw new Error(`Invalid ${domain} count`);
    }
  }

  for (const experiment of experiments) {
    for (const code of experiment.prerequisites) {
      const knownUnresolved = unresolvedPrerequisites.some(
        (item) =>
          item.experimentCode === experiment.code &&
          item.prerequisiteCode === code,
      );
      if (!experimentByCode.has(code) && !knownUnresolved)
        throw new Error(`Invalid prerequisite ${code}`);
    }
  }

  if (
    experiments.some(
      (e) =>
        !['Coming Soon', 'Available', 'Interactive'].includes(
          e.implementationStatus
        )
    )
  ) {
    throw new Error('Invalid implementation status');
  }
}

validateExperiments();

export const domainDescriptions: Record<Domain, string> = {
  Mathematics: 'Vectors, matrices, calculus, and optimization foundations.',
  Statistics: 'Probability, inference, experimentation, and forecasting.',
  'Machine Learning': 'Models, evaluation, representation, and robust predictions.',
  'Deep Learning': 'Neural networks, optimization, regularization, and vision.',
  'Artificial Intelligence': 'Search, reasoning, fuzzy systems, evolution, and agents.',
  'Soft Computing': 'Neural computation, activation functions, learning networks, and associative memory.',
};

export const domainShortCodes: Record<Domain, string> = {
  Mathematics: 'MA',
  Statistics: 'ST',
  'Machine Learning': 'ML',
  'Deep Learning': 'DL',
  'Artificial Intelligence': 'AI',
  'Soft Computing': 'SC',
};

export function getExperiment(slug?: string) {
  return slug ? experimentBySlug.get(slug) : undefined;
}

export function getPrerequisites(experiment: Experiment) {
  return experiment.prerequisites
    .map((code) => experimentByCode.get(code))
    .filter(Boolean) as Experiment[];
}

export function getRelatedExperiments(experiment: Experiment) {
  return experiments
    .filter(
      (item) =>
        item.domain === experiment.domain && item.code !== experiment.code
    )
    .slice(0, 3);
}

export function getStaticExperimentParams() {
  return experiments.map(({ slug }) => ({ slug }));
}
