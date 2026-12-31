
"use client";

import { useMemo, useState } from "react";
import styles from "./dl2sim.module.css";

type Activation = "sigmoid" | "tanh" | "relu";
type DatasetName = "XOR" | "AND" | "OR";
type Sample = { x: number[]; y: number };

type Network = {
  w1: number[][];
  b1: number[];
  w2: number[];
  b2: number;
};

const DATASETS: Record<DatasetName, Sample[]> = {
  XOR: [
    { x: [0, 0], y: 0 },
    { x: [0, 1], y: 1 },
    { x: [1, 0], y: 1 },
    { x: [1, 1], y: 0 },
  ],
  AND: [
    { x: [0, 0], y: 0 },
    { x: [0, 1], y: 0 },
    { x: [1, 0], y: 0 },
    { x: [1, 1], y: 1 },
  ],
  OR: [
    { x: [0, 0], y: 0 },
    { x: [0, 1], y: 1 },
    { x: [1, 0], y: 1 },
    { x: [1, 1], y: 1 },
  ],
};

const sigmoid = (z: number) =>
  1 / (1 + Math.exp(-Math.max(-30, Math.min(30, z))));

function activate(z: number, type: Activation) {
  if (type === "tanh") return Math.tanh(z);
  if (type === "relu") return Math.max(0, z);
  return sigmoid(z);
}

function derivative(z: number, a: number, type: Activation) {
  if (type === "tanh") return 1 - a * a;
  if (type === "relu") return z > 0 ? 1 : 0;
  return a * (1 - a);
}

function createNetwork(count: number): Network {
  return {
    w1: Array.from({ length: count }, (_, i) => [
      0.35 + i * 0.13,
      -0.25 - i * 0.09,
    ]),
    b1: Array.from({ length: count }, (_, i) => 0.1 - i * 0.04),
    w2: Array.from({ length: count }, (_, i) =>
      i % 2 === 0 ? 0.4 : -0.35
    ),
    b2: 0.05,
  };
}

function forward(net: Network, x: number[], activation: Activation) {
  const z1 = net.w1.map(
    (w, i) => w[0] * x[0] + w[1] * x[1] + net.b1[i]
  );
  const a1 = z1.map((z) => activate(z, activation));
  const z2 =
    a1.reduce((sum, a, i) => sum + a * net.w2[i], 0) + net.b2;
  const output = sigmoid(z2);

  return { z1, a1, z2, output };
}

function lossFor(
  net: Network,
  data: Sample[],
  activation: Activation
) {
  return data.reduce((sum, sample) => {
    const output = forward(net, sample.x, activation).output;
    return sum + 0.5 * (output - sample.y) ** 2;
  }, 0) / data.length;
}

function gradientsFor(
  net: Network,
  sample: Sample,
  activation: Activation
) {
  const f = forward(net, sample.x, activation);
  const delta2 = (f.output - sample.y) * f.output * (1 - f.output);
  const delta1 = f.a1.map(
    (a, i) =>
      delta2 * net.w2[i] * derivative(f.z1[i], a, activation)
  );

  return {
    ...f,
    delta2,
    delta1,
    gradW2: f.a1.map((a) => delta2 * a),
    gradB2: delta2,
    gradW1: delta1.map((d) => [
      d * sample.x[0],
      d * sample.x[1],
    ]),
    gradB1: delta1,
  };
}

function trainOne(
  net: Network,
  data: Sample[],
  activation: Activation,
  rate: number
) {
  const next: Network = {
    w1: net.w1.map((row) => [...row]),
    b1: [...net.b1],
    w2: [...net.w2],
    b2: net.b2,
  };

  for (const sample of data) {
    const g = gradientsFor(next, sample, activation);

    next.w2 = next.w2.map((w, i) => w - rate * g.gradW2[i]);
    next.b2 -= rate * g.gradB2;

    next.w1 = next.w1.map((row, i) =>
      row.map((w, j) => w - rate * g.gradW1[i][j])
    );
    next.b1 = next.b1.map((b, i) => b - rate * g.gradB1[i]);
  }

  return next;
}

function cloneNetwork(net: Network): Network {
  return {
    w1: net.w1.map((row) => [...row]),
    b1: [...net.b1],
    w2: [...net.w2],
    b2: net.b2,
  };
}

type Tab =
  | "playground"
  | "forward"
  | "backprop"
  | "training"
  | "challenges";

export default function Dl2Sim() {
  const [datasetName, setDatasetName] = useState<DatasetName>("XOR");
  const [activation, setActivation] = useState<Activation>("sigmoid");
  const [hiddenCount, setHiddenCount] = useState(2);
  const [network, setNetwork] = useState<Network>(() => createNetwork(2));
  const [rate, setRate] = useState(0.5);
  const [epoch, setEpoch] = useState(0);
  const [selected, setSelected] = useState(0);
  const [tab, setTab] = useState<Tab>("playground");
  const [history, setHistory] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [challenge, setChallenge] = useState(0);
  const [message, setMessage] = useState("");

  const data = DATASETS[datasetName];
  const sample = data[selected];
  const result = forward(network, sample.x, activation);
  const gradients = gradientsFor(network, sample, activation);
  const loss = lossFor(network, data, activation);

  const accuracy =
    data.filter(
      (item) =>
        (forward(network, item.x, activation).output >= 0.5 ? 1 : 0) ===
        item.y
    ).length / data.length;

  const reset = (count = hiddenCount) => {
    const fresh = createNetwork(count);
    setNetwork(fresh);
    setHiddenCount(count);
    setEpoch(0);
    setHistory([lossFor(fresh, data, activation)]);
    setStep(0);
    setMessage("");
  };

  const changeDataset = (name: DatasetName) => {
    setDatasetName(name);
    setSelected(0);
    setHistory([lossFor(network, DATASETS[name], activation)]);
    setEpoch(0);
  };

  const changeActivation = (value: Activation) => {
    setActivation(value);
    setHistory([lossFor(network, data, value)]);
    setEpoch(0);
  };

  const train = (epochs: number) => {
    let next = cloneNetwork(network);
    const nextHistory: number[] = [];

    for (let i = 0; i < epochs; i++) {
      next = trainOne(next, data, activation, rate);
      nextHistory.push(lossFor(next, data, activation));
    }

    setNetwork(next);
    setEpoch((old) => old + epochs);
    setHistory((old) => [...old, ...nextHistory].slice(-80));
    setStep(0);
  };

  const updateWeight = (
    layer: "w1" | "w2" | "b1" | "b2",
    i: number,
    j: number,
    value: number
  ) => {
    setNetwork((old) => {
      const next = cloneNetwork(old);
      if (layer === "w1") next.w1[i][j] = value;
      if (layer === "w2") next.w2[i] = value;
      if (layer === "b1") next.b1[i] = value;
      if (layer === "b2") next.b2 = value;
      return next;
    });
  };

  const rebuild = (count: number) => reset(count);

  const grid = useMemo(() => {
    const cells = [];
    const size = 15;

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const x = col / (size - 1);
        const y = 1 - row / (size - 1);
        const prediction = forward(network, [x, y], activation).output;
        cells.push({ x, y, prediction, row, col });
      }
    }

    return cells;
  }, [network, activation]);

  const maxLoss = Math.max(...history, 0.001);

  const challenges = [
    {
      title: "Solve the XOR problem",
      description:
        "Train the network until it correctly predicts all four XOR examples.",
      check: accuracy === 1,
      hint: "Try sigmoid activation and train for more epochs.",
    },
    {
      title: "Explore the learning rate",
      description:
        "Change the learning rate and observe how quickly the loss changes.",
      check: epoch > 0 && history.length > 1,
      hint: "Compare a small learning rate with a larger one.",
    },
    {
      title: "Change the network architecture",
      description:
        "Rebuild the network with a different number of hidden neurons.",
      check: hiddenCount !== 2,
      hint: "Use the hidden-neuron control in Network Playground.",
    },
  ];

  const challengeItem = challenges[challenge];

  // Positions are shared by the neuron elements and the SVG lines.
  const hiddenPositions = Array.from({ length: hiddenCount }, (_, i) => {
    const spacing = Math.min(42, 120 / hiddenCount);
    return 150 + (i - (hiddenCount - 1) / 2) * spacing;
  });

  return (
    <div className={styles.lab}>
      <header className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>DEEP LEARNING LAB · DL-2</span>
          <h2>Neural Network Training &amp; Backpropagation</h2>
          <p>
            Build a neural network, follow its calculations and train it to
            learn patterns from data.
          </p>
        </div>
        <span className={styles.liveBadge}>● Live simulation</span>
      </header>

      <section className={styles.stats}>
        <div><span>Epochs</span><strong>{epoch}</strong></div>
        <div><span>Training loss</span><strong>{loss.toFixed(5)}</strong></div>
        <div><span>Accuracy</span><strong>{(accuracy * 100).toFixed(0)}%</strong></div>
        <div><span>Learning rate</span><strong>{rate.toFixed(2)}</strong></div>
      </section>

      <nav className={styles.tabs}>
        {([
          ["playground", "Network Playground"],
          ["forward", "Forward Propagation"],
          ["backprop", "Backpropagation"],
          ["training", "Training Studio"],
          ["challenges", "Challenges"],
        ] as [Tab, string][]).map(([id, label]) => (
          <button
            key={id}
            className={tab === id ? styles.activeTab : ""}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "playground" && (
        <>
          <section className={styles.panel}>
            <div className={styles.panelTitle}>
              <div>
                <h3>Neural network architecture</h3>
                <p>
                  Choose a neuron to inspect its activation and incoming
                  weights.
                </p>
              </div>
              <span className={styles.pill}>2 – {hiddenCount} – 1</span>
            </div>

            <div className={styles.network}>
              <svg
                className={styles.connectionLines}
                viewBox="0 0 1000 300"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {network.w1.map((row, i) =>
                  row.map((weight, j) => {
                    const inputY = j === 0 ? 110 : 190;
                    const hiddenY = hiddenPositions[i];

                    return (
                      <line
                        key={`input-${j}-hidden-${i}`}
                        x1="100"
                        y1={inputY}
                        x2="500"
                        y2={hiddenY}
                        stroke={weight >= 0 ? "#762d43" : "#bd806d"}
                        strokeWidth={Math.min(4, 1.5 + Math.abs(weight) * 1.5)}
                        opacity="0.8"
                      />
                    );
                  })
                )}

                {network.w2.map((weight, i) => (
                  <line
                    key={`hidden-${i}-output`}
                    x1="500"
                    y1={hiddenPositions[i]}
                    x2="900"
                    y2="150"
                    stroke={weight >= 0 ? "#762d43" : "#bd806d"}
                    strokeWidth={Math.min(4, 1.5 + Math.abs(weight) * 1.5)}
                    opacity="0.8"
                  />
                ))}
              </svg>

              <div className={styles.layer}>
                <b>INPUT LAYER</b>
                {[0, 1].map((i) => (
                  <div className={styles.neuron} key={i}>
                    <small>x{i + 1}</small>
                    <strong>{sample.x[i]}</strong>
                  </div>
                ))}
              </div>

              <div className={styles.edgeColumn}>
                <span>W₁</span>
                {network.w1.map((row, i) => (
                  <small key={i}>
                    {row.map((v) => v.toFixed(2)).join(" / ")}
                  </small>
                ))}
              </div>

              <div className={styles.layer}>
                <b>HIDDEN LAYER</b>
                {result.a1.map((value, i) => (
                  <button
                    key={i}
                    className={styles.neuron}
                    onClick={() =>
                      setMessage(
                        `Neuron h${i + 1}: z = ${result.z1[i].toFixed(4)}, activation = ${value.toFixed(4)}`
                      )
                    }
                  >
                    <small>h{i + 1}</small>
                    <strong>{value.toFixed(3)}</strong>
                  </button>
                ))}
              </div>

              <div className={styles.edgeColumn}>
                <span>W₂</span>
                {network.w2.map((v, i) => (
                  <small key={i}>{v.toFixed(3)}</small>
                ))}
              </div>

              <div className={styles.layer}>
                <b>OUTPUT</b>
                <div className={styles.outputNeuron}>
                  <small>ŷ</small>
                  <strong>{result.output.toFixed(3)}</strong>
                </div>
              </div>
            </div>

            {message && <div className={styles.info}>{message}</div>}

            <p className={styles.caption}>
              Lines represent weighted connections. Burgundy indicates
              positive weights and muted rose indicates negative weights.
              Click a hidden neuron to inspect its calculation.
            </p>
          </section>

          <div className={styles.twoColumns}>
            <section className={styles.panel}>
              <h3>Build your network</h3>
              <label className={styles.fieldLabel}>
                Hidden neurons: {hiddenCount}
              </label>
              <input
                type="range"
                min="2"
                max="6"
                value={hiddenCount}
                onChange={(e) => rebuild(Number(e.target.value))}
              />

              <label className={styles.fieldLabel}>Activation function</label>
              <select
                value={activation}
                onChange={(e) =>
                  changeActivation(e.target.value as Activation)
                }
              >
                <option value="sigmoid">Sigmoid</option>
                <option value="tanh">Tanh</option>
                <option value="relu">ReLU</option>
              </select>

              <label className={styles.fieldLabel}>Dataset</label>
              <select
                value={datasetName}
                onChange={(e) =>
                  changeDataset(e.target.value as DatasetName)
                }
              >
                <option value="XOR">XOR</option>
                <option value="AND">AND</option>
                <option value="OR">OR</option>
              </select>

              <button
                className={styles.primaryButton}
                onClick={() => reset()}
              >
                Reinitialise network
              </button>
            </section>

            <section className={styles.panel}>
              <h3>Decision boundary</h3>
              <p>
                Colour indicates the model&apos;s predicted probability for
                class 1.
              </p>
              <div className={styles.boundary}>
                {grid.map((cell) => (
                  <div
                    key={`${cell.row}-${cell.col}`}
                    title={`(${cell.x.toFixed(2)}, ${cell.y.toFixed(2)}) → ${cell.prediction.toFixed(2)}`}
                    style={{
                      background: `rgba(118,45,67,${0.08 + cell.prediction * 0.85})`,
                    }}
                  />
                ))}
              </div>
              <div className={styles.boundaryLegend}>
                <span>Class 0</span>
                <span>Class 1</span>
              </div>
            </section>
          </div>

          <section className={styles.panel}>
            <h3>Edit weights and biases</h3>
            <p>
              Change a parameter manually and watch the prediction and loss
              update.
            </p>
            <div className={styles.parameterGrid}>
              {network.w1.map((row, i) =>
                row.map((value, j) => (
                  <label key={`w1-${i}-${j}`}>
                    <span>W1 h{i + 1}, x{j + 1}</span>
                    <input
                      type="number"
                      step="0.05"
                      value={value.toFixed(3)}
                      onChange={(e) =>
                        updateWeight("w1", i, j, Number(e.target.value))
                      }
                    />
                  </label>
                ))
              )}

              {network.b1.map((value, i) => (
                <label key={`b1-${i}`}>
                  <span>Bias h{i + 1}</span>
                  <input
                    type="number"
                    step="0.05"
                    value={value.toFixed(3)}
                    onChange={(e) =>
                      updateWeight("b1", i, 0, Number(e.target.value))
                    }
                  />
                </label>
              ))}

              {network.w2.map((value, i) => (
                <label key={`w2-${i}`}>
                  <span>W2 h{i + 1}</span>
                  <input
                    type="number"
                    step="0.05"
                    value={value.toFixed(3)}
                    onChange={(e) =>
                      updateWeight("w2", i, 0, Number(e.target.value))
                    }
                  />
                </label>
              ))}

              <label>
                <span>Output bias</span>
                <input
                  type="number"
                  step="0.05"
                  value={network.b2.toFixed(3)}
                  onChange={(e) =>
                    updateWeight("b2", 0, 0, Number(e.target.value))
                  }
                />
              </label>
            </div>
          </section>
        </>
      )}

      {tab === "forward" && (
        <section className={styles.panel}>
          <h3>Forward propagation explorer</h3>
          <p>Follow the selected example through each calculation.</p>

          <div className={styles.samplePicker}>
            {data.map((item, i) => (
              <button
                key={i}
                className={selected === i ? styles.selected : ""}
                onClick={() => {
                  setSelected(i);
                  setStep(0);
                }}
              >
                ({item.x.join(", ")}) → {item.y}
              </button>
            ))}
          </div>

          <div className={styles.stepCard}>
            <span>STEP {step + 1} OF 4</span>
            <h4>
              {[
                "Input values",
                "Hidden-layer weighted sums",
                "Hidden-layer activations",
                "Output prediction",
              ][step]}
            </h4>

            {step === 0 && (
              <p>Input vector: [{sample.x.join(", ")}]</p>
            )}

            {step === 1 &&
              result.z1.map((z, i) => (
                <p key={i}>
                  z{i + 1} = {network.w1[i][0].toFixed(3)} × {sample.x[0]} +
                  {" "}{network.w1[i][1].toFixed(3)} × {sample.x[1]} +
                  {" "}{network.b1[i].toFixed(3)} ={" "}
                  <b>{z.toFixed(5)}</b>
                </p>
              ))}

            {step === 2 &&
              result.a1.map((a, i) => (
                <p key={i}>
                  a{i + 1} = {activation}(
                  {result.z1[i].toFixed(4)}) ={" "}
                  <b>{a.toFixed(5)}</b>
                </p>
              ))}

            {step === 3 && (
              <>
                <p>
                  Output = sigmoid(Σ hidden activation × output weight + bias)
                </p>
                <p>ŷ = <b>{result.output.toFixed(6)}</b></p>
                <p>Target = <b>{sample.y}</b></p>
                <p>
                  Squared error contribution ={" "}
                  <b>
                    {(0.5 * (result.output - sample.y) ** 2).toFixed(6)}
                  </b>
                </p>
              </>
            )}
          </div>

          <div className={styles.stepActions}>
            <button
              className={styles.secondaryButton}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Previous
            </button>
            <button
              className={styles.primaryButton}
              onClick={() => setStep((s) => Math.min(3, s + 1))}
            >
              Next step
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() => setStep(0)}
            >
              Start over
            </button>
          </div>
        </section>
      )}

      {tab === "backprop" && (
        <section className={styles.panel}>
          <h3>Backpropagation visualizer</h3>
          <p>
            Inspect the gradients calculated for the selected training
            example.
          </p>

          <div className={styles.samplePicker}>
            {data.map((item, i) => (
              <button
                key={i}
                className={selected === i ? styles.selected : ""}
                onClick={() => setSelected(i)}
              >
                ({item.x.join(", ")}) → {item.y}
              </button>
            ))}
          </div>

          <div className={styles.gradientSummary}>
            <div>
              <span>Prediction</span>
              <strong>{result.output.toFixed(5)}</strong>
            </div>
            <div>
              <span>Target</span>
              <strong>{sample.y}</strong>
            </div>
            <div>
              <span>Output delta</span>
              <strong>{gradients.delta2.toFixed(6)}</strong>
            </div>
          </div>

          <h4>Output-layer gradients</h4>
          <div className={styles.gradientList}>
            {gradients.gradW2.map((g, i) => (
              <div key={i}>
                <span>∂L / ∂W2 h{i + 1}</span>
                <b>{g.toFixed(7)}</b>
              </div>
            ))}
            <div>
              <span>∂L / ∂b2</span>
              <b>{gradients.gradB2.toFixed(7)}</b>
            </div>
          </div>

          <h4>Hidden-layer gradients</h4>
          <div className={styles.gradientList}>
            {gradients.gradW1.map((row, i) => (
              <div key={i}>
                <span>
                  Neuron h{i + 1}: [
                  {row.map((v) => v.toFixed(7)).join(", ")}]
                </span>
                <b>δ {gradients.delta1[i].toFixed(7)}</b>
              </div>
            ))}
          </div>

          <div className={styles.formula}>
            <b>Gradient descent update</b>
            <p>New weight = old weight − learning rate × gradient</p>
            <p>
              For example: {network.w2[0].toFixed(4)} − {rate.toFixed(2)} ×{" "}
              {gradients.gradW2[0].toFixed(5)}
            </p>
            <p>
              <b>
                Updated weight:{" "}
                {(network.w2[0] - rate * gradients.gradW2[0]).toFixed(5)}
              </b>
            </p>
          </div>

          <button
            className={styles.primaryButton}
            onClick={() => {
              const next = trainOne(network, [sample], activation, rate);
              setNetwork(next);
              setEpoch((e) => e + 1);
              setHistory((h) =>
                [...h, lossFor(next, data, activation)].slice(-80)
              );
            }}
          >
            Apply one-example update
          </button>
        </section>
      )}

      {tab === "training" && (
        <>
          <section className={styles.panel}>
            <h3>Training control centre</h3>
            <p>
              Train the network and observe how the parameters change.
            </p>

            <div className={styles.rateControl}>
              <label>
                Learning rate <b>{rate.toFixed(2)}</b>
              </label>
              <input
                type="range"
                min="0.05"
                max="1"
                step="0.05"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
              />
              <div className={styles.rangeLabels}>
                <span>0.05</span>
                <span>1.00</span>
              </div>
            </div>

            <div className={styles.trainingButtons}>
              <button
                className={styles.primaryButton}
                onClick={() => train(1)}
              >
                Train 1 epoch
              </button>
              <button
                className={styles.primaryButton}
                onClick={() => train(10)}
              >
                Train 10 epochs
              </button>
              <button
                className={styles.primaryButton}
                onClick={() => train(100)}
              >
                Train 100 epochs
              </button>
              <button
                className={styles.secondaryButton}
                onClick={() => reset()}
              >
                Reset
              </button>
            </div>
          </section>

          <section className={styles.panel}>
            <div className={styles.panelTitle}>
              <div>
                <h3>Training loss</h3>
                <p>
                  Mean squared error across the selected dataset.
                </p>
              </div>
              <strong className={styles.bigMetric}>
                {loss.toFixed(6)}
              </strong>
            </div>

            <div className={styles.lossChart}>
              {history.map((value, i) => (
                <div
                  key={i}
                  title={`Update ${i}: ${value.toFixed(6)}`}
                  style={{
                    height: `${Math.max(2, (value / maxLoss) * 100)}%`,
                  }}
                />
              ))}
            </div>

            <div className={styles.rangeLabels}>
              <span>Earlier updates</span>
              <span>Latest update</span>
            </div>
          </section>

          <section className={styles.panel}>
            <h3>Predictions</h3>
            <div className={styles.resultsTable}>
              <div className={styles.tableHead}>
                <span>Input</span>
                <span>Target</span>
                <span>Prediction</span>
                <span>Class</span>
              </div>

              {data.map((item, i) => {
                const output = forward(
                  network,
                  item.x,
                  activation
                ).output;

                return (
                  <div key={i}>
                    <span>({item.x.join(", ")})</span>
                    <span>{item.y}</span>
                    <span>{output.toFixed(4)}</span>
                    <span>{output >= 0.5 ? 1 : 0}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {tab === "challenges" && (
        <section className={styles.panel}>
          <span className={styles.eyebrow}>HANDS-ON LEARNING</span>
          <h3>{challengeItem.title}</h3>
          <p>{challengeItem.description}</p>

          <div className={styles.challengeStatus}>
            <span>Status</span>
            <strong className={challengeItem.check ? styles.passed : ""}>
              {challengeItem.check ? "Completed" : "Not completed yet"}
            </strong>
          </div>

          <div className={styles.info}>
            <b>Hint:</b> {challengeItem.hint}
          </div>

          <div className={styles.stepActions}>
            <button
              className={styles.secondaryButton}
              onClick={() =>
                setChallenge(
                  (c) => (c + challenges.length - 1) % challenges.length
                )
              }
            >
              Previous challenge
            </button>
            <button
              className={styles.primaryButton}
              onClick={() =>
                setChallenge((c) => (c + 1) % challenges.length)
              }
            >
              Next challenge
            </button>
          </div>
        </section>
      )}

      <section className={styles.explanation}>
        <h3>Learning concept</h3>
        <details>
          <summary>What is forward propagation?</summary>
          <p>
            Forward propagation passes input values through weighted
            connections and activation functions to produce a prediction.
          </p>
        </details>
        <details>
          <summary>What is backpropagation?</summary>
          <p>
            Backpropagation applies the chain rule to calculate how much
            each parameter contributes to the loss.
          </p>
        </details>
        <details>
          <summary>What does the learning rate do?</summary>
          <p>
            The learning rate controls the size of each gradient-descent
            update. Very small values learn slowly; excessively large
            values can make training unstable.
          </p>
        </details>
        <details>
          <summary>Why do we need hidden neurons?</summary>
          <p>
            Hidden neurons allow the network to learn intermediate
            representations and model patterns that a single linear
            transformation cannot represent.
          </p>
        </details>
      </section>

      <footer className={styles.footerNote}>
        This is an educational one-hidden-layer neural network. It uses
        online gradient descent, sigmoid output and mean squared error.
        The displayed calculations are generated by the same network
        used for training.
      </footer>
    </div>
  );
}
