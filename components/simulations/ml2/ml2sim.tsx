"use client";

import { useMemo, useState, type PointerEvent } from "react";
import common from "../ml-common.module.css";
import styles from "./ml2sim.module.css";
import {
  formatPercent,
  makeBinaryDataset,
  splitData,
  clamp,
  type MlPoint,
} from "../ml-common";

type Metric = "euclidean" | "manhattan";
type Voting = "equal" | "distance";
type Mode = "query" | "class0" | "class1";

const X_MIN = -2.2;
const X_MAX = 2.7;
const Y_MIN = -1.8;
const Y_MAX = 1.8;
const CLASS_COLORS = ["#3d7191", "#a24d64"];
const K_VALUES = Array.from({ length: 15 }, (_, index) => index + 1);

function scalePoints(points: MlPoint[], enabled: boolean) {
  if (!enabled || points.length === 0) {
    return {
      values: points.map((point) => [point.x, point.y]),
      mean: [0, 0],
      deviation: [1, 1],
    };
  }
  const mean = [
    points.reduce((sum, point) => sum + point.x, 0) / points.length,
    points.reduce((sum, point) => sum + point.y, 0) / points.length,
  ];
  const deviation = [
    Math.sqrt(
      points.reduce((sum, point) => sum + (point.x - mean[0]) ** 2, 0) /
        points.length,
    ) || 1,
    Math.sqrt(
      points.reduce((sum, point) => sum + (point.y - mean[1]) ** 2, 0) /
        points.length,
    ) || 1,
  ];
  return {
    values: points.map((point) => [
      (point.x - mean[0]) / deviation[0],
      (point.y - mean[1]) / deviation[1],
    ]),
    mean,
    deviation,
  };
}

function classifyKnn(
  training: MlPoint[],
  query: Pick<MlPoint, "x" | "y">,
  k: number,
  metric: Metric,
  voting: Voting,
  scaling: boolean,
): { label: number; neighbors: MlPoint[] } {
  if (training.length === 0) return { label: 0, neighbors: [] };
  const scaled = scalePoints(training, scaling);
  const queryValues = scaling
    ? [
        (query.x - scaled.mean[0]) / scaled.deviation[0],
        (query.y - scaled.mean[1]) / scaled.deviation[1],
      ]
    : [query.x, query.y];
  const distances = training.map((point, index) => {
    const differenceX = Math.abs(scaled.values[index][0] - queryValues[0]);
    const differenceY = Math.abs(scaled.values[index][1] - queryValues[1]);
    return {
      point,
      distance:
        metric === "euclidean"
          ? Math.hypot(differenceX, differenceY)
          : differenceX + differenceY,
    };
  });
  distances.sort((first, second) => first.distance - second.distance);
  const neighbors = distances.slice(0, Math.min(k, distances.length));
  const exact = neighbors.filter((neighbor) => neighbor.distance < 1e-10);
  const voters = voting === "distance" && exact.length > 0 ? exact : neighbors;
  const votes: [number, number] = [0, 0];
  for (const neighbor of voters) {
    const weight =
      voting === "distance" && exact.length === 0
        ? 1 / Math.max(neighbor.distance, 1e-10)
        : 1;
    votes[neighbor.point.label as 0 | 1] += weight;
  }
  return { label: votes[1] > votes[0] ? 1 : 0, neighbors: neighbors.map(({ point }) => point) };
}

function accuracy(
  training: MlPoint[],
  testing: MlPoint[],
  k: number,
  metric: Metric,
  voting: Voting,
  scaling: boolean,
) {
  if (testing.length === 0) return 0;
  const correct = testing.reduce(
    (sum, point) =>
      sum +
      Number(
        classifyKnn(training, point, k, metric, voting, scaling).label ===
          point.label,
      ),
    0,
  );
  return correct / testing.length;
}

function toPoint(event: PointerEvent<SVGSVGElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const px = clamp(
    (event.clientX - bounds.left - (30 / 560) * bounds.width) /
      ((520 / 560) * bounds.width),
    0,
    1,
  );
  const py = clamp(
    (event.clientY - bounds.top - (12 / 390) * bounds.height) /
      ((350 / 390) * bounds.height),
    0,
    1,
  );
  return {
    x: X_MIN + px * (X_MAX - X_MIN),
    y: Y_MAX - py * (Y_MAX - Y_MIN),
  };
}

function AccuracyChart({
  values,
}: {
  values: { k: number; train: number; test: number }[];
}) {
  const width = 520;
  const height = 220;
  const left = 42;
  const top = 14;
  const plotWidth = width - left - 18;
  const plotHeight = height - top - 36;
  const x = (k: number) => left + ((k - 1) / 14) * plotWidth;
  const y = (value: number) => top + (1 - value) * plotHeight;
  const path = (key: "train" | "test") =>
    values
      .map(
        (item, index) =>
          `${index === 0 ? "M" : "L"} ${x(item.k)} ${y(item[key])}`,
      )
      .join(" ");

  return (
    <svg
      className={`${common.plot} ${styles.interactivePlot}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Training and test accuracy for k values one to fifteen"
    >
      {[0, 0.5, 1].map((value) => (
        <g key={value}>
          <line x1={left} x2={width - 18} y1={y(value)} y2={y(value)} className={common.svgGrid} />
          <text x={left - 7} y={y(value) + 3} textAnchor="end" className={common.axisText}>
            {Math.round(value * 100)}%
          </text>
        </g>
      ))}
      {[1, 5, 10, 15].map((value) => (
        <g key={value}>
          <line x1={x(value)} x2={x(value)} y1={top} y2={height - 36} className={common.svgGrid} />
          <text x={x(value)} y={height - 16} textAnchor="middle" className={common.axisText}>
            {value}
          </text>
        </g>
      ))}
      <path d={path("train")} className={styles.trainLine} />
      <path d={path("test")} className={styles.testLine} />
      {values.map((item) => (
        <circle key={item.k} cx={x(item.k)} cy={y(item.train)} r="3" className={styles.trainDot} />
      ))}
      {values.map((item) => (
        <circle key={item.k} cx={x(item.k)} cy={y(item.test)} r="3" className={styles.testDot} />
      ))}
    </svg>
  );
}

export default function Ml2Sim() {
  const allPoints = useMemo(
    () => makeBinaryDataset("moons", 45, 0.22, 321),
    [],
  );
  const split = useMemo(() => splitData(allPoints, 0.25, 551), [allPoints]);
  const [manualPoints, setManualPoints] = useState<MlPoint[]>([]);
  const [k, setK] = useState(5);
  const [metric, setMetric] = useState<Metric>("euclidean");
  const [voting, setVoting] = useState<Voting>("equal");
  const [scaling, setScaling] = useState(false);
  const [mode, setMode] = useState<Mode>("query");
  const [query, setQuery] = useState({ x: 0.1, y: 0.15 });
  const [dragging, setDragging] = useState(false);
  const training = useMemo(
    () => [...split.train, ...manualPoints],
    [split.train, manualPoints],
  );
  const prediction = classifyKnn(training, query, k, metric, voting, scaling);
  const testAccuracy = accuracy(training, split.test, k, metric, voting, scaling);
  const scores = useMemo(
    () =>
      K_VALUES.map((candidate) => ({
        k: candidate,
        train: accuracy(training, training, candidate, metric, voting, scaling),
        test: accuracy(training, split.test, candidate, metric, voting, scaling),
      })),
    [training, split.test, metric, voting, scaling],
  );
  const neighborIds = new Set(prediction.neighbors.map((point) => point.id));

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    const point = toPoint(event);
    if (mode === "query") {
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
      setQuery(point);
      return;
    }
    setManualPoints((current) => [
      ...current,
      { ...point, id: 10000 + current.length, label: mode === "class0" ? 0 : 1 },
    ]);
  };

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-2</p>
        <h2 className={common.title}>K-Nearest Neighbors</h2>
        <p className={common.subtitle}>
          Classify a query by looking at nearby labeled examples. Change k,
          distance, voting, or scaling and watch its neighborhood and boundary
          respond.
        </p>
      </header>

      <section className={common.panel} aria-label="KNN controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml2-k">
            Neighbors (k): {k}
            <input id="ml2-k" type="range" min="1" max="15" value={k} onChange={(event) => setK(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml2-metric">
            Distance metric
            <select id="ml2-metric" value={metric} onChange={(event) => setMetric(event.target.value as Metric)}>
              <option value="euclidean">Euclidean</option>
              <option value="manhattan">Manhattan</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml2-voting">
            Voting method
            <select id="ml2-voting" value={voting} onChange={(event) => setVoting(event.target.value as Voting)}>
              <option value="equal">Equal votes</option>
              <option value="distance">Distance weighted</option>
            </select>
          </label>
          <label className={common.control}>
            <span>Feature scaling</span>
            <span className={styles.checkControl}>
              <input type="checkbox" checked={scaling} onChange={(event) => setScaling(event.target.checked)} />
              Standardize each feature
            </span>
          </label>
        </div>
        <div className={styles.modeRow} aria-label="Point interaction mode">
          {([
            ["query", "Move query point"],
            ["class0", "Draw Class 0"],
            ["class1", "Draw Class 1"],
          ] as [Mode, string][]).map(([value, label]) => (
            <button key={value} type="button" className={`${common.button} ${mode === value ? common.buttonActive : ""}`} onClick={() => setMode(value)}>
              {label}
            </button>
          ))}
          <button type="button" className={common.button} onClick={() => setManualPoints([])}>Clear drawn points</button>
        </div>
      </section>

      <div className={common.metrics}>
        <div className={common.metric}><span>Predicted class</span><strong>Class {prediction.label}</strong><small>From {prediction.neighbors.length} nearest examples</small></div>
        <div className={common.metric}><span>Query point</span><strong>({query.x.toFixed(2)}, {query.y.toFixed(2)})</strong><small>Drag it on the plot</small></div>
        <div className={common.metric}><span>Test accuracy</span><strong>{formatPercent(testAccuracy)}</strong><small>Held-out generated examples</small></div>
      </div>

      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div><h3>Decision regions & neighbors</h3><p>Click to draw in a selected class mode, or drag the query.</p></div>
          </div>
          <svg
            className={common.plot}
            viewBox="0 0 560 390"
            role="img"
            aria-label="KNN decision regions, training points, and draggable query point"
            onPointerDown={handlePointerDown}
            onPointerMove={(event) => {
              if (dragging && mode === "query") setQuery(toPoint(event));
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onLostPointerCapture={() => setDragging(false)}
          >
            {Array.from({ length: 34 * 26 }, (_, index) => {
              const column = index % 34;
              const row = Math.floor(index / 34);
              const width = 520 / 34;
              const height = 350 / 26;
              const point = {
                x: X_MIN + ((column + 0.5) / 34) * (X_MAX - X_MIN),
                y: Y_MAX - ((row + 0.5) / 26) * (Y_MAX - Y_MIN),
              };
              const label = classifyKnn(training, point, k, metric, voting, scaling).label;
              return <rect key={index} x={30 + column * width} y={12 + row * height} width={width + 0.4} height={height + 0.4} fill={CLASS_COLORS[label]} fillOpacity="0.13" />;
            })}
            <rect x="30" y="12" width="520" height="350" className={styles.plotFrame} />
            {training.map((point) => (
              <circle key={`train-${point.id}`} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r={neighborIds.has(point.id) ? 6 : 4} fill={CLASS_COLORS[point.label]} stroke={neighborIds.has(point.id) ? "#262027" : "#fff"} strokeWidth={neighborIds.has(point.id) ? 2 : 1} />
            ))}
            {split.test.map((point) => (
              <circle key={`test-${point.id}`} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r="4" fill="white" stroke={CLASS_COLORS[point.label]} strokeWidth="1.5" />
            ))}
            <circle cx={30 + ((query.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - query.y) / (Y_MAX - Y_MIN)) * 350} r="8" fill="#fff" stroke="#262027" strokeWidth="3" />
            <text x="550" y="382" textAnchor="end" className={common.axisText}>Feature x1</text>
            <text x="7" y="20" className={common.axisText}>x2</text>
          </svg>
          <div className={common.legend}>
            <span className={common.legendItem}><i className={common.swatch} style={{ background: CLASS_COLORS[0] }} /> Class 0</span>
            <span className={common.legendItem}><i className={common.swatch} style={{ background: CLASS_COLORS[1] }} /> Class 1</span>
            <span>Thick ring: k neighbors · white fill: test example</span>
          </div>
          <p>Euclidean distance uses straight-line length; Manhattan distance sums horizontal and vertical steps. Scaling gives each feature unit variance before distance is measured.</p>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Accuracy across k</h3><p>Scores use the same fixed train/test split for each k.</p></div></div>
          <AccuracyChart values={scores} />
          <div className={common.legend}>
            <span className={common.legendItem}><i className={styles.trainKey} /> Training</span>
            <span className={common.legendItem}><i className={styles.testKey} /> Test</span>
          </div>
          <div className={common.callout}>
            <strong>Why k matters</strong>
            <p>Small k creates a more flexible boundary that can react to individual points. Larger k smooths the boundary, but can miss local structure.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
