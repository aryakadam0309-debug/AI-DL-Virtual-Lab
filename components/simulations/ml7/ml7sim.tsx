"use client";

import { useMemo, useState, type MouseEvent } from "react";
import common from "../ml-common.module.css";
import styles from "./ml7sim.module.css";
import {
  clamp,
  createNormalRandom,
  createRandom,
  formatPercent,
} from "../ml-common";

type Method = "statistical" | "isolation";
type Point = { id: number; x: number; y: number; anomaly: boolean };
type IsolationNode = {
  sampleCount: number;
  feature?: 0 | 1;
  splitValue?: number;
  left?: IsolationNode;
  right?: IsolationNode;
};
type ScoredPoint = Point & { score: number; detected: boolean };
type Rates = { precision: number; recall: number; tp: number; fp: number; fn: number };

const SAMPLE_COUNT = 80;
const TREE_COUNT = 48;
const SUBSAMPLE_SIZE = 32;
const DOMAIN_MIN = -4.4;
const DOMAIN_MAX = 4.4;
const PLOT = { left: 30, top: 16, width: 320, height: 224 };

function makeData(contamination: number, version: number): Point[] {
  const random = createRandom(771 + version * 7919);
  const normal = createNormalRandom(random);
  const anomalyCount = Math.max(2, Math.round((SAMPLE_COUNT * contamination) / 100));
  const normalCount = SAMPLE_COUNT - anomalyCount;
  const points: Point[] = [];

  for (let index = 0; index < normalCount; index += 1) {
    const cluster = index % 2 === 0 ? -0.85 : 0.85;
    points.push({
      id: points.length,
      x: cluster + normal() * 0.48,
      y: (cluster < 0 ? -0.45 : 0.45) + normal() * 0.5,
      anomaly: false,
    });
  }
  for (let index = 0; index < anomalyCount; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 2.65 + random() * 1.1;
    points.push({
      id: points.length,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      anomaly: true,
    });
  }
  return points;
}

function shuffle<T>(values: T[], random: () => number) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function fitIsolationTree(
  samples: Point[],
  random: () => number,
  maxDepth: number,
  depth = 0,
): IsolationNode {
  const leaf: IsolationNode = { sampleCount: samples.length };
  if (depth >= maxDepth || samples.length <= 1) return leaf;

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const feature = Math.floor(random() * 2) as 0 | 1;
    const values = samples.map((sample) =>
      feature === 0 ? sample.x : sample.y,
    );
    const minimum = Math.min(...values);
    const maximum = Math.max(...values);
    if (maximum - minimum < 1e-12) continue;

    const splitValue = minimum + random() * (maximum - minimum);
    const leftSamples = samples.filter((sample) =>
      (feature === 0 ? sample.x : sample.y) < splitValue,
    );
    const rightSamples = samples.filter((sample) =>
      (feature === 0 ? sample.x : sample.y) >= splitValue,
    );
    if (leftSamples.length === 0 || rightSamples.length === 0) continue;

    return {
      sampleCount: samples.length,
      feature,
      splitValue,
      left: fitIsolationTree(leftSamples, random, maxDepth, depth + 1),
      right: fitIsolationTree(rightSamples, random, maxDepth, depth + 1),
    };
  }
  return leaf;
}

function averageUnsuccessfulSearchLength(sampleCount: number) {
  if (sampleCount <= 1) return 0;
  if (sampleCount === 2) return 1;
  let harmonic = 0;
  for (let value = 1; value < sampleCount; value += 1) {
    harmonic += 1 / value;
  }
  return 2 * harmonic - (2 * (sampleCount - 1)) / sampleCount;
}

function pathLength(
  tree: IsolationNode,
  point: Point,
  depth = 0,
): number {
  if (
    tree.feature === undefined ||
    tree.splitValue === undefined ||
    !tree.left ||
    !tree.right
  ) {
    return depth + averageUnsuccessfulSearchLength(tree.sampleCount);
  }
  const value = tree.feature === 0 ? point.x : point.y;
  return pathLength(
    value < tree.splitValue ? tree.left : tree.right,
    point,
    depth + 1,
  );
}

function isolationScores(points: Point[], version: number) {
  if (points.length === 0) return [];
  const sampleSize = Math.min(SUBSAMPLE_SIZE, points.length);
  const maxDepth = Math.ceil(Math.log2(Math.max(2, sampleSize)));
  const trees = Array.from({ length: TREE_COUNT }, (_, index) => {
    const random = createRandom(1907 + version * 7919 + index * 101);
    const subset = shuffle(points, random).slice(0, sampleSize);
    return fitIsolationTree(subset, random, maxDepth);
  });
  const normalization = averageUnsuccessfulSearchLength(sampleSize);
  return points.map((point) => {
    const averagePath =
      trees.reduce((sum, tree) => sum + pathLength(tree, point), 0) /
      trees.length;
    return normalization <= 0
      ? 0.5
      : 2 ** (-averagePath / normalization);
  });
}

function median(values: number[]) {
  const ordered = [...values].sort((first, second) => first - second);
  const middle = Math.floor(ordered.length / 2);
  return ordered.length % 2 === 0
    ? (ordered[middle - 1] + ordered[middle]) / 2
    : ordered[middle];
}

function statisticalScores(points: Point[]) {
  const centers = [
    median(points.map((point) => point.x)),
    median(points.map((point) => point.y)),
  ];
  const scales = [0, 1].map((feature) => {
    const values = points.map((point) => Math.abs(
      (feature === 0 ? point.x : point.y) - centers[feature],
    ));
    const mad = median(values);
    if (mad > 1e-12) return 1.4826 * mad;
    const mean = points.reduce(
      (sum, point) => sum + (feature === 0 ? point.x : point.y),
      0,
    ) / Math.max(1, points.length);
    const deviation = Math.sqrt(
      points.reduce(
        (sum, point) =>
          sum + ((feature === 0 ? point.x : point.y) - mean) ** 2,
        0,
      ) / Math.max(1, points.length),
    );
    return deviation || 1;
  });
  return points.map((point) =>
    Math.max(
      Math.abs((point.x - centers[0]) / scales[0]),
      Math.abs((point.y - centers[1]) / scales[1]),
    ),
  );
}

function evaluate(
  points: Point[],
  scores: number[],
  method: Method,
  contamination: number,
  threshold: number,
): ScoredPoint[] {
  const detectedIds = new Set<number>();
  if (method === "isolation") {
    const count = Math.max(
      1,
      Math.min(points.length, Math.round((points.length * contamination) / 100)),
    );
    [...points]
      .sort(
        (first, second) =>
          scores[second.id] - scores[first.id] || first.id - second.id,
      )
      .slice(0, count)
      .forEach((point) => detectedIds.add(point.id));
  } else {
    points.forEach((point) => {
      if (scores[point.id] >= threshold) detectedIds.add(point.id);
    });
  }
  return points.map((point) => ({
    ...point,
    score: scores[point.id],
    detected: detectedIds.has(point.id),
  }));
}

function calculateRates(points: ScoredPoint[]): Rates {
  const tp = points.filter((point) => point.anomaly && point.detected).length;
  const fp = points.filter((point) => !point.anomaly && point.detected).length;
  const fn = points.filter((point) => point.anomaly && !point.detected).length;
  const safeDivide = (numerator: number, denominator: number) =>
    denominator === 0 ? 0 : numerator / denominator;
  return {
    tp,
    fp,
    fn,
    precision: safeDivide(tp, tp + fp),
    recall: safeDivide(tp, tp + fn),
  };
}

function ScoreList({ points }: { points: ScoredPoint[] }) {
  const top = [...points].sort((first, second) => second.score - first.score).slice(0, 7);
  const maximum = Math.max(...top.map((point) => point.score), 1e-12);
  return (
    <ol className={styles.scoreList}>
      {top.map((point) => (
        <li key={point.id}>
          <span>
            #{point.id + 1} · {point.anomaly ? "injected" : "normal"}
            {point.detected ? " · flagged" : ""}
          </span>
          <i><b style={{ width: `${(point.score / maximum) * 100}%` }} /></i>
          <strong>{point.score.toFixed(2)}</strong>
        </li>
      ))}
    </ol>
  );
}

export default function Ml7Sim() {
  const [method, setMethod] = useState<Method>("isolation");
  const [contamination, setContamination] = useState(10);
  const [threshold, setThreshold] = useState(2.5);
  const [datasetVersion, setDatasetVersion] = useState(0);
  const [manualAnomalies, setManualAnomalies] = useState<{ x: number; y: number }[]>([]);

  const points = useMemo(() => {
    const generated = makeData(contamination, datasetVersion);
    return [
      ...generated,
      ...manualAnomalies.map((point, index) => ({
        ...point,
        id: generated.length + index,
        anomaly: true,
      })),
    ];
  }, [contamination, datasetVersion, manualAnomalies]);
  const forestScores = useMemo(
    () => isolationScores(points, datasetVersion),
    [points, datasetVersion],
  );
  const robustScores = useMemo(() => statisticalScores(points), [points]);
  const scores = method === "isolation" ? forestScores : robustScores;
  const results = useMemo(
    () => evaluate(points, scores, method, contamination, threshold),
    [points, scores, method, contamination, threshold],
  );
  const rates = useMemo(() => calculateRates(results), [results]);
  const detectedCount = results.filter((point) => point.detected).length;

  const handlePlotClick = (event: MouseEvent<SVGSVGElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const svgX = ((event.clientX - bounds.left) / bounds.width) * 380;
    const svgY = ((event.clientY - bounds.top) / bounds.height) * 270;
    if (
      svgX < PLOT.left ||
      svgX > PLOT.left + PLOT.width ||
      svgY < PLOT.top ||
      svgY > PLOT.top + PLOT.height
    ) {
      return;
    }
    const x =
      DOMAIN_MIN +
      ((svgX - PLOT.left) / PLOT.width) * (DOMAIN_MAX - DOMAIN_MIN);
    const y =
      DOMAIN_MAX -
      ((svgY - PLOT.top) / PLOT.height) * (DOMAIN_MAX - DOMAIN_MIN);
    setManualAnomalies((current) => [...current, { x, y }]);
  };

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-7</p>
        <h2 className={common.title}>Anomaly Detection</h2>
        <p className={common.subtitle}>
          Compare a robust statistical rule with Isolation Forest. The injected
          anomaly labels are known, so precision and recall can be measured.
        </p>
      </header>

      <section className={common.panel} aria-label="Anomaly detection controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml7-method">
            Detection method
            <select
              id="ml7-method"
              value={method}
              onChange={(event) => setMethod(event.target.value as Method)}
            >
              <option value="statistical">Statistical rule · robust z-score</option>
              <option value="isolation">Isolation Forest</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml7-contamination">
            Contamination: {contamination}%
            <input
              id="ml7-contamination"
              type="range"
              min="5"
              max="25"
              step="1"
              value={contamination}
              onChange={(event) => setContamination(Number(event.target.value))}
            />
            <small>Sets injected anomaly share and Isolation Forest flag count.</small>
          </label>
          <label className={common.control} htmlFor="ml7-threshold">
            Statistical threshold: {threshold.toFixed(1)} robust z
            <input
              id="ml7-threshold"
              type="range"
              min="1.5"
              max="4"
              step="0.1"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
            />
            <small>Used by the statistical rule; Isolation Forest ranks by contamination.</small>
          </label>
        </div>
      </section>

      <div className={common.metrics}>
        <div className={common.metric}>
          <span>Detected</span>
          <strong>{detectedCount} / {points.length}</strong>
          <small>{method === "isolation" ? "Highest anomaly scores" : "Above robust z threshold"}</small>
        </div>
        <div className={common.metric}>
          <span>Precision</span>
          <strong>{formatPercent(rates.precision)}</strong>
          <small>{rates.tp} true · {rates.fp} false alarms</small>
        </div>
        <div className={common.metric}>
          <span>Recall</span>
          <strong>{formatPercent(rates.recall)}</strong>
          <small>{rates.tp} found · {rates.fn} missed</small>
        </div>
      </div>

      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>{method === "isolation" ? "Isolation Forest" : "Robust statistical rule"}</h3>
              <p>Click inside the plot to inject a labeled anomaly.</p>
            </div>
            <button
              type="button"
              className={common.button}
              onClick={() => {
                setDatasetVersion((version) => version + 1);
                setManualAnomalies([]);
              }}
            >
              Regenerate
            </button>
          </div>
          <svg
            className={`${common.plot} ${styles.scatterPlot}`}
            viewBox="0 0 380 270"
            role="application"
            aria-label="Anomaly scatter plot. Click inside the axes to add an injected anomaly."
            onClick={handlePlotClick}
          >
            <rect x={PLOT.left} y={PLOT.top} width={PLOT.width} height={PLOT.height} className={styles.plotFrame} />
            {[0, 0.5, 1].map((fraction) => (
              <g key={fraction}>
                <line x1={PLOT.left + fraction * PLOT.width} x2={PLOT.left + fraction * PLOT.width} y1={PLOT.top} y2={PLOT.top + PLOT.height} className={common.svgGrid} />
                <line x1={PLOT.left} x2={PLOT.left + PLOT.width} y1={PLOT.top + fraction * PLOT.height} y2={PLOT.top + fraction * PLOT.height} className={common.svgGrid} />
              </g>
            ))}
            {results.map((point) => {
              const cx =
                PLOT.left +
                ((point.x - DOMAIN_MIN) / (DOMAIN_MAX - DOMAIN_MIN)) * PLOT.width;
              const cy =
                PLOT.top +
                ((DOMAIN_MAX - point.y) / (DOMAIN_MAX - DOMAIN_MIN)) * PLOT.height;
              return (
                <g key={point.id}>
                  {point.detected && <circle cx={cx} cy={cy} r="8" className={styles.detectedRing} />}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="4.5"
                    fill={point.anomaly ? "#d18b42" : "#3d7191"}
                    stroke={point.detected ? "#9b2939" : "white"}
                    strokeWidth={point.detected ? "2" : "1"}
                  >
                    <title>
                      Point {point.id + 1}: {point.anomaly ? "injected anomaly" : "normal"},
                      {point.detected ? " detected" : " not detected"},
                      {" "}score {point.score.toFixed(3)}
                    </title>
                  </circle>
                </g>
              );
            })}
            <text x={PLOT.left + PLOT.width} y="262" textAnchor="end" className={common.axisText}>x₁</text>
            <text x="8" y={PLOT.top + 6} className={common.axisText}>x₂</text>
          </svg>
          <div className={common.legend}>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.normalPoint}`} />Normal</span>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.anomalyPoint}`} />Injected anomaly</span>
            <span className={common.legendItem}><i className={styles.detectedKey} />Detected · red ring</span>
          </div>
          <p className={styles.note}>
            {method === "isolation"
              ? "Random trees split one feature at a time. Points isolated in fewer splits get higher anomaly scores; contamination sets how many are flagged."
              : `Each feature is centered at its median and scaled by 1.4826 × MAD. A point is flagged when either robust z-score exceeds ${threshold.toFixed(1)}.`}
          </p>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>Highest anomaly scores</h3>
              <p>Scores come from the selected detection method.</p>
            </div>
          </div>
          <ScoreList points={results} />
          <div className={styles.scoreLegend}>
            <span>Injected labels: {points.filter((point) => point.anomaly).length}</span>
            <span>Flagged: {detectedCount}</span>
          </div>
        </section>
      </div>
    </div>
  );
}
