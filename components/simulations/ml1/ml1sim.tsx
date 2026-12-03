"use client";

import { useMemo, useState } from "react";
import styles from "./ml1sim.module.css";

type Criterion = "gini" | "entropy";
type Label = 0 | 1;

type Sample = {
  id: number;
  x: number;
  y: number;
  label: Label;
};

type TreeNode = {
  depth: number;
  sampleCount: number;
  classCounts: [number, number];
  predictedClass: Label;
  feature?: 0 | 1;
  threshold?: number;
  left?: TreeNode;
  right?: TreeNode;
};

type PositionedNode = {
  node: TreeNode;
  x: number;
  y: number;
  id: string;
};

type TreeEdge = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  id: string;
};

const DEPTHS = Array.from({ length: 8 }, (_, index) => index + 1);
const COLORS = ["#3d7191", "#a24d64"] as const;
const BACKGROUND_COLORS = ["#e8f0f5", "#f4e7eb"] as const;
const X_MIN = -2.5;
const X_MAX = 3.5;
const Y_MIN = -2;
const Y_MAX = 2.5;

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function createNormalRandom(random: () => number) {
  return () => {
    const first = Math.max(random(), Number.EPSILON);
    const second = random();
    return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
  };
}

function createDataset(noise: number): Sample[] {
  const random = createRandom(431);
  const normal = createNormalRandom(random);
  const samplesPerClass = 80;
  const samples: Sample[] = [];

  for (let index = 0; index < samplesPerClass; index += 1) {
    const angle = (Math.PI * index) / (samplesPerClass - 1);

    samples.push({
      id: index,
      x: Math.cos(angle) + noise * normal(),
      y: Math.sin(angle) + noise * normal(),
      label: 0,
    });
  }

  for (let index = 0; index < samplesPerClass; index += 1) {
    const angle = (Math.PI * index) / (samplesPerClass - 1);

    samples.push({
      id: samplesPerClass + index,
      x: 1 - Math.cos(angle) + noise * normal(),
      y: 0.5 - Math.sin(angle) + noise * normal(),
      label: 1,
    });
  }

  return samples;
}

function splitDataset(samples: Sample[]) {
  const random = createRandom(90210);
  const train: Sample[] = [];
  const test: Sample[] = [];

  for (const label of [0, 1] as const) {
    const classSamples = samples.filter((sample) => sample.label === label);

    for (let index = classSamples.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [classSamples[index], classSamples[swapIndex]] = [
        classSamples[swapIndex],
        classSamples[index],
      ];
    }

    const testCount = Math.floor(classSamples.length * 0.25);
    test.push(...classSamples.slice(0, testCount));
    train.push(...classSamples.slice(testCount));
  }

  return { train, test };
}

function impurity(counts: [number, number], criterion: Criterion) {
  const total = counts[0] + counts[1];
  if (total === 0) return 0;

  const probabilities = counts.map((count) => count / total);

  if (criterion === "entropy") {
    return probabilities.reduce(
      (sum, probability) =>
        probability === 0 ? sum : sum - probability * Math.log2(probability),
      0,
    );
  }

  return 1 - probabilities.reduce((sum, probability) => sum + probability ** 2, 0);
}

function countLabels(samples: Sample[]): [number, number] {
  const counts: [number, number] = [0, 0];
  for (const sample of samples) counts[sample.label] += 1;
  return counts;
}

function trainTree(
  samples: Sample[],
  maxDepth: number,
  minSamplesLeaf: number,
  criterion: Criterion,
): TreeNode {
  function grow(currentSamples: Sample[], depth: number): TreeNode {
    const classCounts = countLabels(currentSamples);
    const predictedClass: Label = classCounts[1] > classCounts[0] ? 1 : 0;
    const node: TreeNode = {
      depth,
      sampleCount: currentSamples.length,
      classCounts,
      predictedClass,
    };

    if (
      depth >= maxDepth ||
      classCounts[0] === 0 ||
      classCounts[1] === 0 ||
      currentSamples.length < minSamplesLeaf * 2
    ) {
      return node;
    }

    const parentImpurity = impurity(classCounts, criterion);
    let bestGain = 0;
    let bestFeature: 0 | 1 | undefined;
    let bestThreshold: number | undefined;

    for (const feature of [0, 1] as const) {
      const sorted = [...currentSamples].sort((first, second) => {
        const difference =
          (feature === 0 ? first.x : first.y) -
          (feature === 0 ? second.x : second.y);
        return difference || first.id - second.id;
      });
      let leftCounts: [number, number] = [0, 0];

      for (let index = 0; index < sorted.length - 1; index += 1) {
        leftCounts[sorted[index].label] += 1;
        const leftSize = index + 1;
        const rightSize = sorted.length - leftSize;

        if (
          leftSize < minSamplesLeaf ||
          rightSize < minSamplesLeaf
        ) {
          continue;
        }

        const currentValue =
          feature === 0 ? sorted[index].x : sorted[index].y;
        const nextValue =
          feature === 0 ? sorted[index + 1].x : sorted[index + 1].y;
        if (currentValue === nextValue) continue;

        const rightCounts: [number, number] = [
          classCounts[0] - leftCounts[0],
          classCounts[1] - leftCounts[1],
        ];
        const weightedImpurity =
          (leftSize / sorted.length) * impurity(leftCounts, criterion) +
          (rightSize / sorted.length) * impurity(rightCounts, criterion);
        const gain = parentImpurity - weightedImpurity;

        if (gain > bestGain + 1e-12) {
          bestGain = gain;
          bestFeature = feature;
          bestThreshold = currentValue + (nextValue - currentValue) / 2;
        }
      }
    }

    if (bestFeature === undefined || bestThreshold === undefined) return node;

    const splitFeature = bestFeature;
    const splitThreshold = bestThreshold;
    const leftSamples = currentSamples.filter((sample) =>
      (splitFeature === 0 ? sample.x : sample.y) <= splitThreshold,
    );
    const rightSamples = currentSamples.filter((sample) =>
      (splitFeature === 0 ? sample.x : sample.y) > splitThreshold,
    );

    if (
      leftSamples.length < minSamplesLeaf ||
      rightSamples.length < minSamplesLeaf
    ) {
      return node;
    }

    return {
      ...node,
      feature: bestFeature,
      threshold: bestThreshold,
      left: grow(leftSamples, depth + 1),
      right: grow(rightSamples, depth + 1),
    };
  }

  return grow(samples, 0);
}

function predict(node: TreeNode, sample: Pick<Sample, "x" | "y">): Label {
  let current = node;

  while (
    current.left &&
    current.right &&
    current.feature !== undefined &&
    current.threshold !== undefined
  ) {
    const value = current.feature === 0 ? sample.x : sample.y;
    current = value <= current.threshold ? current.left : current.right;
  }

  return current.predictedClass;
}

function accuracy(tree: TreeNode, samples: Sample[]) {
  if (samples.length === 0) return 0;
  const correct = samples.reduce(
    (total, sample) => total + Number(predict(tree, sample) === sample.label),
    0,
  );
  return correct / samples.length;
}

function countLeaves(node: TreeNode): number {
  if (!node.left || !node.right) return 1;
  return countLeaves(node.left) + countLeaves(node.right);
}

function createTreeLayout(tree: TreeNode) {
  const leafCount = countLeaves(tree);
  const width = Math.max(760, leafCount * 130);
  const maxDepth = getTreeDepth(tree);
  const height = (maxDepth + 1) * 84 + 24;
  const nodes: PositionedNode[] = [];
  const edges: TreeEdge[] = [];
  let leafIndex = 0;

  function visit(node: TreeNode, id: string): number {
    const y = 42 + node.depth * 84;

    if (!node.left || !node.right) {
      const x =
        leafCount === 1 ? width / 2 : 65 + leafIndex * 130;
      leafIndex += 1;
      nodes.push({ node, x, y, id });
      return x;
    }

    const leftX = visit(node.left, `${id}-l`);
    const rightX = visit(node.right, `${id}-r`);
    const x = (leftX + rightX) / 2;
    nodes.push({ node, x, y, id });
    edges.push(
      { x1: x, y1: y + 26, x2: leftX, y2: y + 84 - 26, id: `${id}-left` },
      { x1: x, y1: y + 26, x2: rightX, y2: y + 84 - 26, id: `${id}-right` },
    );
    return x;
  }

  visit(tree, "root");
  return { width, height, nodes, edges };
}

function getTreeDepth(node: TreeNode): number {
  if (!node.left || !node.right) return node.depth;
  return Math.max(getTreeDepth(node.left), getTreeDepth(node.right));
}

function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

function DecisionBoundary({
  tree,
  samples,
  testIds,
}: {
  tree: TreeNode;
  samples: Sample[];
  testIds: Set<number>;
}) {
  const width = 560;
  const height = 390;
  const plot = { left: 44, right: 16, top: 16, bottom: 34 };
  const plotWidth = width - plot.left - plot.right;
  const plotHeight = height - plot.top - plot.bottom;
  const columns = 48;
  const rows = 38;
  const toX = (value: number) =>
    plot.left + ((value - X_MIN) / (X_MAX - X_MIN)) * plotWidth;
  const toY = (value: number) =>
    plot.top + ((Y_MAX - value) / (Y_MAX - Y_MIN)) * plotHeight;
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = plot.left + (column / columns) * plotWidth;
    const y = plot.top + (row / rows) * plotHeight;
    const predictedClass = predict(tree, {
      x: X_MIN + ((column + 0.5) / columns) * (X_MAX - X_MIN),
      y: Y_MAX - ((row + 0.5) / rows) * (Y_MAX - Y_MIN),
    });

    return {
      x,
      y,
      width: plotWidth / columns + 0.5,
      height: plotHeight / rows + 0.5,
      predictedClass,
      key: index,
    };
  });

  return (
    <svg
      className={styles.plot}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Two-dimensional decision boundary for the trained decision tree"
    >
      <defs>
        <clipPath id="ml1-boundary-clip">
          <rect
            x={plot.left}
            y={plot.top}
            width={plotWidth}
            height={plotHeight}
          />
        </clipPath>
      </defs>
      {[0, 1, 2].map((tick) => {
        const value = -2 + tick * 2;
        return (
          <g key={`x-${value}`}>
            <line
              x1={toX(value)}
              y1={plot.top}
              x2={toX(value)}
              y2={height - plot.bottom}
              className={styles.gridLine}
            />
            <text
              x={toX(value)}
              y={height - 10}
              textAnchor="middle"
              className={styles.axisLabel}
            >
              {value}
            </text>
          </g>
        );
      })}
      {[-2, 0, 2].map((value) => (
        <g key={`y-${value}`}>
          <line
            x1={plot.left}
            y1={toY(value)}
            x2={width - plot.right}
            y2={toY(value)}
            className={styles.gridLine}
          />
          <text
            x={plot.left - 9}
            y={toY(value) + 3}
            textAnchor="end"
            className={styles.axisLabel}
          >
            {value}
          </text>
        </g>
      ))}
      <g clipPath="url(#ml1-boundary-clip)">
        {cells.map((cell) => (
          <rect
            key={cell.key}
            x={cell.x}
            y={cell.y}
            width={cell.width}
            height={cell.height}
            fill={BACKGROUND_COLORS[cell.predictedClass]}
          />
        ))}
        {samples.map((sample) => {
          const isTestSample = testIds.has(sample.id);
          return (
            <circle
              key={sample.id}
              cx={toX(sample.x)}
              cy={toY(sample.y)}
              r={isTestSample ? 4 : 3.4}
              fill={isTestSample ? "#fff" : COLORS[sample.label]}
              fillOpacity={isTestSample ? 0.9 : 0.85}
              stroke={COLORS[sample.label]}
              strokeWidth={isTestSample ? 1.7 : 0.7}
            />
          );
        })}
      </g>
      <text
        x={width - plot.right}
        y={height - 10}
        textAnchor="end"
        className={styles.axisTitle}
      >
        Feature x1
      </text>
      <text
        x={14}
        y={plot.top}
        textAnchor="start"
        className={styles.axisTitle}
      >
        x2
      </text>
    </svg>
  );
}

function AccuracyChart({
  results,
  selectedDepth,
}: {
  results: { depth: number; train: number; test: number }[];
  selectedDepth: number;
}) {
  const width = 560;
  const height = 270;
  const plot = { left: 48, right: 18, top: 18, bottom: 42 };
  const plotWidth = width - plot.left - plot.right;
  const plotHeight = height - plot.top - plot.bottom;
  const toX = (depth: number) =>
    plot.left + ((depth - 1) / (DEPTHS.length - 1)) * plotWidth;
  const toY = (value: number) => plot.top + (1 - value) * plotHeight;
  const trainPath = results
    .map(
      (result, index) =>
        `${index === 0 ? "M" : "L"} ${toX(result.depth)} ${toY(result.train)}`,
    )
    .join(" ");
  const testPath = results
    .map(
      (result, index) =>
        `${index === 0 ? "M" : "L"} ${toX(result.depth)} ${toY(result.test)}`,
    )
    .join(" ");

  return (
    <svg
      className={styles.plot}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Training and test accuracy across decision tree depths one through eight"
    >
      {[0, 0.5, 1].map((value) => (
        <g key={value}>
          <line
            x1={plot.left}
            y1={toY(value)}
            x2={width - plot.right}
            y2={toY(value)}
            className={styles.gridLine}
          />
          <text
            x={plot.left - 9}
            y={toY(value) + 3}
            textAnchor="end"
            className={styles.axisLabel}
          >
            {Math.round(value * 100)}%
          </text>
        </g>
      ))}
      {DEPTHS.map((depth) => (
        <g key={depth}>
          <line
            x1={toX(depth)}
            y1={plot.top}
            x2={toX(depth)}
            y2={height - plot.bottom}
            className={styles.gridLine}
          />
          <text
            x={toX(depth)}
            y={height - 18}
            textAnchor="middle"
            className={styles.axisLabel}
          >
            {depth}
          </text>
        </g>
      ))}
      <line
        x1={toX(selectedDepth)}
        y1={plot.top}
        x2={toX(selectedDepth)}
        y2={height - plot.bottom}
        className={styles.selectedDepth}
      />
      <path d={trainPath} className={styles.trainLine} />
      <path d={testPath} className={styles.testLine} />
      {results.map((result) => (
        <g key={result.depth}>
          <circle
            cx={toX(result.depth)}
            cy={toY(result.train)}
            r="4"
            className={styles.trainPoint}
          />
          <circle
            cx={toX(result.depth)}
            cy={toY(result.test)}
            r="4"
            className={styles.testPoint}
          />
        </g>
      ))}
      <text
        x={width - plot.right}
        y={height - 4}
        textAnchor="end"
        className={styles.axisTitle}
      >
        Maximum tree depth
      </text>
    </svg>
  );
}

export default function Ml1Sim() {
  const [maxDepth, setMaxDepth] = useState(4);
  const [minSamplesLeaf, setMinSamplesLeaf] = useState(3);
  const [criterion, setCriterion] = useState<Criterion>("gini");
  const [noise, setNoise] = useState(0.2);

  const samples = useMemo(() => createDataset(noise), [noise]);
  const { train, test } = useMemo(() => splitDataset(samples), [samples]);
  const tree = useMemo(
    () => trainTree(train, maxDepth, minSamplesLeaf, criterion),
    [train, maxDepth, minSamplesLeaf, criterion],
  );
  const trainAccuracy = useMemo(() => accuracy(tree, train), [tree, train]);
  const testAccuracy = useMemo(() => accuracy(tree, test), [tree, test]);
  const depthResults = useMemo(
    () =>
      DEPTHS.map((depth) => {
        const depthTree = trainTree(train, depth, minSamplesLeaf, criterion);
        return {
          depth,
          train: accuracy(depthTree, train),
          test: accuracy(depthTree, test),
        };
      }),
    [train, test, minSamplesLeaf, criterion],
  );
  const treeLayout = useMemo(() => createTreeLayout(tree), [tree]);
  const testIds = useMemo(() => new Set(test.map((sample) => sample.id)), [test]);
  const nodeCount = treeLayout.nodes.length;

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>MACHINE LEARNING · ML-1</p>
          <h2>Decision Tree Visualization and Overfitting</h2>
          <p className={styles.subtitle}>
            Train a decision tree on a reproducible two-moons dataset and see
            how model complexity affects predictions on unseen data.
          </p>
        </div>
        <span className={styles.badge}>Beginner · Runs in browser</span>
      </header>

      <section className={styles.panel} aria-labelledby="ml1-controls-title">
        <div className={styles.panelHeading}>
          <div>
            <h3 id="ml1-controls-title">Model controls</h3>
            <p>Every adjustment retrains the model and refreshes the plots.</p>
          </div>
          <span className={styles.datasetNote}>160 generated samples · 75/25 split</span>
        </div>

        <div className={styles.controls}>
          <label className={styles.control} htmlFor="ml1-depth">
            <span>
              Maximum tree depth <strong>{maxDepth}</strong>
            </span>
            <input
              id="ml1-depth"
              type="range"
              min="1"
              max="5"
              step="1"
              value={maxDepth}
              onChange={(event) => setMaxDepth(Number(event.target.value))}
            />
            <small>Shallow trees are simpler; deeper trees can fit finer patterns.</small>
          </label>

          <label className={styles.control} htmlFor="ml1-leaf">
            <span>
              Minimum samples per leaf <strong>{minSamplesLeaf}</strong>
            </span>
            <input
              id="ml1-leaf"
              type="range"
              min="1"
              max="12"
              step="1"
              value={minSamplesLeaf}
              onChange={(event) =>
                setMinSamplesLeaf(Number(event.target.value))
              }
            />
            <small>Each terminal region must contain at least this many training samples.</small>
          </label>

          <label className={styles.control} htmlFor="ml1-criterion">
            <span>Splitting criterion</span>
            <select
              id="ml1-criterion"
              value={criterion}
              onChange={(event) =>
                setCriterion(event.target.value as Criterion)
              }
            >
              <option value="gini">Gini impurity</option>
              <option value="entropy">Entropy</option>
            </select>
            <small>
              Both criteria choose the feature and threshold that most reduce
              class impurity.
            </small>
          </label>

          <label className={styles.control} htmlFor="ml1-noise">
            <span>
              Dataset noise <strong>{noise.toFixed(2)}</strong>
            </span>
            <input
              id="ml1-noise"
              type="range"
              min="0"
              max="0.45"
              step="0.05"
              value={noise}
              onChange={(event) => setNoise(Number(event.target.value))}
            />
            <small>More noise makes the two classes overlap and adds harder examples.</small>
          </label>
        </div>
      </section>

      <section className={styles.metrics} aria-label="Model accuracy">
        <div className={styles.metricCard}>
          <span>Training accuracy</span>
          <strong>{formatPercent(trainAccuracy)}</strong>
          <small>{train.length} samples used to fit the tree</small>
        </div>
        <div className={styles.metricCard}>
          <span>Test accuracy</span>
          <strong>{formatPercent(testAccuracy)}</strong>
          <small>{test.length} held-out samples, not used for fitting</small>
        </div>
        <div className={styles.metricCard}>
          <span>Tree size</span>
          <strong>{nodeCount} nodes</strong>
          <small>Maximum depth {maxDepth} · {criterion === "gini" ? "Gini" : "Entropy"}</small>
        </div>
      </section>

      <div className={styles.visualGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Decision boundary</h3>
              <p>Background color shows each region predicted by the trained tree.</p>
            </div>
            <span className={styles.pill}>2 features</span>
          </div>
          <div className={styles.plotWrap}>
            <DecisionBoundary tree={tree} samples={samples} testIds={testIds} />
          </div>
          <div className={styles.legend}>
            <span><i className={styles.classZero} /> Class 0</span>
            <span><i className={styles.classOne} /> Class 1</span>
            <span><i className={styles.trainingPoint} /> Training sample</span>
            <span><i className={styles.testPointLegend} /> Test sample</span>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Trained decision tree</h3>
              <p>Each split tests one feature; leaves predict a class.</p>
            </div>
            <span className={styles.pill}>{nodeCount} nodes</span>
          </div>
          <div className={styles.treeWrap} role="img" aria-label="Visualization of the trained decision tree">
            <svg
              className={styles.treeSvg}
              viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`}
              style={{ width: `${treeLayout.width}px` }}
              aria-hidden="true"
            >
              {treeLayout.edges.map((edge) => (
                <line
                  key={edge.id}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  className={styles.treeEdge}
                />
              ))}
              {treeLayout.nodes.map(({ node, x, y, id }) => {
                const isLeaf = !node.left || !node.right;
                const fillClass = isLeaf
                  ? node.predictedClass === 0
                    ? styles.leafZero
                    : styles.leafOne
                  : styles.splitNode;

                return (
                  <g key={id}>
                    <rect
                      x={x - 52}
                      y={y - 26}
                      width="104"
                      height="52"
                      rx="9"
                      className={fillClass}
                    />
                    {isLeaf ? (
                      <>
                        <text x={x} y={y - 2} textAnchor="middle" className={styles.nodeLabel}>
                          Class {node.predictedClass}
                        </text>
                        <text x={x} y={y + 14} textAnchor="middle" className={styles.nodeSubLabel}>
                          n = {node.sampleCount}
                        </text>
                      </>
                    ) : (
                      <>
                        <text x={x} y={y - 2} textAnchor="middle" className={styles.nodeLabel}>
                          x{node.feature === 0 ? "1" : "2"} ≤ {node.threshold?.toFixed(2)}
                        </text>
                        <text x={x} y={y + 14} textAnchor="middle" className={styles.nodeSubLabel}>
                          n = {node.sampleCount}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className={styles.treeLegend}>
            <span><i className={styles.splitLegend} /> Split rule</span>
            <span><i className={styles.classZero} /> Class 0 leaf</span>
            <span><i className={styles.classOne} /> Class 1 leaf</span>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.chartPanel}`}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Accuracy versus tree depth</h3>
              <p>Each depth is trained on the same training samples and checked on the same held-out test set.</p>
            </div>
            <span className={styles.pill}>Selected depth: {maxDepth}</span>
          </div>
          <div className={styles.plotWrap}>
            <AccuracyChart results={depthResults} selectedDepth={maxDepth} />
          </div>
          <div className={styles.legend}>
            <span><i className={styles.trainLegend} /> Training accuracy</span>
            <span><i className={styles.testLegend} /> Test accuracy</span>
          </div>
          <p className={styles.chartNote}>
            A widening gap is a clue that the tree is fitting training details
            that do not generalize. More depth does not guarantee better test
            accuracy.
          </p>
        </section>
      </div>

      <aside className={styles.learningNote}>
        <strong>What to observe</strong>
        <p>
          Increase the depth and compare both accuracy lines. A complex tree
          can keep improving its fit to the training set while test accuracy
          levels off or falls: that is overfitting. Increasing the minimum
          leaf size or reducing dataset noise can change the shape of the
          boundary and the size of the train–test gap.
        </p>
      </aside>
    </section>
  );
}
