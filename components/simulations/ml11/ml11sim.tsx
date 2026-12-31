"use client";

import { useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml11sim.module.css";
import {
  createRandom,
  formatPercent,
  makeBinaryDataset,
  splitData,
  type BinaryDatasetKind,
} from "../ml-common";
import {
  fitClassificationTree,
  predictTreeProbability,
  type ClassificationTreeNode,
  type FeatureSample,
} from "../ml-tree";

type Method = "forest" | "ada" | "gradient";
type AccuracyPair = { train: number; test: number };
type Stump = {
  feature: number;
  threshold: number;
  leftClass: 0 | 1;
  rightClass: 0 | 1;
  weight: number;
  weightedError: number;
  weightsBefore: number[];
  weightsAfter: number[];
};
type ForestLearner = {
  tree: ClassificationTreeNode;
  uniqueBootstrapSamples: number;
  outOfBagSamples: number;
};
type RegressionSample = { id: number; features: number[]; target: number };
type RegressionTree = {
  value: number;
  feature?: number;
  threshold?: number;
  left?: RegressionTree;
  right?: RegressionTree;
};
type GradientLearner = {
  tree: RegressionTree;
  meanAbsoluteNegativeGradient: number;
};
type EnsembleRun = {
  forest: ForestLearner[];
  ada: Stump[];
  gradient: GradientLearner[];
  initialLogit: number;
  priorClass: 0 | 1;
  curve: {
    step: number;
    forest: AccuracyPair;
    ada: AccuracyPair;
    gradient: AccuracyPair;
  }[];
  adaStopReason: string | null;
};
type PlotBounds = { xMin: number; xMax: number; yMin: number; yMax: number };

const GRID_COLUMNS = 26;
const GRID_ROWS = 18;
const METHOD_NAMES: Record<Method, string> = {
  forest: "Random Forest",
  ada: "AdaBoost",
  gradient: "Gradient Boosting",
};
const METHOD_COLORS: Record<Method, string> = {
  forest: "#74243a",
  ada: "#3d7191",
  gradient: "#d18b42",
};
const METHOD_ORDER: Method[] = ["forest", "ada", "gradient"];

function toSamples(
  points: ReturnType<typeof makeBinaryDataset>,
): FeatureSample[] {
  return points.map((point) => ({
    id: point.id,
    features: [point.x, point.y],
    label: point.label as 0 | 1,
  }));
}

function getPlotBounds(samples: FeatureSample[]): PlotBounds {
  const xs = samples.map((sample) => sample.features[0]);
  const ys = samples.map((sample) => sample.features[1]);
  const xSpread = Math.max(...xs) - Math.min(...xs);
  const ySpread = Math.max(...ys) - Math.min(...ys);
  const xPadding = Math.max(0.3, xSpread * 0.1);
  const yPadding = Math.max(0.3, ySpread * 0.1);
  return {
    xMin: Math.min(...xs) - xPadding,
    xMax: Math.max(...xs) + xPadding,
    yMin: Math.min(...ys) - yPadding,
    yMax: Math.max(...ys) + yPadding,
  };
}

function predictStump(stump: Stump, features: number[]): 0 | 1 {
  return features[stump.feature] <= stump.threshold
    ? stump.leftClass
    : stump.rightClass;
}

function bestWeightedStump(
  samples: FeatureSample[],
  weights: number[],
): Omit<Stump, "weight" | "weightedError" | "weightsBefore" | "weightsAfter"> | null {
  let best: ReturnType<typeof bestWeightedStump> = null;
  let bestError = Infinity;

  for (const feature of [0, 1]) {
    const sorted = [...samples].sort(
      (first, second) =>
        first.features[feature] - second.features[feature] ||
        first.id - second.id,
    );
    for (let index = 0; index < sorted.length - 1; index += 1) {
      const current = sorted[index].features[feature];
      const next = sorted[index + 1].features[feature];
      if (current === next) continue;

      const threshold = current + (next - current) / 2;
      for (const [leftClass, rightClass] of [
        [0, 1],
        [1, 0],
      ] as const) {
        let error = 0;
        samples.forEach((sample, sampleIndex) => {
          const predicted =
            sample.features[feature] <= threshold ? leftClass : rightClass;
          if (predicted !== sample.label) error += weights[sampleIndex];
        });
        if (error < bestError) {
          bestError = error;
          best = { feature, threshold, leftClass, rightClass };
        }
      }
    }
  }
  return best;
}

function fitRegressionTree(
  samples: RegressionSample[],
  maxDepth: number,
  minLeaf = 4,
): RegressionTree {
  function grow(current: RegressionSample[], depth: number): RegressionTree {
    const sum = current.reduce((total, sample) => total + sample.target, 0);
    const squareSum = current.reduce(
      (total, sample) => total + sample.target * sample.target,
      0,
    );
    const node: RegressionTree = { value: sum / current.length };
    if (depth >= maxDepth || current.length < minLeaf * 2) return node;

    const parentError = Math.max(0, squareSum - (sum * sum) / current.length);
    let bestGain = 0;
    let bestFeature: number | undefined;
    let bestThreshold: number | undefined;

    for (const feature of [0, 1]) {
      const sorted = [...current].sort(
        (first, second) =>
          first.features[feature] - second.features[feature] ||
          first.id - second.id,
      );
      let leftSum = 0;
      let leftSquare = 0;
      for (let index = 0; index < sorted.length - 1; index += 1) {
        const target = sorted[index].target;
        leftSum += target;
        leftSquare += target * target;
        const leftSize = index + 1;
        const rightSize = sorted.length - leftSize;
        if (leftSize < minLeaf || rightSize < minLeaf) continue;

        const currentValue = sorted[index].features[feature];
        const nextValue = sorted[index + 1].features[feature];
        if (currentValue === nextValue) continue;
        const rightSum = sum - leftSum;
        const rightSquare = squareSum - leftSquare;
        const residualError =
          Math.max(0, leftSquare - (leftSum * leftSum) / leftSize) +
          Math.max(0, rightSquare - (rightSum * rightSum) / rightSize);
        const gain = parentError - residualError;
        if (gain > bestGain + 1e-12) {
          bestGain = gain;
          bestFeature = feature;
          bestThreshold = currentValue + (nextValue - currentValue) / 2;
        }
      }
    }

    if (bestFeature === undefined || bestThreshold === undefined) return node;
    const left = current.filter(
      (sample) => sample.features[bestFeature] <= bestThreshold,
    );
    const right = current.filter(
      (sample) => sample.features[bestFeature] > bestThreshold,
    );
    return {
      ...node,
      feature: bestFeature,
      threshold: bestThreshold,
      left: grow(left, depth + 1),
      right: grow(right, depth + 1),
    };
  }

  return grow(samples, 0);
}

function predictRegressionTree(tree: RegressionTree, features: number[]) {
  let current = tree;
  while (
    current.left &&
    current.right &&
    current.feature !== undefined &&
    current.threshold !== undefined
  ) {
    current =
      features[current.feature] <= current.threshold
        ? current.left
        : current.right;
  }
  return current.value;
}

function sigmoid(value: number) {
  return 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, value))));
}

function predictForestProbability(
  learners: ForestLearner[],
  features: number[],
  step: number,
  priorClass: 0 | 1,
) {
  const active = learners.slice(0, step);
  if (active.length === 0) return priorClass;
  return (
    active.reduce(
      (sum, learner) =>
        sum + predictTreeProbability(learner.tree, features),
      0,
    ) / active.length
  );
}

function predictAdaClass(
  learners: Stump[],
  features: number[],
  step: number,
  priorClass: 0 | 1,
): 0 | 1 {
  let vote = 0;
  for (const learner of learners.slice(0, step)) {
    vote +=
      learner.weight * (predictStump(learner, features) === 1 ? 1 : -1);
  }
  if (vote > 1e-12) return 1;
  if (vote < -1e-12) return 0;
  return priorClass;
}

function predictGradientProbability(
  learners: GradientLearner[],
  features: number[],
  step: number,
  learningRate: number,
  initialLogit: number,
) {
  const score =
    initialLogit +
    learners
      .slice(0, step)
      .reduce(
        (sum, learner) =>
          sum + learningRate * predictRegressionTree(learner.tree, features),
        0,
      );
  return sigmoid(score);
}

function predictClass(
  run: EnsembleRun,
  method: Method,
  features: number[],
  step: number,
  learningRate: number,
): 0 | 1 {
  if (method === "forest") {
    return predictForestProbability(
      run.forest,
      features,
      step,
      run.priorClass,
    ) >= 0.5
      ? 1
      : 0;
  }
  if (method === "ada") {
    return predictAdaClass(run.ada, features, step, run.priorClass);
  }
  return predictGradientProbability(
    run.gradient,
    features,
    step,
    learningRate,
    run.initialLogit,
  ) >= 0.5
    ? 1
    : 0;
}

function accuracy(
  run: EnsembleRun,
  method: Method,
  samples: FeatureSample[],
  step: number,
  learningRate: number,
) {
  if (samples.length === 0) return 0;
  const correct = samples.reduce(
    (total, sample) =>
      total +
      Number(
        predictClass(run, method, sample.features, step, learningRate) ===
          sample.label,
      ),
    0,
  );
  return correct / samples.length;
}

function buildEnsembles(
  train: FeatureSample[],
  test: FeatureSample[],
  count: number,
  depth: number,
  learningRate: number,
  datasetSeed: number,
): EnsembleRun {
  const forest: ForestLearner[] = [];
  const ada: Stump[] = [];
  const gradient: GradientLearner[] = [];
  const positive = train.filter((sample) => sample.label === 1).length;
  const negative = train.length - positive;
  const initialLogit = Math.log((positive + 0.5) / (negative + 0.5));
  const priorClass: 0 | 1 = positive >= negative ? 1 : 0;
  const weights = Array.from({ length: train.length }, () => 1 / train.length);
  const gradientScores = train.map(() => initialLogit);
  let adaStopReason: string | null = null;

  for (let estimator = 0; estimator < count; estimator += 1) {
    const random = createRandom(
      1150 + datasetSeed * 1009 + estimator * 43,
    );
    const bootstrapSamples = Array.from({ length: train.length }, () =>
      train[Math.floor(random() * train.length)],
    );
    const uniqueIds = new Set(bootstrapSamples.map((sample) => sample.id));
    forest.push({
      tree: fitClassificationTree(bootstrapSamples, depth, 1, random, 2),
      uniqueBootstrapSamples: uniqueIds.size,
      outOfBagSamples: train.length - uniqueIds.size,
    });

    if (!adaStopReason) {
      const candidate = bestWeightedStump(train, weights);
      if (!candidate) {
        adaStopReason = "No valid split was available for another weak learner.";
      } else {
        let error = 0;
        train.forEach((sample, index) => {
          const predicted =
            sample.features[candidate.feature] <= candidate.threshold
              ? candidate.leftClass
              : candidate.rightClass;
          if (predicted !== sample.label) error += weights[index];
        });

        if (error >= 0.5 - 1e-10) {
          adaStopReason =
            "The best stump reached chance-level weighted error (50%), so boosting stopped safely.";
        } else {
          const weightsBefore = [...weights];
          const boundedError = Math.max(1e-8, error);
          const learnerWeight =
            0.5 * Math.log((1 - boundedError) / boundedError);
          const learner: Stump = {
            ...candidate,
            weight: learnerWeight,
            weightedError: error,
            weightsBefore,
            weightsAfter: [],
          };

          let totalWeight = 0;
          train.forEach((sample, index) => {
            const predicted = predictStump(learner, sample.features);
            const actualSign = sample.label === 1 ? 1 : -1;
            const predictedSign = predicted === 1 ? 1 : -1;
            weights[index] *= Math.exp(
              -learnerWeight * actualSign * predictedSign,
            );
            totalWeight += weights[index];
          });
          if (totalWeight > 0 && Number.isFinite(totalWeight)) {
            for (let index = 0; index < weights.length; index += 1) {
              weights[index] /= totalWeight;
            }
          } else {
            weights.splice(
              0,
              weights.length,
              ...Array.from({ length: train.length }, () => 1 / train.length),
            );
          }
          learner.weightsAfter = [...weights];
          ada.push(learner);
          if (error <= 1e-8) {
            adaStopReason =
              "A stump classified every training sample correctly; the perfect learner is retained and boosting stops.";
          }
        }
      }
    }

    const residualSamples = train.map((sample, index) => ({
      id: sample.id,
      features: sample.features,
      target: sample.label - sigmoid(gradientScores[index]),
    }));
    const meanAbsoluteNegativeGradient =
      residualSamples.reduce(
        (total, sample) => total + Math.abs(sample.target),
        0,
      ) / residualSamples.length;
    const regressionTree = fitRegressionTree(residualSamples, depth);
    gradient.push({ tree: regressionTree, meanAbsoluteNegativeGradient });
    train.forEach((sample, index) => {
      gradientScores[index] +=
        learningRate *
        predictRegressionTree(regressionTree, sample.features);
    });
  }

  const run: EnsembleRun = {
    forest,
    ada,
    gradient,
    initialLogit,
    priorClass,
    curve: [],
    adaStopReason,
  };
  for (let step = 0; step <= count; step += 1) {
    run.curve.push({
      step,
      forest: {
        train: accuracy(run, "forest", train, step, learningRate),
        test: accuracy(run, "forest", test, step, learningRate),
      },
      ada: {
        train: accuracy(run, "ada", train, step, learningRate),
        test: accuracy(run, "ada", test, step, learningRate),
      },
      gradient: {
        train: accuracy(run, "gradient", train, step, learningRate),
        test: accuracy(run, "gradient", test, step, learningRate),
      },
    });
  }
  return run;
}

function DecisionBoundary({
  values,
  samples,
  method,
  bounds,
  weights,
}: {
  values: number[][];
  samples: FeatureSample[];
  method: Method;
  bounds: PlotBounds;
  weights?: number[];
}) {
  const left = 28;
  const top = 14;
  const plotWidth = 316;
  const plotHeight = 224;
  const cellWidth = plotWidth / GRID_COLUMNS;
  const cellHeight = plotHeight / GRID_ROWS;
  const maxWeight = weights ? Math.max(...weights, 1e-12) : 1;
  const weightById = weights
    ? new Map(samples.map((sample, index) => [sample.id, weights[index]]))
    : undefined;
  const clipId = `boundary-${method}-clip`;

  return (
    <svg
      className={`${common.plot} ${styles.boundaryPlot}`}
      viewBox="0 0 360 278"
      role="img"
      aria-label={`${METHOD_NAMES[method]} decision boundary with training samples`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={left} y={top} width={plotWidth} height={plotHeight} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {values.map((row, rowIndex) =>
          row.map((label, columnIndex) => (
            <rect
              key={`${rowIndex}-${columnIndex}`}
              x={left + columnIndex * cellWidth}
              y={top + rowIndex * cellHeight}
              width={cellWidth + 0.25}
              height={cellHeight + 0.25}
              fill={label === 1 ? "#f5e4df" : "#e4edf2"}
            />
          )),
        )}
        {samples.map((sample) => {
          const x =
            left +
            ((sample.features[0] - bounds.xMin) /
              (bounds.xMax - bounds.xMin)) *
              plotWidth;
          const y =
            top +
            ((bounds.yMax - sample.features[1]) /
              (bounds.yMax - bounds.yMin)) *
              plotHeight;
          const weight = weightById?.get(sample.id);
          const radius = weight === undefined ? 3.1 : 2.2 + 4.1 * Math.sqrt(weight / maxWeight);
          return (
            <circle
              key={sample.id}
              cx={x}
              cy={y}
              r={radius}
              fill={sample.label === 1 ? "#b9583e" : "#376f8d"}
              stroke="white"
              strokeWidth="0.8"
            >
              <title>
                Training point {sample.id + 1}, class {sample.label}
                {weight === undefined
                  ? ""
                  : `, AdaBoost weight ${(weight * 100).toFixed(2)}%`}
              </title>
            </circle>
          );
        })}
      </g>
      <rect
        x={left}
        y={top}
        width={plotWidth}
        height={plotHeight}
        className={styles.plotFrame}
      />
      <text x={left} y="257" className={common.axisText}>{bounds.xMin.toFixed(1)}</text>
      <text x={left + plotWidth} y="257" textAnchor="end" className={common.axisText}>{bounds.xMax.toFixed(1)}</text>
      <text x="12" y={top + plotHeight} className={common.axisText}>{bounds.yMin.toFixed(1)}</text>
      <text x="12" y={top + 4} className={common.axisText}>{bounds.yMax.toFixed(1)}</text>
      <text x={left + plotWidth} y="274" textAnchor="end" className={common.axisText}>x₁</text>
      <text x="7" y={top + 2} className={common.axisText}>x₂</text>
    </svg>
  );
}

function TreeNodeView({
  node,
  depth = 0,
}: {
  node: ClassificationTreeNode;
  depth?: number;
}) {
  const isLeaf = !node.left || !node.right;
  const predictedClass = node.probability >= 0.5 ? 1 : 0;
  const splitLabel =
    node.feature === undefined || node.threshold === undefined
      ? "Leaf"
      : `x${node.feature + 1} ≤ ${node.threshold.toFixed(2)}?`;
  return (
    <div className={styles.treeBranch}>
      <div
        className={`${styles.treeNode} ${
          isLeaf ? styles.treeLeaf : styles.treeSplit
        }`}
      >
        <strong>{isLeaf ? `Class ${predictedClass}` : splitLabel}</strong>
        <span>
          n={node.sampleCount} · P(class 1) {node.probability.toFixed(2)}
        </span>
        {!isLeaf && depth >= 2 && <span>deeper split omitted</span>}
      </div>
      {!isLeaf && depth < 2 && node.left && node.right && (
        <div className={styles.treeChildren}>
          <div className={styles.treeChild}>
            <small>Yes · left</small>
            <TreeNodeView node={node.left} depth={depth + 1} />
          </div>
          <div className={styles.treeChild}>
            <small>No · right</small>
            <TreeNodeView node={node.right} depth={depth + 1} />
          </div>
        </div>
      )}
    </div>
  );
}

function ErrorChart({
  values,
  selectedStep,
}: {
  values: EnsembleRun["curve"];
  selectedStep: number;
}) {
  const width = 660;
  const height = 250;
  const left = 54;
  const top = 18;
  const right = 18;
  const bottom = 40;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxStep = Math.max(1, values[values.length - 1]?.step ?? 1);
  const x = (step: number) => left + (step / maxStep) * plotWidth;
  const y = (error: number) => top + error * plotHeight;

  return (
    <svg
      className={`${common.plot} ${styles.errorChart}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Held-out test error against ensemble size for all three methods"
    >
      {[0, 0.5, 1].map((value) => (
        <g key={value}>
          <line
            x1={left}
            x2={width - right}
            y1={y(value)}
            y2={y(value)}
            className={common.svgGrid}
          />
          <text
            x={left - 8}
            y={y(value) + 3}
            textAnchor="end"
            className={common.axisText}
          >
            {Math.round(value * 100)}%
          </text>
        </g>
      ))}
      {[0, Math.ceil(maxStep / 2), maxStep].filter((value, index, list) => list.indexOf(value) === index).map((step) => (
        <g key={step}>
          <line x1={x(step)} x2={x(step)} y1={top} y2={height - bottom} className={styles.chartTick} />
          <text x={x(step)} y={height - 20} textAnchor="middle" className={common.axisText}>{step}</text>
        </g>
      ))}
      {METHOD_ORDER.map((method) => {
        const path = values
          .map(
            (point, index) =>
              `${index === 0 ? "M" : "L"} ${x(point.step)} ${y(
                1 - point[method].test,
              )}`,
          )
          .join(" ");
        const selected = values.find((point) => point.step === selectedStep);
        return (
          <g key={method}>
            <path
              d={path}
              fill="none"
              stroke={METHOD_COLORS[method]}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {selected && (
              <circle
                cx={x(selected.step)}
                cy={y(1 - selected[method].test)}
                r="4.3"
                fill={METHOD_COLORS[method]}
                stroke="white"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      })}
      <text x={left + plotWidth / 2} y={height - 3} textAnchor="middle" className={common.axisText}>
        Learners added
      </text>
      <text
        x="13"
        y={top + plotHeight / 2}
        textAnchor="middle"
        transform={`rotate(-90 13 ${top + plotHeight / 2})`}
        className={common.axisText}
      >
        Held-out test error
      </text>
    </svg>
  );
}

function ResidualChart({
  values,
  selectedStep,
}: {
  values: number[];
  selectedStep: number;
}) {
  const width = 360;
  const height = 112;
  const left = 24;
  const top = 12;
  const plotWidth = width - left - 12;
  const plotHeight = height - top - 25;
  const maxStep = Math.max(1, values.length - 1);
  const x = (step: number) => left + (step / maxStep) * plotWidth;
  const limit = Math.max(0.55, ...values.map(Math.abs));
  const y = (residual: number) =>
    top + ((limit - residual) / (2 * limit)) * plotHeight;
  const path = values
    .map(
      (value, index) =>
        `${index === 0 ? "M" : "L"} ${x(index)} ${y(value)}`,
    )
    .join(" ");
  return (
    <svg
      className={`${common.plot} ${styles.residualChart}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Logistic negative-gradient residual for one held-out example over boosting steps"
    >
      <line x1={left} x2={width - 12} y1={y(0)} y2={y(0)} className={styles.zeroLine} />
      <path d={path} fill="none" stroke={METHOD_COLORS.gradient} strokeWidth="2.5" />
      {values.map((value, index) => (
        <circle
          key={index}
          cx={x(index)}
          cy={y(value)}
          r={index === selectedStep ? 4 : 2.5}
          fill={METHOD_COLORS.gradient}
        />
      ))}
      <text x={left} y={height - 3} className={common.axisText}>0</text>
      <text x={width - 12} y={height - 3} textAnchor="end" className={common.axisText}>
        learner step
      </text>
    </svg>
  );
}

function formatFeature(feature: number) {
  return `x${feature + 1}`;
}

export default function Ml11Sim() {
  const [datasetKind, setDatasetKind] = useState<BinaryDatasetKind>("moons");
  const [estimators, setEstimators] = useState(12);
  const [depth, setDepth] = useState(2);
  const [learningRate, setLearningRate] = useState(0.2);
  const [noise, setNoise] = useState(0.25);
  const [datasetVersion, setDatasetVersion] = useState(0);
  const [selectedStep, setSelectedStep] = useState(6);

  const points = useMemo(
    () =>
      makeBinaryDataset(
        datasetKind,
        36,
        noise,
        512 + datasetVersion * 7919,
      ),
    [datasetKind, datasetVersion, noise],
  );
  const split = useMemo(() => splitData(points, 0.25, 117), [points]);
  const train = useMemo(() => toSamples(split.train), [split.train]);
  const test = useMemo(() => toSamples(split.test), [split.test]);
  const run = useMemo(
    () =>
      buildEnsembles(
        train,
        test,
        estimators,
        depth,
        learningRate,
        datasetVersion,
      ),
    [train, test, estimators, depth, learningRate, datasetVersion],
  );
  const step = Math.min(selectedStep, estimators);
  const selectedMetrics = run.curve[step];
  const visualizations = useMemo(() => {
    const reference = test[0];
    const plotBounds = getPlotBounds([...train, ...test]);
    const boundaries = METHOD_ORDER.map((method) =>
      Array.from({ length: GRID_ROWS }, (_, row) =>
        Array.from({ length: GRID_COLUMNS }, (_, column) => {
          const x =
            plotBounds.xMin +
            ((column + 0.5) / GRID_COLUMNS) *
              (plotBounds.xMax - plotBounds.xMin);
          const y =
            plotBounds.yMax -
            ((row + 0.5) / GRID_ROWS) * (plotBounds.yMax - plotBounds.yMin);
          return predictClass(run, method, [x, y], step, learningRate);
        }),
      ),
    );
    const gradientResiduals = reference
      ? Array.from({ length: step + 1 }, (_, currentStep) => {
          const probability = predictGradientProbability(
            run.gradient,
            reference.features,
            currentStep,
            learningRate,
            run.initialLogit,
          );
          return reference.label - probability;
        })
      : [];
    return { boundaries, reference, gradientResiduals, plotBounds };
  }, [run, step, learningRate, test]);

  const accuracies = METHOD_ORDER.map((method) => selectedMetrics[method].test);
  const bestAccuracy = Math.max(...accuracies);
  const bestMethods = METHOD_ORDER.filter(
    (method) => selectedMetrics[method].test >= bestAccuracy - 1e-12,
  );
  const selectedForest = run.forest[step - 1];
  const forestReference = visualizations.reference;
  const forestTreeVotes = forestReference
    ? run.forest.slice(0, step).map((learner) => {
        const probability = predictTreeProbability(
          learner.tree,
          forestReference.features,
        );
        return {
          probability,
          prediction: (probability >= 0.5 ? 1 : 0) as 0 | 1,
        };
      })
    : [];
  const forestProbability = forestReference
    ? predictForestProbability(
        run.forest,
        forestReference.features,
        step,
        run.priorClass,
      )
    : 0;
  const selectedAda = run.ada[step - 1];
  const activeAdaLearners = Math.min(step, run.ada.length);
  const currentAdaWeights =
    activeAdaLearners > 0
      ? run.ada[activeAdaLearners - 1].weightsAfter
      : Array.from({ length: train.length }, () => 1 / train.length);
  const topWeightedSamples = train
    .map((sample, index) => ({
      sample,
      weight: currentAdaWeights[index],
    }))
    .sort((first, second) => second.weight - first.weight)
    .slice(0, 5);
  const selectedGradient = run.gradient[step - 1];
  const referenceResidualBefore =
    forestReference && step > 0
      ? forestReference.label -
        predictGradientProbability(
          run.gradient,
          forestReference.features,
          step - 1,
          learningRate,
          run.initialLogit,
        )
      : 0;
  const referenceCorrection =
    forestReference && selectedGradient
      ? learningRate *
        predictRegressionTree(
          selectedGradient.tree,
          forestReference.features,
        )
      : 0;

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-11</p>
        <h2 className={common.title}>Ensemble Learning</h2>
        <p className={common.subtitle}>
          Compare how three ensembles combine decision trees. All use the same
          data and held-out examples.
        </p>
      </header>

      <section className={`${common.panel} ${styles.controlsPanel}`} aria-label="Ensemble controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml11-dataset">
            Classification dataset
            <select
              id="ml11-dataset"
              value={datasetKind}
              onChange={(event) =>
                setDatasetKind(event.target.value as BinaryDatasetKind)
              }
            >
              <option value="moons">Two moons</option>
              <option value="separable">Separated blobs</option>
              <option value="overlap">Overlapping blobs</option>
              <option value="circles">Concentric circles</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml11-estimators">
            Number of learners: {estimators}
            <input
              id="ml11-estimators"
              type="range"
              min="1"
              max="30"
              value={estimators}
              onChange={(event) => {
                const next = Number(event.target.value);
                setEstimators(next);
                setSelectedStep((current) => Math.min(current, next));
              }}
            />
          </label>
          <label className={common.control} htmlFor="ml11-depth">
            Maximum tree depth: {depth}
            <input
              id="ml11-depth"
              type="range"
              min="1"
              max="4"
              value={depth}
              onChange={(event) => setDepth(Number(event.target.value))}
            />
          </label>
          <label className={common.control} htmlFor="ml11-rate">
            Boosting learning rate: {learningRate.toFixed(2)}
            <input
              id="ml11-rate"
              type="range"
              min="0.05"
              max="0.5"
              step="0.05"
              value={learningRate}
              onChange={(event) =>
                setLearningRate(Number(event.target.value))
              }
            />
          </label>
          <label className={common.control} htmlFor="ml11-noise">
            Dataset noise: {noise.toFixed(2)}
            <input
              id="ml11-noise"
              type="range"
              min="0"
              max="0.6"
              step="0.05"
              value={noise}
              onChange={(event) => setNoise(Number(event.target.value))}
            />
          </label>
          <label className={`${common.control} ${styles.stepControl}`} htmlFor="ml11-step">
            Inspect learner step: {step} of {estimators}
            <input
              id="ml11-step"
              type="range"
              min="0"
              max={estimators}
              value={step}
              onChange={(event) => setSelectedStep(Number(event.target.value))}
            />
            <small>Step 0 shows each method before adding any learners.</small>
          </label>
        </div>
        <div className={styles.datasetActions}>
          <span>
            {train.length} training points · {test.length} held-out points ·
            identical stratified split for all methods
          </span>
          <button
            type="button"
            className={common.button}
            onClick={() => setDatasetVersion((version) => version + 1)}
          >
            Regenerate dataset
          </button>
        </div>
      </section>

      <section className={`${common.panel} ${styles.simpleResults}`} aria-label="Training and test accuracy comparison">
        <h3>Accuracy at learner step {step}</h3>
        <table aria-label="Training and test accuracy by method">
          <thead>
            <tr><th>Method</th><th>Train</th><th>Held-out test</th></tr>
          </thead>
          <tbody>
            {METHOD_ORDER.map((method) => (
              <tr key={method}>
                <th scope="row">{METHOD_NAMES[method]}</th>
                <td>{formatPercent(selectedMetrics[method].train)}</td>
                <td>{formatPercent(selectedMetrics[method].test)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Held-out examples are not used to fit the models.</p>
      </section>

      <div className={`${common.legend} ${styles.sharedLegend}`} aria-label="Decision boundary legend">
        <span className={common.legendItem}><i className={`${common.swatch} ${styles.classZero}`} />Class 0</span>
        <span className={common.legendItem}><i className={`${common.swatch} ${styles.classOne}`} />Class 1</span>
        <span className={styles.boundaryKey}><i /> Predicted region</span>
        <span className={styles.weightLegend}><i /> Larger dots = higher AdaBoost weight</span>
      </div>

      <section className={styles.ensembleGrid} aria-label="Method comparisons">
        <article className={`${common.panel} ${styles.methodPanel} ${styles.forestPanel}`}>
          <header className={styles.methodHeader}>
            <h3>Random Forest</h3>
            <p>
              Trees train on different bootstrap samples; their votes combine
              into one prediction.
            </p>
          </header>
          <div className={styles.accuracyRow}>
            <div><span>Training accuracy</span><strong>{formatPercent(selectedMetrics.forest.train)}</strong></div>
            <div><span>Held-out test accuracy</span><strong>{formatPercent(selectedMetrics.forest.test)}</strong></div>
          </div>
          <DecisionBoundary
            values={visualizations.boundaries[0]}
            samples={train}
            method="forest"
            bounds={visualizations.plotBounds}
          />
          <div className={`${common.legend} ${styles.methodLegend}`}>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classZero}`} />Class 0</span>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classOne}`} />Class 1</span>
            <span className={styles.boundaryKey}><i /> Predicted region</span>
          </div>
          <section className={styles.processSection} aria-label="Random Forest learner details">
            <h4>Bootstrap → individual votes → average</h4>
            {step === 0 || !selectedForest ? (
              <p className={styles.processNote}>No trees yet. The step-0 baseline predicts the training-set majority class.</p>
            ) : (
              <>
                <p className={styles.processNote}>
                  Tree {step}: {train.length} bootstrap draws,{" "}
                  {selectedForest.uniqueBootstrapSamples} distinct examples,
                  {` ${selectedForest.outOfBagSamples} left out.`} Its root:
                </p>
                <div className={styles.treeViewport}>
                  <TreeNodeView node={selectedForest.tree} />
                </div>
                {forestReference && (
                  <div className={styles.voteSummary}>
                    <strong>
                      Held-out point #{forestReference.id + 1}: tree votes
                    </strong>
                    <div className={styles.voteList}>
                      {forestTreeVotes.map((vote, index) => (
                        <span
                          key={index}
                          className={vote.prediction === 1 ? styles.voteOne : styles.voteZero}
                          title={`Tree ${index + 1} predicts class ${vote.prediction} with probability ${vote.probability.toFixed(2)}`}
                        >
                          T{index + 1}: {vote.probability.toFixed(2)} → {vote.prediction}
                        </span>
                      ))}
                    </div>
                    <p>
                      Mean class-1 probability {forestProbability.toFixed(2)} →
                      class {forestProbability >= 0.5 ? 1 : 0}.
                    </p>
                  </div>
                )}
              </>
            )}
          </section>
          <p className={styles.methodFootnote}>
            Bootstrap sampling adds diversity; m<sub>try</sub>=1 makes feature
            randomness meaningful with this two-feature dataset.
          </p>
        </article>

        <article className={`${common.panel} ${styles.methodPanel} ${styles.adaPanel}`}>
          <header className={styles.methodHeader}>
            <h3>AdaBoost</h3>
            <p>
              Each new learner focuses more on examples that earlier learners
              got wrong.
            </p>
          </header>
          <div className={styles.accuracyRow}>
            <div><span>Training accuracy</span><strong>{formatPercent(selectedMetrics.ada.train)}</strong></div>
            <div><span>Held-out test accuracy</span><strong>{formatPercent(selectedMetrics.ada.test)}</strong></div>
          </div>
          <DecisionBoundary
            values={visualizations.boundaries[1]}
            samples={train}
            method="ada"
            bounds={visualizations.plotBounds}
            weights={currentAdaWeights}
          />
          <div className={`${common.legend} ${styles.methodLegend}`}>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classZero}`} />Class 0</span>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classOne}`} />Class 1</span>
            <span className={styles.weightLegend}><i /> Larger dot = larger sample weight</span>
          </div>
          <section className={styles.processSection} aria-label="AdaBoost learner and sample weights">
            <h4>Weighted error → learner weight → reweight</h4>
            {step === 0 ? (
              <p className={styles.processNote}>All {train.length} training examples start with equal weight ({formatPercent(1 / train.length)} each).</p>
            ) : selectedAda ? (
              <>
                <p className={styles.processNote}>
                  Stump {step} splits on {formatFeature(selectedAda.feature)} ≤{" "}
                  {selectedAda.threshold.toFixed(2)}. Weighted error{" "}
                  {formatPercent(selectedAda.weightedError)}; vote weight α ={" "}
                  {selectedAda.weight.toFixed(2)}.
                </p>
                <p className={styles.processNote}>
                  After the stump, misclassified examples gain relative weight;
                  correctly classified examples lose it. Highest weights now:
                </p>
              </>
            ) : (
              <p className={styles.processNote}>
                {run.adaStopReason ?? "No AdaBoost weak learner is available at this step."}
              </p>
            )}
            {step > 0 && selectedAda && (
              <ol className={styles.weightList}>
                {topWeightedSamples.map(({ sample, weight }) => (
                  <li key={sample.id}>
                    <span>Point #{sample.id + 1} · class {sample.label}</span>
                    <span className={styles.weightTrack} aria-label={`${(weight * 100).toFixed(2)} percent weight`}>
                      <i style={{ width: `${Math.min(100, (weight / Math.max(...currentAdaWeights)) * 100)}%` }} />
                    </span>
                    <strong>{(weight * 100).toFixed(2)}%</strong>
                  </li>
                ))}
              </ol>
            )}
            <p className={styles.methodFootnote}>
              If the best stump has weighted error ≥ 50%, AdaBoost stops rather
              than amplify a chance-level learner.
            </p>
          </section>
          <p className={styles.methodFootnote}>
            Final class comes from the sign of Σ αₜ × stumpₜ(x); larger α means
            a more trusted weak learner.
          </p>
        </article>

        <article className={`${common.panel} ${styles.methodPanel} ${styles.gradientPanel}`}>
          <header className={styles.methodHeader}>
            <h3>Gradient Boosting</h3>
            <p>
              Each new tree corrects remaining errors; the learning rate
              controls the size of each update.
            </p>
          </header>
          <div className={styles.accuracyRow}>
            <div><span>Training accuracy</span><strong>{formatPercent(selectedMetrics.gradient.train)}</strong></div>
            <div><span>Held-out test accuracy</span><strong>{formatPercent(selectedMetrics.gradient.test)}</strong></div>
          </div>
          <DecisionBoundary
            values={visualizations.boundaries[2]}
            samples={train}
            method="gradient"
            bounds={visualizations.plotBounds}
          />
          <div className={`${common.legend} ${styles.methodLegend}`}>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classZero}`} />Class 0</span>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classOne}`} />Class 1</span>
            <span className={styles.boundaryKey}><i /> Predicted region</span>
          </div>
          <section className={styles.processSection} aria-label="Gradient Boosting residual corrections">
            <h4>Initial logit + learning-rate × tree corrections</h4>
            <p className={styles.processNote}>
              Binary logistic loss: −[y log(p) + (1−y) log(1−p)]. Start at
              log-odds {run.initialLogit.toFixed(2)} (p={sigmoid(run.initialLogit).toFixed(2)}).
            </p>
            {step === 0 ? (
              <p className={styles.processNote}>No residual tree has been added; the model uses only its initial class probability.</p>
            ) : (
              <p className={styles.processNote}>
                Tree {step} fits training targets y−p (mean absolute negative
                gradient {selectedGradient?.meanAbsoluteNegativeGradient.toFixed(3)}).
                For held-out point #{forestReference?.id !== undefined ? forestReference.id + 1 : "—"}, its residual before this step was{" "}
                {referenceResidualBefore.toFixed(3)}; this tree adds{" "}
                {referenceCorrection.toFixed(3)} to its logit.
              </p>
            )}
            <p className={styles.chartCaption}>
              Held-out example’s negative gradient (y−p) after each step; the
              trees themselves are fitted only on training residuals.
            </p>
            <ResidualChart
              values={visualizations.gradientResiduals}
              selectedStep={step}
            />
          </section>
          <p className={styles.methodFootnote}>
            Smaller learning rates make gentler corrections and often need more
            trees. A deep or oversized ensemble can still overfit.
          </p>
        </article>
      </section>

      <section className={`${common.panel} ${styles.comparisonPanel}`} aria-label="Held-out test error comparison">
        <div className={common.panelHeading}>
          <div>
            <h3>Test error as learners are added</h3>
            <p>Lower is better. The marker shows the selected step.</p>
          </div>
        </div>
        <ErrorChart values={run.curve} selectedStep={step} />
        <div className={common.legend}>
          {METHOD_ORDER.map((method) => (
            <span key={method} className={common.legendItem}>
              <i className={styles.lineKey} style={{ backgroundColor: METHOD_COLORS[method] }} />
              {METHOD_NAMES[method]}
            </span>
          ))}
        </div>
        <p className={styles.comparisonSummary}>
          At step {step}, {bestMethods.length === 1 ? `${bestMethods[0] === "forest" ? "Random Forest" : bestMethods[0] === "ada" ? "AdaBoost" : "Gradient Boosting"} has` : `${bestMethods.map((method) => METHOD_NAMES[method]).join(" and ")} tie for`} the highest held-out accuracy ({formatPercent(bestAccuracy)}). This is a result for this generated split, not a guarantee that one ensemble always wins.
        </p>
      </section>

      <aside className={common.callout}>
        <strong>Which method works best?</strong>
        <p>
          There is no guaranteed winner. More learners or deeper trees can
          overfit; a smaller boosting learning rate usually needs more learners.
          Compare training and held-out accuracy.
        </p>
      </aside>
    </div>
  );
}
