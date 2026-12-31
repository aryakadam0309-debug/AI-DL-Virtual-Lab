"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./sc3sim.module.css";

type Algorithm = "Perceptron" | "ADALINE";

interface DataPoint {
  x1: number;
  x2: number;
  label: number; // 1 or -1
}

export function Sc3Sim() {
  const [algorithm, setAlgorithm] = useState<Algorithm>("Perceptron");
  const [learningRate, setLearningRate] = useState<number>(0.1);
  const [weights, setWeights] = useState<[number, number, number]>([0.5, 0.5, 0]);
  const [epoch, setEpoch] = useState<number>(0);
  const [maxEpochs, setMaxEpochs] = useState<number>(50);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingHistory, setTrainingHistory] = useState<{ epoch: number; weights: number[]; error: number }[]>([]);

  // Animation state
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationStage, setAnimationStage] = useState<number>(0); // 0: idle, 1: input, 2: weights, 3: sum, 4: activation, 5: error, 6: update
  const [currentPointIndex, setCurrentPointIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sample dataset: Linearly separable points
  const dataset: DataPoint[] = [
    { x1: 0.5, x2: 1.5, label: 1 },
    { x1: 1.0, x2: 2.0, label: 1 },
    { x1: 1.5, x2: 1.0, label: 1 },
    { x1: 2.0, x2: 2.5, label: 1 },
    { x1: 0.5, x2: 0.5, label: -1 },
    { x1: 1.0, x2: 0.3, label: -1 },
    { x1: 1.5, x2: 0.2, label: -1 },
    { x1: 2.0, x2: 0.5, label: -1 },
  ];

  const activationFunction = (x: number): number => {
    return algorithm === "Perceptron" ? (x >= 0 ? 1 : -1) : x;
  };

  const predict = (x1: number, x2: number, w: [number, number, number]): number => {
    const net = w[0] * x1 + w[1] * x2 + w[2];
    return activationFunction(net);
  };

  const trainOneEpoch = () => {
    let newWeights = [...weights] as [number, number, number];
    let totalError = 0;

    dataset.forEach((point) => {
      const net = newWeights[0] * point.x1 + newWeights[1] * point.x2 + newWeights[2];
      const output = activationFunction(net);
      const error = point.label - output;

      if (algorithm === "Perceptron") {
        if (error !== 0) {
          newWeights[0] += learningRate * error * point.x1;
          newWeights[1] += learningRate * error * point.x2;
          newWeights[2] += learningRate * error;
        }
      } else {
        newWeights[0] += learningRate * error * point.x1;
        newWeights[1] += learningRate * error * point.x2;
        newWeights[2] += learningRate * error;
      }

      totalError += Math.abs(error);
    });

    setWeights(newWeights);
    setEpoch((prev) => prev + 1);
    setTrainingHistory((prev) => [
      ...prev,
      { epoch: epoch + 1, weights: [...newWeights], error: totalError },
    ]);

    return totalError === 0;
  };

  const handleTrain = () => {
    if (isTraining) return;
    setIsTraining(true);
  };

  useEffect(() => {
    if (!isTraining) return;

    const interval = setInterval(() => {
      if (epoch >= maxEpochs) {
        setIsTraining(false);
        return;
      }

      const converged = trainOneEpoch();
      if (converged) {
        setIsTraining(false);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isTraining, epoch, maxEpochs]);

  const reset = () => {
    setWeights([0.5, 0.5, 0]);
    setEpoch(0);
    setTrainingHistory([]);
    setIsTraining(false);
    resetAnimation();
  };

  // Animation control functions
  const startAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setAnimationStage(1);
    setCurrentPointIndex(0);
    setIsPaused(false);
  };

  const pauseAnimation = () => {
    setIsPaused(true);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }
  };

  const resumeAnimation = () => {
    if (!isAnimating) return;
    setIsPaused(false);
  };

  const stepAnimation = () => {
    setAnimationStage((prev) => Math.min(prev + 1, 6));
  };

  const resetAnimation = () => {
    setIsAnimating(false);
    setAnimationStage(0);
    setCurrentPointIndex(0);
    setIsPaused(false);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }
  };

  // Animation effect
  useEffect(() => {
    if (!isAnimating || isPaused || currentPointIndex >= dataset.length) return;

    const currentPoint = dataset[currentPointIndex];
    const net = weights[0] * currentPoint.x1 + weights[1] * currentPoint.x2 + weights[2];
    const output = activationFunction(net);
    const error = currentPoint.label - output;

    if (animationStage === 1) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(2), 800);
    } else if (animationStage === 2) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(3), 1000);
    } else if (animationStage === 3) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(4), 800);
    } else if (animationStage === 4) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(5), 800);
    } else if (animationStage === 5) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(6), 1000);
    } else if (animationStage === 6) {
      // Update weights if needed
      if ((algorithm === "Perceptron" && error !== 0) || algorithm === "ADALINE") {
        const newWeights: [number, number, number] = [
          weights[0] + learningRate * error * currentPoint.x1,
          weights[1] + learningRate * error * currentPoint.x2,
          weights[2] + learningRate * error,
        ];
        setWeights(newWeights);
      }

      animationTimerRef.current = setTimeout(() => {
        if (currentPointIndex < dataset.length - 1) {
          setCurrentPointIndex((prev) => prev + 1);
          setAnimationStage(1);
        } else {
          setEpoch((prev) => prev + 1);
          setIsAnimating(false);
          setAnimationStage(0);
        }
      }, 800);
    }

    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, [isAnimating, isPaused, animationStage, currentPointIndex, weights, algorithm, learningRate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, []);

  // Calculate decision boundary
  const getDecisionBoundary = () => {
    // w1*x1 + w2*x2 + b = 0 => x2 = -(w1*x1 + b) / w2
    if (weights[1] === 0) return null;
    const x1_start = 0;
    const x1_end = 3;
    const x2_start = -(weights[0] * x1_start + weights[2]) / weights[1];
    const x2_end = -(weights[0] * x1_end + weights[2]) / weights[1];
    return { x1_start, x2_start, x1_end, x2_end };
  };

  const boundary = getDecisionBoundary();
  const currentPoint = dataset[currentPointIndex];
  const currentNet = weights[0] * currentPoint.x1 + weights[1] * currentPoint.x2 + weights[2];
  const currentOutput = activationFunction(currentNet);
  const currentError = currentPoint.label - currentOutput;

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.section}>
          <h3>Select Algorithm</h3>
          <div className={styles.buttons}>
            <button
              className={algorithm === "Perceptron" ? styles.activeButton : styles.button}
              onClick={() => { setAlgorithm("Perceptron"); reset(); }}
            >
              Perceptron
            </button>
            <button
              className={algorithm === "ADALINE" ? styles.activeButton : styles.button}
              onClick={() => { setAlgorithm("ADALINE"); reset(); }}
            >
              ADALINE
            </button>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Parameters</h3>
          <div className={styles.label}>
            Learning Rate (η): {learningRate.toFixed(2)}
            <input
              type="range"
              min="0.01"
              max="0.5"
              step="0.01"
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
              className={styles.slider}
            />
          </div>
          <div className={styles.label}>
            Max Epochs: {maxEpochs}
            <input
              type="range"
              min="10"
              max="100"
              step="10"
              value={maxEpochs}
              onChange={(e) => setMaxEpochs(parseInt(e.target.value))}
              className={styles.slider}
            />
          </div>
        </div>

        <div className={styles.section}>
          <h3>Current Weights</h3>
          <div className={styles.weights}>
            <div>w₁ = <strong>{weights[0].toFixed(3)}</strong></div>
            <div>w₂ = <strong>{weights[1].toFixed(3)}</strong></div>
            <div>bias = <strong>{weights[2].toFixed(3)}</strong></div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Training Controls</h3>
          <div className={styles.buttonGroup}>
            <button onClick={handleTrain} disabled={isTraining} className={styles.button}>
              {isTraining ? "Training..." : "Train All"}
            </button>
            <button onClick={reset} className={styles.button}>
              Reset
            </button>
          </div>
          <div className={styles.status}>
            <div>Epoch: <strong>{epoch}</strong> / {maxEpochs}</div>
            <div>Total Error: <strong>{trainingHistory.length > 0 ? trainingHistory[trainingHistory.length - 1].error.toFixed(2) : "0.00"}</strong></div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Algorithm Details</h3>
          <div className={styles.info}>
            {algorithm === "Perceptron" ? (
              <>
                <p><strong>Perceptron Learning Rule:</strong></p>
                <ul>
                  <li>Binary classification: {"{-1, +1}"}</li>
                  <li>Step activation function</li>
                  <li>Updates only on misclassification</li>
                  <li>Δw = η × error × input</li>
                  <li>error = target - output</li>
                </ul>
              </>
            ) : (
              <>
                <p><strong>ADALINE (Widrow-Hoff Rule):</strong></p>
                <ul>
                  <li>Adaptive Linear Neuron</li>
                  <li>Linear activation (no threshold)</li>
                  <li>Updates on every sample</li>
                  <li>Minimizes squared error</li>
                  <li>Δw = η × (target - net) × input</li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={styles.visualization}>
        <div className={styles.section}>
          <h3>Single Sample Training Animation</h3>
          <div className={styles.animationControls}>
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className={styles.button}
            >
              ▶ Run Sample
            </button>
            <button
              onClick={isPaused ? resumeAnimation : pauseAnimation}
              disabled={!isAnimating || animationStage === 0}
              className={styles.button}
            >
              {isPaused ? "▶ Resume" : "⏸ Pause"}
            </button>
            <button
              onClick={stepAnimation}
              disabled={!isPaused || animationStage >= 6}
              className={styles.button}
            >
              ⏭ Step
            </button>
            <button
              onClick={resetAnimation}
              className={styles.button}
            >
              ⏹ Reset
            </button>
          </div>

          <svg viewBox="0 0 750 350" className={styles.networkSvg} preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrow2" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
              </marker>
              <marker id="arrow2-active" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#28734b" />
              </marker>
            </defs>

            {/* Input neurons */}
            <g>
              <circle
                cx="80"
                cy="120"
                r="35"
                fill={animationStage >= 1 ? "#28734b" : "#f0f0f0"}
                stroke={animationStage >= 1 ? "#28734b" : "#666"}
                strokeWidth={animationStage >= 1 ? "3" : "2"}
              />
              <text x="80" y="115" textAnchor="middle" fontSize="13" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                x₁
              </text>
              <text x="80" y="130" textAnchor="middle" fontSize="15" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                {isAnimating ? currentPoint.x1.toFixed(1) : "?"}
              </text>

              <circle
                cx="80"
                cy="230"
                r="35"
                fill={animationStage >= 1 ? "#28734b" : "#f0f0f0"}
                stroke={animationStage >= 1 ? "#28734b" : "#666"}
                strokeWidth={animationStage >= 1 ? "3" : "2"}
              />
              <text x="80" y="225" textAnchor="middle" fontSize="13" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                x₂
              </text>
              <text x="80" y="240" textAnchor="middle" fontSize="15" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                {isAnimating ? currentPoint.x2.toFixed(1) : "?"}
              </text>
            </g>

            {/* Connections with weights (ALWAYS VISIBLE) */}
            <g>
              <line
                x1="115"
                y1="120"
                x2="330"
                y2="175"
                stroke={animationStage >= 2 ? "#28734b" : "#999"}
                strokeWidth={animationStage >= 2 ? "3" : "2"}
                markerEnd={animationStage >= 2 ? "url(#arrow2-active)" : "url(#arrow2)"}
                opacity="0.7"
              />
              <g transform="translate(200, 130)">
                <rect x="-30" y="-12" width="60" height="24" fill="white" stroke={animationStage >= 2 ? "#28734b" : "#ccc"} strokeWidth="1.5" rx="4"/>
                <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="bold" fill={animationStage >= 2 ? "#28734b" : "#666"}>
                  w₁={weights[0].toFixed(2)}
                </text>
              </g>

              <line
                x1="115"
                y1="230"
                x2="330"
                y2="175"
                stroke={animationStage >= 2 ? "#28734b" : "#999"}
                strokeWidth={animationStage >= 2 ? "3" : "2"}
                markerEnd={animationStage >= 2 ? "url(#arrow2-active)" : "url(#arrow2)"}
                opacity="0.7"
              />
              <g transform="translate(200, 215)">
                <rect x="-30" y="-12" width="60" height="24" fill="white" stroke={animationStage >= 2 ? "#28734b" : "#ccc"} strokeWidth="1.5" rx="4"/>
                <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="bold" fill={animationStage >= 2 ? "#28734b" : "#666"}>
                  w₂={weights[1].toFixed(2)}
                </text>
              </g>

              {/* Bias connection */}
              <line
                x1="150"
                y1="60"
                x2="330"
                y2="140"
                stroke={animationStage >= 2 ? "#28734b" : "#999"}
                strokeWidth={animationStage >= 2 ? "3" : "2"}
                strokeDasharray="5,5"
                markerEnd={animationStage >= 2 ? "url(#arrow2-active)" : "url(#arrow2)"}
                opacity="0.7"
              />
              <circle cx="150" cy="60" r="20" fill="#f0f0f0" stroke="#666" strokeWidth="2"/>
              <text x="150" y="65" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#333">+1</text>
              <g transform="translate(240, 85)">
                <rect x="-25" y="-12" width="50" height="24" fill="white" stroke={animationStage >= 2 ? "#28734b" : "#ccc"} strokeWidth="1.5" rx="4"/>
                <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="bold" fill={animationStage >= 2 ? "#28734b" : "#666"}>
                  b={weights[2].toFixed(2)}
                </text>
              </g>
            </g>

            {/* Neuron */}
            <g>
              <circle
                cx="375"
                cy="175"
                r="50"
                fill="white"
                stroke={animationStage >= 3 ? "#800000" : "#666"}
                strokeWidth={animationStage >= 3 ? "4" : "2"}
              />
              <text x="375" y="170" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#800000">
                Σ
              </text>
              {animationStage >= 3 && (
                <text x="375" y="190" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#800000">
                  {currentNet.toFixed(3)}
                </text>
              )}
            </g>

            {/* Activation function */}
            <g>
              <line x1="425" y1="175" x2="490" y2="175" stroke={animationStage >= 4 ? "#28734b" : "#999"} strokeWidth={animationStage >= 4 ? "3" : "2"} markerEnd="url(#arrow2)"/>
              <rect x="490" y="145" width="100" height="60" fill="white" stroke={animationStage >= 4 ? "#800000" : "#666"} strokeWidth={animationStage >= 4 ? "3" : "2"} rx="8"/>
              <text x="540" y="170" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#800000">
                {algorithm === "Perceptron" ? "Step" : "Linear"}
              </text>
              <text x="540" y="190" textAnchor="middle" fontSize="12" fill="#666">
                {algorithm === "Perceptron" ? "sign(net)" : "net"}
              </text>
            </g>

            {/* Output */}
            <g>
              <line x1="590" y1="175" x2="640" y2="175" stroke={animationStage >= 4 ? "#28734b" : "#999"} strokeWidth={animationStage >= 4 ? "3" : "2"} markerEnd="url(#arrow2)"/>
              <circle
                cx="675"
                cy="175"
                r="35"
                fill={animationStage >= 4 ? "#28734b" : "#f0f0f0"}
                stroke={animationStage >= 4 ? "#28734b" : "#666"}
                strokeWidth={animationStage >= 4 ? "3" : "2"}
              />
              <text x="675" y="170" textAnchor="middle" fontSize="13" fontWeight="bold" fill={animationStage >= 4 ? "white" : "#333"}>
                Output
              </text>
              <text x="675" y="185" textAnchor="middle" fontSize="16" fontWeight="bold" fill={animationStage >= 4 ? "white" : "#333"}>
                {animationStage >= 4 ? currentOutput.toFixed(1) : "?"}
              </text>
            </g>

            {/* Error calculation */}
            {animationStage >= 5 && (
              <g>
                <rect x="560" y="250" width="150" height="80" fill="#fff3cd" stroke="#ffc107" strokeWidth="2" rx="8"/>
                <text x="635" y="275" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">
                  Error Calculation
                </text>
                <text x="635" y="295" textAnchor="middle" fontSize="13" fill="#666">
                  Target: {currentPoint.label}
                </text>
                <text x="635" y="315" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#800000">
                  Error: {currentError.toFixed(2)}
                </text>
              </g>
            )}

            {/* Weight update */}
            {animationStage >= 6 && currentError !== 0 && (
              <g>
                <rect x="30" y="285" width="180" height="50" fill="#d4edda" stroke="#28734b" strokeWidth="2" rx="8"/>
                <text x="120" y="310" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#28734b">
                  Updating Weights...
                </text>
                <text x="120" y="325" textAnchor="middle" fontSize="11" fill="#666">
                  Δw = η × error × input
                </text>
              </g>
            )}

            {/* Stage indicator */}
            {isAnimating && (
              <text x="375" y="25" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#800000">
                Sample {currentPointIndex + 1}/{ dataset.length} -
                {animationStage === 1 && " Step 1: Input values"}
                {animationStage === 2 && " Step 2: Multiply by weights"}
                {animationStage === 3 && " Step 3: Compute weighted sum"}
                {animationStage === 4 && " Step 4: Apply activation function"}
                {animationStage === 5 && " Step 5: Calculate error"}
                {animationStage === 6 && " Step 6: Update weights"}
              </text>
            )}
          </svg>
        </div>

        <div className={styles.section}>
          <h3>Decision Boundary Visualization</h3>
          <svg viewBox="0 0 400 400" className={styles.plot} preserveAspectRatio="xMidYMid meet">
            {/* Grid */}
            <g>
              {[0, 1, 2, 3].map((val) => (
                <g key={`grid-${val}`}>
                  <line x1="50" y1={50 + val * 100} x2="350" y2={50 + val * 100} stroke="#e5e5e5" strokeWidth="1"/>
                  <line x1={50 + val * 100} y1="50" x2={50 + val * 100} y2="350" stroke="#e5e5e5" strokeWidth="1"/>
                  <text x="45" y={355 - val * 100} textAnchor="end" fontSize="11" fill="#666">{val}</text>
                  <text x={50 + val * 100} y="365" textAnchor="middle" fontSize="11" fill="#666">{val}</text>
                </g>
              ))}
            </g>

            {/* Data points */}
            {dataset.map((point, i) => {
              const cx = 50 + (point.x1 / 3) * 300;
              const cy = 350 - (point.x2 / 3) * 300;
              const isCurrent = isAnimating && i === currentPointIndex;

              return (
                <circle
                  key={`point-${i}`}
                  cx={cx}
                  cy={cy}
                  r={isCurrent ? "10" : "7"}
                  fill={point.label === 1 ? "#28734b" : "#ff6b6b"}
                  stroke={isCurrent ? "#ffcc00" : "white"}
                  strokeWidth={isCurrent ? "3" : "2"}
                  opacity={isCurrent ? "1" : "0.8"}
                />
              );
            })}

            {/* Decision boundary */}
            {boundary && (
              <line
                x1={50 + (boundary.x1_start / 3) * 300}
                y1={350 - (boundary.x2_start / 3) * 300}
                x2={50 + (boundary.x1_end / 3) * 300}
                y2={350 - (boundary.x2_end / 3) * 300}
                stroke="#800000"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
            )}

            {/* Axes labels */}
            <text x="200" y="385" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">x₁</text>
            <text x="20" y="200" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333" transform="rotate(-90 20 200)">x₂</text>

            {/* Legend */}
            <g transform="translate(260, 70)">
              <circle cx="0" cy="0" r="6" fill="#28734b"/>
              <text x="12" y="4" fontSize="12" fill="#333">Class +1</text>
              <circle cx="0" cy="20" r="6" fill="#ff6b6b"/>
              <text x="12" y="24" fontSize="12" fill="#333">Class -1</text>
              <line x1="-5" y1="40" x2="10" y2="40" stroke="#800000" strokeWidth="2" strokeDasharray="3,3"/>
              <text x="12" y="44" fontSize="12" fill="#333">Boundary</text>
            </g>
          </svg>
        </div>

        <div className={styles.section}>
          <h3>Comparison: Perceptron vs ADALINE</h3>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Perceptron</th>
                <th>ADALINE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Activation</td>
                <td>Step function (binary)</td>
                <td>Linear (continuous)</td>
              </tr>
              <tr>
                <td>Update Rule</td>
                <td>Only on misclassification</td>
                <td>On every sample</td>
              </tr>
              <tr>
                <td>Error Measure</td>
                <td>Number of misclassifications</td>
                <td>Sum of squared errors</td>
              </tr>
              <tr>
                <td>Convergence</td>
                <td>Guaranteed if linearly separable</td>
                <td>May converge faster</td>
              </tr>
              <tr>
                <td>Output</td>
                <td>{"{-1, +1}"}</td>
                <td>Continuous value</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
