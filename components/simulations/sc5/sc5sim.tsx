"use client";

import { useState, useEffect } from "react";
import styles from "./sc5sim.module.css";

interface SOMNode {
  weights: [number, number];
  x: number;
  y: number;
}

export function Sc5Sim() {
  const [gridSize, setGridSize] = useState<number>(5);
  const [learningRate, setLearningRate] = useState<number>(0.5);
  const [neighborhood, setNeighborhood] = useState<number>(2);
  const [iteration, setIteration] = useState<number>(0);
  const [maxIterations, setMaxIterations] = useState<number>(100);
  const [som, setSom] = useState<SOMNode[][]>([]);
  const [currentBMU, setCurrentBMU] = useState<{ i: number; j: number } | null>(null);
  const [currentInput, setCurrentInput] = useState<[number, number] | null>(null);
  const [showStepDetails, setShowStepDetails] = useState<boolean>(false);
  const [autoTrain, setAutoTrain] = useState<boolean>(false);
  const [dataPoints] = useState<[number, number][]>([
    [0.2, 0.8], [0.3, 0.7], [0.25, 0.75],
    [0.7, 0.2], [0.8, 0.3], [0.75, 0.25],
    [0.5, 0.5], [0.45, 0.55], [0.55, 0.45],
  ]);

  useEffect(() => {
    initializeSOM();
  }, [gridSize]);

  // Auto-training effect
  useEffect(() => {
    if (!autoTrain || iteration >= maxIterations) return;

    const timer = setTimeout(() => {
      trainStep();
    }, 500);

    return () => clearTimeout(timer);
  }, [autoTrain, iteration, maxIterations]);

  const initializeSOM = () => {
    const newSom: SOMNode[][] = [];
    for (let i = 0; i < gridSize; i++) {
      const row: SOMNode[] = [];
      for (let j = 0; j < gridSize; j++) {
        row.push({
          weights: [Math.random(), Math.random()],
          x: j,
          y: i,
        });
      }
      newSom.push(row);
    }
    setSom(newSom);
    setIteration(0);
    setCurrentBMU(null);
    setCurrentInput(null);
  };

  const findBMU = (input: [number, number]): { i: number; j: number } => {
    let minDist = Infinity;
    let bmuI = 0;
    let bmuJ = 0;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const dist = Math.sqrt(
          Math.pow(som[i][j].weights[0] - input[0], 2) +
          Math.pow(som[i][j].weights[1] - input[1], 2)
        );
        if (dist < minDist) {
          minDist = dist;
          bmuI = i;
          bmuJ = j;
        }
      }
    }
    return { i: bmuI, j: bmuJ };
  };

  const trainStep = () => {
    if (iteration >= maxIterations || som.length === 0) return;

    const input = dataPoints[iteration % dataPoints.length];
    setCurrentInput(input);
    const bmu = findBMU(input);
    setCurrentBMU(bmu);

    const newSom = som.map(row => row.map(node => ({ ...node })));
    const currentLR = learningRate * (1 - iteration / maxIterations);
    const currentNeighborhood = neighborhood * (1 - iteration / maxIterations);

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const dist = Math.sqrt(Math.pow(bmu.i - i, 2) + Math.pow(bmu.j - j, 2));
        if (dist <= currentNeighborhood) {
          const influence = Math.exp(-(dist * dist) / (2 * currentNeighborhood * currentNeighborhood));
          newSom[i][j].weights[0] += currentLR * influence * (input[0] - som[i][j].weights[0]);
          newSom[i][j].weights[1] += currentLR * influence * (input[1] - som[i][j].weights[1]);
        }
      }
    }

    setSom(newSom);
    setIteration(prev => prev + 1);
  };

  const trainMultiple = () => {
    for (let i = 0; i < 10 && iteration < maxIterations; i++) {
      trainStep();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.section}>
          <h3>SOM Parameters</h3>
          <div className={styles.label}>
            Grid Size: {gridSize}x{gridSize}
            <input type="range" min="3" max="8" value={gridSize} onChange={(e) => { setGridSize(parseInt(e.target.value)); }} className={styles.slider} />
          </div>
          <div className={styles.label}>
            Initial Learning Rate: {learningRate.toFixed(2)}
            <input type="range" min="0.1" max="1" step="0.1" value={learningRate} onChange={(e) => setLearningRate(parseFloat(e.target.value))} className={styles.slider} />
          </div>
          <div className={styles.label}>
            Initial Neighborhood: {neighborhood.toFixed(1)}
            <input type="range" min="1" max="4" step="0.5" value={neighborhood} onChange={(e) => setNeighborhood(parseFloat(e.target.value))} className={styles.slider} />
          </div>
          <div className={styles.label}>
            Max Iterations: {maxIterations}
            <input type="range" min="50" max="500" step="50" value={maxIterations} onChange={(e) => setMaxIterations(parseInt(e.target.value))} className={styles.slider} />
          </div>
        </div>

        <div className={styles.section}>
          <h3>Training</h3>
          <div className={styles.buttonGroup}>
            <button onClick={trainStep} disabled={iteration >= maxIterations} className={styles.button}>Step</button>
            <button onClick={trainMultiple} disabled={iteration >= maxIterations} className={styles.button}>Train 10</button>
            <button onClick={initializeSOM} className={styles.button}>Reset</button>
          </div>
          <div className={styles.label}>
            <input
              type="checkbox"
              checked={autoTrain}
              onChange={(e) => setAutoTrain(e.target.checked)}
            />
            Auto-Train
          </div>
          <div className={styles.label}>
            <input
              type="checkbox"
              checked={showStepDetails}
              onChange={(e) => setShowStepDetails(e.target.checked)}
            />
            Show Step Details
          </div>
          <div className={styles.status}>
            <div>Iteration: <strong>{iteration}</strong> / {maxIterations}</div>
            <div>Learning Rate: <strong>{(learningRate * (1 - iteration / maxIterations)).toFixed(3)}</strong></div>
            <div>Neighborhood: <strong>{(neighborhood * (1 - iteration / maxIterations)).toFixed(2)}</strong></div>
          </div>
          {showStepDetails && currentInput && currentBMU && (
            <div className={styles.stepDetails}>
              <h4>Current Step</h4>
              <div>Input: [{currentInput[0].toFixed(2)}, {currentInput[1].toFixed(2)}]</div>
              <div>BMU Position: ({currentBMU.i}, {currentBMU.j})</div>
              <div>BMU Weights: [{som[currentBMU.i][currentBMU.j].weights[0].toFixed(3)}, {som[currentBMU.i][currentBMU.j].weights[1].toFixed(3)}]</div>
              <div>Distance: {Math.sqrt(
                Math.pow(som[currentBMU.i][currentBMU.j].weights[0] - currentInput[0], 2) +
                Math.pow(som[currentBMU.i][currentBMU.j].weights[1] - currentInput[1], 2)
              ).toFixed(4)}</div>
            </div>
          )}
        </div>

        <div className={styles.section}>
          <h3>Algorithm Overview</h3>
          <div className={styles.info}>
            <p><strong>Self-Organizing Map (SOM):</strong></p>
            <ul>
              <li>Unsupervised learning algorithm</li>
              <li>Maps high-dimensional data to low-dimensional grid</li>
              <li>Preserves topological relationships</li>
              <li>Competitive learning: winner-takes-all</li>
            </ul>
            <p><strong>Training Process:</strong></p>
            <ol>
              <li>Find Best Matching Unit (BMU) - closest node</li>
              <li>Update BMU and neighbors toward input</li>
              <li>Decrease learning rate and neighborhood over time</li>
            </ol>
          </div>
        </div>
      </div>

      <div className={styles.visualization}>
        <div className={styles.section}>
          <h3>SOM Grid & Data Space</h3>
          <svg viewBox="0 0 500 500" className={styles.plot} preserveAspectRatio="xMidYMid meet">
            {/* Data points */}
            {dataPoints.map((point, idx) => {
              const isCurrentInput = currentInput &&
                point[0] === currentInput[0] &&
                point[1] === currentInput[1];
              return (
                <circle
                  key={`data-${idx}`}
                  cx={50 + point[0] * 400}
                  cy={450 - point[1] * 400}
                  r={isCurrentInput ? 10 : 6}
                  fill="#ff6b6b"
                  stroke={isCurrentInput ? "#ffdd00" : "white"}
                  strokeWidth={isCurrentInput ? 3 : 2}
                  opacity={isCurrentInput ? 1 : 0.7}
                />
              );
            })}

            {/* SOM nodes */}
            {som.map((row, i) =>
              row.map((node, j) => {
                const isBMU = currentBMU && currentBMU.i === i && currentBMU.j === j;
                const distToBMU = currentBMU
                  ? Math.sqrt(Math.pow(currentBMU.i - i, 2) + Math.pow(currentBMU.j - j, 2))
                  : Infinity;
                const currentNeighborhoodRadius = neighborhood * (1 - iteration / maxIterations);
                const inNeighborhood = distToBMU <= currentNeighborhoodRadius;

                return (
                  <circle
                    key={`som-${i}-${j}`}
                    cx={50 + node.weights[0] * 400}
                    cy={450 - node.weights[1] * 400}
                    r={isBMU ? 8 : (inNeighborhood ? 5 : 4)}
                    fill={isBMU ? "#ffdd00" : (inNeighborhood ? "#cc6600" : "#800000")}
                    stroke={isBMU ? "#ff6b6b" : "none"}
                    strokeWidth={isBMU ? 3 : 0}
                  />
                );
              })
            )}

            {/* SOM connections */}
            {som.map((row, i) =>
              row.map((node, j) => (
                <g key={`conn-${i}-${j}`}>
                  {j < gridSize - 1 && (
                    <line
                      x1={50 + node.weights[0] * 400}
                      y1={450 - node.weights[1] * 400}
                      x2={50 + som[i][j + 1].weights[0] * 400}
                      y2={450 - som[i][j + 1].weights[1] * 400}
                      stroke="#800000"
                      strokeWidth="1.5"
                      opacity="0.5"
                    />
                  )}
                  {i < gridSize - 1 && (
                    <line
                      x1={50 + node.weights[0] * 400}
                      y1={450 - node.weights[1] * 400}
                      x2={50 + som[i + 1][j].weights[0] * 400}
                      y2={450 - som[i + 1][j].weights[1] * 400}
                      stroke="#800000"
                      strokeWidth="1.5"
                      opacity="0.5"
                    />
                  )}
                </g>
              ))
            )}

            {/* Axes */}
            <line x1="50" y1="450" x2="450" y2="450" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#333" strokeWidth="2" />
            <text x="460" y="455" fontSize="14">x₁</text>
            <text x="30" y="45" fontSize="14">x₂</text>
          </svg>
          <p className={styles.caption}>
            <span style={{color: "#ff6b6b"}}>●</span> Data points
            <span style={{marginLeft: "20px", color: "#ffdd00"}}>●</span> Current input
            <span style={{marginLeft: "20px", color: "#ffdd00"}}>●</span> BMU (Best Matching Unit)
            <span style={{marginLeft: "20px", color: "#cc6600"}}>●</span> Neighborhood nodes
            <span style={{marginLeft: "20px", color: "#800000"}}>●</span> Other nodes
          </p>
        </div>

        <div className={styles.section}>
          <h3>Observations</h3>
          <div className={styles.observations}>
            <p>As training progresses:</p>
            <ul>
              <li>SOM nodes move toward data clusters</li>
              <li>Grid structure adapts to data topology</li>
              <li>Neighboring nodes in grid remain neighbors in data space</li>
              <li>Learning rate and neighborhood radius decrease over time</li>
              <li>Provides dimensionality reduction and visualization</li>
            </ul>
            <p><strong>Applications:</strong> Clustering, visualization, pattern recognition, feature mapping</p>
          </div>
        </div>
      </div>
    </div>
  );
}
