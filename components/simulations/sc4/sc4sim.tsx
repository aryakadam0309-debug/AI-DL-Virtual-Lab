"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./sc4sim.module.css";

type NetworkType = "Backpropagation" | "RBF";

interface NetworkWeights {
  inputToHidden: number[][];
  hiddenToOutput: number[];
  hiddenBias: number[];
  outputBias: number;
}

export function Sc4Sim() {
  const [networkType, setNetworkType] = useState<NetworkType>("Backpropagation");
  const [learningRate, setLearningRate] = useState<number>(0.1);
  const [hiddenNeurons, setHiddenNeurons] = useState<number>(3);
  const [trainingEpoch, setTrainingEpoch] = useState<number>(0);
  const [error, setError] = useState<number>(1.0);

  // Animation state
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationStage, setAnimationStage] = useState<number>(0); // 0: idle, 1: forward, 2: hidden, 3: output, 4: error, 5: backward, 6: update
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Network state
  const [weights, setWeights] = useState<NetworkWeights>({
    inputToHidden: [[0.5, -0.3, 0.2], [0.4, 0.6, -0.1]],
    hiddenToOutput: [0.7, -0.2, 0.5],
    hiddenBias: [0.1, -0.1, 0.0],
    outputBias: 0.0
  });

  const [inputValues] = useState<[number, number]>([0.8, 0.6]);
  const [targetOutput] = useState<number>(0.9);
  const [hiddenOutputs, setHiddenOutputs] = useState<number[]>([0, 0, 0]);
  const [finalOutput, setFinalOutput] = useState<number>(0);
  const [currentError, setCurrentError] = useState<number>(0);

  // Activation functions
  const sigmoid = (x: number): number => {
    return 1 / (1 + Math.exp(-x));
  };

  const sigmoidDerivative = (x: number): number => {
    const s = sigmoid(x);
    return s * (1 - s);
  };

  // Forward propagation
  const forwardPass = () => {
    // Hidden layer
    const hidden = weights.inputToHidden.map((neuronWeights, i) => {
      const net = inputValues[0] * neuronWeights[0] +
                  inputValues[1] * neuronWeights[1] +
                  weights.hiddenBias[i];
      return sigmoid(net);
    });
    setHiddenOutputs(hidden);

    // Output layer
    const outputNet = hidden.reduce((sum, h, i) => sum + h * weights.hiddenToOutput[i], 0) + weights.outputBias;
    const output = sigmoid(outputNet);
    setFinalOutput(output);

    const err = targetOutput - output;
    setCurrentError(err);

    return { hidden, output, error: err };
  };

  // Backward propagation
  const backwardPass = () => {
    const { hidden, output } = forwardPass();

    // Output layer gradients
    const outputGradient = currentError * sigmoidDerivative(output);

    // Hidden layer gradients
    const hiddenGradients = hidden.map((h, i) => {
      return outputGradient * weights.hiddenToOutput[i] * sigmoidDerivative(h);
    });

    // Update weights
    const newWeights = { ...weights };

    // Update hidden to output weights
    newWeights.hiddenToOutput = newWeights.hiddenToOutput.map((w, i) =>
      w + learningRate * outputGradient * hidden[i]
    );
    newWeights.outputBias += learningRate * outputGradient;

    // Update input to hidden weights
    newWeights.inputToHidden = newWeights.inputToHidden.map((neuronWeights, i) =>
      [
        neuronWeights[0] + learningRate * hiddenGradients[i] * inputValues[0],
        neuronWeights[1] + learningRate * hiddenGradients[i] * inputValues[1]
      ]
    );
    newWeights.hiddenBias = newWeights.hiddenBias.map((b, i) =>
      b + learningRate * hiddenGradients[i]
    );

    setWeights(newWeights);
    setError(Math.abs(currentError));
  };

  const trainStep = () => {
    backwardPass();
    setTrainingEpoch(prev => prev + 1);
  };

  const reset = () => {
    setWeights({
      inputToHidden: [[0.5, -0.3, 0.2], [0.4, 0.6, -0.1]],
      hiddenToOutput: [0.7, -0.2, 0.5],
      hiddenBias: [0.1, -0.1, 0.0],
      outputBias: 0.0
    });
    setTrainingEpoch(0);
    setError(1.0);
    setHiddenOutputs([0, 0, 0]);
    setFinalOutput(0);
    setCurrentError(0);
    resetAnimation();
  };

  // Animation control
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
    }
  };

  const resumeAnimation = () => {
    setIsPaused(false);
  };

  const stepAnimation = () => {
    setAnimationStage(prev => Math.min(prev + 1, 6));
  };

  const resetAnimation = () => {
    setIsAnimating(false);
    setAnimationStage(0);
    setIsPaused(false);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
    }
  };

  // Animation effect
  useEffect(() => {
    if (!isAnimating || isPaused) return;

    if (animationStage === 1) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(2), 1000);
    } else if (animationStage === 2) {
      // Compute hidden layer
      forwardPass();
      animationTimerRef.current = setTimeout(() => setAnimationStage(3), 1200);
    } else if (animationStage === 3) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(4), 1000);
    } else if (animationStage === 4) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(5), 1200);
    } else if (animationStage === 5) {
      animationTimerRef.current = setTimeout(() => setAnimationStage(6), 1200);
    } else if (animationStage === 6) {
      backwardPass();
      animationTimerRef.current = setTimeout(() => {
        setTrainingEpoch(prev => prev + 1);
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
          <h3>Select Network Type</h3>
          <div className={styles.buttons}>
            <button
              className={networkType === "Backpropagation" ? styles.activeButton : styles.button}
              onClick={() => { setNetworkType("Backpropagation"); reset(); }}
            >
              Backpropagation
            </button>
            <button
              className={networkType === "RBF" ? styles.activeButton : styles.button}
              onClick={() => { setNetworkType("RBF"); reset(); }}
            >
              RBF Network
            </button>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Parameters</h3>
          <div className={styles.label}>
            Learning Rate (η): {learningRate.toFixed(2)}
            <input type="range" min="0.01" max="1" step="0.01" value={learningRate} onChange={(e) => setLearningRate(parseFloat(e.target.value))} className={styles.slider} />
          </div>
          <div className={styles.label}>
            Hidden Neurons: {hiddenNeurons}
            <input type="range" min="2" max="5" step="1" value={hiddenNeurons} onChange={(e) => setHiddenNeurons(parseInt(e.target.value))} className={styles.slider} disabled />
          </div>
        </div>

        <div className={styles.section}>
          <h3>Training</h3>
          <div className={styles.buttonGroup}>
            <button onClick={trainStep} className={styles.button}>Train Step</button>
            <button onClick={reset} className={styles.button}>Reset</button>
          </div>
          <div className={styles.status}>
            <div>Epoch: <strong>{trainingEpoch}</strong></div>
            <div>Error: <strong>{error.toFixed(4)}</strong></div>
            <div>Output: <strong>{finalOutput.toFixed(4)}</strong></div>
            <div>Target: <strong>{targetOutput.toFixed(2)}</strong></div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Sample Data</h3>
          <div className={styles.sampleData}>
            <div>Input 1: <strong>{inputValues[0].toFixed(2)}</strong></div>
            <div>Input 2: <strong>{inputValues[1].toFixed(2)}</strong></div>
            <div>Target: <strong>{targetOutput.toFixed(2)}</strong></div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Algorithm Details</h3>
          <div className={styles.info}>
            <p><strong>Backpropagation:</strong></p>
            <ul>
              <li>Forward pass: compute outputs</li>
              <li>Calculate output error</li>
              <li>Backward pass: propagate error</li>
              <li>Update weights using gradient descent</li>
              <li>δ = error × f'(net)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.visualization}>
        <div className={styles.section}>
          <h3>Backpropagation Network Animation</h3>
          <div className={styles.animationControls}>
            <button onClick={startAnimation} disabled={isAnimating} className={styles.button}>
              ▶ Run Forward & Backward
            </button>
            <button onClick={isPaused ? resumeAnimation : pauseAnimation} disabled={!isAnimating} className={styles.button}>
              {isPaused ? "▶ Resume" : "⏸ Pause"}
            </button>
            <button onClick={stepAnimation} disabled={!isPaused || animationStage >= 6} className={styles.button}>
              ⏭ Step
            </button>
            <button onClick={resetAnimation} className={styles.button}>
              ⏹ Reset
            </button>
          </div>

          <svg viewBox="0 0 800 500" className={styles.networkSvg} preserveAspectRatio="xMidYMid meet">
            <defs>
              <marker id="arrow3" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
              </marker>
              <marker id="arrow3-active" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#28734b" />
              </marker>
              <marker id="arrow3-back" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#ff6b6b" />
              </marker>
            </defs>

            {/* Input Layer */}
            {inputValues.map((val, i) => {
              const y = 150 + i * 150;
              return (
                <g key={`input-${i}`}>
                  <circle
                    cx="80"
                    cy={y}
                    r="35"
                    fill={animationStage >= 1 ? "#28734b" : "#f0f0f0"}
                    stroke={animationStage >= 1 ? "#28734b" : "#666"}
                    strokeWidth={animationStage >= 1 ? "3" : "2"}
                  />
                  <text x="80" y={y - 5} textAnchor="middle" fontSize="13" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                    x{i + 1}
                  </text>
                  <text x="80" y={y + 10} textAnchor="middle" fontSize="15" fontWeight="bold" fill={animationStage >= 1 ? "white" : "#333"}>
                    {val.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Input to Hidden Connections (ALWAYS VISIBLE) */}
            {weights.inputToHidden.map((neuronWeights, hiddenIdx) => {
              const hiddenY = 100 + hiddenIdx * 100;
              return inputValues.map((_, inputIdx) => {
                const inputY = 150 + inputIdx * 150;
                const isForward = animationStage >= 2 && animationStage <= 3;
                const isBackward = animationStage >= 5;

                return (
                  <g key={`conn-i${inputIdx}-h${hiddenIdx}`}>
                    <line
                      x1="115"
                      y1={inputY}
                      x2="300"
                      y2={hiddenY}
                      stroke={isBackward ? "#ff6b6b" : (isForward ? "#28734b" : "#999")}
                      strokeWidth={isForward || isBackward ? "2.5" : "1.5"}
                      markerEnd={isBackward ? "url(#arrow3-back)" : (isForward ? "url(#arrow3-active)" : "url(#arrow3)")}
                      opacity="0.6"
                    />
                    <g transform={`translate(${200}, ${(inputY + hiddenY) / 2})`}>
                      <rect x="-20" y="-10" width="40" height="20" fill="white" stroke="#ccc" strokeWidth="1" rx="3"/>
                      <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#666">
                        {neuronWeights[inputIdx].toFixed(2)}
                      </text>
                    </g>
                  </g>
                );
              });
            })}

            {/* Hidden Layer */}
            {[0, 1, 2].map((i) => {
              const y = 100 + i * 100;
              const isActive = animationStage >= 2;
              return (
                <g key={`hidden-${i}`}>
                  <circle
                    cx="335"
                    cy={y}
                    r="30"
                    fill={isActive && hiddenOutputs[i] > 0.5 ? "#28734b" : "#f0f0f0"}
                    stroke={isActive ? "#800000" : "#666"}
                    strokeWidth={isActive ? "3" : "2"}
                  />
                  <text x="335" y={y - 3} textAnchor="middle" fontSize="12" fontWeight="bold" fill={isActive && hiddenOutputs[i] > 0.5 ? "white" : "#333"}>
                    h{i + 1}
                  </text>
                  {isActive && (
                    <text x="335" y={y + 10} textAnchor="middle" fontSize="11" fontWeight="bold" fill={isActive && hiddenOutputs[i] > 0.5 ? "white" : "#333"}>
                      {hiddenOutputs[i].toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Hidden to Output Connections (ALWAYS VISIBLE) */}
            {weights.hiddenToOutput.map((weight, i) => {
              const hiddenY = 100 + i * 100;
              const isForward = animationStage >= 3;
              const isBackward = animationStage >= 5;

              return (
                <g key={`conn-h${i}-o`}>
                  <line
                    x1="365"
                    y1={hiddenY}
                    x2="620"
                    y2="250"
                    stroke={isBackward ? "#ff6b6b" : (isForward ? "#28734b" : "#999")}
                    strokeWidth={isForward || isBackward ? "2.5" : "1.5"}
                    markerEnd={isBackward ? "url(#arrow3-back)" : (isForward ? "url(#arrow3-active)" : "url(#arrow3)")}
                    opacity="0.6"
                  />
                  <g transform={`translate(${500}, ${(hiddenY + 250) / 2})`}>
                    <rect x="-20" y="-10" width="40" height="20" fill="white" stroke="#ccc" strokeWidth="1" rx="3"/>
                    <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#666">
                      {weight.toFixed(2)}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Output Layer */}
            <circle
              cx="655"
              cy="250"
              r="40"
              fill={animationStage >= 3 ? "#28734b" : "#f0f0f0"}
              stroke={animationStage >= 3 ? "#28734b" : "#666"}
              strokeWidth={animationStage >= 3 ? "3" : "2"}
            />
            <text x="655" y="245" textAnchor="middle" fontSize="13" fontWeight="bold" fill={animationStage >= 3 ? "white" : "#333"}>
              Output
            </text>
            <text x="655" y="260" textAnchor="middle" fontSize="15" fontWeight="bold" fill={animationStage >= 3 ? "white" : "#333"}>
              {animationStage >= 3 ? finalOutput.toFixed(3) : "?"}
            </text>

            {/* Error display */}
            {animationStage >= 4 && (
              <g>
                <rect x="590" y="320" width="130" height="60" fill="#fff3cd" stroke="#ffc107" strokeWidth="2" rx="6"/>
                <text x="655" y="345" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">
                  Error Calculation
                </text>
                <text x="655" y="365" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#800000">
                  δ = {currentError.toFixed(4)}
                </text>
              </g>
            )}

            {/* Backprop indicator */}
            {animationStage >= 5 && (
              <g>
                <text x="400" y="420" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#ff6b6b">
                  ← Backward Propagation (Error Gradients)
                </text>
              </g>
            )}

            {/* Weight update indicator */}
            {animationStage >= 6 && (
              <g>
                <rect x="300" y="440" width="200" height="40" fill="#d4edda" stroke="#28734b" strokeWidth="2" rx="6"/>
                <text x="400" y="465" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#28734b">
                  Updating All Weights...
                </text>
              </g>
            )}

            {/* Layer labels */}
            <text x="80" y="50" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#800000">Input Layer</text>
            <text x="335" y="50" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#800000">Hidden Layer</text>
            <text x="655" y="50" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#800000">Output Layer</text>

            {/* Stage indicator */}
            {isAnimating && (
              <text x="400" y="30" textAnchor="middle" fontSize="13" fill="#666">
                {animationStage === 1 && "Step 1: Input values"}
                {animationStage === 2 && "Step 2: Forward to hidden layer (compute activations)"}
                {animationStage === 3 && "Step 3: Forward to output"}
                {animationStage === 4 && "Step 4: Calculate error"}
                {animationStage === 5 && "Step 5: Backward propagate error"}
                {animationStage === 6 && "Step 6: Update all weights"}
              </text>
            )}
          </svg>
        </div>

        <div className={styles.section}>
          <h3>Comparison: Backpropagation vs RBF</h3>
          <table className={styles.comparisonTable}>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Backpropagation</th>
                <th>RBF Network</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hidden Activation</td>
                <td>Sigmoid/Tanh (global)</td>
                <td>Gaussian RBF (local)</td>
              </tr>
              <tr>
                <td>Training</td>
                <td>Gradient descent (iterative)</td>
                <td>Hybrid (faster)</td>
              </tr>
              <tr>
                <td>Learning</td>
                <td>Supervised, slow convergence</td>
                <td>Faster, two-stage</td>
              </tr>
              <tr>
                <td>Architecture</td>
                <td>Can be deep (many layers)</td>
                <td>Typically 3 layers</td>
              </tr>
              <tr>
                <td>Use Case</td>
                <td>General pattern recognition</td>
                <td>Function approximation</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.section}>
          <h3>Observations</h3>
          <div className={styles.observations}>
            <p><strong>Forward Propagation:</strong></p>
            <ul>
              <li>Inputs multiply by weights and sum at each neuron</li>
              <li>Hidden neurons apply sigmoid activation</li>
              <li>Output neuron computes final prediction</li>
            </ul>
            <p><strong>Backward Propagation:</strong></p>
            <ul>
              <li>Error calculated at output layer</li>
              <li>Gradients propagate backwards through network</li>
              <li>Each weight updated proportional to its contribution to error</li>
              <li>Learning rate controls step size</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
