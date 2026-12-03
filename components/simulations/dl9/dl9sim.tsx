
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./dl9sim.module.css";

type VocabData = {
  tokens: string[];
  pad_id: number;
  mask_id: number;
  cls_id: number;
  sep_id: number;
  unk_id: number;
  max_len: number;
};

type Example = {
  text: string;
  ids: number[];
  note: string;
};

type ExamplesData = {
  examples: Example[];
};

type ModelOutput = {
  logits: number[];
  attention: number[];
};

const MODEL_URL = "/models/dl9/dl9_tiny_mlm_fp16.tflite";

function collectTensors(value: any): any[] {
  if (!value) return [];
  if (typeof value.data === "function") return [value];

  if (Array.isArray(value)) {
    return value.flatMap(collectTensors);
  }

  if (typeof value === "object") {
    return Object.values(value).flatMap(collectTensors);
  }

  return [];
}

function softmax(values: number[], temperature: number) {
  const scaled = values.map((value) => value / temperature);
  const max = Math.max(...scaled);
  const exps = scaled.map((value) => Math.exp(value - max));
  const total = exps.reduce((sum, value) => sum + value, 0);

  return exps.map((value) => value / total);
}

export default function Dl9Sim() {
  const [vocab, setVocab] = useState<VocabData | null>(null);
  const [examples, setExamples] = useState<Example[]>([]);
  const [sentence, setSentence] = useState(
    "the big foxes [MASK] the apple by the door",
  );
  const [model, setModel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("Loading model assets...");
  const [output, setOutput] = useState<ModelOutput | null>(null);
  const [tokenIds, setTokenIds] = useState<number[]>([]);
  const [tokens, setTokens] = useState<string[]>([]);
  const [selectedHead, setSelectedHead] = useState(0);
  const [temperature, setTemperature] = useState(1);
  const [topCount, setTopCount] = useState(5);

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        setLoading(true);
        setError("");

        const [vocabResponse, examplesResponse] = await Promise.all([
          fetch("/data/dl9/dl9_vocab.json"),
          fetch("/data/dl9/dl9_examples.json"),
        ]);

        if (!vocabResponse.ok || !examplesResponse.ok) {
          throw new Error(
            "Could not load DL-9 vocabulary or example data. Check public/data/dl9/.",
          );
        }

        const vocabData = (await vocabResponse.json()) as VocabData;
        const examplesData = (await examplesResponse.json()) as ExamplesData;

        if (cancelled) return;

        setVocab(vocabData);
        setExamples(examplesData.examples ?? []);
        setStatus("Loading TensorFlow Lite runtime...");

        const tf = await import("@tensorflow/tfjs");
        const tflite = await import("@tensorflow/tfjs-tflite");

        await tf.ready();

        tflite.setWasmPath(
          "https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-tflite@0.0.1-alpha.9/dist/",
        );

        setStatus("Loading trained Transformer model...");

        const loadedModel = await tflite.loadTFLiteModel(MODEL_URL, {
          numThreads: 1,
        });

        if (cancelled) {
          loadedModel.dispose?.();
          return;
        }

        setModel(loadedModel);
        setStatus("Model ready");
      } catch (err) {
        console.error("DL-9 initialization error:", err);
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not initialize DL-9.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    initialize();

    return () => {
      cancelled = true;
    };
  }, []);

  const encoded = useMemo(() => {
    if (!vocab) return null;

    const words = sentence
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const content = words.map((word) => {
      if (word === "[mask]") return vocab.mask_id;

      const index = vocab.tokens.indexOf(word);
      return index >= 0 ? index : vocab.unk_id;
    });

    const ids = [
      vocab.cls_id,
      ...content,
      vocab.sep_id,
    ].slice(0, vocab.max_len);

    while (ids.length < vocab.max_len) {
      ids.push(vocab.pad_id);
    }

    const displayTokens = ids.map((id) => vocab.tokens[id] ?? "[UNK]");

    return { ids, displayTokens };
  }, [sentence, vocab]);

  const maskedPosition = useMemo(() => {
    if (!encoded || !vocab) return -1;
    return encoded.ids.findIndex((id) => id === vocab.mask_id);
  }, [encoded, vocab]);

  const predictions = useMemo(() => {
    if (!output || !vocab || maskedPosition < 0) return [];

    const start = maskedPosition * vocab.tokens.length;
    const logits = output.logits.slice(
      start,
      start + vocab.tokens.length,
    );

    return logits
      .map((score, index) => ({ token: vocab.tokens[index], score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topCount);
  }, [output, vocab, maskedPosition, topCount]);

  const attentionMatrix = useMemo(() => {
    if (!output) return [];

    const headSize = 12 * 12;
    const start = selectedHead * headSize;
    const raw = output.attention.slice(start, start + headSize);

    const matrix: number[][] = [];

    for (let row = 0; row < 12; row += 1) {
      const scores = raw.slice(row * 12, (row + 1) * 12);
      matrix.push(softmax(scores, temperature));
    }

    return matrix;
  }, [output, selectedHead, temperature]);

  async function runModel() {
    if (!model || !encoded || running) return;

    if (maskedPosition < 0) {
      setError("Add [MASK] to your sentence before running the model.");
      return;
    }

    setRunning(true);
    setError("");
    setOutput(null);

    let inputTensor: any = null;
    let outputTensors: any[] = [];

    try {
      const tf = await import("@tensorflow/tfjs");

      inputTensor = tf.tensor2d([encoded.ids], [1, 12], "int32");

      const prediction = await model.predict(inputTensor);
      outputTensors = collectTensors(prediction);

      if (outputTensors.length < 2) {
        throw new Error(
          "The model did not return both expected outputs. Check the TFLite model output format.",
        );
      }

      const outputArrays = await Promise.all(
        outputTensors.map((tensor) => tensor.data()),
      );

      const outputSizes = outputArrays.map((array: any) => array.length);

      const logitsIndex = outputSizes.indexOf(12 * 56);
      const attentionIndex = outputSizes.indexOf(4 * 12 * 12);

      if (logitsIndex < 0 || attentionIndex < 0) {
        throw new Error(
          `Unexpected model output sizes: ${outputSizes.join(", ")}. Expected 672 and 576.`,
        );
      }

      const logits = Array.from(outputArrays[logitsIndex] as ArrayLike<number>);
      const attention = Array.from(
        outputArrays[attentionIndex] as ArrayLike<number>,
      );

      setOutput({ logits, attention });
      setTokenIds(encoded.ids);
      setTokens(encoded.displayTokens);
      setStatus("Inference complete");
    } catch (err) {
      console.error("DL-9 inference error:", err);
      setError(
        err instanceof Error ? err.message : "Transformer inference failed.",
      );
    } finally {
      inputTensor?.dispose?.();
      outputTensors.forEach((tensor) => tensor.dispose?.());
      setRunning(false);
    }
  }

  function loadExample(example: Example) {
    setSentence(example.text);
    setOutput(null);
    setError("");
  }

  function usePrediction(token: string) {
    if (maskedPosition < 0) return;

    const words = sentence.trim().split(/\s+/);
    const wordPosition = maskedPosition - 1;

    if (wordPosition < 0 || wordPosition >= words.length) return;

    words[wordPosition] = token;
    setSentence(words.join(" "));
    setOutput(null);
  }

  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>DEEP LEARNING · DL-9</span>
          <h1>Tiny Transformer Explorer</h1>
          <p>
            Explore masked language modelling, token prediction, and
            self-attention using a trained tiny Transformer.
          </p>
        </div>
        <div className={styles.modelBadge}>
          <span className={styles.statusDot} />
          {loading ? "Loading" : model ? "TFLite model ready" : "Not ready"}
        </div>
      </header>

      {error && <div className={styles.error}>{error}</div>}

      <section className={styles.panel}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.step}>01</span>
            <h2>Sentence input</h2>
          </div>
          <span className={styles.helper}>Use [MASK] to hide one word</span>
        </div>

        <textarea
          className={styles.textarea}
          value={sentence}
          onChange={(event) => {
            setSentence(event.target.value);
            setOutput(null);
            setError("");
          }}
          rows={3}
          spellCheck={false}
          placeholder="Type a sentence and include [MASK]..."
        />

        <div className={styles.tokenRow}>
          {encoded?.displayTokens.map((token, index) => (
            <span
              key={`${token}-${index}`}
              className={`${styles.token} ${
                token === "[MASK]" ? styles.maskToken : ""
              } ${token === "[PAD]" ? styles.padToken : ""}`}
            >
              {token}
              <small>{encoded.ids[index]}</small>
            </span>
          ))}
        </div>

        <div className={styles.actions}>
          <button
            className={styles.primaryButton}
            onClick={runModel}
            disabled={loading || !model || running}
          >
            {running ? "Running model..." : "Run Transformer"}
          </button>
          <span className={styles.statusText}>{status}</span>
        </div>

        <div className={styles.examples}>
          <span className={styles.helper}>Try an example:</span>
          {examples.map((example, index) => (
            <button
              key={index}
              className={styles.exampleButton}
              onClick={() => loadExample(example)}
            >
              Example {index + 1}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.step}>02</span>
            <h2>Masked word prediction</h2>
          </div>
          <span className={styles.helper}>Model output · 56-token vocabulary</span>
        </div>

        {predictions.length > 0 ? (
          <div className={styles.predictionList}>
            {predictions.map((item, index) => {
              const probability = softmax(
                output!.logits.slice(
                  maskedPosition * 56,
                  maskedPosition * 56 + 56,
                ),
                1,
              )[vocab!.tokens.indexOf(item.token)];

              return (
                <button
                  className={styles.prediction}
                  key={item.token}
                  onClick={() => usePrediction(item.token)}
                >
                  <span className={styles.rank}>{index + 1}</span>
                  <strong>{item.token}</strong>
                  <span className={styles.probabilityTrack}>
                    <span style={{ width: `${probability * 100}%` }} />
                  </span>
                  <span className={styles.probability}>
                    {(probability * 100).toFixed(1)}%
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            Run the model with a sentence containing [MASK] to see its
            predictions.
          </div>
        )}
        <div className={styles.controlRow}>
          <label htmlFor="topCount">Show top predictions</label>
          <select
            id="topCount"
            value={topCount}
            onChange={(event) => setTopCount(Number(event.target.value))}
          >
            <option value={3}>3</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.step}>03</span>
            <h2>Attention explorer</h2>
          </div>
          <span className={styles.helper}>Two layers · Two heads per layer</span>
        </div>

        <div className={styles.attentionControls}>
          <label>
            Attention head
            <select
              value={selectedHead}
              onChange={(event) => setSelectedHead(Number(event.target.value))}
            >
              <option value={0}>Layer 0 · Head 0</option>
              <option value={1}>Layer 0 · Head 1</option>
              <option value={2}>Layer 1 · Head 0</option>
              <option value={3}>Layer 1 · Head 1</option>
            </select>
          </label>

          <label>
            Temperature: {temperature.toFixed(1)}
            <input
              type="range"
              min="0.2"
              max="2"
              step="0.1"
              value={temperature}
              onChange={(event) => setTemperature(Number(event.target.value))}
            />
          </label>
        </div>

        {output ? (
          <>
            <div className={styles.matrixWrap}>
              <div className={styles.matrix}>
                <div className={styles.matrixCorner}>Query ↓ / Key →</div>
                {tokens.map((token, index) => (
                  <div className={styles.matrixTopLabel} key={`top-${index}`}>
                    {token}
                  </div>
                ))}

                {attentionMatrix.map((row, rowIndex) => (
                  <div className={styles.matrixRow} key={`row-${rowIndex}`}>
                    <div className={styles.matrixSideLabel}>
                      {tokens[rowIndex]}
                    </div>
                    {row.map((value, columnIndex) => (
                      <div
                        key={`${rowIndex}-${columnIndex}`}
                        className={styles.matrixCell}
                        title={`${tokens[rowIndex]} attends to ${tokens[columnIndex]}: ${(value * 100).toFixed(1)}%`}
                        style={{
                          backgroundColor: `rgba(112, 31, 59, ${Math.max(
                            0.06,
                            Math.min(1, value),
                          )})`,
                        }}
                      >
                        {(value * 100).toFixed(0)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p className={styles.matrixNote}>
              Each row shows how strongly a query token attends to every key
              token. Values are softmax-normalized percentages. Padding tokens
              are included in the 12-position model input.
            </p>
          </>
        ) : (
          <div className={styles.empty}>
            Run the model to reveal its attention matrix.
          </div>
        )}
      </section>

      <section className={styles.infoGrid}>
        <article className={styles.infoCard}>
          <h3>What is masked language modelling?</h3>
          <p>
            The model receives a sentence with one word replaced by [MASK].
            It predicts a probability distribution over the vocabulary for
            that hidden position.
          </p>
        </article>
        <article className={styles.infoCard}>
          <h3>What is self-attention?</h3>
          <p>
            Self-attention lets each token assign different weights to other
            token positions. The matrix visualizes those weights for one
            attention head.
          </p>
        </article>
        <article className={styles.infoCard}>
          <h3>About this model</h3>
          <p>
            This explorer runs the provided tiny TFLite model. Its input has
            12 token IDs and its vocabulary contains 56 tokens. Unknown
            words are mapped to [UNK].
          </p>
        </article>
      </section>
    </main>
  );
}
