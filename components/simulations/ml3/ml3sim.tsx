"use client";

import { useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml3sim.module.css";
import { createNormalRandom, createRandom, formatPercent } from "../ml-common";

type DatasetKind = "blobs" | "unequal" | "moons";
type Initialization = "random" | "kmeans++";
type Point = { id: number; x: number; y: number };
type Centroid = { x: number; y: number };
type Snapshot = {
  centroids: Centroid[];
  assignments: number[];
  inertia: number;
};

const COLORS = ["#74243a", "#3d7191", "#d18b42", "#4d8b72", "#8057a2", "#ac5362"];

function makePoints(kind: DatasetKind): Point[] {
  const random = createRandom(806);
  const normal = createNormalRandom(random);
  const points: Point[] = [];
  const groups =
    kind === "unequal"
      ? [
          { center: [-1.1, -0.5], count: 72, spread: 0.28 },
          { center: [1.1, 0.7], count: 40, spread: 0.38 },
          { center: [0.2, -1.1], count: 20, spread: 0.22 },
        ]
      : [
          { center: [-1.1, -0.5], count: 44, spread: 0.34 },
          { center: [1.1, 0.8], count: 44, spread: 0.34 },
          { center: [0.1, -1.2], count: 44, spread: 0.34 },
        ];

  if (kind === "moons") {
    const count = 70;
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * index) / (count - 1);
      points.push({
        id: points.length,
        x: Math.cos(angle) + normal() * 0.08,
        y: Math.sin(angle) + normal() * 0.08,
      });
    }
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * index) / (count - 1);
      points.push({
        id: points.length,
        x: 1 - Math.cos(angle) + normal() * 0.08,
        y: 0.5 - Math.sin(angle) + normal() * 0.08,
      });
    }
    return points;
  }

  for (const group of groups) {
    for (let index = 0; index < group.count; index += 1) {
      points.push({
        id: points.length,
        x: group.center[0] + normal() * group.spread,
        y: group.center[1] + normal() * group.spread,
      });
    }
  }
  return points;
}

function squaredDistance(first: Centroid, second: Centroid) {
  return (first.x - second.x) ** 2 + (first.y - second.y) ** 2;
}

function initializeCentroids(
  points: Point[],
  k: number,
  initialization: Initialization,
): Centroid[] {
  const random = createRandom(1400 + k * 31);
  if (initialization === "random") {
    const shuffled = [...points];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled.slice(0, k).map(({ x, y }) => ({ x, y }));
  }

  const centroids = [points[Math.floor(random() * points.length)]];
  while (centroids.length < k) {
    const distances = points.map((point) =>
      Math.min(...centroids.map((centroid) => squaredDistance(point, centroid))),
    );
    const total = distances.reduce((sum, distance) => sum + distance, 0);
    if (total === 0) {
      const remaining = points.find(
        (point) => !centroids.some((centroid) => centroid.x === point.x && centroid.y === point.y),
      );
      if (!remaining) break;
      centroids.push(remaining);
      continue;
    }
    let target = random() * total;
    let selected = points[points.length - 1];
    for (let index = 0; index < points.length; index += 1) {
      target -= distances[index];
      if (target <= 0) {
        selected = points[index];
        break;
      }
    }
    centroids.push(selected);
  }
  return centroids.map(({ x, y }) => ({ x, y }));
}

function assign(points: Point[], centroids: Centroid[]) {
  return points.map((point) => {
    let closest = 0;
    let bestDistance = Infinity;
    centroids.forEach((centroid, index) => {
      const distance = squaredDistance(point, centroid);
      if (distance < bestDistance) {
        closest = index;
        bestDistance = distance;
      }
    });
    return closest;
  });
}

function inertia(points: Point[], centroids: Centroid[], assignments: number[]) {
  return points.reduce(
    (sum, point, index) =>
      sum + squaredDistance(point, centroids[assignments[index]]),
    0,
  );
}

function updateCentroids(
  points: Point[],
  centroids: Centroid[],
  assignments: number[],
): Centroid[] {
  return centroids.map((centroid, cluster) => {
    const members = points.filter((_, index) => assignments[index] === cluster);
    if (members.length === 0) return centroid;
    return {
      x: members.reduce((sum, point) => sum + point.x, 0) / members.length,
      y: members.reduce((sum, point) => sum + point.y, 0) / members.length,
    };
  });
}

function runKMeans(
  points: Point[],
  k: number,
  initialization: Initialization,
  maximumIterations = 25,
): Snapshot[] {
  let centroids = initializeCentroids(points, k, initialization);
  let assignments = assign(points, centroids);
  const history: Snapshot[] = [{
    centroids,
    assignments,
    inertia: inertia(points, centroids, assignments),
  }];

  for (let iteration = 0; iteration < maximumIterations; iteration += 1) {
    const nextCentroids = updateCentroids(points, centroids, assignments);
    const nextAssignments = assign(points, nextCentroids);
    const nextInertia = inertia(points, nextCentroids, nextAssignments);
    history.push({
      centroids: nextCentroids,
      assignments: nextAssignments,
      inertia: nextInertia,
    });
    const movement = Math.max(
      ...centroids.map((centroid, index) =>
        Math.sqrt(squaredDistance(centroid, nextCentroids[index])),
      ),
    );
    centroids = nextCentroids;
    assignments = nextAssignments;
    if (movement < 1e-4) break;
  }
  return history;
}

function silhouette(points: Point[], snapshot: Snapshot) {
  const usedClusters = [...new Set(snapshot.assignments)];
  if (usedClusters.length < 2) return 0;
  const perPoint = points.map((point, index) => {
    const ownCluster = snapshot.assignments[index];
    const ownMembers = points.filter(
      (_, memberIndex) =>
        memberIndex !== index && snapshot.assignments[memberIndex] === ownCluster,
    );
    if (ownMembers.length === 0) return 0;
    const within =
      ownMembers.reduce(
        (sum, member) =>
          sum + Math.sqrt(squaredDistance(point, member)),
        0,
      ) / ownMembers.length;
    let nearestOther = Infinity;
    for (const cluster of usedClusters) {
      if (cluster === ownCluster) continue;
      const members = points.filter(
        (_, memberIndex) => snapshot.assignments[memberIndex] === cluster,
      );
      const between =
        members.reduce(
          (sum, member) =>
            sum + Math.sqrt(squaredDistance(point, member)),
          0,
        ) / members.length;
      nearestOther = Math.min(nearestOther, between);
    }
    return (nearestOther - within) / Math.max(nearestOther, within);
  });
  return perPoint.reduce((sum, value) => sum + value, 0) / perPoint.length;
}

function LineChart({
  values,
  maxValue,
  label,
}: {
  values: number[];
  maxValue: number;
  label: string;
}) {
  const width = 500;
  const height = 190;
  const left = 38;
  const top = 14;
  const plotWidth = width - left - 14;
  const plotHeight = height - top - 32;
  const path = values
    .map((value, index) => {
      const x = left + (values.length < 2 ? 0 : (index / (values.length - 1)) * plotWidth);
      const y = top + (1 - value / Math.max(maxValue, 1e-8)) * plotHeight;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <svg className={common.plot} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {[0, 0.5, 1].map((fraction) => {
        const y = top + fraction * plotHeight;
        return <line key={fraction} x1={left} x2={width - 14} y1={y} y2={y} className={common.svgGrid} />;
      })}
      <path d={path} className={styles.chartLine} />
      {values.map((value, index) => {
        const x = left + (values.length < 2 ? 0 : (index / (values.length - 1)) * plotWidth);
        const y = top + (1 - value / Math.max(maxValue, 1e-8)) * plotHeight;
        return <circle key={index} cx={x} cy={y} r="3" className={styles.chartDot} />;
      })}
      <text x={width - 14} y={height - 5} textAnchor="end" className={common.axisText}>{label}</text>
    </svg>
  );
}

export default function Ml3Sim() {
  const [dataset, setDataset] = useState<DatasetKind>("blobs");
  const [k, setK] = useState(3);
  const [initialization, setInitialization] = useState<Initialization>("kmeans++");
  const [step, setStep] = useState(0);
  const points = useMemo(() => makePoints(dataset), [dataset]);
  const history = useMemo(
    () => runKMeans(points, k, initialization),
    [points, k, initialization],
  );
  const visibleStep = Math.min(step, history.length - 1);
  const current = history[visibleStep];
  const elbow = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) =>
        runKMeans(points, index + 1, initialization, 20).slice(-1)[0].inertia,
      ),
    [points, initialization],
  );
  const score = useMemo(() => silhouette(points, current), [points, current]);
  const maximumInertia = Math.max(...history.map((item) => item.inertia), 1);

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-3</p>
        <h2 className={common.title}>K-Means Clustering</h2>
        <p className={common.subtitle}>Assign each point to its closest centroid, then move each centroid to its cluster mean. Step through the updates and compare the objective across k.</p>
      </header>
      <section className={common.panel} aria-label="K-means controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml3-data">Dataset
            <select id="ml3-data" value={dataset} onChange={(event) => { setDataset(event.target.value as DatasetKind); setStep(0); }}>
              <option value="blobs">Three compact blobs</option>
              <option value="unequal">Unequal-sized clusters</option>
              <option value="moons">Two moons</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml3-k">Number of clusters: {k}
            <input id="ml3-k" type="range" min="2" max="6" value={k} onChange={(event) => { setK(Number(event.target.value)); setStep(0); }} />
          </label>
          <label className={common.control} htmlFor="ml3-init">Initialization
            <select id="ml3-init" value={initialization} onChange={(event) => { setInitialization(event.target.value as Initialization); setStep(0); }}>
              <option value="random">Random data points</option>
              <option value="kmeans++">K-means++</option>
            </select>
          </label>
        </div>
        <div className={styles.actions}>
          <button type="button" className={common.button} onClick={() => setStep((currentStep) => Math.min(currentStep + 1, history.length - 1))} disabled={visibleStep >= history.length - 1}>Step algorithm</button>
          <button type="button" className={`${common.button} ${common.buttonActive}`} onClick={() => setStep(history.length - 1)}>Run to convergence</button>
          <button type="button" className={common.button} onClick={() => setStep(0)}>Reset initialization</button>
          <span className={styles.iteration}>Iteration {visibleStep} / {history.length - 1}</span>
        </div>
      </section>
      <div className={common.metrics}>
        <div className={common.metric}><span>Current inertia</span><strong>{current.inertia.toFixed(2)}</strong><small>Sum of squared distances to centroids</small></div>
        <div className={common.metric}><span>Silhouette score</span><strong>{score.toFixed(3)}</strong><small>Higher means tighter, better-separated groups</small></div>
        <div className={common.metric}><span>Converged in</span><strong>{history.length - 1} steps</strong><small>For this initialization and dataset</small></div>
      </div>
      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Assignments and centroids</h3><p>Cluster colors and centroid locations update at each step.</p></div></div>
          <svg className={common.plot} viewBox="0 0 560 390" role="img" aria-label={`K-means cluster assignments at iteration ${visibleStep}`}>
            <rect x="22" y="12" width="520" height="350" className={styles.plotFrame} />
            {points.map((point, index) => (
              <circle key={point.id} cx={22 + ((point.x + 2.4) / 4.8) * 520} cy={12 + ((2.2 - point.y) / 4.4) * 350} r="4" fill={COLORS[current.assignments[index] % COLORS.length]} fillOpacity="0.74" />
            ))}
            {current.centroids.map((centroid, index) => (
              <g key={index} className={styles.centroid}>
                <circle cx={22 + ((centroid.x + 2.4) / 4.8) * 520} cy={12 + ((2.2 - centroid.y) / 4.4) * 350} r="12" fill="white" stroke={COLORS[index % COLORS.length]} strokeWidth="4" />
                <path d={`M ${22 + ((centroid.x + 2.4) / 4.8) * 520 - 6} ${12 + ((2.2 - centroid.y) / 4.4) * 350} h 12 M ${22 + ((centroid.x + 2.4) / 4.8) * 520} ${12 + ((2.2 - centroid.y) / 4.4) * 350 - 6} v 12`} stroke={COLORS[index % COLORS.length]} strokeWidth="2" />
              </g>
            ))}
            <text x="542" y="382" textAnchor="end" className={common.axisText}>Feature x1</text>
            <text x="4" y="20" className={common.axisText}>x2</text>
          </svg>
          <div className={common.legend}>
            {current.centroids.map((_, index) => <span key={index} className={common.legendItem}><i className={common.swatch} style={{ background: COLORS[index % COLORS.length] }} /> Cluster {index + 1}</span>)}
            <span>Outlined cross: centroid</span>
          </div>
        </section>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Inertia over iterations</h3><p>Lower inertia means points are closer to their assigned centroids.</p></div></div>
          <LineChart values={history.map((item) => item.inertia)} maxValue={maximumInertia} label="Iteration" />
          <div className={common.panelHeading}><div><h3>Elbow analysis</h3><p>Compare final inertia for each cluster count.</p></div></div>
          <LineChart values={elbow} maxValue={Math.max(...elbow)} label="Number of clusters k (1–8)" />
        </section>
      </div>
      <aside className={common.callout}>
        <strong>When the shape is not a blob</strong>
        <p>K-Means always assigns straight-line Voronoi regions around centroids. On two-moons data, the curved groups do not match that assumption, so clusters can cut across each moon even after the algorithm converges.</p>
      </aside>
    </div>
  );
}
