"use client";

import { useEffect, useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml5sim.module.css";
import { createNormalRandom, createRandom } from "../ml-common";

type Point = { id: number; x: number; y: number };
type Vector = [number, number];

function makeCloud(
  count: number,
  angleDegrees: number,
  spreadRatio: number,
  seed: number,
  startId = 0,
): Point[] {
  const random = createRandom(seed);
  const normal = createNormalRandom(random);
  const angle = (angleDegrees * Math.PI) / 180;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);

  return Array.from({ length: count }, (_, index) => {
    const along = normal() * 1.45;
    const across = normal() * 1.45 * spreadRatio;
    return {
      id: startId + index,
      x: cosine * along - sine * across,
      y: sine * along + cosine * across,
    };
  });
}

function analyze(points: Point[]) {
  const mean: Vector = [
    points.reduce((sum, point) => sum + point.x, 0) / points.length,
    points.reduce((sum, point) => sum + point.y, 0) / points.length,
  ];
  const covariance: [[number, number], [number, number]] = [
    [0, 0],
    [0, 0],
  ];
  for (const point of points) {
    const x = point.x - mean[0];
    const y = point.y - mean[1];
    covariance[0][0] += x * x;
    covariance[0][1] += x * y;
    covariance[1][0] += x * y;
    covariance[1][1] += y * y;
  }
  covariance[0][0] /= points.length - 1;
  covariance[0][1] /= points.length - 1;
  covariance[1][0] /= points.length - 1;
  covariance[1][1] /= points.length - 1;

  const a = covariance[0][0];
  const b = covariance[0][1];
  const d = covariance[1][1];
  const root = Math.sqrt((a - d) ** 2 + 4 * b * b);
  const eigenvalues: [number, number] = [
    Math.max(0, (a + d + root) / 2),
    Math.max(0, (a + d - root) / 2),
  ];
  let first: Vector;
  if (Math.abs(b) > 1e-10) {
    const raw: Vector = [eigenvalues[0] - d, b];
    const length = Math.hypot(raw[0], raw[1]);
    first = [raw[0] / length, raw[1] / length];
  } else {
    first = a >= d ? [1, 0] : [0, 1];
  }
  const second: Vector = [-first[1], first[0]];
  const totalVariance = eigenvalues[0] + eigenvalues[1];
  return {
    mean,
    covariance,
    eigenvalues,
    first,
    second,
    explained: totalVariance > 0 ? eigenvalues.map((value) => value / totalVariance) : [0.5, 0.5],
  };
}

function dot(first: Vector, second: Vector) {
  return first[0] * second[0] + first[1] * second[1];
}

export default function Ml5Sim() {
  const [angle, setAngle] = useState(30);
  const [spread, setSpread] = useState(0.35);
  const [count, setCount] = useState(100);
  const [showProjection, setShowProjection] = useState(true);
  const [extras, setExtras] = useState<Point[]>([]);
  const [sampleSeed, setSampleSeed] = useState(810);
  const basePoints = useMemo(
    () => makeCloud(count, angle, spread, 271),
    [count, angle, spread],
  );
  useEffect(() => {
    setExtras([]);
  }, [count, angle, spread]);
  const points = [...basePoints, ...extras];
  const result = useMemo(() => analyze(points), [points]);
  const firstProjection = useMemo(
    () =>
      points.map((point) => {
        const centered: Vector = [
          point.x - result.mean[0],
          point.y - result.mean[1],
        ];
        const score = dot(centered, result.first);
        return {
          x: result.mean[0] + score * result.first[0],
          y: result.mean[1] + score * result.first[1],
        };
      }),
    [points, result],
  );
  const reconstructionError =
    points.reduce((sum, point, index) => {
      const dx = point.x - firstProjection[index].x;
      const dy = point.y - firstProjection[index].y;
      return sum + dx * dx + dy * dy;
    }, 0) / points.length;

  const toX = (value: number) => 280 + (value / 4.2) * 240;
  const toY = (value: number) => 190 - (value / 4.2) * 160;
  const axisLength = Math.sqrt(result.eigenvalues[0]) * 2.8;
  const secondLength = Math.sqrt(result.eigenvalues[1]) * 2.8;

  const addSample = () => {
    const nextSeed = sampleSeed + 1;
    setSampleSeed(nextSeed);
    setExtras((current) => [
      ...current,
      ...makeCloud(1, angle, spread, nextSeed, basePoints.length + current.length),
    ]);
  };

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-5</p>
        <h2 className={common.title}>Principal Component Analysis</h2>
        <p className={common.subtitle}>Rotate and reshape a point cloud, compute its covariance eigenvectors, and see how a lower-dimensional projection trades detail for a compact representation.</p>
      </header>
      <section className={common.panel} aria-label="PCA controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml5-angle">Cloud angle: {angle}°
            <input id="ml5-angle" type="range" min="-90" max="90" step="5" value={angle} onChange={(event) => setAngle(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml5-spread">Spread ratio: {spread.toFixed(2)}
            <input id="ml5-spread" type="range" min="0.2" max="1" step="0.05" value={spread} onChange={(event) => setSpread(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml5-count">Number of points: {count}
            <input id="ml5-count" type="range" min="40" max="200" step="20" value={count} onChange={(event) => setCount(Number(event.target.value))} />
          </label>
          <label className={common.control}>
            <span>Projection lines</span>
            <span className={styles.toggle}><input type="checkbox" checked={showProjection} onChange={(event) => setShowProjection(event.target.checked)} /> Show PC1 projection</span>
          </label>
        </div>
        <div className={styles.sampleAction}>
          <button type="button" className={common.button} onClick={addSample}>Add a new sample</button>
          <span>{extras.length} new {extras.length === 1 ? "sample" : "samples"} added to the cloud</span>
        </div>
      </section>
      <div className={common.metrics}>
        <div className={common.metric}><span>PC1 explained variance</span><strong>{(result.explained[0] * 100).toFixed(1)}%</strong><small>Fraction along the largest-variance direction</small></div>
        <div className={common.metric}><span>PC2 explained variance</span><strong>{(result.explained[1] * 100).toFixed(1)}%</strong><small>Information retained by the second component</small></div>
        <div className={common.metric}><span>PC1 reconstruction error</span><strong>{reconstructionError.toFixed(3)}</strong><small>Mean squared distance after projecting to PC1</small></div>
      </div>
      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Principal component directions</h3><p>Axes pass through the data mean and follow covariance eigenvectors.</p></div></div>
          <svg className={common.plot} viewBox="0 0 560 390" role="img" aria-label="PCA scatter plot with principal component axes and optional projection lines">
            {[-2, 0, 2].map((tick) => <g key={tick}><line x1={toX(tick)} x2={toX(tick)} y1="18" y2="350" className={common.svgGrid} /><line x1="30" x2="530" y1={toY(tick)} y2={toY(tick)} className={common.svgGrid} /><text x={toX(tick)} y="369" textAnchor="middle" className={common.axisText}>{tick}</text></g>)}
            {showProjection && points.filter((_, index) => index % Math.ceil(points.length / 70) === 0).map((point) => {
              const projected = firstProjection[point.id];
              return <g key={`projection-${point.id}`}><line x1={toX(point.x)} y1={toY(point.y)} x2={toX(projected.x)} y2={toY(projected.y)} className={styles.projectionLine} /><circle cx={toX(projected.x)} cy={toY(projected.y)} r="2" className={styles.projectedPoint} /></g>;
            })}
            <line x1={toX(result.mean[0] - axisLength * result.first[0])} y1={toY(result.mean[1] - axisLength * result.first[1])} x2={toX(result.mean[0] + axisLength * result.first[0])} y2={toY(result.mean[1] + axisLength * result.first[1])} className={styles.pcOne} />
            <line x1={toX(result.mean[0] - secondLength * result.second[0])} y1={toY(result.mean[1] - secondLength * result.second[1])} x2={toX(result.mean[0] + secondLength * result.second[0])} y2={toY(result.mean[1] + secondLength * result.second[1])} className={styles.pcTwo} />
            {points.map((point) => <circle key={point.id} cx={toX(point.x)} cy={toY(point.y)} r="3.3" className={styles.dataPoint} />)}
            <circle cx={toX(result.mean[0])} cy={toY(result.mean[1])} r="5" className={styles.meanPoint} />
            <text x="525" y="22" textAnchor="end" className={styles.axisLabel}>PC1</text>
            <text x="525" y="39" textAnchor="end" className={styles.pc2Label}>PC2</text>
            <text x="530" y="369" textAnchor="end" className={common.axisText}>Feature 1</text>
          </svg>
          <div className={common.legend}>
            <span className={common.legendItem}><i className={styles.pcOneSwatch} /> PC1</span>
            <span className={common.legendItem}><i className={styles.pcTwoSwatch} /> PC2</span>
            <span className={common.legendItem}><i className={styles.dataSwatch} /> Samples</span>
          </div>
        </section>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Covariance matrix</h3><p>Eigenvectors of this matrix identify directions of variance.</p></div></div>
          <div className={styles.matrix} aria-label="Covariance matrix">
            <div>{result.covariance[0][0].toFixed(3)}</div>
            <div>{result.covariance[0][1].toFixed(3)}</div>
            <div>{result.covariance[1][0].toFixed(3)}</div>
            <div>{result.covariance[1][1].toFixed(3)}</div>
          </div>
          <div className={styles.eigenvalues}>
            <p><strong>λ₁:</strong> {result.eigenvalues[0].toFixed(3)} · direction ({result.first[0].toFixed(2)}, {result.first[1].toFixed(2)})</p>
            <p><strong>λ₂:</strong> {result.eigenvalues[1].toFixed(3)} · direction ({result.second[0].toFixed(2)}, {result.second[1].toFixed(2)})</p>
          </div>
          <div className={common.callout}>
            <strong>Projection loses information</strong>
            <p>Keeping only PC1 discards the PC2 component. The reconstruction error equals the average squared residual from that one-dimensional axis.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
