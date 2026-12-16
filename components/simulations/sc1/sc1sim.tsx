"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./sc1sim.module.css";

type LogicGate = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

interface MPNeuronConfig {
  threshold: number;
  weights: number[];
}

export function Sc1Sim() {
  const [numInputs, setNumInputs] = useState<number>(2);
  const [inputs, setInputs] = useState<number[]>([0, 0]);
  const [weights, setWeights] = useState<number[]>([1, 1]);
  const [threshold, setThreshold] = useState<number>(2);
  const [selectedGate, setSelectedGate] = useState<LogicGate>("AND");
  const [mode, setMode] = useState<"manual" | "gate">("manual");
  const [autoRunning, setAutoRunning] = useState<boolean>(false);
  const [currentTestIndex, setCurrentTestIndex] = useState<number>(0);
  const [autoResults, setAutoResults] = useState<{ inputs: number[]; expected: number; actual: number; correct: boolean }[]>([]);

  // Animation state
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationStage, setAnimationStage] = useState<number>(0); // 0: idle, 1: inputs, 2: weights, 3: sum, 4: threshold, 5: output
  const [animatingConnection, setAnimatingConnection] = useState<number>(-1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate MP-Neuron output
  const calculateOutput = (): number => {
    const weightedSum = inputs.reduce((sum, input, i) => sum + input * weights[i], 0);
    return weightedSum >= threshold ? 1 : 0;
  };

  const output = calculateOutput();

  // Logic gate configurations
  const gateConfigs: Record<LogicGate, MPNeuronConfig> = {
    AND: { threshold: 2, weights: [1, 1] },
    OR: { threshold: 1, weights: [1, 1] },
    NOT: { threshold: 0.5, weights: [-1] },
    NAND: { threshold: 2, weights: [-1, -1] },
    NOR: { threshold: 1, weights: [-1, -1] },
    XOR: { threshold: 1.5, weights: [1, 1] }, // Approximation - XOR not linearly separable
  };

  const handleInputChange = (index: number, value: number) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleWeightChange = (index: number, value: number) => {
    const newWeights = [...weights];
    newWeights[index] = value;
    setWeights(newWeights);
  };

  const handleNumInputsChange = (num: number) => {
    setNumInputs(num);
    setInputs(Array(num).fill(0));
    setWeights(Array(num).fill(1));
  };

  const applyGateConfig = (gate: LogicGate) => {
    setSelectedGate(gate);
    const config = gateConfigs[gate];
    setThreshold(config.threshold);
    setWeights([...config.weights]);
    setNumInputs(config.weights.length);
    setInputs(Array(config.weights.length).fill(0));
  };

  const generateTruthTable = () => {
    const rows: { inputs: number[]; output: number }[] = [];
    const combinations = Math.pow(2, numInputs);

    for (let i = 0; i < combinations; i++) {
      const inputPattern = [];
      for (let j = numInputs - 1; j >= 0; j--) {
        inputPattern.push((i >> j) & 1);
      }
      const weightedSum = inputPattern.reduce((sum, inp, idx) => sum + inp * weights[idx], 0);
      const out = weightedSum >= threshold ? 1 : 0;
      rows.push({ inputs: inputPattern, output: out });
    }
    return rows;
  };

  const truthTable = generateTruthTable();

  // Get expected output for logic gates
  const getExpectedGateOutput = (inputs: number[], gate: LogicGate): number => {
    switch (gate) {
      case "AND":
        return inputs.every(i => i === 1) ? 1 : 0;
      case "OR":
        return inputs.some(i => i === 1) ? 1 : 0;
      case "NOT":
        return inputs[0] === 0 ? 1 : 0;
      case "NAND":
        return inputs.every(i => i === 1) ? 0 : 1;
      case "NOR":
        return inputs.some(i => i === 1) ? 0 : 1;
      case "XOR":
        return inputs.filter(i => i === 1).length % 2 === 1 ? 1 : 0;
      default:
        return 0;
    }
  };

  // Run automatic gate testing
  const runAutomaticTest = () => {
    setAutoRunning(true);
    setCurrentTestIndex(0);
    const results: { inputs: number[]; expected: number; actual: number; correct: boolean }[] = [];

    truthTable.forEach((row) => {
      const expected = getExpectedGateOutput(row.inputs, selectedGate);
      const correct = row.output === expected;
      results.push({
        inputs: row.inputs,
        expected,
        actual: row.output,
        correct
      });
    });

    setAutoResults(results);

    // Animate through results
    let index = 0;
    const interval = setInterval(() => {
      setCurrentTestIndex(index);
      setInputs(truthTable[index].inputs);
      index++;
      if (index >= truthTable.length) {
        clearInterval(interval);
        setAutoRunning(false);
      }
    }, 800);
  };

  const resetAutoTest = () => {
    setAutoRunning(false);
    setCurrentTestIndex(0);
    setAutoResults([]);
    setInputs(Array(numInputs).fill(0));
  };

  // Animation control functions
  const startAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setAnimationStage(1);
    setAnimatingConnection(-1);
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
    setAnimationStage((prev) => Math.min(prev + 1, 5));
  };

  const resetAnimation = () => {
    setIsAnimating(false);
    setAnimationStage(0);
    setAnimatingConnection(-1);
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
      // Highlight inputs
      animationTimerRef.current = setTimeout(() => setAnimationStage(2), 800);
    } else if (animationStage === 2) {
      // Animate connections one by one
      if (animatingConnection < numInputs - 1) {
        animationTimerRef.current = setTimeout(() => {
          setAnimatingConnection((prev) => prev + 1);
        }, 600);
      } else {
        animationTimerRef.current = setTimeout(() => {
          setAnimatingConnection(-1);
          setAnimationStage(3);
        }, 600);
      }
    } else if (animationStage === 3) {
      // Show summation
      animationTimerRef.current = setTimeout(() => setAnimationStage(4), 1000);
    } else if (animationStage === 4) {
      // Show threshold comparison
      animationTimerRef.current = setTimeout(() => setAnimationStage(5), 1000);
    } else if (animationStage === 5) {
      // Show output, then reset after delay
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
  }, [isAnimating, isPaused, animationStage, animatingConnection, numInputs]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.section}>
          <h3>Mode Selection</h3>
          <div className={styles.modeButtons}>
            <button
              className={mode === "manual" ? styles.activeButton : styles.button}
              onClick={() => setMode("manual")}
            >
              Manual Configuration
            </button>
            <button
              className={mode === "gate" ? styles.activeButton : styles.button}
              onClick={() => setMode("gate")}
            >
              Logic Gate Builder
            </button>
          </div>
        </div>

        {mode === "gate" && (
          <div className={styles.section}>
            <h3>Select Logic Gate</h3>
            <div className={styles.gateButtons}>
              {(Object.keys(gateConfigs) as LogicGate[]).map((gate) => (
                <button
                  key={gate}
                  className={selectedGate === gate ? styles.activeButton : styles.button}
                  onClick={() => applyGateConfig(gate)}
                >
                  {gate}
                </button>
              ))}
            </div>
            <p className={styles.hint}>
              Note: XOR is not linearly separable with a single MP-Neuron
            </p>
          </div>
        )}

        {mode === "manual" && (
          <div className={styles.section}>
            <div className={styles.label}>
              Number of Inputs: {numInputs}
              <input
                type="range"
                min="1"
                max="4"
                value={numInputs}
                onChange={(e) => handleNumInputsChange(parseInt(e.target.value))}
                className={styles.slider}
              />
            </div>
          </div>
        )}

        <div className={styles.section}>
          <h3>Inputs</h3>
          {inputs.map((input, i) => (
            <div key={i} className={styles.label}>
              Input x{i + 1}: {input}
              <input
                type="range"
                min="0"
                max="1"
                value={input}
                onChange={(e) => handleInputChange(i, parseInt(e.target.value))}
                className={styles.slider}
              />
            </div>
          ))}
        </div>

        <div className={styles.section}>
          <h3>Weights</h3>
          {weights.map((weight, i) => (
            <div key={i} className={styles.label}>
              Weight w{i + 1}: {weight.toFixed(2)}
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={weight}
                onChange={(e) => handleWeightChange(i, parseFloat(e.target.value))}
                className={styles.slider}
              />
            </div>
          ))}
        </div>

        <div className={styles.section}>
          <div className={styles.label}>
            Threshold (θ): {threshold.toFixed(2)}
            <input
              type="range"
              min="0"
              max="4"
              step="0.1"
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className={styles.slider}
            />
          </div>
        </div>
      </div>

      <div className={styles.visualization}>
        <div className={styles.section}>
          <h3>MP-Neuron Network Visualization</h3>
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
              disabled={!isPaused || animationStage >= 5}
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

          <svg viewBox="0 0 700 400" className={styles.networkSvg} preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
              </marker>
              <marker id="arrowhead-active" markerWidth="10" markerHeight="7"
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#28734b" />
              </marker>
            </defs>

            {/* Input neurons */}
            {inputs.map((input, i) => {
              const y = 100 + (i * (200 / Math.max(numInputs - 1, 1)));
              const isHighlighted = animationStage >= 1;
              const isActive = input === 1;

              return (
                <g key={`input-${i}`}>
                  <circle
                    cx="100"
                    cy={y}
                    r="30"
                    fill={isActive ? "#28734b" : "#f0f0f0"}
                    stroke={isHighlighted ? "#28734b" : "#666"}
                    strokeWidth={isHighlighted ? "3" : "2"}
                    className={styles.clickable}
                    onClick={() => !isAnimating && handleInputChange(i, input === 1 ? 0 : 1)}
                  />
                  <text
                    x="100"
                    y={y - 5}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="bold"
                    fill={isActive ? "white" : "#333"}
                  >
                    x{i + 1}
                  </text>
                  <text
                    x="100"
                    y={y + 10}
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="bold"
                    fill={isActive ? "white" : "#333"}
                  >
                    {input}
                  </text>
                  <text
                    x="100"
                    y={y + 50}
                    textAnchor="middle"
                    fontSize="12"
                    fill="#666"
                  >
                    Click to toggle
                  </text>
                </g>
              );
            })}

            {/* Connection lines (ALWAYS VISIBLE) */}
            {inputs.map((input, i) => {
              const startY = 100 + (i * (200 / Math.max(numInputs - 1, 1)));
              const endY = 200;
              const isAnimating = animatingConnection === i;
              const hasAnimated = animationStage >= 3 || (animationStage === 2 && animatingConnection > i);

              return (
                <g key={`connection-${i}`}>
                  {/* Connection line */}
                  <line
                    x1="130"
                    y1={startY}
                    x2="450"
                    y2={endY}
                    stroke={isAnimating || hasAnimated ? "#28734b" : "#999"}
                    strokeWidth={isAnimating ? "4" : "2"}
                    strokeDasharray={isAnimating ? "5,5" : "none"}
                    markerEnd={isAnimating ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                    opacity={isAnimating ? "1" : "0.6"}
                  >
                    {isAnimating && (
                      <animate
                        attributeName="stroke-dashoffset"
                        from="10"
                        to="0"
                        dur="0.6s"
                        repeatCount="1"
                      />
                    )}
                  </line>

                  {/* Weight label */}
                  <g transform={`translate(${250 + i * 20}, ${startY + (endY - startY) / 2 - 20})`}>
                    <rect
                      x="-25"
                      y="-12"
                      width="50"
                      height="24"
                      fill="white"
                      stroke={isAnimating ? "#28734b" : "#ccc"}
                      strokeWidth={isAnimating ? "2" : "1"}
                      rx="4"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill={isAnimating ? "#28734b" : "#666"}
                    >
                      w{i + 1}={weights[i].toFixed(1)}
                    </text>
                  </g>

                  {/* Animated particle */}
                  {isAnimating && input === 1 && (
                    <circle r="8" fill="#ffcc00">
                      <animateMotion
                        path={`M 130,${startY} L 450,${endY}`}
                        dur="0.6s"
                        fill="freeze"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* MP Neuron (summation and threshold) */}
            <g>
              <circle
                cx="500"
                cy="200"
                r="60"
                fill="#fff"
                stroke={animationStage >= 3 ? "#800000" : "#666"}
                strokeWidth={animationStage >= 3 ? "4" : "2"}
              />

              {/* Summation symbol */}
              <text
                x="500"
                y="185"
                textAnchor="middle"
                fontSize="40"
                fontWeight="bold"
                fill="#800000"
              >
                Σ
              </text>

              {/* Sum value */}
              {animationStage >= 3 && (
                <text
                  x="500"
                  y="215"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="bold"
                  fill="#800000"
                >
                  {inputs.reduce((sum, input, i) => sum + input * weights[i], 0).toFixed(2)}
                </text>
              )}

              {/* Threshold comparison */}
              {animationStage >= 4 && (
                <text
                  x="500"
                  y="235"
                  textAnchor="middle"
                  fontSize="13"
                  fill="#666"
                >
                  {inputs.reduce((sum, input, i) => sum + input * weights[i], 0) >= threshold ? "≥" : "<"} θ={threshold.toFixed(1)}
                </text>
              )}
            </g>

            {/* Output connection */}
            <line
              x1="560"
              y1="200"
              x2="620"
              y2="200"
              stroke={animationStage >= 5 ? "#28734b" : "#999"}
              strokeWidth={animationStage >= 5 ? "4" : "2"}
              markerEnd={animationStage >= 5 ? "url(#arrowhead-active)" : "url(#arrowhead)"}
              opacity={animationStage >= 5 ? "1" : "0.6"}
            />

            {/* Output neuron */}
            <g>
              <circle
                cx="650"
                cy="200"
                r="35"
                fill={animationStage >= 5 && output === 1 ? "#28734b" : "#f0f0f0"}
                stroke={animationStage >= 5 ? "#28734b" : "#666"}
                strokeWidth={animationStage >= 5 ? "3" : "2"}
              />
              <text
                x="650"
                y="195"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill={animationStage >= 5 && output === 1 ? "white" : "#333"}
              >
                Output
              </text>
              <text
                x="650"
                y="210"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill={animationStage >= 5 && output === 1 ? "white" : "#333"}
              >
                {animationStage >= 5 ? output : "?"}
              </text>
            </g>

            {/* Labels */}
            <text x="100" y="50" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#800000">
              Input Layer
            </text>
            <text x="500" y="50" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#800000">
              MP Neuron
            </text>
            <text x="650" y="50" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#800000">
              Output
            </text>

            {/* Animation stage indicator */}
            {isAnimating && (
              <text x="350" y="380" textAnchor="middle" fontSize="14" fill="#666">
                {animationStage === 1 && "Step 1: Input values"}
                {animationStage === 2 && `Step 2: Transmitting through connections (${animatingConnection + 1}/${numInputs})`}
                {animationStage === 3 && "Step 3: Computing weighted sum Σ"}
                {animationStage === 4 && "Step 4: Comparing with threshold θ"}
                {animationStage === 5 && "Step 5: Output generated"}
              </text>
            )}
          </svg>
        </div>

        <div className={styles.section}>
          <h3>Computation Steps</h3>
          <div className={styles.computation}>
            <div>Weighted Sum: Σ = {inputs.map((inp, i) => `(${inp} × ${weights[i].toFixed(1)})`).join(" + ")}</div>
            <div>Σ = {inputs.reduce((sum, input, i) => sum + input * weights[i], 0).toFixed(2)}</div>
            <div>
              Activation: f(Σ) = {"{"}1 if Σ ≥ θ, 0 otherwise{"}"}
            </div>
            <div>
              f({inputs.reduce((sum, input, i) => sum + input * weights[i], 0).toFixed(2)}) = {output}
            </div>
          </div>
        </div>

        {mode === "gate" && (
          <div className={styles.section}>
            <h3>Automatic Gate Testing</h3>
            <div className={styles.buttonGroup}>
              <button
                onClick={runAutomaticTest}
                disabled={autoRunning}
                className={styles.button}
              >
                {autoRunning ? "Testing..." : "Run All Tests"}
              </button>
              <button
                onClick={resetAutoTest}
                className={styles.button}
              >
                Reset
              </button>
            </div>
            {autoResults.length > 0 && (
              <div className={styles.testResults}>
                <p><strong>Test Results:</strong></p>
                <p>Passed: {autoResults.filter(r => r.correct).length} / {autoResults.length}</p>
                {autoResults.some(r => !r.correct) && (
                  <p className={styles.warning}>⚠ {selectedGate} gate implementation is incorrect!</p>
                )}
                {selectedGate === "XOR" && autoResults.some(r => !r.correct) && (
                  <p className={styles.info}>
                    💡 XOR cannot be implemented with a single MP-Neuron because it is not linearly separable.
                    It requires a multi-layer perceptron.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        <div className={styles.section}>
          <h3>Truth Table</h3>
          <table className={styles.truthTable}>
            <thead>
              <tr>
                {Array.from({ length: numInputs }, (_, i) => (
                  <th key={i}>x{i + 1}</th>
                ))}
                <th>Σ</th>
                <th>Output</th>
              </tr>
            </thead>
            <tbody>
              {truthTable.map((row, i) => {
                const sum = row.inputs.reduce((s, inp, idx) => s + inp * weights[idx], 0);
                return (
                  <tr key={i}>
                    {row.inputs.map((inp, j) => (
                      <td key={j}>{inp}</td>
                    ))}
                    <td>{sum.toFixed(2)}</td>
                    <td className={row.output === 1 ? styles.activeCell : ""}>
                      {row.output}
                      {autoResults.length > 0 && i === currentTestIndex && autoRunning && " ← Current"}
                      {autoResults.length > 0 && !autoRunning && autoResults[i] && !autoResults[i].correct && (
                        <span className={styles.errorMark}> ✗ (Expected: {autoResults[i].expected})</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.section}>
          <h3>Observations</h3>
          <div className={styles.observations}>
            <p><strong>MP-Neuron Characteristics:</strong></p>
            <ul>
              <li>Binary inputs: each input is either 0 or 1</li>
              <li>Weighted sum: Σ = w₁x₁ + w₂x₂ + ... + wₙxₙ</li>
              <li>Threshold activation: output = 1 if Σ ≥ θ, else 0</li>
              <li>Can implement linearly separable logic functions</li>
              <li>XOR cannot be implemented with a single MP-Neuron (not linearly separable)</li>
            </ul>
            {mode === "gate" && (
              <>
                <p><strong>Current Gate: {selectedGate}</strong></p>
                <p>This configuration implements the {selectedGate} logic gate using the MP-Neuron model.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
