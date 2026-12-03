"use client";

import {
  useMemo,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import common from "../ml-common.module.css";
import styles from "./ml8sim.module.css";
import {
  clamp,
  formatPercent,
  makeBinaryDataset,
  splitData,
  type MlPoint,
} from "../ml-common";

type Model = { weights: number[]; losses: number[]; polynomial: boolean };
type AddMode = 0 | 1 | null;
const X_MIN = -2.4;
const X_MAX = 2.4;
const Y_MIN = -2.1;
const Y_MAX = 2.1;
const FEATURE_NAMES = ["Bias", "x1", "x2", "x1²", "x1 × x2", "x2²"];

function features(point: Pick<MlPoint, "x" | "y">, polynomial: boolean) {
  return polynomial
    ? [1, point.x, point.y, point.x * point.x, point.x * point.y, point.y * point.y]
    : [1, point.x, point.y];
}

function sigmoid(value: number) {
  return 1 / (1 + Math.exp(-clamp(value, -30, 30)));
}

function trainLogistic(
  samples: MlPoint[],
  learningRate: number,
  regularization: number,
  polynomial: boolean,
): Model {
  const width = polynomial ? 6 : 3;
  const weights = Array.from({ length: width }, () => 0);
  const losses: number[] = [];
  const epochs = 450;
  const data = samples.map((sample) => ({
    x: features(sample, polynomial),
    y: sample.label,
  }));

  for (let epoch = 0; epoch < epochs; epoch += 1) {
    const gradient = Array.from({ length: width }, () => 0);
    for (const sample of data) {
      const logit = sample.x.reduce(
        (sum, value, index) => sum + value * weights[index],
        0,
      );
      const error = sigmoid(logit) - sample.y;
      sample.x.forEach((value, index) => {
        gradient[index] += error * value;
      });
    }

    for (let index = 0; index < width; index += 1) {
      const penalty = index === 0 ? 0 : regularization * weights[index];
      weights[index] -=
        learningRate * (gradient[index] / data.length + penalty);
    }

    if (epoch % 5 === 0 || epoch === epochs - 1) {
      const loss =
        data.reduce((sum, sample) => {
          const logit = sample.x.reduce(
            (total, value, index) => total + value * weights[index],
            0,
          );
          const probability = clamp(sigmoid(logit), 1e-8, 1 - 1e-8);
          return (
            sum -
            sample.y * Math.log(probability) -
            (1 - sample.y) * Math.log(1 - probability)
          );
        }, 0) /
        data.length;
      losses.push(loss);
    }
  }
  return { weights, losses, polynomial };
}

function probability(model: Model, point: Pick<MlPoint, "x" | "y">) {
  return sigmoid(
    features(point, model.polynomial).reduce(
      (sum, value, index) => sum + value * model.weights[index],
      0,
    ),
  );
}

function pointFromClient(
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
) {
  const bounds = svg.getBoundingClientRect();
  const viewX = ((clientX - bounds.left) / bounds.width) * 560;
  const viewY = ((clientY - bounds.top) / bounds.height) * 390;
  return {
    x:
      X_MIN +
      clamp((viewX - 30) / 520, 0, 1) * (X_MAX - X_MIN),
    y:
      Y_MAX -
      clamp((viewY - 12) / 350, 0, 1) * (Y_MAX - Y_MIN),
  };
}

function toPoint(event: PointerEvent<SVGSVGElement>) {
  return pointFromClient(
    event.currentTarget,
    event.clientX,
    event.clientY,
  );
}

function colorForProbability(value: number) {
  const low = [61, 113, 145];
  const high = [162, 77, 100];
  const rgb = low.map((channel, index) =>
    Math.round(channel + (high[index] - channel) * value),
  );
  return `rgb(${rgb.join(",")})`;
}

function LossChart({ losses }: { losses: number[] }) {
  const width = 520;
  const height = 190;
  const max = Math.max(...losses, 0.1);
  const path = losses
    .map(
      (loss, index) =>
        `${index === 0 ? "M" : "L"} ${35 + (index / Math.max(1, losses.length - 1)) * 465} ${15 + (1 - loss / max) * 135}`,
    )
    .join(" ");
  return (
    <svg className={common.plot} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Logistic regression cross-entropy loss over training iterations">
      {[0, 0.5, 1].map((fraction) => <line key={fraction} x1="35" x2="500" y1={15 + fraction * 135} y2={15 + fraction * 135} className={common.svgGrid} />)}
      <path d={path} className={styles.lossPath} />
      <text x="500" y="177" textAnchor="end" className={common.axisText}>Training iteration</text>
    </svg>
  );
}

export default function Ml8Sim() {
  const basePoints = useMemo(
    () => makeBinaryDataset("separable", 48, 0.55, 802),
    [],
  );
  const split = useMemo(() => splitData(basePoints, 0.25, 117), [basePoints]);
  const [manualPoints, setManualPoints] = useState<MlPoint[]>([]);
  const [learningRate, setLearningRate] = useState(0.08);
  const [regularization, setRegularization] = useState(0.08);
  const [polynomial, setPolynomial] = useState(false);
  const [threshold, setThreshold] = useState(0.5);
  const [addMode, setAddMode] = useState<AddMode>(null);
  const training = [...split.train, ...manualPoints];
  const model = useMemo(
    () => trainLogistic(training, learningRate, regularization, polynomial),
    [training, learningRate, regularization, polynomial],
  );

  const scored = split.test.map((point) => ({
    actual: point.label,
    predicted: Number(probability(model, point) >= threshold),
  }));
  const confusion = {
    trueNegative: scored.filter((item) => item.actual === 0 && item.predicted === 0).length,
    falsePositive: scored.filter((item) => item.actual === 0 && item.predicted === 1).length,
    falseNegative: scored.filter((item) => item.actual === 1 && item.predicted === 0).length,
    truePositive: scored.filter((item) => item.actual === 1 && item.predicted === 1).length,
  };
  const precision =
    confusion.truePositive + confusion.falsePositive === 0
      ? 0
      : confusion.truePositive / (confusion.truePositive + confusion.falsePositive);
  const recall =
    confusion.truePositive + confusion.falseNegative === 0
      ? 0
      : confusion.truePositive / (confusion.truePositive + confusion.falseNegative);
  const testAccuracy =
    scored.filter((item) => item.actual === item.predicted).length / scored.length;

  const pointCells = Array.from({ length: 32 * 24 }, (_, index) => {
    const column = index % 32;
    const row = Math.floor(index / 32);
    const cellWidth = 520 / 32;
    const cellHeight = 350 / 24;
    const point = {
      x: X_MIN + ((column + 0.5) / 32) * (X_MAX - X_MIN),
      y: Y_MAX - ((row + 0.5) / 24) * (Y_MAX - Y_MIN),
    };
    const p = probability(model, point);
    return {
      index,
      column,
      row,
      x: 30 + column * cellWidth,
      y: 12 + row * cellHeight,
      width: cellWidth + 0.4,
      height: cellHeight + 0.4,
      p,
      label: Number(p >= threshold),
    };
  });
  const boundaries: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (const cell of pointCells) {
    const right = pointCells[cell.index + 1];
    const below = pointCells[cell.index + 32];
    if (cell.column < 31 && right && cell.label !== right.label) {
      boundaries.push({
        x1: cell.x + cell.width - 0.2,
        x2: cell.x + cell.width - 0.2,
        y1: cell.y,
        y2: cell.y + cell.height,
      });
    }
    if (cell.row < 23 && below && cell.label !== below.label) {
      boundaries.push({
        x1: cell.x,
        x2: cell.x + cell.width,
        y1: cell.y + cell.height - 0.2,
        y2: cell.y + cell.height - 0.2,
      });
    }
  }

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-8</p>
        <h2 className={common.title}>Logistic Regression</h2>
        <p className={common.subtitle}>Fit a probability model with gradient descent. Explore cross-entropy loss, regularization, polynomial features, and the precision–recall trade-off set by the decision threshold.</p>
      </header>
      <section className={common.panel} aria-label="Logistic regression controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml8-rate">Learning rate: {learningRate.toFixed(2)}
            <input id="ml8-rate" type="range" min="0.01" max="0.2" step="0.01" value={learningRate} onChange={(event) => setLearningRate(Number(event.target.value))} />
          </label>
          <label className={common.control} htmlFor="ml8-reg">L2 regularization: {regularization.toFixed(2)}
            <input id="ml8-reg" type="range" min="0" max="1" step="0.02" value={regularization} onChange={(event) => setRegularization(Number(event.target.value))} />
          </label>
          <label className={common.control}>
            <span>Polynomial features</span>
            <span className={styles.toggle}><input type="checkbox" checked={polynomial} onChange={(event) => setPolynomial(event.target.checked)} /> Include quadratic terms</span>
          </label>
          <label className={common.control} htmlFor="ml8-threshold">Decision threshold: {threshold.toFixed(2)}
            <input id="ml8-threshold" type="range" min="0.1" max="0.9" step="0.01" value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
            <small>Drag the slider to move the probability cutoff.</small>
          </label>
        </div>
        <div className={styles.drawControls}>
          <span>Add training points:</span>
          <button type="button" className={`${common.button} ${addMode === 0 ? common.buttonActive : ""}`} onClick={() => setAddMode(addMode === 0 ? null : 0)}>Class 0</button>
          <button type="button" className={`${common.button} ${addMode === 1 ? common.buttonActive : ""}`} onClick={() => setAddMode(addMode === 1 ? null : 1)}>Class 1</button>
          <button type="button" className={common.button} onClick={() => setManualPoints([])}>Clear added points</button>
        </div>
      </section>
      <div className={common.metrics}>
        <div className={common.metric}><span>Test accuracy</span><strong>{formatPercent(testAccuracy)}</strong><small>At threshold {threshold.toFixed(2)}</small></div>
        <div className={common.metric}><span>Precision</span><strong>{formatPercent(precision)}</strong><small>Of predicted positive points</small></div>
        <div className={common.metric}><span>Recall</span><strong>{formatPercent(recall)}</strong><small>Of actual positive points</small></div>
        <div className={common.metric}><span>Final cross-entropy</span><strong>{model.losses[model.losses.length - 1].toFixed(3)}</strong><small>{training.length} training samples</small></div>
      </div>
      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Probability heatmap</h3><p>Color intensity changes continuously with P(class 1); the dark contour is the selected cutoff.</p></div></div>
          <svg
            className={common.plot}
            viewBox="0 0 560 390"
            role="img"
            aria-label="Logistic regression probability heatmap and decision boundary"
            onClick={(event: MouseEvent<SVGSVGElement>) => {
              if (addMode === null) return;
              const point = pointFromClient(
                event.currentTarget,
                event.clientX,
                event.clientY,
              );
              setManualPoints((current) => [...current, { ...point, id: 10000 + current.length, label: addMode }]);
            }}
          >
            {pointCells.map((cell) => <rect key={cell.index} x={cell.x} y={cell.y} width={cell.width} height={cell.height} fill={colorForProbability(cell.p)} fillOpacity="0.72" />)}
            {boundaries.map((line, index) => <line key={index} {...line} className={styles.decisionEdge} />)}
            <rect x="30" y="12" width="520" height="350" className={styles.plotFrame} />
            {split.test.map((point) => <circle key={`test-${point.id}`} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r="4" fill="white" stroke={point.label === 0 ? "#3d7191" : "#a24d64"} strokeWidth="1.5" />)}
            {[...split.train, ...manualPoints].map((point) => <circle key={`train-${point.id}`} cx={30 + ((point.x - X_MIN) / (X_MAX - X_MIN)) * 520} cy={12 + ((Y_MAX - point.y) / (Y_MAX - Y_MIN)) * 350} r="3.5" fill={point.label === 0 ? "#3d7191" : "#a24d64"} stroke="white" strokeWidth="0.8" />)}
            <text x="550" y="382" textAnchor="end" className={common.axisText}>Feature x1</text>
            <text x="7" y="20" className={common.axisText}>x2</text>
          </svg>
          <div className={common.legend}>
            <span className={common.legendItem}><i className={common.swatch} style={{ background: "#3d7191" }} /> Class 0 / lower probability</span>
            <span className={common.legendItem}><i className={common.swatch} style={{ background: "#a24d64" }} /> Class 1 / higher probability</span>
            <span>White fill: held-out test point</span>
          </div>
          <p>Click the plot after choosing Class 0 or Class 1 to add a training sample; the model and heatmap retrain immediately.</p>
        </section>
        <section className={common.panel}>
          <div className={common.panelHeading}><div><h3>Training loss</h3><p>Batch gradient descent minimizes binary cross-entropy.</p></div></div>
          <LossChart losses={model.losses} />
          <div className={styles.weightList}>
            <h4>Learned weights</h4>
            {model.weights.map((weight, index) => (
              <div key={FEATURE_NAMES[index]}><span>{FEATURE_NAMES[index]}</span><strong>{weight.toFixed(3)}</strong></div>
            ))}
          </div>
          <div className={styles.confusion}>
            <h4>Test confusion matrix</h4>
            <span />
            <b>Predicted 0</b><b>Predicted 1</b>
            <b>Actual 0</b><span>{confusion.trueNegative}</span><span>{confusion.falsePositive}</span>
            <b>Actual 1</b><span>{confusion.falseNegative}</span><span>{confusion.truePositive}</span>
          </div>
        </section>
      </div>
      <aside className={common.callout}>
        <strong>Probability is not the final label</strong>
        <p>The sigmoid maps a score to a probability. Raising the threshold typically predicts fewer positives, which can increase precision while lowering recall. Quadratic features let the model form curved boundaries; L2 regularization discourages large weights.</p>
      </aside>
    </div>
  );
}
