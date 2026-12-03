
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./dl3sim.module.css";

type OptimizerName = "SGD" | "Momentum" | "RMSProp" | "Adam";

type Point = {
  x: number;
  y: number;
  loss: number;
};

const OPTIMIZERS: OptimizerName[] = [
  "SGD",
  "Momentum",
  "RMSProp",
  "Adam",
];

const COLORS: Record<OptimizerName, string> = {
  SGD: "#a34d62",
  Momentum: "#d18a45",
  RMSProp: "#528b82",
  Adam: "#6979b8",
};

function lossFunction(x: number, y: number) {
  return (
    0.5 * (x - 2) ** 2 +
    0.3 * (y + 1) ** 2 +
    0.12 * Math.sin(2 * x) * Math.cos(2 * y)
  );
}

function gradient(x: number, y: number) {
  return {
    x: x - 2 + 0.24 * Math.cos(2 * x) * Math.cos(2 * y),
    y: 0.6 * (y + 1) - 0.24 * Math.sin(2 * x) * Math.sin(2 * y),
  };
}

function train(
  optimizer: OptimizerName,
  learningRate: number,
  epochs: number,
): Point[] {
  let x = -3.5;
  let y = 3.2;

  let velocityX = 0;
  let velocityY = 0;

  let squareX = 0;
  let squareY = 0;

  let momentX = 0;
  let momentY = 0;

  let varianceX = 0;
  let varianceY = 0;

  const beta1 = 0.9;
  const beta2 = 0.999;
  const epsilon = 1e-8;

  const points: Point[] = [
    { x, y, loss: lossFunction(x, y) },
  ];

  for (let t = 1; t <= epochs; t++) {
    const g = gradient(x, y);

    let updateX = g.x;
    let updateY = g.y;

    if (optimizer === "Momentum") {
      velocityX = 0.9 * velocityX + g.x;
      velocityY = 0.9 * velocityY + g.y;

      updateX = velocityX;
      updateY = velocityY;
    }

    if (optimizer === "RMSProp") {
      squareX = 0.9 * squareX + 0.1 * g.x ** 2;
      squareY = 0.9 * squareY + 0.1 * g.y ** 2;

      updateX = g.x / (Math.sqrt(squareX) + epsilon);
      updateY = g.y / (Math.sqrt(squareY) + epsilon);
    }

    if (optimizer === "Adam") {
      momentX = beta1 * momentX + (1 - beta1) * g.x;
      momentY = beta1 * momentY + (1 - beta1) * g.y;

      varianceX = beta2 * varianceX + (1 - beta2) * g.x ** 2;
      varianceY = beta2 * varianceY + (1 - beta2) * g.y ** 2;

      const correctedMomentX = momentX / (1 - beta1 ** t);
      const correctedMomentY = momentY / (1 - beta1 ** t);

      const correctedVarianceX = varianceX / (1 - beta2 ** t);
      const correctedVarianceY = varianceY / (1 - beta2 ** t);

      updateX =
        correctedMomentX /
        (Math.sqrt(correctedVarianceX) + epsilon);

      updateY =
        correctedMomentY /
        (Math.sqrt(correctedVarianceY) + epsilon);
    }

    x -= learningRate * updateX;
    y -= learningRate * updateY;

    x = Math.max(-5, Math.min(5, x));
    y = Math.max(-5, Math.min(5, y));

    points.push({
      x,
      y,
      loss: lossFunction(x, y),
    });
  }

  return points;
}

function formatLoss(value: number) {
  return value.toFixed(4);
}

export default function Dl3Sim() {
  const [optimizer, setOptimizer] = useState<OptimizerName>("Adam");
  const [learningRate, setLearningRate] = useState(0.08);
  const [epochs, setEpochs] = useState(100);
  const [showComparison, setShowComparison] = useState(true);

  const [selectedStep, setSelectedStep] = useState(0);
  const [running, setRunning] = useState(false);

  const trajectories = useMemo(() => {
    const result = {} as Record<OptimizerName, Point[]>;

    OPTIMIZERS.forEach((name) => {
      result[name] = train(name, learningRate, epochs);
    });

    return result;
  }, [learningRate, epochs]);

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSelectedStep((current) => {
        if (current >= epochs) {
          setRunning(false);
          return epochs;
        }

        const next = current + 1;

        if (next >= epochs) {
          setRunning(false);
        }

        return next;
      });
    }, 55);

    return () => window.clearInterval(timer);
  }, [running, epochs]);

  const activePoints = trajectories[optimizer];
  const currentPoint = activePoints[selectedStep];
  const finalPoint = activePoints[epochs];

  const finished = selectedStep >= epochs;

  const plot = {
    left: 45,
    top: 18,
    width: 510,
    height: 300,
  };

  const toX = (x: number) =>
    plot.left + ((x + 5) / 10) * plot.width;

  const toY = (y: number) =>
    plot.top + ((5 - y) / 10) * plot.height;

  const toPath = (points: Point[]) =>
    points
      .map((point, index) => {
        const command = index === 0 ? "M" : "L";
        return `${command} ${toX(point.x)} ${toY(point.y)}`;
      })
      .join(" ");

  const comparisonRows = OPTIMIZERS.map((name) => ({
    name,
    finalLoss: trajectories[name][epochs].loss,
  })).sort((a, b) => a.finalLoss - b.finalLoss);

  function resetSimulation() {
    setRunning(false);
    setSelectedStep(0);
  }

  function runSimulation() {
    if (finished) {
      setSelectedStep(0);
    }

    setRunning(true);
  }

  function changeOptimizer(value: OptimizerName) {
    setRunning(false);
    setSelectedStep(0);
    setOptimizer(value);
  }

  function changeLearningRate(value: number) {
    setRunning(false);
    setSelectedStep(0);
    setLearningRate(value);
  }

  function changeEpochs(value: number) {
    setRunning(false);
    setSelectedStep(0);
    setEpochs(value);
  }

  return (
    <div className={styles.simulation}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-3</p>

          <h2>Optimizers and Learning Rate Comparison</h2>

          <p className={styles.intro}>
            Explore how different optimizers update model parameters
            to minimize a loss function.
          </p>
        </div>
      </header>

      <section className={styles.controls}>
        <div className={styles.controlGroup}>
          <label htmlFor="dl3-optimizer">Optimizer</label>

          <select
            id="dl3-optimizer"
            value={optimizer}
            disabled={running}
            onChange={(event) =>
              changeOptimizer(event.target.value as OptimizerName)
            }
          >
            {OPTIMIZERS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.rangeHeading}>
            <label htmlFor="dl3-lr">Learning rate</label>
            <strong>{learningRate.toFixed(3)}</strong>
          </div>

          <input
            id="dl3-lr"
            type="range"
            min="0.005"
            max="0.3"
            step="0.005"
            value={learningRate}
            disabled={running}
            onChange={(event) =>
              changeLearningRate(Number(event.target.value))
            }
          />

          <div className={styles.rangeEnds}>
            <span>0.005</span>
            <span>0.300</span>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.rangeHeading}>
            <label htmlFor="dl3-epochs">Training steps</label>
            <strong>{epochs}</strong>
          </div>

          <input
            id="dl3-epochs"
            type="range"
            min="20"
            max="200"
            step="10"
            value={epochs}
            disabled={running}
            onChange={(event) =>
              changeEpochs(Number(event.target.value))
            }
          />

          <div className={styles.rangeEnds}>
            <span>20</span>
            <span>200</span>
          </div>
        </div>

        <label className={styles.comparisonToggle}>
          <input
            type="checkbox"
            checked={showComparison}
            onChange={(event) =>
              setShowComparison(event.target.checked)
            }
          />
          Compare all optimizers after training
        </label>
      </section>

      <section className={styles.mainGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Optimization path</h3>

              <p>
                {running
                  ? "Training in progress..."
                  : finished
                    ? "Training completed"
                    : "Press Run to begin training"}
              </p>
            </div>

            <span
              className={styles.legendDot}
              style={{ background: COLORS[optimizer] }}
            />
          </div>

          <div className={styles.chartWrap}>
            <svg
              className={styles.chart}
              viewBox="0 0 590 350"
              role="img"
              aria-label="Two-dimensional optimization path chart"
            >
              <defs>
                <pattern
                  id="dl3-grid"
                  width="51"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 51 0 L 0 0 0 30"
                    fill="none"
                    stroke="#e8dfd8"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect
                x={plot.left}
                y={plot.top}
                width={plot.width}
                height={plot.height}
                fill="url(#dl3-grid)"
                stroke="#d9c9c0"
              />

              {showComparison &&
                finished &&
                OPTIMIZERS.filter((name) => name !== optimizer).map(
                  (name) => (
                    <path
                      key={name}
                      d={toPath(trajectories[name])}
                      fill="none"
                      stroke={COLORS[name]}
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      opacity="0.65"
                    />
                  ),
                )}

              <path
                d={toPath(activePoints.slice(0, selectedStep + 1))}
                fill="none"
                stroke={COLORS[optimizer]}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                cx={toX(activePoints[0].x)}
                cy={toY(activePoints[0].y)}
                r="5"
                fill="#7c6b61"
              />

              <circle
                cx={toX(currentPoint.x)}
                cy={toY(currentPoint.y)}
                r="7"
                fill={COLORS[optimizer]}
                stroke="#fff"
                strokeWidth="2"
              />

              <circle
                cx={toX(2)}
                cy={toY(-1)}
                r="7"
                fill="#3d806b"
                stroke="#fff"
                strokeWidth="2"
              />

              <text x="45" y="340" className={styles.axisLabel}>−5</text>
              <text x="295" y="340" className={styles.axisLabel}>0</text>
              <text x="545" y="340" className={styles.axisLabel}>5</text>
              <text x="12" y="22" className={styles.axisLabel}>5</text>
              <text x="12" y="170" className={styles.axisLabel}>0</text>
              <text x="12" y="318" className={styles.axisLabel}>−5</text>

              <text x="280" y="348" className={styles.axisTitle}>
                Parameter x
              </text>

              <text
                x="14"
                y="175"
                className={styles.axisTitle}
                transform="rotate(-90 14 175)"
              >
                Parameter y
              </text>
            </svg>
          </div>

          <div className={styles.chartLegend}>
            <span><i className={styles.startKey} /> Start</span>
            <span><i className={styles.currentKey} /> Current position</span>
            <span><i className={styles.minimumKey} /> Target minimum</span>
          </div>

          <div className={styles.stepControl}>
            <label htmlFor="dl3-step">
              Training progress
              <strong>{selectedStep} / {epochs}</strong>
            </label>

            <input
              id="dl3-step"
              type="range"
              min="0"
              max={epochs}
              value={selectedStep}
              disabled={running}
              onChange={(event) =>
                setSelectedStep(Number(event.target.value))
              }
            />

            <div className={styles.runControls}>
              {!running ? (
                <button
                  className={styles.runButton}
                  onClick={runSimulation}
                >
                  {finished
                    ? "Run Again"
                    : selectedStep > 0
                      ? "Resume"
                      : "Run"}
                </button>
              ) : (
                <button
                  className={styles.pauseButton}
                  onClick={() => setRunning(false)}
                >
                  Pause
                </button>
              )}

              <button
                className={styles.resetButton}
                onClick={resetSimulation}
              >
                Reset
              </button>

              <button
                className={styles.stepButton}
                disabled={running || finished}
                onClick={() =>
                  setSelectedStep((step) =>
                    Math.min(epochs, step + 1),
                  )
                }
              >
                Next Step
              </button>

              <button
                className={styles.stepButton}
                disabled={running || selectedStep === 0}
                onClick={() =>
                  setSelectedStep((step) =>
                    Math.max(0, step - 1),
                  )
                }
              >
                Previous Step
              </button>
            </div>
          </div>
        </div>

        <div className={styles.sideColumn}>
          <div className={styles.panel}>
            <h3>Current model state</h3>

            <div className={styles.metric}>
              <span>Current loss</span>
              <strong>{formatLoss(currentPoint.loss)}</strong>
            </div>

            <div className={styles.metric}>
              <span>Parameter x</span>
              <strong>{currentPoint.x.toFixed(3)}</strong>
            </div>

            <div className={styles.metric}>
              <span>Parameter y</span>
              <strong>{currentPoint.y.toFixed(3)}</strong>
            </div>

            <div className={styles.metric}>
              <span>Final loss</span>
              <strong>
                {finished ? formatLoss(finalPoint.loss) : "—"}
              </strong>
            </div>
          </div>

          <div className={styles.panel}>
            <h3>Optimizer idea</h3>

            {optimizer === "SGD" && (
              <p>
                <strong>SGD</strong> updates parameters using the
                current gradient. Each step follows the local
                downhill direction.
              </p>
            )}

            {optimizer === "Momentum" && (
              <p>
                <strong>Momentum</strong> combines the current
                gradient with a fraction of the previous update,
                helping movement build speed in consistent directions.
              </p>
            )}

            {optimizer === "RMSProp" && (
              <p>
                <strong>RMSProp</strong> adapts each parameter&apos;s
                step size using a moving average of squared gradients.
              </p>
            )}

            {optimizer === "Adam" && (
              <p>
                <strong>Adam</strong> combines momentum with adaptive
                per-parameter step sizes using moving averages of
                gradients and squared gradients.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Optimizer comparison</h3>
            <p>
              {finished
                ? `Final loss after ${epochs} training steps`
                : "Run the selected optimizer to unlock the comparison"}
            </p>
          </div>
        </div>

        {finished ? (
          <div className={styles.comparisonList}>
            {comparisonRows.map((row) => {
              const progress = Math.max(
                0,
                Math.min(100, (1 - row.finalLoss / 10) * 100),
              );

              return (
                <div className={styles.comparisonRow} key={row.name}>
                  <div className={styles.comparisonName}>
                    <span style={{ background: COLORS[row.name] }} />
                    <strong>{row.name}</strong>
                  </div>

                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{
                        width: `${progress}%`,
                        background: COLORS[row.name],
                      }}
                    />
                  </div>

                  <strong className={styles.lossValue}>
                    {formatLoss(row.finalLoss)}
                  </strong>
                </div>
              );
            })}
          </div>
        ) : (
          <p className={styles.note}>
            Complete a training run to see the final loss comparison
            for all four optimizers using the current learning rate
            and training steps.
          </p>
        )}

        <p className={styles.note}>
          Lower loss means the model is closer to a minimum. The best
          optimizer can change when the learning rate or training
          steps change.
        </p>
      </section>

      <section className={styles.learningCard}>
        <h3>Experiment and observe</h3>

        <ul>
          <li>Run each optimizer with the same learning rate.</li>
          <li>Pause training and inspect the current parameter values.</li>
          <li>Change the learning rate and run the experiment again.</li>
          <li>Compare the final loss values after training completes.</li>
        </ul>
      </section>
    </div>
  );
}
