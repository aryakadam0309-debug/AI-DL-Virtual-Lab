"use client";

import { useEffect, useMemo, useState, type PointerEvent } from "react";
import common from "../ml-common.module.css";
import styles from "./ml9sim.module.css";
import {
  clamp,
  formatPercent,
  makeBinaryDataset,
  splitData,
  type BinaryDatasetKind,
  type MlPoint,
} from "../ml-common";

type Kernel = "linear" | "polynomial" | "rbf";
type Model = { alphas: number[]; bias: number; training: MlPoint[] };
const X_MIN = -2.3;
const X_MAX = 2.3;
const Y_MIN = -2.1;
const Y_MAX = 2.1;

function kernelValue(
  first: Pick<MlPoint, "x" | "y">,
  second: Pick<MlPoint, "x" | "y">,
  kernel: Kernel,
  gamma: number,
) {
  const dot = first.x * second.x + first.y * second.y;
  if (kernel === "linear") return dot;
  if (kernel === "polynomial") return (gamma * dot + 1) ** 2;
  return Math.exp(-gamma * ((first.x - second.x) ** 2 + (first.y - second.y) ** 2));
}

function trainSvm(
  training: MlPoint[],
  kernel: Kernel,
  penalty: number,
  gamma: number,
): Model {
  const labels = training.map((point) => (point.label === 1 ? 1 : -1));
  const alphas = Array.from({ length: training.length }, () => 0);
  let bias = 0;
  const decisionAt = (point: MlPoint) =>
    training.reduce(
      (sum, sample, index) =>
        sum +
        alphas[index] *
          labels[index] *
          kernelValue(sample, point, kernel, gamma),
      bias,
    );
  let stablePasses = 0;
  let sweep = 0;

  while (stablePasses < 6 && sweep < 35) {
    let changes = 0;
    for (let firstIndex = 0; firstIndex < training.length; firstIndex += 1) {
      const first = training[firstIndex];
      const firstError = decisionAt(first) - labels[firstIndex];
      if (
        !(
          (labels[firstIndex] * firstError < -1e-3 &&
            alphas[firstIndex] < penalty - 1e-5) ||
          (labels[firstIndex] * firstError > 1e-3 &&
            alphas[firstIndex] > 1e-5)
        )
      ) {
        continue;
      }

      let secondIndex = -1;
      let secondError = 0;
      let largestDifference = -1;
      for (let candidate = 0; candidate < training.length; candidate += 1) {
        if (candidate === firstIndex) continue;
        const error = decisionAt(training[candidate]) - labels[candidate];
        const difference = Math.abs(firstError - error);
        if (difference > largestDifference) {
          largestDifference = difference;
          secondIndex = candidate;
          secondError = error;
        }
      }
      if (secondIndex < 0) continue;

      const second = training[secondIndex];
      const firstAlpha = alphas[firstIndex];
      const secondAlpha = alphas[secondIndex];
      let lower: number;
      let upper: number;
      if (labels[firstIndex] !== labels[secondIndex]) {
        lower = Math.max(0, secondAlpha - firstAlpha);
        upper = Math.min(penalty, penalty + secondAlpha - firstAlpha);
      } else {
        lower = Math.max(0, firstAlpha + secondAlpha - penalty);
        upper = Math.min(penalty, firstAlpha + secondAlpha);
      }
      if (Math.abs(upper - lower) < 1e-10) continue;

      const eta =
        2 * kernelValue(first, second, kernel, gamma) -
        kernelValue(first, first, kernel, gamma) -
        kernelValue(second, second, kernel, gamma);
      if (eta >= -1e-12) continue;

      const nextSecond = clamp(
        secondAlpha -
          (labels[secondIndex] * (firstError - secondError)) / eta,
        lower,
        upper,
      );
      if (Math.abs(nextSecond - secondAlpha) < 1e-5) continue;
      const nextFirst =
        firstAlpha +
        labels[firstIndex] *
          labels[secondIndex] *
          (secondAlpha - nextSecond);
      alphas[firstIndex] = nextFirst;
      alphas[secondIndex] = nextSecond;

      const firstBias =
        bias -
        firstError -
        labels[firstIndex] * (nextFirst - firstAlpha) *
          kernelValue(first, first, kernel, gamma) -
        labels[secondIndex] * (nextSecond - secondAlpha) *
          kernelValue(first, second, kernel, gamma);
      const secondBias =
        bias -
        secondError -
        labels[firstIndex] * (nextFirst - firstAlpha) *
          kernelValue(first, second, kernel, gamma) -
        labels[secondIndex] * (nextSecond - secondAlpha) *
          kernelValue(second, second, kernel, gamma);
      if (nextFirst > 1e-5 && nextFirst < penalty - 1e-5) bias = firstBias;
      else if (nextSecond > 1e-5 && nextSecond < penalty - 1e-5) bias = secondBias;
      else bias = (firstBias + secondBias) / 2;
      changes += 1;
    }
    stablePasses = changes === 0 ? stablePasses + 1 : 0;
    sweep += 1;
  }
  return { alphas, bias, training };
}

function decision(
  model: Model,
  point: Pick<MlPoint, "x" | "y">,
  kernel: Kernel,
  gamma: number,
) {
  return model.training.reduce(
    (sum, sample, index) =>
      sum +
      model.alphas[index] *
        (sample.label === 1 ? 1 : -1) *
        kernelValue(sample, point, kernel, gamma),
    model.bias,
  );
}

function svgPoint(event: PointerEvent<SVGSVGElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  return {
    x:
      X_MIN +
      clamp(
        ((event.clientX - bounds.left) / bounds.width * 560 - 30) / 520,
        0,
        1,
      ) *
        (X_MAX - X_MIN),
    y:
      Y_MAX -
      clamp(
        ((event.clientY - bounds.top) / bounds.height * 390 - 12) / 350,
        0,
        1,
      ) *
        (Y_MAX - Y_MIN),
  };
}

function getContourLines(values: number[][], level: number) {
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const columns = values[0].length;
  const rows = values.length;
  const cellWidth = 520 / columns;
  const cellHeight = 350 / rows;
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const value = values[row][column];
      if (column < columns - 1 && (value - level) * (values[row][column + 1] - level) <= 0) {
        lines.push({
          x1: 30 + (column + 1) * cellWidth,
          x2: 30 + (column + 1) * cellWidth,
          y1: 12 + row * cellHeight,
          y2: 12 + (row + 1) * cellHeight,
        });
      }
      if (row < rows - 1 && (value - level) * (values[row + 1][column] - level) <= 0) {
        lines.push({
          x1: 30 + column * cellWidth,
          x2: 30 + (column + 1) * cellWidth,
          y1: 12 + (row + 1) * cellHeight,
          y2: 12 + (row + 1) * cellHeight,
        });
      }
    }
  }
  return lines;
}

export default function Ml9Sim() {
  const [dataset, setDataset] = useState<BinaryDatasetKind>("separable");
  const basePoints = useMemo(() => {
    if (dataset === "circles") return makeBinaryDataset(dataset, 45, 0.1, 120);
    if (dataset === "overlap") return makeBinaryDataset(dataset, 45, 0.75, 120);
    return makeBinaryDataset(dataset, 45, 0.3, 120);
  }, [dataset]);
  const [points, setPoints] = useState(basePoints);
  const [kernel, setKernel] = useState<Kernel>("linear");
  const [penalty, setPenalty] = useState(2);
  const [gamma, setGamma] = useState(0.7);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  useEffect(() => setPoints(basePoints), [basePoints]);
  const { train, test } = useMemo(() => splitData(points, 0.25, 551), [points]);
  const model = useMemo(
    () => trainSvm(train, kernel, penalty, gamma),
    [train, kernel, penalty, gamma],
  );
  const supportIds = new Set(
    model.training
      .filter((_, index) => model.alphas[index] > 1e-4)
      .map((point) => point.id),
  );
  const trainingAccuracy =
    train.filter(
      (point) => Number(decision(model, point, kernel, gamma) >= 0) === point.label,
    ).length / train.length;
  const testAccuracy =
    test.filter(
      (point) => Number(decision(model, point, kernel, gamma) >= 0) === point.label,
    ).length / test.length;

  const surfaceRows = Array.from({ length: 24 }, (_, row) =>
    Array.from({ length: 32 }, (_, column) => {
      const point = {
        x: X_MIN + ((column + 0.5) / 32) * (X_MAX - X_MIN),
        y: Y_MAX - ((row + 0.5) / 24) * (Y_MAX - Y_MIN),
      };
      return decision(model, point, kernel, gamma);
    }),
  );
  const marginLines = [
    ...getContourLines(surfaceRows, -1).map((line) => ({ ...line, key: "left" })),
    ...getContourLines(surfaceRows, 0).map((line) => ({ ...line, key: "boundary" })),
    ...getContourLines(surfaceRows, 1).map((line) => ({ ...line, key: "right" })),
  ];

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-9</p>
        <h2 className={common.title}>Support Vector Machine</h2>
        <p className={common.subtitle}>Find a maximum-margin separator. Compare kernel functions and move a sample to see how support vectors influence the learned boundary.</p>
      </header>
      <section className={common.panel} aria-label="SVM controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml9-data">Dataset
            <select id="ml9-data" value={dataset} onChange={(event) => setDataset(event.target.value as BinaryDatasetKind)}>
              <option value="separable">Separable classes</option>
              <option value="overlap">Overlapping classes</option>
              <option value="circles">Concentric circles</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml9-kernel">Kernel
            <select id="ml9-kernel" value={kernel} onChange={(event) => setKernel(event.target.value as Kernel)}>
              <option value="linear">Linear</option>
              <option value="polynomial">Polynomial (degree 2)</option>
              <option value="rbf">RBF</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml9-c">Regularization C: {penalty.toFixed(1)}
            <input id="ml9-c" type="range" min="0.2" max="8" step="0.2" value={penalty} onChange={(event) => setPenalty(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml9-gamma">Gamma: {gamma.toFixed(1)}
            <input id="ml9-gamma" type="range" min="0.1" max="2.5" step="0.1" value={gamma} onChange={(event) => setGamma(Number(event.target.value))} />
          </label>
        </div>
      </section>
      <div className={common.metrics}>
        <div className={common.metric}><span>Support vectors</span><strong>{supportIds.size}</strong><small>Training points with nonzero α</small></div>
        <div className={common.metric}><span>Training accuracy</span><strong>{formatPercent(trainingAccuracy)}</strong><small>Current fitted model</small></div>
        <div className={common.metric}><span>Test accuracy</span><strong>{formatPercent(testAccuracy)}</strong><small>Held-out generated examples</small></div>
      </div>
      <section className={common.panel}>
        <div className={common.panelHeading}><div><h3>Decision boundary and margin</h3><p>Drag any sample; the SVM is retrained from the updated dataset.</p></div></div>
        <svg
          className={`${common.plot} ${styles.interactivePlot}`}
          viewBox="0 0 560 390"
          role="img"
          aria-label="SVM decision regions, margin contours, and draggable training samples"
          onPointerMove={(event) => {
            if (draggedId === null) return;
            const point = svgPoint(event);
            setPoints((current) => current.map((sample) => sample.id === draggedId ? { ...sample, ...point } : sample));
          }}
          onPointerUp={() => setDraggedId(null)}
          onPointerCancel={() => setDraggedId(null)}
        >
          {Array.from({ length: 32 * 24 }, (_, index) => {
            const column = index % 32;
            const row = Math.floor(index / 32);
            const value = surfaceRows[row][column];
            return <rect key={index} x={30 + column * (520 / 32)} y={12 + row * (350 / 24)} width={520 / 32 + 0.4} height={350 / 24 + 0.4} fill={value >= 0 ? "#f1e1e6" : "#e4edf3"} />;
          })}
          {marginLines.map(({ key, ...line }, index) => <line key={`${key}-${index}`} {...line} className={key === "boundary" ? styles.boundaryLine : styles.marginLine} />)}
          <rect x="30" y="12" width="520" height="350" className={styles.plotFrame} />
          {test.map((point) => <circle key={`test-${point.id}`} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r="4" fill="white" stroke={point.label === 0 ? "#3d7191" : "#a24d64"} strokeWidth="1.5" />)}
          {train.map((point) => (
            <circle
              key={point.id}
              data-point-id={point.id}
              cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520}
              cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350}
              r={supportIds.has(point.id) ? 7 : 4}
              fill={point.label === 0 ? "#3d7191" : "#a24d64"}
              stroke={supportIds.has(point.id) ? "#262027" : "white"}
              strokeWidth={supportIds.has(point.id) ? 2 : 1}
              onPointerDown={(event) => {
                event.stopPropagation();
                setDraggedId(point.id);
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
            />
          ))}
          <text x="550" y="382" textAnchor="end" className={common.axisText}>Feature x1</text>
          <text x="7" y="20" className={common.axisText}>x2</text>
        </svg>
        <div className={common.legend}>
          <span className={common.legendItem}><i className={common.swatch} style={{ background: "#3d7191" }} /> Class 0</span>
          <span className={common.legendItem}><i className={common.swatch} style={{ background: "#a24d64" }} /> Class 1</span>
          <span>Thick line: decision boundary · dashed: ±1 margin · dark ring: support vector</span>
        </div>
      </section>
      <aside className={common.callout}>
        <strong>How the controls affect the margin</strong>
        <p>C controls the penalty for classification errors: a large C favors fitting training points, while a smaller C permits a wider margin. Gamma changes the reach of RBF and polynomial kernel responses. Nonlinear kernels can fit curved groups that a linear separator cannot.</p>
      </aside>
    </div>
  );
}
