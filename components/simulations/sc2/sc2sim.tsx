"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import styles from "./sc2sim.module.css";

type ActivationName =
  | "Step"
  | "Sigmoid"
  | "Tanh"
  | "ReLU"
  | "Leaky ReLU"
  | "Softmax";

type Activation = {
  name: ActivationName;
  formula: string;
  description: string;
  derivative: string;
};

const ACTIVATIONS: Activation[] = [
  {
    name: "Step",
    formula: "f(x) = 0 if x < 0, otherwise 1",
    description:
      "McCulloch-Pitts neuron activation. Produces binary output based on a threshold. Used in the MP-Neuron model.",
    derivative: "f'(x) = 0 (undefined at x=0)",
  },
  {
    name: "Sigmoid",
    formula: "f(x) = 1 / (1 + e⁻ˣ)",
    description:
      "Smooth S-shaped curve mapping inputs to (0, 1). Common in early neural networks and binary classification.",
    derivative: "f'(x) = f(x)(1 - f(x))",
  },
  {
    name: "Tanh",
    formula: "f(x) = tanh(x) = (eˣ - e⁻ˣ) / (eˣ + e⁻ˣ)",
    description:
      "Maps inputs to (-1, 1). Zero-centered, often performs better than sigmoid in hidden layers.",
    derivative: "f'(x) = 1 - f(x)²",
  },
  {
    name: "ReLU",
    formula: "f(x) = max(0, x)",
    description:
      "Rectified Linear Unit. Simple and efficient, widely used in modern deep networks. Introduces non-linearity.",
    derivative: "f'(x) = 1 if x > 0, else 0",
  },
  {
    name: "Leaky ReLU",
    formula: "f(x) = max(0.01x, x)",
    description:
      "Variant of ReLU allowing small negative values. Addresses the dying ReLU problem.",
    derivative: "f'(x) = 1 if x > 0, else 0.01",
  },
  {
    name: "Softmax",
    formula: "softmax(xᵢ) = eˣⁱ / Σⱼ eˣʲ",
    description:
      "Converts vector of values into probability distribution. Used in multi-class classification output layers.",
    derivative: "Complex - involves Jacobian matrix",
  },
];

function sigmoid(x: number): number {
  if (x >= 0) {
    return 1 / (1 + Math.exp(-x));
  }
  const expX = Math.exp(x);
  return expX / (1 + expX);
}

function activate(name: ActivationName, x: number): number {
  switch (name) {
    case "Step":
      return x >= 0 ? 1 : 0;
    case "Sigmoid":
      return sigmoid(x);
    case "Tanh":
      return Math.tanh(x);
    case "ReLU":
      return Math.max(0, x);
    case "Leaky ReLU":
      return x > 0 ? x : 0.01 * x;
    case "Softmax":
      return sigmoid(x);
    default:
      return 0;
  }
}

function derivative(name: ActivationName, x: number): number {
  switch (name) {
    case "Step":
      return 0;
    case "Sigmoid": {
      const s = sigmoid(x);
      return s * (1 - s);
    }
    case "Tanh": {
      const t = Math.tanh(x);
      return 1 - t * t;
    }
    case "ReLU":
      return x > 0 ? 1 : 0;
    case "Leaky ReLU":
      return x > 0 ? 1 : 0.01;
    case "Softmax": {
      const s = sigmoid(x);
      return s * (1 - s);
    }
    default:
      return 0;
  }
}

export function Sc2Sim() {
  const [selectedActivation, setSelectedActivation] = useState<ActivationName>("Sigmoid");
  const [inputValue, setInputValue] = useState<number>(0);
  const [showDerivative, setShowDerivative] = useState<boolean>(false);
  const [xMin, setXMin] = useState<number>(-5);
  const [xMax, setXMax] = useState<number>(5);
  const [comparisonMode, setComparisonMode] = useState<boolean>(false);
  const [comparedActivations, setComparedActivations] = useState<ActivationName[]>([]);

  // Animation state
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationStage, setAnimationStage] = useState<number>(0); // 0: idle, 1: input, 2: function, 3: output, 4: graph
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activation = ACTIVATIONS.find((a) => a.name === selectedActivation) || ACTIVATIONS[0];
  const output = activate(selectedActivation, inputValue);
  const derivativeValue = derivative(selectedActivation, inputValue);

  // Animation control functions
  const startAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setAnimationStage(1);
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
    setAnimationStage((prev) => Math.min(prev + 1, 4));
  };

  const resetAnimation = () => {
    setIsAnimating(false);
    setAnimationStage(0);
    setIsPaused(false);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }
  };

  // Animation effect
  useEffect(() => {
    if (!isAnimating || isPaused) return;

    if (animationStage === 1) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(2), 1000);
    } else if (animationStage === 2) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(3), 1200);
    } else if (animationStage === 3) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(4), 1000);
    } else if (animationStage === 4) {
      animationTimerRef.current = setTimeout(() => {
        setIsAnimating(false);
        setAnimationStage(0);
      }, 1500);
    }

    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, [isAnimating, isPaused, animationStage]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, []);

  // Toggle activation in comparison list
  const toggleComparison = (name: ActivationName) => {
    setComparedActivations((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const plotData = useMemo(() => {
    const points: { x: number; y: number; dy: number }[] = [];
    const step = (xMax - xMin) / 200;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({
        x,
        y: activate(selectedActivation, x),
        dy: derivative(selectedActivation, x),
      });
    }
    return points;
  }, [selectedActivation, xMin, xMax]);

  const svgWidth = 600;
  const svgHeight = 400;
  const padding = 50;

  const xScale = (x: number) =>
    padding + ((x - xMin) / (xMax - xMin)) * (svgWidth - 2 * padding);

  const yScale = (y: number) => {
    const yMin = Math.min(...plotData.map((p) => (showDerivative ? p.dy : p.y)));
    const yMax = Math.max(...plotData.map((p) => (showDerivative ? p.dy : p.y)));
    const range = yMax - yMin || 1;
    return svgHeight - padding - ((y - yMin) / range) * (svgHeight - 2 * padding);
  };

  const pathData = plotData
    .map((p, i) => {
      const x = xScale(p.x);
      const y = yScale(showDerivative ? p.dy : p.y);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.section}>
          <h3>Select Activation Function</h3>
          <div className={styles.activationButtons}>
            {ACTIVATIONS.map((act) => (
              <button
                key={act.name}
                className={
                  selectedActivation === act.name ? styles.activeButton : styles.button
                }
                onClick={() => {
                  setSelectedActivation(act.name);
                  resetAnimation();
                }}
              >
                {act.name}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h3>Function Details</h3>
          <div className={styles.functionInfo}>
            <p><strong>Formula:</strong></p>
            <div className={styles.formula}>{activation.formula}</div>
            <p><strong>Description:</strong></p>
            <p className={styles.description}>{activation.description}</p>
            <p><strong>Derivative:</strong></p>
            <div className={styles.formula}>{activation.derivative}</div>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.label}>
            Input Value (x): {inputValue.toFixed(2)}
            <input
              type="range"
              min={xMin}
              max={xMax}
              step="0.1"
              value={inputValue}
              onChange={(e) => {
                setInputValue(parseFloat(e.target.value));
                resetAnimation();
              }}
              className={styles.slider}
            />
          </div>

          <div className={styles.output}>
            <div>f({inputValue.toFixed(2)}) = <strong>{output.toFixed(4)}</strong></div>
            <div>f'({inputValue.toFixed(2)}) = <strong>{derivativeValue.toFixed(4)}</strong></div>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.label}>
            <input
              type="checkbox"
              checked={showDerivative}
              onChange={(e) => setShowDerivative(e.target.checked)}
            />
            Show Derivative
          </div>
          <div className={styles.label}>
            <input
              type="checkbox"
              checked={comparisonMode}
              onChange={(e) => {
                setComparisonMode(e.target.checked);
                if (!e.target.checked) setComparedActivations([]);
              }}
            />
            Comparison Mode
          </div>
        </div>

        {comparisonMode && (
          <div className={styles.section}>
            <h3>Select Functions to Compare</h3>
            <div className={styles.comparisonButtons}>
              {ACTIVATIONS.map((act) => (
                <button
                  key={act.name}
                  className={
                    comparedActivations.includes(act.name)
                      ? styles.activeButton
                      : styles.button
                  }
                  onClick={() => toggleComparison(act.name)}
                >
                  {act.name}
                </button>
              ))}
            </div>
            {comparedActivations.length > 0 && (
              <div className={styles.info}>
                Comparing {comparedActivations.length} function{comparedActivations.length > 1 ? 's' : ''}: {comparedActivations.join(', ')}
              </div>
            )}
          </div>
        )}

        <div className={styles.section}>
          <h3>Plot Range</h3>
          <div className={styles.label}>
            X Min: {xMin}
            <input
              type="range"
              min="-10"
              max="0"
              step="1"
              value={xMin}
              onChange={(e) => setXMin(parseInt(e.target.value))}
              className={styles.slider}
            />
          </div>
          <div className={styles.label}>
            X Max: {xMax}
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={xMax}
              onChange={(e) => setXMax(parseInt(e.target.value))}
              className={styles.slider}
            />
          </div>
        </div>
      </div>

      <div className={styles.visualization}>
        <div className={styles.section}>
          <h3>Activation Function Execution</h3>
          <div className={styles.animationControls}>
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className={styles.button}
            >
              ▶ Run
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
              disabled={!isPaused || animationStage >= 4}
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

          <svg viewBox="0 0 700 250" className={styles.networkSvg} preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
              </marker>
              <marker id="arrow-active" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#28734b" />
              </marker>
            </defs>

            {/* Input */}
            <circle
              cx="100"
              cy="125"
              r="40"
              fill={animationStage >= 1 ? "#28734b" : "#f0f0f0"}
              stroke={animationStage >= 1 ? "#28734b" : "#666"}
              strokeWidth={animationStage >= 1 ? "3" : "2"}
            />
            <text x="100" y="120" textAnchor="middle" fontSize="14" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
              Input
            </text>
            <text x="100" y="135" textAnchor="middle" fontSize="18" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
              x = {inputValue.toFixed(2)}
            </text>

            {/* Connection to function */}
            <line
              x1="140"
              y1="125"
              x2="300"
              y2="125"
              stroke={animationStage >= 2 ? "#28734b" : "#999"}
              strokeWidth={animationStage >= 2 ? "3" : "2"}
              markerEnd={animationStage >= 2 ? "url(#arrow-active)" : "url(#arrow)"}
              opacity={animationStage >= 2 ? "1" : "0.6"}
            />

            {/* Animated particle */}
            {animationStage === 2 && (
              <circle r="8" fill="#ffcc00">
                <animateMotion
                  path="M 140,125 L 300,125"
                  dur="1.2s"
                  fill="freeze"
                />
              </circle>
            )}

            {/* Activation function box */}
            <rect
              x="300"
              y="85"
              width="160"
              height="80"
              fill="white"
              stroke={animationStage >= 2 ? "#800000" : "#666"}
              strokeWidth={animationStage >= 2 ? "3" : "2"}
              rx="8"
            />
            <text x="380" y="115" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#800000">
              {activation.name}
            </text>
            <text x="380" y="135" textAnchor="middle" fontSize="13" fill="#666">
              f(x)
            </text>
            {animationStage >= 2 && (
              <text x="380" y="155" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#800000">
                Computing...
              </text>
            )}

            {/* Connection to output */}
            <line
              x1="460"
              y1="125"
              x2="560"
              y2="125"
              stroke={animationStage >= 3 ? "#28734b" : "#999"}
              strokeWidth={animationStage >= 3 ? "3" : "2"}
              markerEnd={animationStage >= 3 ? "url(#arrow-active)" : "url(#arrow)"}
              opacity={animationStage >= 3 ? "1" : "0.6"}
            />

            {/* Animated particle */}
            {animationStage === 3 && (
              <circle r="8" fill="#ffcc00">
                <animateMotion
                  path="M 460,125 L 560,125"
                  dur="1s"
                  fill="freeze"
                />
              </circle>
            )}

            {/* Output */}
            <circle
              cx="600"
              cy="125"
              r="40"
              fill={animationStage >= 3 ? "#28734b" : "#f0f0f0"}
              stroke={animationStage >= 3 ? "#28734b" : "#666"}
              strokeWidth={animationStage >= 3 ? "3" : "2"}
            />
            <text x="600" y="120" textAnchor="middle" fontSize="14" fontWeight="bold" fill={animationStage >= 3 ? "white" : "#333"}>
              Output
            </text>
            <text x="600" y="135" textAnchor="middle" fontSize="16" fontWeight="bold" fill={animationStage >= 3 ? "white" : "#333"}>
              {animationStage >= 3 ? output.toFixed(4) : "?"}
            </text>

            {/* Stage indicator */}
            {isAnimating && (
              <text x="350" y="230" textAnchor="middle" fontSize="14" fill="#666">
                {animationStage === 1 && "Step 1: Input value x selected"}
                {animationStage === 2 && `Step 2: Applying ${activation.name} function`}
                {animationStage === 3 && "Step 3: Output generated"}
                {animationStage === 4 && "Step 4: Point highlighted on graph"}
              </text>
            )}
          </svg>
        </div>

        <div className={styles.section}>
          <h3>{showDerivative ? "Derivative Plot" : "Activation Function Plot"}</h3>
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className={styles.plot} preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            <g className={styles.grid}>
              {[-4, -2, 0, 2, 4].map((x) => (
                <line
                  key={`vline-${x}`}
                  x1={xScale(x)}
                  y1={padding}
                  x2={xScale(x)}
                  y2={svgHeight - padding}
                  stroke="#e5ded5"
                  strokeWidth="1"
                />
              ))}
              {[0, 0.25, 0.5, 0.75, 1].map((y) => (
                <line
                  key={`hline-${y}`}
                  x1={padding}
                  y1={yScale(y)}
                  x2={svgWidth - padding}
                  y2={yScale(y)}
                  stroke="#e5ded5"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* Axes */}
            <line
              x1={padding}
              y1={yScale(0)}
              x2={svgWidth - padding}
              y2={yScale(0)}
              stroke="#333"
              strokeWidth="2"
            />
            <line
              x1={xScale(0)}
              y1={padding}
              x2={xScale(0)}
              y2={svgHeight - padding}
              stroke="#333"
              strokeWidth="2"
            />

            {/* Function plot */}
            {!comparisonMode ? (
              <>
                <path
                  d={pathData}
                  fill="none"
                  stroke={showDerivative ? "#ff6b6b" : "#800000"}
                  strokeWidth="3"
                />
                {/* Current point */}
                <circle
                  cx={xScale(inputValue)}
                  cy={yScale(showDerivative ? derivativeValue : output)}
                  r={animationStage >= 4 ? "10" : "6"}
                  fill={showDerivative ? "#ff6b6b" : "#28734b"}
                  stroke="white"
                  strokeWidth="2"
                  opacity={animationStage >= 4 ? "1" : "0.8"}
                >
                  {animationStage === 4 && (
                    <animate
                      attributeName="r"
                      values="6;12;6"
                      dur="1.5s"
                      repeatCount="1"
                    />
                  )}
                </circle>
              </>
            ) : (
              <>
                {/* Comparison mode: plot multiple functions */}
                {comparedActivations.map((actName, idx) => {
                  const colors = ["#800000", "#0066cc", "#28734b", "#ff6b6b", "#9b59b6", "#f39c12"];
                  const color = colors[idx % colors.length];

                  const comparisonPath = plotData
                    .map((p, i) => {
                      const x = xScale(p.x);
                      const yVal = showDerivative
                        ? derivative(actName, p.x)
                        : activate(actName, p.x);
                      const y = yScale(yVal);
                      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
                    })
                    .join(" ");

                  const currentY = showDerivative
                    ? derivative(actName, inputValue)
                    : activate(actName, inputValue);

                  return (
                    <g key={actName}>
                      <path
                        d={comparisonPath}
                        fill="none"
                        stroke={color}
                        strokeWidth="2.5"
                        opacity="0.8"
                      />
                      <circle
                        cx={xScale(inputValue)}
                        cy={yScale(currentY)}
                        r="5"
                        fill={color}
                        stroke="white"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </>
            )}

            {/* Axis labels */}
            <text x={svgWidth - 30} y={yScale(0) - 10} fontSize="14" fill="#333">
              x
            </text>
            <text x={xScale(0) + 10} y={padding - 10} fontSize="14" fill="#333">
              y
            </text>
          </svg>

          {!comparisonMode && (
            <p className={styles.caption}>
              The {showDerivative ? "derivative" : "function"} value at x = {inputValue.toFixed(2)} is highlighted
            </p>
          )}
        </div>

        {comparisonMode && comparedActivations.length > 0 && (
          <div className={styles.section}>
            <h3>Comparison at x = {inputValue.toFixed(2)}</h3>
            <div className={styles.comparisonOutputs}>
              {comparedActivations.map((actName, idx) => {
                const colors = ["#800000", "#0066cc", "#28734b", "#ff6b6b", "#9b59b6", "#f39c12"];
                const color = colors[idx % colors.length];
                const val = showDerivative
                  ? derivative(actName, inputValue)
                  : activate(actName, inputValue);

                return (
                  <div key={actName} className={styles.comparisonRow}>
                    <span style={{ color, fontWeight: 'bold' }}>■</span>
                    <span>{actName}:</span>
                    <strong>{val.toFixed(4)}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className={styles.section}>
          <h3>Key Properties</h3>
          <div className={styles.properties}>
            <table>
              <tbody>
                <tr>
                  <td><strong>Range:</strong></td>
                  <td>
                    {selectedActivation === "Step" && "[0, 1]"}
                    {selectedActivation === "Sigmoid" && "(0, 1)"}
                    {selectedActivation === "Tanh" && "(-1, 1)"}
                    {(selectedActivation === "ReLU" || selectedActivation === "Leaky ReLU") && "[0, ∞)"}
                    {selectedActivation === "Softmax" && "(0, 1)"}
                  </td>
                </tr>
                <tr>
                  <td><strong>Differentiable:</strong></td>
                  <td>
                    {selectedActivation === "Step" ? "No (except at x=0)" : "Yes"}
                  </td>
                </tr>
                <tr>
                  <td><strong>Zero-centered:</strong></td>
                  <td>
                    {selectedActivation === "Tanh" ? "Yes" : "No"}
                  </td>
                </tr>
                <tr>
                  <td><strong>Use case:</strong></td>
                  <td>
                    {selectedActivation === "Step" && "MP-Neuron, binary classification"}
                    {selectedActivation === "Sigmoid" && "Binary classification, gates in LSTM"}
                    {selectedActivation === "Tanh" && "Hidden layers, RNN, LSTM"}
                    {selectedActivation === "ReLU" && "Hidden layers in deep networks"}
                    {selectedActivation === "Leaky ReLU" && "Hidden layers, fixes dying ReLU"}
                    {selectedActivation === "Softmax" && "Multi-class classification output"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
