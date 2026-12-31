"use client";

import { useState, useEffect } from "react";
import styles from "./sc6sim.module.css";

type NetworkType = "DHN" | "BAM";

export function Sc6Sim() {
  const [networkType, setNetworkType] = useState<NetworkType>("DHN");
  const [pattern1, setPattern1] = useState<number[]>([1, -1, 1, -1]);
  const [pattern2, setPattern2] = useState<number[]>([-1, 1, -1, 1]);
  const [testPattern, setTestPattern] = useState<number[]>([1, -1, 1, 1]);
  const [recalled, setRecalled] = useState<number[] | null>(null);
  const [iterations, setIterations] = useState<number>(0);
  const [recallSteps, setRecallSteps] = useState<number[][]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [showStepByStep, setShowStepByStep] = useState<boolean>(false);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);

  // Auto-play effect
  useEffect(() => {
    if (!autoPlay || currentStep >= recallSteps.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => Math.min(prev + 1, recallSteps.length - 1));
    }, 800);

    return () => clearTimeout(timer);
  }, [autoPlay, currentStep, recallSteps.length]);

  const trainAndRecall = () => {
    const steps: number[][] = [];

    if (networkType === "DHN") {
      // Discrete Hopfield Network
      const n = pattern1.length;
      const W: number[][] = Array(n).fill(0).map(() => Array(n).fill(0));

      // Hebbian learning
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i !== j) {
            W[i][j] = pattern1[i] * pattern1[j] + pattern2[i] * pattern2[j];
          }
        }
      }

      // Recall with step tracking
      let current = [...testPattern];
      steps.push([...current]);
      let iter = 0;
      let converged = false;

      while (!converged && iter < 10) {
        const next = [...current];
        converged = true;

        for (let i = 0; i < n; i++) {
          let sum = 0;
          for (let j = 0; j < n; j++) {
            sum += W[i][j] * current[j];
          }
          next[i] = sum >= 0 ? 1 : -1;
          if (next[i] !== current[i]) converged = false;
        }

        current = next;
        steps.push([...current]);
        iter++;
      }

      setRecalled(current);
      setIterations(iter);
      setRecallSteps(steps);
      setCurrentStep(0);
    } else {
      // Bidirectional Associative Memory
      const isCloserTo1 = testPattern.reduce((sum, val, idx) => sum + val * pattern1[idx], 0);
      const isCloserTo2 = testPattern.reduce((sum, val, idx) => sum + val * pattern2[idx], 0);

      const result = isCloserTo1 >= isCloserTo2 ? [...pattern1] : [...pattern2];
      steps.push([...testPattern]);
      steps.push(result);

      setRecalled(result);
      setIterations(1);
      setRecallSteps(steps);
      setCurrentStep(0);
    }
  };

  const flipBit = (patternType: "test" | "pattern1" | "pattern2", index: number) => {
    if (patternType === "test") {
      const newPattern = [...testPattern];
      newPattern[index] *= -1;
      setTestPattern(newPattern);
    } else if (patternType === "pattern1") {
      const newPattern = [...pattern1];
      newPattern[index] *= -1;
      setPattern1(newPattern);
    } else {
      const newPattern = [...pattern2];
      newPattern[index] *= -1;
      setPattern2(newPattern);
    }
    setRecalled(null);
  };

  const reset = () => {
    setPattern1([1, -1, 1, -1]);
    setPattern2([-1, 1, -1, 1]);
    setTestPattern([1, -1, 1, 1]);
    setRecalled(null);
    setIterations(0);
    setRecallSteps([]);
    setCurrentStep(0);
    setAutoPlay(false);
  };

  const renderPattern = (pattern: number[], label: string, patternType?: "test" | "pattern1" | "pattern2") => (
    <div className={styles.patternRow}>
      <span className={styles.patternLabel}>{label}</span>
      <div className={styles.pattern}>
        {pattern.map((bit, idx) => (
          <div
            key={idx}
            className={`${styles.bit} ${bit === 1 ? styles.bitOn : styles.bitOff}`}
            onClick={() => patternType && flipBit(patternType, idx)}
            style={{ cursor: patternType ? 'pointer' : 'default' }}
          >
            {bit === 1 ? "1" : "-1"}
          </div>
        ))}
      </div>
    </div>
  );

  // Render DHN network diagram
  const renderDHN = () => {
    const neurons = pattern1.length;
    const radius = 120;
    const centerX = 300;
    const centerY = 200;
    const positions = Array.from({ length: neurons }, (_, i) => {
      const angle = (i * 2 * Math.PI) / neurons - Math.PI / 2;
      return {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    const currentPattern = showStepByStep && recallSteps.length > 0
      ? recallSteps[currentStep]
      : (recalled || testPattern);

    return (
      <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid meet" className={styles.networkSvg}>
        {/* Title */}
        <text x="300" y="25" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#333">
          Discrete Hopfield Network (DHN)
        </text>
        <text x="300" y="45" textAnchor="middle" fontSize="13" fill="#666">
          Recurrent Network • Fully Connected
        </text>

        {/* Connections - always visible */}
        <g opacity="0.3">
          {positions.map((from, i) =>
            positions.map((to, j) => {
              if (i >= j) return null;
              return (
                <g key={`${i}-${j}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="#2563eb"
                    strokeWidth="1.5"
                  />
                  {/* Arrow for bidirectional */}
                  <polygon
                    points={`${to.x - 5},${to.y - 3} ${to.x},${to.y} ${to.x - 5},${to.y + 3}`}
                    fill="#2563eb"
                    transform={`rotate(${Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI}, ${to.x}, ${to.y})`}
                  />
                  <polygon
                    points={`${from.x + 5},${from.y - 3} ${from.x},${from.y} ${from.x + 5},${from.y + 3}`}
                    fill="#2563eb"
                    transform={`rotate(${Math.atan2(from.y - to.y, from.x - to.x) * 180 / Math.PI}, ${from.x}, ${from.y})`}
                  />
                </g>
              );
            })
          )}
        </g>

        {/* Neurons */}
        {positions.map((pos, i) => {
          const value = currentPattern[i];
          const isActive = value === 1;
          return (
            <g key={i}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r="28"
                fill={isActive ? "#22c55e" : "#ef4444"}
                stroke="#333"
                strokeWidth="2"
                opacity={recalled ? 0.9 : 0.6}
              />
              <text
                x={pos.x}
                y={pos.y - 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="white"
              >
                x{i + 1}
              </text>
              <text
                x={pos.x}
                y={pos.y + 12}
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="white"
              >
                {value}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(20, 380)">
          <text x="0" y="0" fontSize="12" fontWeight="bold" fill="#333">Legend:</text>
          <circle cx="10" cy="20" r="8" fill="#22c55e" stroke="#333" strokeWidth="1" />
          <text x="25" y="25" fontSize="11" fill="#333">Active (+1)</text>
          <circle cx="100" cy="20" r="8" fill="#ef4444" stroke="#333" strokeWidth="1" />
          <text x="115" y="25" fontSize="11" fill="#333">Inactive (-1)</text>
          <line x1="220" y1="20" x2="260" y2="20" stroke="#2563eb" strokeWidth="2" />
          <polygon points="260,17 265,20 260,23" fill="#2563eb" />
          <text x="270" y="25" fontSize="11" fill="#333">Bidirectional Connection</text>
        </g>
      </svg>
    );
  };

  // Render BAM network diagram
  const renderBAM = () => {
    const neurons = pattern1.length;
    const layerSpacing = 300;
    const neuronSpacing = 80;
    const startY = 100;

    const currentPattern = showStepByStep && recallSteps.length > 0
      ? recallSteps[currentStep]
      : (recalled || testPattern);

    return (
      <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet" className={styles.networkSvg}>
        {/* Title */}
        <text x="300" y="25" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#333">
          Bidirectional Associative Memory (BAM)
        </text>
        <text x="300" y="45" textAnchor="middle" fontSize="13" fill="#666">
          Two Layers • Heteroassociative Memory
        </text>

        {/* Connections - always visible */}
        <g opacity="0.3">
          {Array.from({ length: neurons }).map((_, i) =>
            Array.from({ length: neurons }).map((_, j) => {
              const x1 = 100;
              const y1 = startY + i * neuronSpacing;
              const x2 = x1 + layerSpacing;
              const y2 = startY + j * neuronSpacing;
              return (
                <g key={`${i}-${j}`}>
                  <line
                    x1={x1 + 25}
                    y1={y1}
                    x2={x2 - 25}
                    y2={y2}
                    stroke="#2563eb"
                    strokeWidth="1"
                  />
                  {/* Arrows for bidirectional */}
                  {i === j && (
                    <>
                      <polygon
                        points={`${x2 - 30},${y2 - 3} ${x2 - 25},${y2} ${x2 - 30},${y2 + 3}`}
                        fill="#2563eb"
                      />
                      <polygon
                        points={`${x1 + 30},${y1 - 3} ${x1 + 25},${y1} ${x1 + 30},${y1 + 3}`}
                        fill="#2563eb"
                      />
                    </>
                  )}
                </g>
              );
            })
          )}
        </g>

        {/* X Layer (Input) */}
        <g>
          <text x="100" y="80" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">
            X Layer
          </text>
          {Array.from({ length: neurons }).map((_, i) => {
            const value = testPattern[i];
            const isActive = value === 1;
            return (
              <g key={`x-${i}`}>
                <circle
                  cx="100"
                  cy={startY + i * neuronSpacing}
                  r="22"
                  fill={isActive ? "#22c55e" : "#ef4444"}
                  stroke="#333"
                  strokeWidth="2"
                  opacity={0.8}
                />
                <text
                  x="100"
                  y={startY + i * neuronSpacing - 3}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill="white"
                >
                  X{i + 1}
                </text>
                <text
                  x="100"
                  y={startY + i * neuronSpacing + 11}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="white"
                >
                  {value}
                </text>
              </g>
            );
          })}
        </g>

        {/* Y Layer (Output/Associated) */}
        <g>
          <text x="400" y="80" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">
            Y Layer
          </text>
          {Array.from({ length: neurons }).map((_, i) => {
            const value = currentPattern[i];
            const isActive = value === 1;
            return (
              <g key={`y-${i}`}>
                <circle
                  cx="400"
                  cy={startY + i * neuronSpacing}
                  r="22"
                  fill={isActive ? "#22c55e" : "#ef4444"}
                  stroke="#333"
                  strokeWidth="2"
                  opacity={recalled ? 0.9 : 0.6}
                />
                <text
                  x="400"
                  y={startY + i * neuronSpacing - 3}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill="white"
                >
                  Y{i + 1}
                </text>
                <text
                  x="400"
                  y={startY + i * neuronSpacing + 11}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="white"
                >
                  {value}
                </text>
              </g>
            );
          })}
        </g>

        {/* Bidirectional arrows annotation */}
        <g transform="translate(220, 240)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#2563eb" strokeWidth="2" />
          <polygon points="40,0 35,-4 35,4" fill="#2563eb" />
          <line x1="40" y1="10" x2="0" y2="10" stroke="#2563eb" strokeWidth="2" />
          <polygon points="0,10 5,6 5,14" fill="#2563eb" />
          <text x="45" y="8" fontSize="11" fill="#666">Bidirectional</text>
        </g>

        {/* Legend */}
        <g transform="translate(50, 430)">
          <text x="0" y="0" fontSize="12" fontWeight="bold" fill="#333">Legend:</text>
          <circle cx="10" cy="20" r="8" fill="#22c55e" stroke="#333" strokeWidth="1" />
          <text x="25" y="25" fontSize="11" fill="#333">Active (+1)</text>
          <circle cx="110" cy="20" r="8" fill="#ef4444" stroke="#333" strokeWidth="1" />
          <text x="125" y="25" fontSize="11" fill="#333">Inactive (-1)</text>
          <line x1="230" y1="20" x2="270" y2="20" stroke="#2563eb" strokeWidth="2" />
          <polygon points="270,17 275,20 270,23" fill="#2563eb" />
          <text x="280" y="25" fontSize="11" fill="#333">Weight Connection</text>
        </g>
      </svg>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.section}>
          <h3>Select Network Type</h3>
          <div className={styles.buttons}>
            <button
              className={networkType === "DHN" ? styles.activeButton : styles.button}
              onClick={() => { setNetworkType("DHN"); reset(); }}
            >
              Discrete Hopfield (DHN)
            </button>
            <button
              className={networkType === "BAM" ? styles.activeButton : styles.button}
              onClick={() => { setNetworkType("BAM"); reset(); }}
            >
              Bidirectional Associative Memory (BAM)
            </button>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Stored Patterns</h3>
          <p className={styles.hint}>Click bits to toggle between 1 and -1</p>
          {renderPattern(pattern1, "Pattern 1:", "pattern1")}
          {renderPattern(pattern2, "Pattern 2:", "pattern2")}
        </div>

        <div className={styles.section}>
          <h3>Test Pattern</h3>
          <p className={styles.hint}>Click bits to introduce noise/errors</p>
          {renderPattern(testPattern, "Input:", "test")}
        </div>

        <div className={styles.section}>
          <h3>Operations</h3>
          <div className={styles.buttonGroup}>
            <button onClick={trainAndRecall} className={styles.button}>Recall</button>
            <button onClick={reset} className={styles.button}>Reset</button>
          </div>
          <div className={styles.label}>
            <input
              type="checkbox"
              checked={showStepByStep}
              onChange={(e) => setShowStepByStep(e.target.checked)}
            />
            Show Step-by-Step Recall
          </div>
          {recalled && (
            <div className={styles.result}>
              <p>Recalled Pattern (after {iterations} iteration{iterations !== 1 ? 's' : ''}):</p>
              {!showStepByStep ? (
                <>
                  {renderPattern(recalled, "Output:")}
                  {JSON.stringify(recalled) === JSON.stringify(pattern1) && (
                    <p className={styles.success}>✓ Matched Pattern 1</p>
                  )}
                  {JSON.stringify(recalled) === JSON.stringify(pattern2) && (
                    <p className={styles.success}>✓ Matched Pattern 2</p>
                  )}
                  {JSON.stringify(recalled) !== JSON.stringify(pattern1) &&
                   JSON.stringify(recalled) !== JSON.stringify(pattern2) && (
                    <p className={styles.warning}>⚠ Spurious state (no exact match)</p>
                  )}
                </>
              ) : (
                <div className={styles.stepVisualization}>
                  <div className={styles.stepControls}>
                    <button
                      onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                      disabled={currentStep === 0}
                      className={styles.button}
                    >
                      ← Previous
                    </button>
                    <span>Step {currentStep + 1} / {recallSteps.length}</span>
                    <button
                      onClick={() => setCurrentStep(Math.min(recallSteps.length - 1, currentStep + 1))}
                      disabled={currentStep === recallSteps.length - 1}
                      className={styles.button}
                    >
                      Next →
                    </button>
                  </div>
                  <div className={styles.label}>
                    <input
                      type="checkbox"
                      checked={autoPlay}
                      onChange={(e) => setAutoPlay(e.target.checked)}
                      disabled={currentStep === recallSteps.length - 1}
                    />
                    Auto-Play
                  </div>
                  {recallSteps[currentStep] && renderPattern(recallSteps[currentStep], `Iteration ${currentStep}:`)}
                  {currentStep === recallSteps.length - 1 && (
                    <>
                      {JSON.stringify(recallSteps[currentStep]) === JSON.stringify(pattern1) && (
                        <p className={styles.success}>✓ Converged to Pattern 1</p>
                      )}
                      {JSON.stringify(recallSteps[currentStep]) === JSON.stringify(pattern2) && (
                        <p className={styles.success}>✓ Converged to Pattern 2</p>
                      )}
                      {JSON.stringify(recallSteps[currentStep]) !== JSON.stringify(pattern1) &&
                       JSON.stringify(recallSteps[currentStep]) !== JSON.stringify(pattern2) && (
                        <p className={styles.warning}>⚠ Spurious state</p>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.visualization}>
        {/* Network Diagram */}
        <div className={styles.section}>
          <h3>Network Architecture</h3>
          {networkType === "DHN" ? renderDHN() : renderBAM()}
        </div>

        <div className={styles.section}>
          <h3>{networkType === "DHN" ? "Discrete Hopfield Network (DHN)" : "Bidirectional Associative Memory (BAM)"}</h3>
          <div className={styles.info}>
            {networkType === "DHN" ? (
              <>
                <p><strong>Architecture:</strong></p>
                <ul>
                  <li>Fully connected recurrent network</li>
                  <li>Symmetric weights: wᵢⱼ = wⱼᵢ</li>
                  <li>No self-connections: wᵢᵢ = 0</li>
                  <li>Bipolar activation: {"{-1, +1}"}</li>
                </ul>
                <p><strong>Hebbian Learning Rule:</strong></p>
                <div className={styles.formula}>wᵢⱼ = Σₚ xᵢ⁽ᵖ⁾ × xⱼ⁽ᵖ⁾</div>
                <p><strong>Recall (Asynchronous Update):</strong></p>
                <div className={styles.formula}>xᵢ(t+1) = sign(Σⱼ wᵢⱼ × xⱼ(t))</div>
                <p><strong>Key Properties:</strong></p>
                <ul>
                  <li>Content-addressable memory</li>
                  <li>Pattern completion from partial input</li>
                  <li>Converges to stable states (attractors)</li>
                  <li>Limited capacity: ~0.15N patterns for N neurons</li>
                  <li>May produce spurious states</li>
                </ul>
              </>
            ) : (
              <>
                <p><strong>Architecture:</strong></p>
                <ul>
                  <li>Two layers: X-layer and Y-layer</li>
                  <li>Bidirectional connections</li>
                  <li>Associates pattern pairs (X, Y)</li>
                  <li>Heteroassociative memory</li>
                </ul>
                <p><strong>Learning Rule:</strong></p>
                <div className={styles.formula}>W = Σₚ Xᵖ × (Yᵖ)ᵀ</div>
                <p><strong>Recall:</strong></p>
                <div className={styles.formula}>Y = sign(W × X)</div>
                <div className={styles.formula}>X = sign(Wᵀ × Y)</div>
                <p><strong>Key Properties:</strong></p>
                <ul>
                  <li>Bidirectional pattern association</li>
                  <li>Can recall Y from X or X from Y</li>
                  <li>Useful for pattern pairing tasks</li>
                  <li>Robust to noise in input patterns</li>
                </ul>
              </>
            )}
          </div>
        </div>

        <div className={styles.section}>
          <h3>Comparison: DHN vs BAM</h3>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th>Feature</th>
                <th>DHN</th>
                <th>BAM</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Memory Type</td>
                <td>Autoassociative</td>
                <td>Heteroassociative</td>
              </tr>
              <tr>
                <td>Layers</td>
                <td>Single layer (recurrent)</td>
                <td>Two layers (feedforward/backward)</td>
              </tr>
              <tr>
                <td>Connections</td>
                <td>Fully connected to itself</td>
                <td>Between X and Y layers</td>
              </tr>
              <tr>
                <td>Recall</td>
                <td>Pattern completion</td>
                <td>Pattern association (X↔Y)</td>
              </tr>
              <tr>
                <td>Use Case</td>
                <td>Error correction, denoising</td>
                <td>Pattern pairing, association</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.section}>
          <h3>Observations</h3>
          <div className={styles.observations}>
            <p>Try the following experiments:</p>
            <ul>
              <li>Store two patterns, then test with a noisy version</li>
              <li>Flip 1-2 bits in the test pattern and observe recall</li>
              <li>Try orthogonal patterns (maximize Hamming distance)</li>
              <li>Try similar patterns and observe possible errors</li>
            </ul>
            <p><strong>Limitations:</strong></p>
            <ul>
              <li>Capacity is limited (DHN: ~0.15N patterns)</li>
              <li>Spurious states may appear</li>
              <li>Not all patterns can be stored reliably</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
