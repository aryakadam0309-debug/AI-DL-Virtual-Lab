
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./dl7sim.module.css";

type ModelOption = {
  id: string;
  name: string;
  description: string;
  type: "digit" | "shape";
  url: string;
  classes: string[];
};

type TensorLike = {
  shape: number[];
  data: () => Promise<ArrayLike<number>>;
  dispose?: () => void;
};

type FeatureMap = {
  shape: number[];
  width: number;
  height: number;
  channels: number;
  values: number[];
};

const DIGIT_CLASSES = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const SHAPE_CLASSES = ["Circle", "Square", "Triangle"];

const MODELS: ModelOption[] = [
  {
    id: "digit-c1",
    name: "CNN-C1",
    description: "Basic CNN with one convolutional feature stage.",
    type: "digit",
    url: "/models/dl7/dl7_digit_c1.tflite",
    classes: DIGIT_CLASSES,
  },
  {
    id: "digit-c2",
    name: "CNN-C2",
    description: "Deeper CNN with additional feature extraction.",
    type: "digit",
    url: "/models/dl7/dl7_digit_c2.tflite",
    classes: DIGIT_CLASSES,
  },
  {
    id: "digit-c3",
    name: "CNN-C3",
    description: "Deeper CNN with multiple feature extraction stages.",
    type: "digit",
    url: "/models/dl7/dl7_digit_c3.tflite",
    classes: DIGIT_CLASSES,
  },
  {
    id: "shape-c2",
    name: "Shape CNN-C2",
    description: "CNN classifier trained to recognize three shapes.",
    type: "shape",
    url: "/models/dl7/dl7_shape_c2.tflite",
    classes: SHAPE_CLASSES,
  },
];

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

function Heatmap({ feature }: { feature: FeatureMap }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    canvas.width = feature.width;
    canvas.height = feature.height;

    let minimum = Infinity;
    let maximum = -Infinity;

    feature.values.forEach((value) => {
      minimum = Math.min(minimum, value);
      maximum = Math.max(maximum, value);
    });

    const range = maximum - minimum || 1;
    const image = context.createImageData(feature.width, feature.height);

    feature.values.forEach((value, index) => {
      const normalized = Math.max(
        0,
        Math.min(1, (value - minimum) / range),
      );
      const intensity = Math.round(normalized * 255);
      const offset = index * 4;

      image.data[offset] = Math.round(75 + intensity * 0.55);
      image.data[offset + 1] = Math.round(20 + intensity * 0.2);
      image.data[offset + 2] = Math.round(40 + intensity * 0.25);
      image.data[offset + 3] = 255;
    });

    context.putImageData(image, 0, 0);
  }, [feature]);

  return <canvas ref={canvasRef} className={styles.heatmap} />;
}

export default function Dl7Sim() {
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const modelCache = useRef<Map<string, any>>(new Map());

  const [selectedModelId, setSelectedModelId] = useState("digit-c1");
  const [predictions, setPredictions] = useState<
    { label: string; score: number }[]
  >([]);
  const [featureMaps, setFeatureMaps] = useState<FeatureMap[]>([]);
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [hasDrawing, setHasDrawing] = useState(false);

  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) ?? MODELS[0];

  const selectedMap = featureMaps[selectedFeature];

  useEffect(() => {
    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.lineCap = "round";
    context.lineJoin = "round";
  }, []);

  function resetResults() {
    setPredictions([]);
    setFeatureMaps([]);
    setSelectedFeature(0);
    setErrorMessage("");
  }

  function getCanvasPosition(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = drawingCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();

    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function startDrawing(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);

    const position = getCanvasPosition(event);
    drawingRef.current = true;

    context.beginPath();
    context.moveTo(position.x, position.y);
    context.lineTo(position.x + 0.1, position.y + 0.1);
    context.strokeStyle = "#ffffff";
    context.lineWidth = 19;
    context.stroke();

    setHasDrawing(true);
    resetResults();
  }

  function draw(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;

    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    event.preventDefault();

    const position = getCanvasPosition(event);
    context.lineTo(position.x, position.y);
    context.strokeStyle = "#ffffff";
    context.lineWidth = 19;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.stroke();
  }

  function stopDrawing() {
    drawingRef.current = false;
  }

  function clearCanvas() {
    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);

    setHasDrawing(false);
    resetResults();
  }

  function eraseCanvas() {
    const canvas = drawingCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.globalCompositeOperation = "destination-out";
    context.globalCompositeOperation = "source-over";

    setHasDrawing(false);
    resetResults();
  }

  function changeModel(modelId: string) {
    setSelectedModelId(modelId);
    resetResults();
  }

  function drawSamplePreset(preset: "3" | "7" | "circle" | "triangle") {
    const canvas = drawingCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();

    if (preset === "3") {
      ctx.moveTo(95, 70);
      ctx.bezierCurveTo(185, 50, 195, 130, 125, 140);
      ctx.bezierCurveTo(200, 148, 195, 225, 95, 210);
    } else if (preset === "7") {
      ctx.moveTo(85, 70);
      ctx.lineTo(195, 70);
      ctx.lineTo(120, 215);
    } else if (preset === "circle") {
      ctx.arc(140, 140, 72, 0, Math.PI * 2);
    } else {
      ctx.moveTo(140, 62);
      ctx.lineTo(212, 208);
      ctx.lineTo(68, 208);
      ctx.closePath();
    }
    ctx.stroke();
    setHasDrawing(true);
    resetResults();
  }

  async function runClassification() {
    const canvas = drawingCanvasRef.current;
    if (!canvas || loading) return;

    if (!hasDrawing) {
      setErrorMessage("Draw a digit or shape on the canvas first.");
      return;
    }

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

      let model = modelCache.current.get(selectedModel.id);

      if (!model) {
        model = await tflite.loadTFLiteModel(selectedModel.url, {
          numThreads: 1,
        });
        modelCache.current.set(selectedModel.id, model);
      }

      const resizedCanvas = document.createElement("canvas");
      resizedCanvas.width = 28;
      resizedCanvas.height = 28;

      const resizedContext = resizedCanvas.getContext("2d", {
        willReadFrequently: true,
      });

      if (!resizedContext) {
        throw new Error("Could not prepare the drawing for the model.");
      }

      resizedContext.fillStyle = "#000000";
      resizedContext.fillRect(0, 0, 28, 28);
      resizedContext.drawImage(canvas, 0, 0, 28, 28);

      const pixels = resizedContext.getImageData(0, 0, 28, 28).data;
      const inputValues = new Float32Array(28 * 28);

      for (let pixel = 0; pixel < 28 * 28; pixel += 1) {
        const offset = pixel * 4;
        inputValues[pixel] =
          (pixels[offset] + pixels[offset + 1] + pixels[offset + 2]) /
          (3 * 255);
      }

      inputTensor = tf.tensor4d(inputValues, [1, 28, 28, 1]);

      const prediction = model.predict(inputTensor);
      outputTensors = collectTensors(prediction);

      if (outputTensors.length === 0) {
        throw new Error("The model did not return readable output tensors.");
      }

      let classScores: number[] | null = null;
      const nextFeatureMaps: FeatureMap[] = [];

      for (const tensor of outputTensors) {
        const shape = tensor.shape;
        const values = Array.from(await tensor.data()).map(Number);

        if (shape.length === 2 && shape[1] === selectedModel.classes.length) {
          classScores = values;
        }

        if (shape.length === 4) {
          const height = shape[1];
          const width = shape[2];
          const channels = shape[3];

          if (!height || !width || !channels) continue;

          const spatialValues = new Array<number>(height * width).fill(0);

          for (let pixel = 0; pixel < height * width; pixel += 1) {
            let sum = 0;

            for (let channel = 0; channel < channels; channel += 1) {
              sum += values[pixel * channels + channel] ?? 0;
            }

            spatialValues[pixel] = sum / channels;
          }

          nextFeatureMaps.push({
            shape,
            width,
            height,
            channels,
            values: spatialValues,
          });
        }
      }

      if (!classScores) {
        throw new Error(
          `Could not find the ${selectedModel.classes.length}-class prediction output.`,
        );
      }

      const nextPredictions = selectedModel.classes
        .map((label, index) => ({
          label,
          score: classScores![index] ?? 0,
        }))
        .sort((a, b) => b.score - a.score);

      setPredictions(nextPredictions);
      setFeatureMaps(nextFeatureMaps);
      setSelectedFeature(0);
    } catch (error) {
      console.error("DL-7 inference error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Classification failed. Check that the DL-7 model files exist.",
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
          <p className={styles.eyebrow}>DEEP LEARNING · DL-5</p>
          <h2>CNN Image Classification Lab</h2>
          <p className={styles.subtitle}>
            Draw a digit or shape and explore how different CNN architectures
            classify your input.
          </p>
        </div>
        <span className={styles.modelTag}>CNN · TFLite</span>
      </header>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Choose a model</h3>
            <p>Select the classification task and CNN architecture.</p>
          </div>
        </div>

        <div className={styles.modelGrid}>
          {MODELS.map((model) => (
            <button
              key={model.id}
              className={
                selectedModelId === model.id
                  ? styles.selectedModel
                  : styles.modelOption
              }
              onClick={() => changeModel(model.id)}
              disabled={loading}
            >
              <strong>{model.name}</strong>
              <span>
                {model.type === "digit" ? "Digit · 10 classes" : "Shape · 3 classes"}
              </span>
              <small>{model.description}</small>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.workGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Drawing canvas</h3>
              <p>
                Draw one {selectedModel.type === "digit" ? "digit" : "shape"}{" "}
                using your mouse, touch, or stylus.
              </p>
            </div>
          </div>

          <div className={styles.canvasWrap}>
            <canvas
              ref={drawingCanvasRef}
              width={280}
              height={280}
              className={styles.drawingCanvas}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
              onPointerLeave={stopDrawing}
            />
          </div>

          <div className={styles.canvasActions}>
            <button className={styles.secondaryButton} onClick={clearCanvas}>
              Clear
            </button>
            <button className={styles.secondaryButton} onClick={eraseCanvas}>
              Reset canvas
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() =>
                drawSamplePreset(selectedModel.type === "digit" ? "3" : "circle")
              }
            >
              {selectedModel.type === "digit" ? 'Sample "3"' : "Sample Circle"}
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() =>
                drawSamplePreset(selectedModel.type === "digit" ? "7" : "triangle")
              }
            >
              {selectedModel.type === "digit" ? 'Sample "7"' : "Sample Triangle"}
            </button>
            <button
              className={styles.runButton}
              onClick={runClassification}
              disabled={loading || !hasDrawing}
            >
              {loading ? "Classifying..." : "Classify drawing"}
            </button>
          </div>

          <p className={styles.canvasHint}>
            The drawing is resized to 28 × 28 grayscale pixels before inference.
          </p>

          {errorMessage && (
            <div className={styles.errorMessage}>{errorMessage}</div>
          )}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeading}>
            <div>
              <h3>Classification results</h3>
              <p>Model output probabilities for each class.</p>
            </div>
          </div>

          {predictions.length > 0 ? (
            <>
              <div className={styles.winner}>
                <span>Predicted class</span>
                <strong>{predictions[0].label}</strong>
                <small>
                  {(predictions[0].score * 100).toFixed(2)}% model score
                </small>
              </div>

              <div className={styles.predictionList}>
                {predictions.map((prediction, index) => (
                  <div className={styles.predictionRow} key={prediction.label}>
                    <div className={styles.predictionInfo}>
                      <span>{prediction.label}</span>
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
            </>
          ) : (
            <div className={styles.emptyState}>
              Draw something and select Classify drawing to see the model's
              predictions.
            </div>
          )}
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Intermediate feature maps</h3>
            <p>
              Inspect spatial activations produced by the convolutional
              layers.
            </p>
          </div>
          <span className={styles.countTag}>
            {featureMaps.length} feature maps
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
                    <span>Spatial size</span>
                    <strong>
                      {selectedMap.width} × {selectedMap.height}
                    </strong>
                  </div>
                  <div className={styles.metric}>
                    <span>Channels</span>
                    <strong>{selectedMap.channels}</strong>
                  </div>
                </div>
              </div>
            )}
            <p className={styles.note}>
              Each heatmap averages the activation values across channels at
              each spatial location. It is a simplified visualization of
              learned features.
            </p>
          </>
        ) : (
          <div className={styles.emptyState}>
            Run a classification to view the model's intermediate feature maps.
          </div>
        )}
      </section>

      <section className={styles.infoGrid}>
        <article className={styles.infoCard}>
          <h3>Convolutional neural networks</h3>
          <p>
            CNNs learn visual patterns from image data. Convolutional layers
            extract features, and later layers use those features to predict
            the image class.
          </p>
        </article>
        <article className={styles.infoCard}>
          <h3>Compare architectures</h3>
          <p>
            Try the same drawing with CNN-C1, CNN-C2, and CNN-C3. Compare their
            predictions and feature-map outputs to explore how architecture
            affects the learned representation.
          </p>
        </article>
      </section>
    </main>
  );
}
