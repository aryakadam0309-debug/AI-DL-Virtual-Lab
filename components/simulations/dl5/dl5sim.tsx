
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./dl5sim.module.css";

type DemoSample = {
  id: string;
  kind: string;
  label: number | string;
  pixels: number[][];
};

type SamplesFile = {
  samples: DemoSample[];
};

type ModelChoice = {
  id: string;
  label: string;
  latentSize: number;
  activation: string;
  threshold: number;
};

type InferenceResult = {
  reconstruction: number[];
  latent: number[];
  error: number;
};

const MODEL_CHOICES: ModelChoice[] = [
  { id: "dl5_ae_b2_linear", label: "Linear · 2D latent", latentSize: 2, activation: "Linear", threshold: 0.08662258833646774 },
  { id: "dl5_ae_b2_relu", label: "ReLU · 2D latent", latentSize: 2, activation: "ReLU", threshold: 0.0769539326429367 },
  { id: "dl5_ae_b2_dae", label: "Denoising · 2D latent", latentSize: 2, activation: "Denoising", threshold: 0.07947501540184021 },
  { id: "dl5_ae_b8_linear", label: "Linear · 8D latent", latentSize: 8, activation: "Linear", threshold: 0.05945828929543495 },
  { id: "dl5_ae_b8_relu", label: "ReLU · 8D latent", latentSize: 8, activation: "ReLU", threshold: 0.04197397083044052 },
  { id: "dl5_ae_b8_dae", label: "Denoising · 8D latent", latentSize: 8, activation: "Denoising", threshold: 0.04742009565234184 },
  { id: "dl5_ae_b32_linear", label: "Linear · 32D latent", latentSize: 32, activation: "Linear", threshold: 0.028710629791021347 },
  { id: "dl5_ae_b32_relu", label: "ReLU · 32D latent", latentSize: 32, activation: "ReLU", threshold: 0.018152588978409767 },
  { id: "dl5_ae_b32_dae", label: "Denoising · 32D latent", latentSize: 32, activation: "Denoising", threshold: 0.023858116939663887 },
];

function ImagePixels({
  pixels,
  label,
}: {
  pixels: number[];
  label: string;
}) {
  return (
    <div className={styles.imagePanel}>
      <div className={styles.imageLabel}>{label}</div>
      <div
        className={styles.pixelImage}
        role="img"
        aria-label={label}
        style={{ gridTemplateColumns: "repeat(28, 1fr)" }}
      >
        {Array.from({ length: 784 }, (_, index) => {
          const value = Math.max(0, Math.min(1, pixels[index] ?? 0));
          const shade = Math.round(value * 255);

          return (
            <span
              key={index}
              className={styles.pixel}
              style={{
                backgroundColor: `rgb(${shade}, ${shade}, ${shade})`,
              }}
            />
          );
        })}
      </div>
      <div className={styles.imageCaption}>28 × 28 pixels</div>
    </div>
  );
}

function flattenPixels(pixels: number[][]): number[] {
  return pixels.flat().map((value) =>
    Math.max(0, Math.min(1, Number(value) || 0)),
  );
}

export default function Dl5Sim() {
  const [samples, setSamples] = useState<DemoSample[]>([]);
  const [selectedSampleId, setSelectedSampleId] = useState("");
  const [selectedModelId, setSelectedModelId] = useState(
    MODEL_CHOICES[0].id,
  );
  const [result, setResult] = useState<InferenceResult | null>(null);
  const [loadingSamples, setLoadingSamples] = useState(true);
  const [running, setRunning] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [runtimeReady, setRuntimeReady] = useState(false);

  const modelCache = useRef<Map<string, any>>(new Map());

  const selectedSample = samples.find(
    (sample) => sample.id === selectedSampleId,
  );

  const selectedModel =
    MODEL_CHOICES.find((model) => model.id === selectedModelId) ??
    MODEL_CHOICES[0];

  useEffect(() => {
    let active = true;

    async function loadSamples() {
      try {
        const response = await fetch("/data/dl5/dl5_demo_samples.json");

        if (!response.ok) {
          throw new Error(
            `Could not load demo samples (${response.status}).`,
          );
        }

        const data = (await response.json()) as SamplesFile;

        if (!Array.isArray(data.samples) || data.samples.length === 0) {
          throw new Error("The demo samples file contains no samples.");
        }

        if (active) {
          setSamples(data.samples);
          setSelectedSampleId(data.samples[0].id);
        }
      } catch (error) {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Could not load the demo samples.",
          );
        }
      } finally {
        if (active) setLoadingSamples(false);
      }
    }

    loadSamples();

    return () => {
      active = false;
    };
  }, []);

  async function runAutoencoder() {
    if (!selectedSample) {
      setErrorMessage("Please select a demo sample first.");
      return;
    }

    setRunning(true);
    setErrorMessage("");
    setResult(null);

    let inputTensor: any = null;
    let outputTensors: any[] = [];

    try {
      const tf = await import("@tensorflow/tfjs");
      const tflite = await import("@tensorflow/tfjs-tflite");
tflite.setWasmPath(
  "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-tflite@0.0.1-alpha.9/dist/",
);
      await tf.ready();

      // Configure the TFLite WebAssembly runtime before loading a model.
      // This prevents the runtime from looking for its WASM files
      // in an incorrect default location.
      

      let model = modelCache.current.get(selectedModel.id);

      if (!model) {
        const modelUrl = `/models/dl5/${selectedModel.id}.tflite`;

        model = await tflite.loadTFLiteModel(modelUrl, {
          numThreads: 1,
        });

        modelCache.current.set(selectedModel.id, model);
      }

      setRuntimeReady(true);

      const pixels = flattenPixels(selectedSample.pixels);

      if (pixels.length !== 784) {
        throw new Error(
          `Expected 784 input values, received ${pixels.length}.`,
        );
      }

      inputTensor = tf.tensor2d(pixels, [1, 784], "float32");

      const prediction = model.predict(inputTensor);

// Recursively collect Tensor objects from arrays or named outputs.
function collectTensors(value: any): any[] {
  if (!value) return [];

  if (typeof value.data === "function") {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap(collectTensors);
  }

  if (typeof value === "object") {
    return Object.values(value).flatMap(collectTensors);
  }

  return [];
}

outputTensors = collectTensors(prediction);

if (outputTensors.length === 0) {
  throw new Error(
    "The model returned no readable TensorFlow.js output tensors.",
  );
}

let reconstruction: number[] | null = null;
let latent: number[] | null = null;
let reconstructionError: number | null = null;

for (const tensor of outputTensors) {
  const values = Array.from(await tensor.data()) as number[];
  const size = values.length;

  if (size === 784) {
    reconstruction = values;
  } else if (size === 1) {
    reconstructionError = values[0];
  } else if (size === selectedModel.latentSize) {
    latent = values;
  }
}

if (
  !reconstruction ||
  !latent ||
  reconstructionError === null
) {
  throw new Error(
    "Model outputs did not match the expected reconstruction, latent vector, and error tensors.",
  );
}
setResult({
  reconstruction,
  latent,
  error: reconstructionError,
});
} catch (error) {
  console.error("DL-5 inference error:", error);

  setErrorMessage(
    error instanceof Error
      ? error.message
      : "Model inference failed. Check that the model files are in public/models/dl5/.",
  );
} finally {
  inputTensor?.dispose?.();
  outputTensors.forEach((tensor) => tensor.dispose?.());
  setRunning(false);
}
  }

  function changeSample(sampleId: string) {
    setSelectedSampleId(sampleId);
    setResult(null);
    setErrorMessage("");
  }

  function changeModel(modelId: string) {
    setSelectedModelId(modelId);
    setResult(null);
    setErrorMessage("");
  }

  const isAnomaly =
    result !== null && result.error > selectedModel.threshold;

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-3</p>
          <h2>Autoencoder Explorer</h2>
          <p className={styles.description}>
            Explore how an autoencoder compresses an image into a latent
            representation and reconstructs it.
          </p>
        </div>
        <span className={styles.status}>
          784 → {selectedModel.latentSize} ({(784 / selectedModel.latentSize).toFixed(1)}× compression) · {runtimeReady ? "Runtime ready" : "Loads on first run"}
        </span>
      </header>

      <section className={styles.controls}>
        <div className={styles.controlGroup}>
          <label htmlFor="dl5-sample">Demo sample</label>
          <select
            id="dl5-sample"
            value={selectedSampleId}
            onChange={(event) => changeSample(event.target.value)}
            disabled={loadingSamples || running}
          >
            {samples.map((sample) => (
              <option key={sample.id} value={sample.id}>
                {sample.kind === "unusual"
                  ? `Unusual sample · ${sample.id}`
                  : `Digit ${sample.label} · ${sample.id}`}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label htmlFor="dl5-model">Autoencoder model</label>
          <select
            id="dl5-model"
            value={selectedModelId}
            onChange={(event) => changeModel(event.target.value)}
            disabled={running}
          >
            {MODEL_CHOICES.map((model) => (
              <option key={model.id} value={model.id}>
                {model.label}
              </option>
            ))}
          </select>
        </div>

        <button
          className={styles.runButton}
          onClick={runAutoencoder}
          disabled={running || loadingSamples || !selectedSample}
        >
          {running ? "Running model…" : "Run autoencoder"}
        </button>
      </section>

      {loadingSamples && (
        <p className={styles.infoMessage}>Loading demo samples…</p>
      )}

      {errorMessage && (
        <div className={styles.errorMessage} role="alert">
          {errorMessage}
        </div>
      )}

      {selectedSample && (
        <section className={styles.workspace}>
          <div className={styles.sectionHeading}>
            <div>
              <h3>Image reconstruction</h3>
              <p>
                The model receives a flattened 784-value image with pixel
                values between 0 and 1.
              </p>
            </div>
          </div>

          <div className={styles.imageGrid}>
            <ImagePixels
              pixels={flattenPixels(selectedSample.pixels)}
              label="Original input"
            />

            <div className={styles.processArrow} aria-hidden="true">
              <span>→</span>
              <small>Encode</small>
            </div>

            <div className={styles.latentPanel}>
              <div className={styles.imageLabel}>Latent representation</div>
              {result ? (
                <>
                  <div className={styles.latentGrid}>
                    {result.latent.map((value, index) => (
                      <div className={styles.latentValue} key={index}>
                        <span>z{index + 1}</span>
                        <strong>{value.toFixed(3)}</strong>
                      </div>
                    ))}
                  </div>
                  <p className={styles.imageCaption}>
                    {result.latent.length}-dimensional compressed vector
                  </p>
                </>
              ) : (
                <div className={styles.placeholder}>
                  Run the model to see the latent values.
                </div>
              )}
            </div>

            <div className={styles.processArrow} aria-hidden="true">
              <span>→</span>
              <small>Decode</small>
            </div>

            {result ? (
              <ImagePixels
                pixels={result.reconstruction}
                label="Reconstructed output"
              />
            ) : (
              <div className={styles.imagePanel}>
                <div className={styles.imageLabel}>Reconstructed output</div>
                <div className={styles.emptyImage}>
                  Reconstruction will appear here.
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {result && (
        <section className={styles.results}>
          <div className={styles.sectionHeading}>
            <div>
              <h3>Inference results</h3>
              <p>Measurements returned by the trained TFLite model.</p>
            </div>
          </div>

          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <span>Reconstruction error</span>
              <strong>{result.error.toFixed(6)}</strong>
              <small>Model output</small>
            </div>

            <div className={styles.metricCard}>
              <span>Anomaly threshold</span>
              <strong>{selectedModel.threshold.toFixed(6)}</strong>
              <small>Threshold for this model</small>
            </div>

            <div className={styles.metricCard}>
              <span>Latent dimensions</span>
              <strong>{selectedModel.latentSize}</strong>
              <small>Compressed representation size</small>
            </div>

            <div className={styles.metricCard}>
              <span>Model activation</span>
              <strong>{selectedModel.activation}</strong>
              <small>{selectedModel.id}</small>
            </div>
          </div>

          <div
            className={`${styles.anomalyResult} ${
              isAnomaly ? styles.anomaly : styles.normal
            }`}
          >
            <div>
              <strong>
                {isAnomaly
                  ? "Unusual reconstruction error"
                  : "Within threshold"}
              </strong>
              <p>
                {isAnomaly
                  ? "The reconstruction error is above this model's anomaly threshold."
                  : "The reconstruction error is at or below this model's anomaly threshold."}
              </p>
            </div>
            <span>
              {isAnomaly ? "Above threshold" : "Below threshold"}
            </span>
          </div>
        </section>
      )}

      <section className={styles.explanation}>
        <h3>What is happening inside the autoencoder?</h3>
        <div className={styles.steps}>
          <article>
            <span>01</span>
            <h4>Input</h4>
            <p>
              A 28 × 28 image is flattened into 784 numbers between 0 and 1.
            </p>
          </article>
          <article>
            <span>02</span>
            <h4>Encoder</h4>
            <p>
              The encoder compresses the input into a smaller latent vector.
            </p>
          </article>
          <article>
            <span>03</span>
            <h4>Decoder</h4>
            <p>
              The decoder uses the latent representation to reconstruct the
              original image.
            </p>
          </article>
          <article>
            <span>04</span>
            <h4>Error</h4>
            <p>
              Reconstruction error measures the difference between the input
              and reconstructed image.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
