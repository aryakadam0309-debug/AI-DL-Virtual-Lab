
"use client";

import { useMemo, useState } from "react";
import styles from "./dl1sim.module.css";

type ActivationName =
  | "Step"
  | "Linear"
  | "Sigmoid"
  | "Tanh"
  | "ReLU"
  | "Leaky ReLU"
  | "PReLU"
  | "ELU"
  | "SELU"
  | "Softplus"
  | "Softsign"
  | "GELU"
  | "Swish (SiLU)"
  | "Mish"
  | "Hard Sigmoid"
  | "Hard Tanh"
  | "Softmax";

type Activation = {
  name: ActivationName;
  formula: string;
  description: string;
};

const ACTIVATIONS: Activation[] = [
  {
    name: "Step",
    formula: "f(x) = 0 if x < 0, otherwise 1",
    description:
      "Produces either 0 or 1 depending on whether the input is negative or non-negative. It is a simple threshold function.",
  },
  {
    name: "Linear",
    formula: "f(x) = x",
    description:
      "Returns the input unchanged. It is commonly used in the output layer of regression models.",
  },
  {
    name: "Sigmoid",
    formula: "f(x) = 1 / (1 + e⁻ˣ)",
    description:
      "Maps every input to a value between 0 and 1. It is commonly used for binary classification outputs.",
  },
  {
    name: "Tanh",
    formula: "f(x) = tanh(x)",
    description:
      "Maps inputs between -1 and 1. Its output is centred around zero.",
  },
  {
    name: "ReLU",
    formula: "f(x) = max(0, x)",
    description:
      "Returns zero for negative inputs and the input itself for positive values. It is widely used in hidden neural-network layers.",
  },
  {
    name: "Leaky ReLU",
    formula: "f(x) = max(0.01x, x)",
    description:
      "Allows a small negative output for negative inputs instead of setting every negative value to zero.",
  },
  {
    name: "PReLU",
    formula: "f(x) = x if x > 0, otherwise 0.25x",
    description:
      "Parametric ReLU uses a configurable negative slope. This example uses alpha = 0.25.",
  },
  {
    name: "ELU",
    formula: "f(x) = x if x > 0, otherwise α(eˣ − 1)",
    description:
      "Uses a smooth exponential curve for negative inputs and a linear output for positive inputs. This example uses alpha = 1.",
  },
  {
    name: "SELU",
    formula: "f(x) = λx if x > 0, otherwise λα(eˣ − 1)",
    description:
      "Scaled ELU uses fixed scaling constants and is designed to support self-normalizing neural networks.",
  },
  {
    name: "Softplus",
    formula: "f(x) = ln(1 + eˣ)",
    description:
      "A smooth approximation of ReLU. It produces positive outputs without a sharp corner at zero.",
  },
  {
    name: "Softsign",
    formula: "f(x) = x / (1 + |x|)",
    description:
      "A smooth function that maps inputs into the range between -1 and 1.",
  },
  {
    name: "GELU",
    formula: "f(x) ≈ 0.5x(1 + tanh(√(2/π)(x + 0.044715x³)))",
    description:
      "Gaussian Error Linear Unit smoothly scales inputs according to their value. It is commonly used in Transformer models.",
  },
  {
    name: "Swish (SiLU)",
    formula: "f(x) = x × sigmoid(x)",
    description:
      "A smooth activation function that multiplies the input by its sigmoid value. It is used in several deep learning architectures.",
  },
  {
    name: "Mish",
    formula: "f(x) = x × tanh(ln(1 + eˣ))",
    description:
      "A smooth, non-monotonic activation function that can retain small negative values.",
  },
  {
    name: "Hard Sigmoid",
    formula: "f(x) = max(0, min(1, 0.2x + 0.5))",
    description:
      "A computationally simpler approximation of sigmoid using a clipped linear function.",
  },
  {
    name: "Hard Tanh",
    formula: "f(x) = max(-1, min(1, x))",
    description:
      "Clips inputs to the range from -1 to 1. Values outside this range become -1 or 1.",
  },
  {
    name: "Softmax",
    formula: "softmax(xᵢ) = eˣⁱ / Σⱼ eˣʲ",
    description:
      "Converts a vector of values into probabilities that sum to 1. It is commonly used for multi-class classification.",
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
  const alpha = 1;
  const preluAlpha = 0.25;

  switch (name) {
    case "Step":
      return x < 0 ? 0 : 1;

    case "Linear":
      return x;

    case "Sigmoid":
      return sigmoid(x);

    case "Tanh":
      return Math.tanh(x);

    case "ReLU":
      return Math.max(0, x);

    case "Leaky ReLU":
      return x >= 0 ? x : 0.01 * x;

    case "PReLU":
      return x >= 0 ? x : preluAlpha * x;

    case "ELU":
      return x >= 0 ? x : alpha * Math.expm1(x);

    case "SELU": {
      const lambda = 1.0507;
      const seluAlpha = 1.67326;

      return x >= 0
        ? lambda * x
        : lambda * seluAlpha * Math.expm1(x);
    }

    case "Softplus":
      return Math.max(0, x) + Math.log1p(Math.exp(-Math.abs(x)));

    case "Softsign":
      return x / (1 + Math.abs(x));

    case "GELU": {
      const coefficient = Math.sqrt(2 / Math.PI);
      const inner =
        coefficient * (x + 0.044715 * Math.pow(x, 3));

      return 0.5 * x * (1 + Math.tanh(inner));
    }

    case "Swish (SiLU)":
      return x * sigmoid(x);

    case "Mish": {
      const softplus =
        Math.max(0, x) + Math.log1p(Math.exp(-Math.abs(x)));

      return x * Math.tanh(softplus);
    }

    case "Hard Sigmoid":
      return Math.max(0, Math.min(1, 0.2 * x + 0.5));

    case "Hard Tanh":
      return Math.max(-1, Math.min(1, x));

    case "Softmax":
      // The graph represents the first class probability
      // for logits [x, 0, 0].
      return softmax([x, 0, 0])[0];
  }
}

function softmax(values: number[]): number[] {
  const maxValue = Math.max(...values);
  const exponentials = values.map((value) =>
    Math.exp(value - maxValue),
  );
  const total = exponentials.reduce((sum, value) => sum + value, 0);

  return exponentials.map((value) => value / total);
}

function formatNumber(value: number): string {
  return Number(value.toFixed(4)).toString();
}

export default function Dl1Sim() {
  const [activation, setActivation] =
    useState<ActivationName>("ReLU");

  const [input, setInput] = useState(1);

  const selected = ACTIVATIONS.find(
    (item) => item.name === activation,
  )!;

  const output = activate(activation, input);

  // Softmax uses three logits instead of one.
  const softmaxValues = softmax([input, 0, 0]);

  const graph = useMemo(() => {
    const points = Array.from({ length: 201 }, (_, index) => {
      const x = -5 + index * 0.05;

      return {
        x,
        y: activate(activation, x),
      };
    });

    const values = points.map((point) => point.y);

    let minY = Math.min(0, ...values);
    let maxY = Math.max(1, ...values);

    if (maxY - minY < 0.001) {
      minY -= 1;
      maxY += 1;
    }

    const padding = (maxY - minY) * 0.08;
    const low = minY - padding;
    const high = maxY + padding;

    const toSvgX = (x: number) => 35 + ((x + 5) / 10) * 430;

    const toSvgY = (y: number) =>
      15 + ((high - y) / (high - low)) * 250;

    const path = points
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${toSvgX(point.x)} ${toSvgY(point.y)}`,
      )
      .join(" ");

    return {
      path,
      toSvgX,
      toSvgY,
      zeroX: toSvgX(0),
      zeroY: toSvgY(0),
    };
  }, [activation]);

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-1</p>
          <h2>Activation Function Explorer</h2>
          <p className={styles.subtitle}>
            Explore how different activation functions transform
            neural network inputs.
          </p>
        </div>
      </header>

      <div className={styles.layout}>
        <div className={styles.panel}>
          <h3>1. Choose an activation function</h3>

          <div className={styles.functionGrid}>
            {ACTIVATIONS.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`${styles.functionButton} ${
                  activation === item.name ? styles.active : ""
                }`}
                onClick={() => setActivation(item.name)}
                aria-pressed={activation === item.name}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className={styles.info}>
            <span className={styles.infoLabel}>
              SELECTED FUNCTION
            </span>

            <h3>{selected.name}</h3>

            <p className={styles.formula}>
              {selected.formula}
            </p>

            <p className={styles.description}>
              {selected.description}
            </p>
          </div>

          <div className={styles.sliderSection}>
            <div className={styles.sliderHeading}>
              <label htmlFor="dl1-input">
                2. Change the input value (x)
              </label>

              <strong>{formatNumber(input)}</strong>
            </div>

            <input
              id="dl1-input"
              className={styles.slider}
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={input}
              onChange={(event) =>
                setInput(Number(event.target.value))
              }
            />

            <div className={styles.rangeLabels}>
              <span>-5</span>
              <span>0</span>
              <span>5</span>
            </div>
          </div>

          <div className={styles.result}>
            <span className={styles.infoLabel}>
              {activation === "Softmax"
                ? "SOFTMAX PROBABILITIES"
                : "OUTPUT VALUE"}
            </span>

            {activation === "Softmax" ? (
              <div className={styles.resultEquation}>
                <span>
                  [{softmaxValues.map(formatNumber).join(", ")}]
                </span>
              </div>
            ) : (
              <div className={styles.resultEquation}>
                <span>f({formatNumber(input)})</span>
                <span>=</span>
                <strong>{formatNumber(output)}</strong>
              </div>
            )}
          </div>

          {activation === "Softmax" && (
            <div className={styles.currentValues}>
              <div>
                <span>Class 1 probability</span>
                <strong>
                  {formatNumber(softmaxValues[0])}
                </strong>
              </div>

              <div>
                <span>Class 2 probability</span>
                <strong>
                  {formatNumber(softmaxValues[1])}
                </strong>
              </div>

              <div>
                <span>Class 3 probability</span>
                <strong>
                  {formatNumber(softmaxValues[2])}
                </strong>
              </div>
            </div>
          )}
        </div>

        <div className={styles.panel}>
          <h3>3. Function graph</h3>

          <p className={styles.graphSubtitle}>
            {activation === "Softmax"
              ? "Graph shows the first class probability for logits [x, 0, 0]."
              : "The curve updates when you select a function."}
          </p>

          <div className={styles.graphWrap}>
            <svg
              className={styles.graph}
              viewBox="0 0 480 280"
              role="img"
              aria-label={`Graph of the ${activation} activation function`}
            >
              {[-5, -2.5, 0, 2.5, 5].map((value) => (
                <g key={value}>
                  <line
                    x1={graph.toSvgX(value)}
                    y1="15"
                    x2={graph.toSvgX(value)}
                    y2="265"
                    className={styles.gridLine}
                  />

                  <text
                    x={graph.toSvgX(value)}
                    y="277"
                    textAnchor="middle"
                    className={styles.axisLabel}
                  >
                    {value}
                  </text>
                </g>
              ))}

              <line
                x1="35"
                y1={graph.zeroY}
                x2="465"
                y2={graph.zeroY}
                className={styles.axisLine}
              />

              <line
                x1={graph.zeroX}
                y1="15"
                x2={graph.zeroX}
                y2="265"
                className={styles.axisLine}
              />

              <path
                d={graph.path}
                className={styles.curve}
              />

              <line
                x1={graph.toSvgX(input)}
                y1="15"
                x2={graph.toSvgX(input)}
                y2="265"
                className={styles.markerLine}
              />

              <circle
                cx={graph.toSvgX(input)}
                cy={graph.toSvgY(output)}
                r="6"
                className={styles.marker}
              />

              <text
                x="465"
                y="12"
                textAnchor="end"
                className={styles.axisLabel}
              >
                f(x)
              </text>

              <text
                x="465"
                y="258"
                textAnchor="end"
                className={styles.axisLabel}
              >
                x
              </text>
            </svg>
          </div>

          <div className={styles.legend}>
            <span className={styles.legendCurve} />
            <span>Activation curve</span>
            <span className={styles.legendPoint} />
            <span>Current input</span>
          </div>

          <div className={styles.currentValues}>
            <div>
              <span>Input (x)</span>
              <strong>{formatNumber(input)}</strong>
            </div>

            <div>
              <span>
                {activation === "Softmax"
                  ? "Class 1 probability"
                  : "Output f(x)"}
              </span>

              <strong>{formatNumber(output)}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.learningNote}>
        <strong>What to observe</strong>

        <p>
          Try both negative and positive input values. Notice how
          each activation function produces a different output.
          Softmax is different because it converts multiple inputs
          into probabilities that add up to 1. Activation functions
          help neural networks learn non-linear patterns.
        </p>
      </div>
    </section>
  );
}
