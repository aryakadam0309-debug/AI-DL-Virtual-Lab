
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./dl6sim.module.css";

type TensorLike = {
  shape: number[];
  data: () => Promise<ArrayLike<number>>;
  dispose?: () => void;
};

type FeatureMap = {
  shape: number[];
  values: number[];
  width: number;
  height: number;
  channels: number;
  mean: number;
  max: number;
};

type Prediction = {
  index: number;
  label: string;
  score: number;
};

const MODEL_URL = "/models/dl6/dl6_mobilenetv2_fp16.tflite";
const LABELS_URL = "/data/dl6/dl6_imagenet_labels.json";
const SAMPLE_IMAGES = Array.from(
  { length: 20 },
  (_, index) =>
    `/data/dl6/dl6_samples/${String(index + 1).padStart(2, "0")}.jpg`,
);
function collectTensors(value: unknown): TensorLike[] {
  if (!value) return [];

  if (
    typeof value === "object" &&
    "data" in value &&
    typeof (value as TensorLike).data === "function" &&
    Array.isArray((value as TensorLike).shape)
  ) {
    return [value as TensorLike];
  }

  if (Array.isArray(value)) {
    return value.flatMap(collectTensors);
  }

  if (typeof value === "object") {
    return Object.values(value).flatMap(collectTensors);
  }

  return [];
}

function getLabels(data: unknown): string[] {
  if (Array.isArray(data)) {
    return data.map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") {
        const entry = item as Record<string, unknown>;
        return String(entry.label ?? entry.name ?? entry.class ?? "");
      }
      return String(item);
    });
  }

  if (data && typeof data === "object") {
    const object = data as Record<string, unknown>;
    const possible = object.labels ?? object.classes ?? object.imagenet_labels;

    if (Array.isArray(possible)) {
      return getLabels(possible);
    }

    return Object.entries(object)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([, value]) => String(value));
  }

  return [];
}

function Heatmap({ feature }: { feature: FeatureMap }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const { width, height, values } = feature;
    canvas.width = width;
    canvas.height = height;

    let minimum = Infinity;
    let maximum = -Infinity;

    values.forEach((value) => {
      minimum = Math.min(minimum, value);
      maximum = Math.max(maximum, value);
    });

    const range = maximum - minimum || 1;
    const image = context.createImageData(width, height);

    values.forEach((value, index) => {
      const normalized = Math.max(
        0,
        Math.min(1, (value - minimum) / range),
      );

      const intensity = Math.round(normalized * 255);
      const offset = index * 4;

      image.data[offset] = Math.round(80 + intensity * 0.55);
      image.data[offset + 1] = Math.round(25 + intensity * 0.2);
      image.data[offset + 2] = Math.round(45 + intensity * 0.25);
      image.data[offset + 3] = 255;
    });

    context.putImageData(image, 0, 0);
  }, [feature]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.heatmap}
      aria-label="Feature map activation heatmap"
    />
  );
}

export default function Dl6Sim() {
  const [selectedSample, setSelectedSample] = useState(0);
  const [labels, setLabels] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [featureMaps, setFeatureMaps] = useState<FeatureMap[]>([]);
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [imageReady, setImageReady] = useState(false);

  const modelCache = useRef<any>(null);

  const sampleUrl = SAMPLE_IMAGES[selectedSample];

  const selectedMap = featureMaps[selectedFeature];

  const formattedSample = useMemo(
    () => `Sample ${String(selectedSample + 1).padStart(2, "0")}`,
    [selectedSample],
  );

  useEffect(() => {
    let active = true;

    fetch(LABELS_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load ImageNet labels.");
        return response.json();
      })
      .then((data) => {
        if (active) setLabels(getLabels(data));
      })
      .catch((error) => {
        console.error("DL-6 labels:", error);
        if (active) setErrorMessage("Could not load ImageNet labels.");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setImageReady(false);
    setPredictions([]);
    setFeatureMaps([]);
    setSelectedFeature(0);
  }, [selectedSample]);

  async function runInference() {
    if (loading) return;

    setLoading(true);
    setErrorMessage("");
    setPredictions([]);
    setFeatureMaps([]);

    let inputTensor: any = null;
    let outputTensors: TensorLike[] = [];

    try {
      const tf = await import("@tensorflow/tfjs");
      const tflite = await import("@tensorflow/tfjs-tflite");

      tflite.setWasmPath(
        "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-tflite@0.0.1-alpha.9/dist/",
      );

      await tf.ready();

      if (!modelCache.current) {
        modelCache.current = await tflite.loadTFLiteModel(MODEL_URL, {
          numThreads: 1,
        });
      }

      const image = new Image();
      image.crossOrigin = "anonymous";
      image.src = sampleUrl;
      await image.decode();

      const cropSize = Math.min(image.naturalWidth, image.naturalHeight);
      const cropX = (image.naturalWidth - cropSize) / 2;
      const cropY = (image.naturalHeight - cropSize) / 2;

      const canvas = document.createElement("canvas");
      canvas.width = 224;
      canvas.height = 224;

      const context = canvas.getContext("2d");
      if (!context) throw new Error("Could not prepare the sample image.");

      context.drawImage(
        image,
        cropX,
        cropY,
        cropSize,
        cropSize,
        0,
        0,
        224,
        224,
      );

      inputTensor = tf.browser.fromPixels(canvas).toFloat().expandDims(0);

      const prediction = modelCache.current.predict(inputTensor);
      outputTensors = collectTensors(prediction);

      if (outputTensors.length === 0) {
        throw new Error("The model did not return readable output tensors.");
      }

      const nextFeatureMaps: FeatureMap[] = [];
      let classScores: number[] | null = null;

      for (const tensor of outputTensors) {
        const shape = tensor.shape;
        const values = Array.from(await tensor.data()).map(Number);

        if (shape.length === 4) {
          const height = shape[1];
          const width = shape[2];
          const channels = shape[3];

          if (!height || !width || !channels) continue;

          const spatialValues = new Array<number>(height * width).fill(0);
          let total = 0;
          let maximum = -Infinity;

          for (let pixel = 0; pixel < height * width; pixel += 1) {
            let sum = 0;

            for (let channel = 0; channel < channels; channel += 1) {
              const value = values[pixel * channels + channel] ?? 0;
              sum += value;
              total += value;
              maximum = Math.max(maximum, value);
            }

            spatialValues[pixel] = sum / channels;
          }

          nextFeatureMaps.push({
            shape,
            values: spatialValues,
            width,
            height,
            channels,
            mean: total / values.length,
            max: maximum,
          });
        } else if (shape.length === 2 && shape[shape.length - 1] === 1000) {
          classScores = values;
        }
      }

      if (!classScores) {
        throw new Error("Could not identify the 1000-class prediction output.");
      }

      const topPredictions = classScores
        .map((score, index) => ({
          index,
          label: labels[index] || `Class ${index}`,
          score,
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      setPredictions(topPredictions);
      setFeatureMaps(nextFeatureMaps);
      setSelectedFeature(0);
      setModelReady(true);
    } catch (error) {
      console.error("DL-6 inference error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Model inference failed. Check the DL-6 model and sample files.",
      );
    } finally {
      inputTensor?.dispose?.();
      outputTensors.forEach((tensor) => tensor.dispose?.());
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-6</p>
          <h2>MobileNetV2 Feature Map Visualizer</h2>
          <p className={styles.subtitle}>
            Explore how a convolutional neural network extracts visual
            features and predicts an image class.
          </p>
        </div>
        <span className={styles.modelTag}>MobileNetV2 · FP16</span>
      </header>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Image input</h3>
            <p>Choose one of the supplied sample images.</p>
          </div>
          <span className={styles.sampleTag}>{formattedSample}</span>
        </div>

        <div className={styles.inputLayout}>
          <div className={styles.imagePreview}>
            <img
              src={sampleUrl}
              alt={formattedSample}
              onLoad={() => setImageReady(true)}
              onError={() => {
                setImageReady(false);
                setErrorMessage("Could not load the selected sample image.");
              }}
            />
          </div>

          <div className={styles.inputControls}>
            <label htmlFor="dl6-sample">Sample image</label>
            <select
              id="dl6-sample"
              value={selectedSample}
              onChange={(event) =>
                setSelectedSample(Number(event.target.value))
              }
            >
              {SAMPLE_IMAGES.map((_, index) => (
                <option value={index} key={index}>
                  Sample {String(index + 1).padStart(2, "0")}
                </option>
              ))}
            </select>

            <div className={styles.preprocessing}>
              <strong>Model preprocessing</strong>
              <span>Center crop · 224 × 224 pixels</span>
              <span>RGB input · Float32 · Range 0–255</span>
            </div>

            <button
              className={styles.runButton}
              onClick={runInference}
              disabled={loading || !imageReady}
            >
              {loading ? "Running model..." : "Run MobileNetV2"}
            </button>

            {modelReady && (
              <span className={styles.readyText}>Model inference completed</span>
            )}
          </div>
        </div>

        {errorMessage && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Top predictions</h3>
            <p>Five classes with the highest model scores.</p>
          </div>
        </div>

        {predictions.length > 0 ? (
          <div className={styles.predictionList}>
            {predictions.map((prediction, index) => (
              <div className={styles.predictionRow} key={prediction.index}>
                <div className={styles.predictionInfo}>
                  <span className={styles.rank}>#{index + 1}</span>
                  <span className={styles.predictionName}>
                    {prediction.label}
                  </span>
                  <strong>
                    {(prediction.score * 100).toFixed(2)}%
                  </strong>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, prediction.score * 100),
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            Run the model to see its image classification predictions.
          </div>
        )}
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Intermediate feature maps</h3>
            <p>
              Spatial activation maps from the convolutional layers of
              MobileNetV2.
            </p>
          </div>
          <span className={styles.countTag}>
            {featureMaps.length} outputs
          </span>
        </div>

        {featureMaps.length > 0 ? (
          <>
            <div className={styles.featureTabs}>
              {featureMaps.map((feature, index) => (
                <button
                  key={index}
                  className={
                    selectedFeature === index
                      ? styles.activeFeatureTab
                      : styles.featureTab
                  }
                  onClick={() => setSelectedFeature(index)}
                >
                  {feature.width} × {feature.height}
                </button>
              ))}
            </div>

            {selectedMap && (
              <div className={styles.featureLayout}>
                <div className={styles.heatmapWrap}>
                  <Heatmap feature={selectedMap} />
                </div>

                <div className={styles.featureDetails}>
                  <h4>Feature map {selectedFeature + 1}</h4>
                  <div className={styles.metric}>
                    <span>Output shape</span>
                    <strong>{selectedMap.shape.join(" × ")}</strong>
                  </div>
                  <div className={styles.metric}>
                    <span>Spatial dimensions</span>
                    <strong>
                      {selectedMap.width} × {selectedMap.height}
                    </strong>
                  </div>
                  <div className={styles.metric}>
                    <span>Channels</span>
                    <strong>{selectedMap.channels}</strong>
                  </div>
                  <div className={styles.metric}>
                    <span>Mean activation</span>
                    <strong>{selectedMap.mean.toFixed(5)}</strong>
                  </div>
                  <div className={styles.metric}>
                    <span>Maximum activation</span>
                    <strong>{selectedMap.max.toFixed(5)}</strong>
                  </div>
                </div>
              </div>
            )}
            <p className={styles.note}>
              The heatmap averages each spatial location across its channels.
              It is a visualization of activation strength, not a direct
              explanation of the model&apos;s decision.
            </p>
          </>
        ) : (
          <div className={styles.emptyState}>
            Run the model to inspect its intermediate feature maps.
          </div>
        )}
      </section>

      <section className={styles.infoGrid}>
        <article className={styles.infoCard}>
          <h3>What are feature maps?</h3>
          <p>
            Feature maps are outputs of convolutional layers. Early layers
            respond to simple visual patterns, while deeper layers combine
            information into more complex representations.
          </p>
        </article>
        <article className={styles.infoCard}>
          <h3>Why multiple resolutions?</h3>
          <p>
            As information moves through the network, spatial dimensions
            generally become smaller while the number of channels can grow.
            Each channel can represent a different learned feature.
          </p>
        </article>
      </section>
    </main>
  );
}
