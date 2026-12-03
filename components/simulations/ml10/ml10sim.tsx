"use client";

import { useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml10sim.module.css";
import {
  createRandom,
  formatPercent,
  makeBinaryDataset,
  splitData,
  type MlPoint,
} from "../ml-common";
import {
  fitClassificationTree,
  predictTreeProbability,
  type ClassificationTreeNode,
  type FeatureSample,
} from "../ml-tree";

const FEATURE_NAMES = ["x1", "x2", "x1 × x2", "radius"];
const X_MIN = -2.5;
const X_MAX = 2.8;
const Y_MIN = -2;
const Y_MAX = 2.2;

function featureValues(point: Pick<MlPoint, "x" | "y">) {
  return [point.x, point.y, point.x * point.y, Math.hypot(point.x, point.y)];
}

function toFeatureSamples(points: MlPoint[]): FeatureSample[] {
  return points.map((point) => ({
    id: point.id,
    features: featureValues(point),
    label: point.label as 0 | 1,
  }));
}

function predictForest(
  trees: ClassificationTreeNode[],
  features: number[],
): number {
  if (trees.length === 0) return 0.5;
  return (
    trees.reduce(
      (sum, tree) => sum + predictTreeProbability(tree, features),
      0,
    ) / trees.length
  );
}

function leafCount(node: ClassificationTreeNode): number {
  if (!node.left || !node.right) return 1;
  return leafCount(node.left) + leafCount(node.right);
}

function makeTreeLayout(tree: ClassificationTreeNode) {
  const leaves = leafCount(tree);
  const width = Math.max(560, leaves * 105);
  const maxDepth = getDepth(tree);
  const height = (maxDepth + 1) * 72 + 20;
  let leafIndex = 0;
  const nodes: { node: ClassificationTreeNode; x: number; y: number; key: string }[] = [];
  const edges: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];

  function visit(node: ClassificationTreeNode, key: string): number {
    const y = 36 + node.depth * 72;
    if (!node.left || !node.right) {
      const x = leaves === 1 ? width / 2 : 52 + leafIndex * 105;
      leafIndex += 1;
      nodes.push({ node, x, y, key });
      return x;
    }
    const left = visit(node.left, `${key}-l`);
    const right = visit(node.right, `${key}-r`);
    const x = (left + right) / 2;
    nodes.push({ node, x, y, key });
    edges.push(
      { x1: x, y1: y + 22, x2: left, y2: y + 50, key: `${key}-l` },
      { x1: x, y1: y + 22, x2: right, y2: y + 50, key: `${key}-r` },
    );
    return x;
  }
  visit(tree, "root");
  return { width, height, nodes, edges };
}

function getDepth(node: ClassificationTreeNode): number {
  if (!node.left || !node.right) return node.depth;
  return Math.max(getDepth(node.left), getDepth(node.right));
}

function ErrorChart({
  values,
}: {
  values: { trees: number; test: number; oob: number | null }[];
}) {
  const width = 560;
  const height = 220;
  const left = 42;
  const top = 14;
  const plotWidth = width - left - 18;
  const plotHeight = height - top - 40;
  const maxTrees = Math.max(1, values.length);
  const x = (count: number) => left + ((count - 1) / Math.max(1, maxTrees - 1)) * plotWidth;
  const y = (error: number) => top + (1 - error) * plotHeight;
  const createPath = (key: "test" | "oob") =>
    values
      .filter((item) => key !== "oob" || item.oob !== null)
      .map((item, index, available) => {
        const error = key === "test" ? item.test : item.oob!;
        return `${index === 0 ? "M" : "L"} ${x(item.trees)} ${y(error)}`;
      })
      .join(" ");
  return (
    <svg className={common.plot} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Test and out-of-bag error versus number of trees">
      {[0, 0.5, 1].map((value) => <g key={value}><line x1={left} x2={width - 18} y1={y(value)} y2={y(value)} className={common.svgGrid} /><text x={left - 7} y={y(value) + 3} textAnchor="end" className={common.axisText}>{Math.round(value * 100)}%</text></g>)}
      <path d={createPath("test")} className={styles.testErrorLine} />
      {values.some((item) => item.oob !== null) && <path d={createPath("oob")} className={styles.oobErrorLine} />}
      <text x={width - 18} y={height - 5} textAnchor="end" className={common.axisText}>Trees (1–{maxTrees})</text>
    </svg>
  );
}

export default function Ml10Sim() {
  const [treeCount, setTreeCount] = useState(18);
  const [depth, setDepth] = useState(3);
  const [featuresPerSplit, setFeaturesPerSplit] = useState(2);
  const [bootstrap, setBootstrap] = useState(true);
  const [noise, setNoise] = useState(0.25);
  const points = useMemo(
    () => makeBinaryDataset("moons", 55, noise, 411),
    [noise],
  );
  const split = useMemo(() => splitData(points, 0.25, 602), [points]);
  const trainSamples = useMemo(() => toFeatureSamples(split.train), [split.train]);
  const testSamples = useMemo(() => toFeatureSamples(split.test), [split.test]);
  const forest = useMemo(() => {
    const trees: ClassificationTreeNode[] = [];
    const oobVotes = trainSamples.map(() => [0, 0] as [number, number]);
    const importance = Array.from({ length: 4 }, () => 0);
    const curve: { trees: number; test: number; oob: number | null }[] = [];

    for (let treeIndex = 0; treeIndex < treeCount; treeIndex += 1) {
      const random = createRandom(9800 + treeIndex * 37 + Math.round(noise * 100));
      const included = new Set<number>();
      const samples = bootstrap
        ? Array.from({ length: trainSamples.length }, () => {
            const index = Math.floor(random() * trainSamples.length);
            included.add(index);
            return trainSamples[index];
          })
        : trainSamples;
      const tree = fitClassificationTree(
        samples,
        depth,
        featuresPerSplit,
        random,
        2,
      );
      trees.push(tree);

      const visitImportance = (node: ClassificationTreeNode) => {
        if (node.feature !== undefined && node.left && node.right) {
          importance[node.feature] += node.gain * node.sampleCount;
          visitImportance(node.left);
          visitImportance(node.right);
        }
      };
      visitImportance(tree);

      if (bootstrap) {
        trainSamples.forEach((sample, index) => {
          if (included.has(index)) return;
          const label = Number(predictTreeProbability(tree, sample.features) >= 0.5) as 0 | 1;
          oobVotes[index][label] += 1;
        });
      }

      const testError =
        testSamples.filter(
          (sample) =>
            Number(predictForest(trees, sample.features) >= 0.5) !== sample.label,
        ).length / testSamples.length;
      const availableOob = oobVotes.filter(([zero, one]) => zero + one > 0);
      const oobError =
        !bootstrap || availableOob.length === 0
          ? null
          : oobVotes.reduce((errors, votes, index) => {
              if (votes[0] + votes[1] === 0) return errors;
              const prediction = Number(votes[1] > votes[0]);
              return errors + Number(prediction !== trainSamples[index].label);
            }, 0) / availableOob.length;
      curve.push({ trees: treeIndex + 1, test: testError, oob: oobError });
    }
    const importanceTotal = importance.reduce((sum, value) => sum + value, 0) || 1;
    return {
      trees,
      curve,
      importance: importance.map((value) => value / importanceTotal),
      oobVotes,
    };
  }, [trainSamples, testSamples, treeCount, depth, featuresPerSplit, bootstrap, noise]);
  const finalTrees = forest.trees;
  const trainingAccuracy =
    trainSamples.filter(
      (sample) =>
        Number(predictForest(finalTrees, sample.features) >= 0.5) === sample.label,
    ).length / trainSamples.length;
  const testAccuracy =
    testSamples.filter(
      (sample) =>
        Number(predictForest(finalTrees, sample.features) >= 0.5) === sample.label,
    ).length / testSamples.length;
  const oobAvailable = forest.oobVotes.filter(([zero, one]) => zero + one > 0);
  const currentOobError =
    bootstrap && oobAvailable.length > 0
      ? forest.oobVotes.reduce((errors, votes, index) => {
          if (votes[0] + votes[1] === 0) return errors;
          const sample = trainSamples[index];
          return errors + Number(Number(votes[1] > votes[0]) !== sample.label);
        }, 0) / oobAvailable.length
      : null;
  const tree = forest.trees[0];
  const treeLayout = useMemo(() => makeTreeLayout(tree), [tree]);
  const boundaryCells = Array.from({ length: 28 * 22 }, (_, index) => {
    const column = index % 28;
    const row = Math.floor(index / 28);
    const x = X_MIN + ((column + 0.5) / 28) * (X_MAX - X_MIN);
    const y = Y_MAX - ((row + 0.5) / 22) * (Y_MAX - Y_MIN);
    return {
      index,
      x: 30 + column * (520 / 28),
      y: 12 + row * (350 / 22),
      probability: predictForest(finalTrees, [x, y, x * y, Math.hypot(x, y)]),
    };
  });

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-10</p>
        <h2 className={common.title}>Random Forest</h2>
        <p className={common.subtitle}>Build a forest of randomized decision trees. Bootstrap samples and random feature subsets make individual trees diverse; averaging their predictions can reduce variance.</p>
      </header>
      <section className={common.panel} aria-label="Random forest controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml10-trees">Number of trees: {treeCount}
            <input id="ml10-trees" type="range" min="1" max="40" value={treeCount} onChange={(event) => setTreeCount(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml10-depth">Tree depth: {depth}
            <input id="ml10-depth" type="range" min="1" max="5" value={depth} onChange={(event) => setDepth(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml10-features">Features tried per split: {featuresPerSplit}
            <select id="ml10-features" value={featuresPerSplit} onChange={(event) => setFeaturesPerSplit(Number(event.target.value))}>
              <option value="1">1 feature</option>
              <option value="2">2 features</option>
              <option value="4">All 4 features</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml10-noise">Dataset noise: {noise.toFixed(2)}
            <input id="ml10-noise" type="range" min="0" max="0.6" step="0.05" value={noise} onChange={(event) => setNoise(Number(event.target.value))} />
          </label>
        </div>
        <label className={styles.bootstrapToggle}><input type="checkbox" checked={bootstrap} onChange={(event) => setBootstrap(event.target.checked)} /> Bootstrap training samples (enables out-of-bag error)</label>
      </section>
      <div className={common.metrics}>
        <div className={common.metric}><span>Training accuracy</span><strong>{formatPercent(trainingAccuracy)}</strong><small>Voting across {treeCount} trees</small></div>
        <div className={common.metric}><span>Test accuracy</span><strong>{formatPercent(testAccuracy)}</strong><small>Held-out generated points</small></div>
        <div className={common.metric}><span>Out-of-bag error</span><strong>{currentOobError === null ? "—" : formatPercent(currentOobError)}</strong><small>{currentOobError === null ? "Requires bootstrap sampling" : `${oobAvailable.length} training points with OOB votes`}</small></div>
      </div>
      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Forest decision boundary</h3><p>Color shows the forest’s average class probability.</p></div></div>
          <svg className={common.plot} viewBox="0 0 560 390" role="img" aria-label="Random forest decision boundary">
            {boundaryCells.map((cell) => <rect key={cell.index} x={cell.x} y={cell.y} width={520 / 28 + 0.4} height={350 / 22 + 0.4} fill={cell.probability >= 0.5 ? "#f4e7eb" : "#e8f0f5"} fillOpacity={0.9} />)}
            <rect x="30" y="12" width="520" height="350" className={styles.plotFrame} />
            {points.map((point) => <circle key={point.id} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r="3.5" fill={point.label === 0 ? "#3d7191" : "#a24d64"} stroke="white" strokeWidth="0.8" />)}
            <text x="550" y="382" textAnchor="end" className={common.axisText}>Feature x1</text>
            <text x="7" y="20" className={common.axisText}>x2</text>
          </svg>
        </section>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>One tree from the forest</h3><p>Tree 1: a bootstrap sample and randomized feature selection.</p></div></div>
          <div className={styles.treeScroll}>
            <svg className={styles.treeSvg} viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`} style={{ width: `${treeLayout.width}px` }} role="img" aria-label="Visualization of one trained random forest tree">
              {treeLayout.edges.map(({ key, ...edge }) => <line key={key} {...edge} className={styles.treeEdge} />)}
              {treeLayout.nodes.map(({ node, x, y, key }) => {
                const leaf = !node.left || !node.right;
                return <g key={key}>
                  <rect x={x - 42} y={y - 21} width="84" height="42" rx="7" className={leaf ? node.probability >= 0.5 ? styles.leafOne : styles.leafZero : styles.splitNode} />
                  {leaf ? <>
                    <text x={x} y={y - 2} textAnchor="middle" className={styles.treeLabel}>Class {Number(node.probability >= 0.5)}</text>
                    <text x={x} y={y + 13} textAnchor="middle" className={styles.treeSubLabel}>n={node.sampleCount}</text>
                  </> : <>
                    <text x={x} y={y - 2} textAnchor="middle" className={styles.treeLabel}>{FEATURE_NAMES[node.feature ?? 0]} ≤ {node.threshold?.toFixed(2)}</text>
                    <text x={x} y={y + 13} textAnchor="middle" className={styles.treeSubLabel}>n={node.sampleCount}</text>
                  </>}
                </g>;
              })}
            </svg>
          </div>
        </section>
        <section className={`${common.panel} ${common.wide}`}>
          <div className={common.panelHeading}><div><h3>Test and out-of-bag error</h3><p>Each point is the ensemble after adding that many trees.</p></div></div>
          <ErrorChart values={forest.curve} />
          <div className={common.legend}>
            <span className={common.legendItem}><i className={styles.testKey} /> Test error</span>
            {bootstrap
              ? <span className={common.legendItem}><i className={styles.oobKey} /> OOB error</span>
              : <span>OOB error is unavailable without bootstrap sampling.</span>}
          </div>
          <div className={styles.importance}>
            <h4>Mean decrease in impurity feature importance</h4>
            {forest.importance.map((value, index) => <div key={FEATURE_NAMES[index]} className={styles.importanceRow}><span>{FEATURE_NAMES[index]}</span><div className={styles.barTrack}><i style={{ width: `${value * 100}%` }} /></div><strong>{(value * 100).toFixed(1)}%</strong></div>)}
          </div>
        </section>
      </div>
      <aside className={common.callout}>
        <strong>Feature importance is a clue, not a causal explanation</strong>
        <p>Impurity importance can favor continuous or high-cardinality features and can split importance across correlated features. It describes how a feature was used by these trees, not whether changing it causes the outcome.</p>
      </aside>
    </div>
  );
}
