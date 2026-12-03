
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./dl4sim.module.css";

type Regularization = "none" | "l1" | "l2";

type Point = {
  x: number;
  y: number;
};

type Snapshot = {
  epoch: number;
  trainLoss: number;
  validationLoss: number;
  weights: number[];
};

const TOTAL_EPOCHS = 300;
const LEARNING_RATE = 0.025;

function seededRandom(seed: number) {
  let value = seed;

  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function createDataset(): { train: Point[]; validation: Point[] } {
  const random = seededRandom(42);
  const points: Point[] = [];

  for (let i = 0; i < 70; i++) {
    const x = -1 + (2 * i) / 69;
    const noise = (random() - 0.5) * 0.28;
    const y = Math.sin(x * Math.PI * 1.3) * 0.65 + noise;

    points.push({ x, y });
  }

  const shuffled = [...points].sort(() => random() - 0.5);

  return {
    train: shuffled.slice(0, 50),
    validation: shuffled.slice(50),
  };
}

function predict(weights: number[], x: number) {
  return weights.reduce(
    (sum, weight, index) => sum + weight * Math.pow(x, index),
    0,
  );
}

function calculateLoss(
  weights: number[],
  points: Point[],
  regularization: Regularization,
  lambda: number,
) {
  const dataLoss =
    points.reduce((sum, point) => {
      const error = predict(weights, point.x) - point.y;
      return sum + error * error;
    }, 0) / points.length;

  const penalty = weights.slice(1).reduce((sum, weight) => {
    if (regularization === "l1") return sum + Math.abs(weight);
    if (regularization === "l2") return sum + weight * weight;
    return sum;
  }, 0);

  return dataLoss + lambda * penalty;
}

function trainModel(
  degree: number,
  regularization: Regularization,
  lambda: number,
  train: Point[],
  validation: Point[],
): Snapshot[] {
  let weights: number[] = Array.from(
    { length: degree + 1 },
    (_, index) => (index === 0 ? 0 : 0.01),
  );

  const snapshots: Snapshot[] = [];

  for (let epoch = 0; epoch <= TOTAL_EPOCHS; epoch++) {
    const trainLoss = calculateLoss(weights, train, regularization, lambda);
    const validationLoss = calculateLoss(
      weights,
      validation,
      regularization,
      lambda,
    );

    if (epoch % 2 === 0 || epoch === TOTAL_EPOCHS) {
      snapshots.push({
        epoch,
        trainLoss,
        validationLoss,
        weights: [...weights],
      });
    }

    const gradients = weights.map((_, index) => {
      let gradient = 0;

      for (const point of train) {
        const error = predict(weights, point.x) - point.y;
        gradient += (2 / train.length) * error * Math.pow(point.x, index);
      }

      if (index > 0 && regularization === "l1") {
        gradient += lambda * Math.sign(weights[index]);
      }

      if (index > 0 && regularization === "l2") {
        gradient += 2 * lambda * weights[index];
      }

      return gradient;
    });

    weights = weights.map(
      (weight, index) => weight - LEARNING_RATE * gradients[index],
    );
  }

  return snapshots;
}

function getCurvePath(weights: number[], width: number, height: number) {
  const points = Array.from({ length: 100 }, (_, index) => {
    const x = -1 + (2 * index) / 99;
    const y = predict(weights, x);

    const px = ((x + 1) / 2) * width;
    const py = height / 2 - y * (height * 0.38);

    return `${index === 0 ? "M" : "L"} ${px} ${py}`;
  });

  return points.join(" ");
}

function LossChart({
  history,
  currentEpoch,
}: {
  history: Snapshot[];
  currentEpoch: number;
}) {
  const visible = history.filter((item) => item.epoch <= currentEpoch);

  if (visible.length < 2) {
    return (
      <div className={styles.emptyChart}>
        Press Run to generate the loss curves.
      </div>
    );
  }

  const width = 600;
  const height = 220;
  const maxLoss = Math.max(
    0.1,
    ...visible.flatMap((item) => [
      item.trainLoss,
      item.validationLoss,
    ]),
  );

  const makePath = (key: "trainLoss" | "validationLoss") =>
    visible
      .map((item, index) => {
        const x = (index / (visible.length - 1)) * width;
        const y = height - (item[key] / maxLoss) * (height - 15);

        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Training and validation loss over epochs"
    >
      {[0.25, 0.5, 0.75].map((fraction) => (
        <line
          key={fraction}
          x1="0"
          x2={width}
          y1={height * fraction}
          y2={height * fraction}
          className={styles.gridLine}
        />
      ))}

      <path d={makePath("trainLoss")} className={styles.trainLine} />
      <path
        d={makePath("validationLoss")}
        className={styles.validationLine}
      />
    </svg>
  );
}

export default function Dl4Sim() {
  const dataset = useMemo(() => createDataset(), []);

  const [degree, setDegree] = useState(3);
  const [regularization, setRegularization] =
    useState<Regularization>("none");
  const [lambda, setLambda] = useState(0.01);

  const [history, setHistory] = useState<Snapshot[]>([]);
  const [epochIndex, setEpochIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const current = history[epochIndex];

  const preparedHistory = useMemo(
    () =>
      trainModel(
        degree,
        regularization,
        lambda,
        dataset.train,
        dataset.validation,
      ),
    [degree, regularization, lambda, dataset],
  );

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setEpochIndex((previous) => {
        if (previous >= history.length - 1) {
          setRunning(false);
          setCompleted(true);
          return previous;
        }

        return previous + 1;
      });
    }, 35);

    return () => window.clearInterval(timer);
  }, [running, history.length]);

  function reset() {
    setRunning(false);
    setCompleted(false);
    setEpochIndex(0);
    setHistory([]);
  }

  function runTraining() {
    if (history.length === 0) {
      setHistory(preparedHistory);
      setEpochIndex(0);
    }

    setCompleted(false);
    setRunning(true);
  }

  function restartWithSettings(update: () => void) {
    reset();
    update();
  }

  const modelPath = current
    ? getCurvePath(current.weights, 600, 260)
    : "";

  const maxEpoch = history.length
    ? history[history.length - 1].epoch
    : TOTAL_EPOCHS;

  const fitStatus =
    !current
      ? "Not trained yet"
      : current.trainLoss > 0.12
        ? "Possible underfitting"
        : current.validationLoss > current.trainLoss * 1.8
          ? "Possible overfitting"
          : "Reasonable fit";

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-4</p>
          <h2>Overfitting and Regularization</h2>
          <p>
            Explore how model complexity and regularization affect
            training and validation performance.
          </p>
        </div>

        <span className={styles.status}>
          {running ? "Training" : completed ? "Completed" : "Ready"}
        </span>
      </header>

      <section className={styles.controls}>
        <div className={styles.controlGroup}>
          <label htmlFor="degree">
            Model complexity
            <strong>Degree {degree}</strong>
          </label>
          <input
            id="degree"
            type="range"
            min="1"
            max="10"
            value={degree}
            disabled={running}
            onChange={(event) =>
              restartWithSettings(() =>
                setDegree(Number(event.target.value)),
              )
            }
          />
          <div className={styles.rangeLabels}>
            <span>Simple</span>
            <span>Complex</span>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor="regularization">Regularization</label>
          <select
            id="regularization"
            value={regularization}
            disabled={running}
            onChange={(event) =>
              restartWithSettings(() =>
                setRegularization(event.target.value as Regularization),
              )
            }
          >
            <option value="none">None</option>
            <option value="l1">L1 Regularization</option>
            <option value="l2">L2 Regularization</option>
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor="lambda">
            Regularization strength
            <strong>{lambda.toFixed(3)}</strong>
          </label>
          <input
            id="lambda"
            type="range"
            min="0"
            max="0.2"
            step="0.005"
            value={lambda}
            disabled={running || regularization === "none"}
            onChange={(event) =>
              restartWithSettings(() =>
                setLambda(Number(event.target.value)),
              )
            }
          />
          <div className={styles.rangeLabels}>
            <span>Weak</span>
            <span>Strong</span>
          </div>
        </div>
      </section>

      <section className={styles.actionBar}>
        <div className={styles.actions}>
          {!running ? (
            <button className={styles.primaryButton} onClick={runTraining}>
              {completed
                ? "Run Again"
                : history.length
                  ? "Resume"
                  : "Run Training"}
            </button>
          ) : (
            <button
              className={styles.primaryButton}
              onClick={() => setRunning(false)}
            >
              Pause
            </button>
          )}

          <button className={styles.secondaryButton} onClick={reset}>
            Reset
          </button>

          <button
            className={styles.secondaryButton}
            disabled={!history.length || epochIndex >= history.length - 1}
            onClick={() => {
              setRunning(false);
              setEpochIndex((value) =>
                Math.min(value + 1, history.length - 1),
              );
            }}
          >
            Next Step
          </button>
        </div>

        <div className={styles.epochInfo}>
          Epoch <strong>{current?.epoch ?? 0}</strong> / {maxEpoch}
        </div>
      </section>

      <section className={styles.progressTrack}>
        <div
          className={styles.progressFill}
          style={{
            width: `${
              current ? (current.epoch / TOTAL_EPOCHS) * 100 : 0
            }%`,
          }}
        />
      </section>

      <div className={styles.mainGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Model Fit</h3>
              <p>How closely does the model follow the data?</p>
            </div>
            <span className={styles.smallTag}>{fitStatus}</span>
          </div>

          <svg
            className={styles.fitChart}
            viewBox="0 0 600 260"
            role="img"
            aria-label="Data points and model prediction curve"
          >
            <line
              x1="0"
              y1="130"
              x2="600"
              y2="130"
              className={styles.axis}
            />

            {dataset.train.map((point, index) => (
              <circle
                key={`train-${index}`}
                cx={((point.x + 1) / 2) * 600}
                cy={130 - point.y * 98}
                r="4"
                className={styles.trainPoint}
              />
            ))}

            {dataset.validation.map((point, index) => (
              <circle
                key={`validation-${index}`}
                cx={((point.x + 1) / 2) * 600}
                cy={130 - point.y * 98}
                r="4"
                className={styles.validationPoint}
              />
            ))}

            {current && (
              <path
                d={modelPath}
                transform="translate(0, -0)"
                className={styles.modelLine}
              />
            )}
          </svg>

          <div className={styles.legend}>
            <span><i className={styles.trainDot} /> Training data</span>
            <span><i className={styles.validationDot} /> Validation data</span>
            <span><i className={styles.modelDot} /> Model prediction</span>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Training Progress</h3>
              <p>Loss measured during training</p>
            </div>
          </div>

          <LossChart history={history} currentEpoch={current?.epoch ?? 0} />

          <div className={styles.legend}>
            <span><i className={styles.trainDot} /> Training loss</span>
            <span><i className={styles.validationDot} /> Validation loss</span>
          </div>
        </section>
      </div>

      <section className={styles.metrics}>
        <div className={styles.metricCard}>
          <span>Training loss</span>
          <strong>{current ? current.trainLoss.toFixed(4) : "—"}</strong>
        </div>

        <div className={styles.metricCard}>
          <span>Validation loss</span>
          <strong>
            {current ? current.validationLoss.toFixed(4) : "—"}
          </strong>
        </div>

        <div className={styles.metricCard}>
          <span>Model degree</span>
          <strong>{degree}</strong>
        </div>

        <div className={styles.metricCard}>
          <span>Regularization</span>
          <strong>{regularization.toUpperCase()}</strong>
        </div>
      </section>

      <section className={styles.explanation}>
        <h3>What should you observe?</h3>

        <div className={styles.explanationGrid}>
          <article>
            <h4>Underfitting</h4>
            <p>
              A model that is too simple may fail to capture the
              underlying pattern. Both training and validation loss
              can remain high.
            </p>
          </article>

          <article>
            <h4>Overfitting</h4>
            <p>
              A highly complex model can fit training noise. Training
              loss may fall while validation loss remains high or rises.
            </p>
          </article>

          <article>
            <h4>Regularization</h4>
            <p>
              L1 and L2 add a penalty to model weights. This can
              discourage overly complex fits and improve generalization.
            </p>
          </article>
        </div>
      </section>

      <p className={styles.note}>
        Educational simulation using a polynomial model and synthetic
        data. The curves illustrate the concepts; results depend on
        the selected model settings.
      </p>
    </div>
  );
}
