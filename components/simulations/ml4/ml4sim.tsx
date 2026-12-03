"use client";

import { useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml4sim.module.css";
import { createNormalRandom, createRandom, formatPercent } from "../ml-common";

type Sample = { id: number; x: number; y: number; label: 0 | 1 };
type ScoredSample = { id: number; label: 0 | 1; score: number };
type Confusion = { tn: number; fp: number; fn: number; tp: number };
type Rates = Confusion & {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  falsePositiveRate: number;
  truePositiveRate: number;
};

const DATA_SIZE = 80;
const CLASS_COLORS = ["#3d7191", "#a24d64"];

function makeData(positivePercent: number): Sample[] {
  const random = createRandom(7104);
  const normal = createNormalRandom(random);
  const positiveCount = Math.round((DATA_SIZE * positivePercent) / 100);
  const negativeCount = DATA_SIZE - positiveCount;
  const samples: Sample[] = [];

  for (const [label, count] of [
    [0, negativeCount],
    [1, positiveCount],
  ] as const) {
    for (let index = 0; index < count; index += 1) {
      samples.push({
        id: samples.length,
        x: (label === 1 ? 0.8 : -0.8) + normal() * 0.78,
        y: (label === 1 ? 0.35 : -0.3) + normal() * 0.82,
        label,
      });
    }
  }
  return samples;
}

function shuffle<T>(values: T[], random: () => number) {
  const shuffled = [...values];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

function stratifiedSplit(samples: Sample[], trainingPercent: number) {
  const random = createRandom(9021);
  const train: Sample[] = [];
  const test: Sample[] = [];
  for (const label of [0, 1] as const) {
    const group = shuffle(
      samples.filter((sample) => sample.label === label),
      random,
    );
    const trainCount = Math.max(
      1,
      Math.min(
        group.length - 1,
        Math.round((group.length * trainingPercent) / 100),
      ),
    );
    train.push(...group.slice(0, trainCount));
    test.push(...group.slice(trainCount));
  }
  return { train, test };
}

function makeFolds(samples: Sample[], foldCount: number) {
  const random = createRandom(317);
  const folds = Array.from({ length: foldCount }, () => [] as Sample[]);
  for (const label of [0, 1] as const) {
    shuffle(
      samples.filter((sample) => sample.label === label),
      random,
    ).forEach((sample, index) => folds[index % foldCount].push(sample));
  }
  return folds;
}

function probabilityOfClassOne(training: Sample[], query: Sample) {
  if (training.length === 0) return 0.5;
  const neighbors = [...training]
    .map((sample) => ({
      sample,
      distance: Math.hypot(sample.x - query.x, sample.y - query.y),
    }))
    .sort((first, second) => first.distance - second.distance)
    .slice(0, Math.min(5, training.length));
  return (
    neighbors.reduce((sum, neighbor) => sum + neighbor.sample.label, 0) /
    neighbors.length
  );
}

function confusionFor(
  samples: ScoredSample[],
  threshold: number,
): Confusion {
  return samples.reduce<Confusion>(
    (counts, sample) => {
      const predicted = sample.score >= threshold ? 1 : 0;
      if (sample.label === 1 && predicted === 1) counts.tp += 1;
      else if (sample.label === 0 && predicted === 0) counts.tn += 1;
      else if (sample.label === 0) counts.fp += 1;
      else counts.fn += 1;
      return counts;
    },
    { tn: 0, fp: 0, fn: 0, tp: 0 },
  );
}

function safeDivide(numerator: number, denominator: number) {
  return denominator === 0 ? 0 : numerator / denominator;
}

function calculateRates(samples: ScoredSample[], threshold: number): Rates {
  const counts = confusionFor(samples, threshold);
  const total = samples.length;
  const precision = safeDivide(counts.tp, counts.tp + counts.fp);
  const recall = safeDivide(counts.tp, counts.tp + counts.fn);
  return {
    ...counts,
    accuracy: safeDivide(counts.tp + counts.tn, total),
    precision,
    recall,
    f1: safeDivide(2 * precision * recall, precision + recall),
    falsePositiveRate: safeDivide(counts.fp, counts.fp + counts.tn),
    truePositiveRate: recall,
  };
}

function scoreSamples(training: Sample[], samples: Sample[]): ScoredSample[] {
  return samples.map((sample) => ({
    id: sample.id,
    label: sample.label,
    score: probabilityOfClassOne(training, sample),
  }));
}

function rocPoints(samples: ScoredSample[]) {
  const thresholds = [
    Infinity,
    ...new Set(samples.map((sample) => sample.score)).values(),
    -Infinity,
  ].sort((first, second) => second - first);
  return thresholds.map((threshold) => {
    const rates = calculateRates(samples, threshold);
    return {
      threshold,
      falsePositiveRate: rates.falsePositiveRate,
      truePositiveRate: rates.truePositiveRate,
    };
  });
}

function SplitDots({ samples, kind }: { samples: Sample[]; kind: "train" | "test" }) {
  return (
    <div className={styles.sampleDots} role="img" aria-label={`${samples.length} ${kind} samples`}>
      {samples.map((sample) => (
        <span
          key={sample.id}
          className={`${styles.sampleDot} ${
            sample.label === 1 ? styles.classOne : styles.classZero
          } ${kind === "test" ? styles.testDot : ""}`}
          title={`Sample ${sample.id + 1}, class ${sample.label}, ${kind}`}
        />
      ))}
    </div>
  );
}

function RocChart({
  points,
  rates,
}: {
  points: ReturnType<typeof rocPoints>;
  rates: Rates;
}) {
  const width = 400;
  const height = 280;
  const left = 44;
  const top = 14;
  const plotWidth = 326;
  const plotHeight = 218;
  const x = (value: number) => left + value * plotWidth;
  const y = (value: number) => top + (1 - value) * plotHeight;
  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${x(point.falsePositiveRate)} ${y(
          point.truePositiveRate,
        )}`,
    )
    .join(" ");

  return (
    <svg
      className={`${common.plot} ${styles.rocChart}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="ROC curve with operating point at the selected threshold"
    >
      {[0, 0.5, 1].map((value) => (
        <g key={value}>
          <line
            x1={x(value)}
            x2={x(value)}
            y1={top}
            y2={top + plotHeight}
            className={common.svgGrid}
          />
          <line
            x1={left}
            x2={left + plotWidth}
            y1={y(value)}
            y2={y(value)}
            className={common.svgGrid}
          />
          <text x={x(value)} y={top + plotHeight + 16} textAnchor="middle" className={common.axisText}>
            {value.toFixed(1)}
          </text>
          <text x={left - 8} y={y(value) + 3} textAnchor="end" className={common.axisText}>
            {value.toFixed(1)}
          </text>
        </g>
      ))}
      <line x1={left} y1={y(0)} x2={x(1)} y2={y(1)} className={styles.chanceLine} />
      <path d={path} fill="none" stroke="#74243a" strokeWidth="3" />
      <circle
        cx={x(rates.falsePositiveRate)}
        cy={y(rates.truePositiveRate)}
        r="6"
        fill="#d18b42"
        stroke="white"
        strokeWidth="2"
      />
      <text x={left + plotWidth / 2} y={height - 5} textAnchor="middle" className={common.axisText}>
        False positive rate
      </text>
      <text
        x="12"
        y={top + plotHeight / 2}
        textAnchor="middle"
        transform={`rotate(-90 12 ${top + plotHeight / 2})`}
        className={common.axisText}
      >
        True positive rate
      </text>
    </svg>
  );
}

function FoldScores({
  scores,
  selectedFold,
  onSelectFold,
}: {
  scores: number[];
  selectedFold: number;
  onSelectFold: (fold: number) => void;
}) {
  return (
    <div className={styles.foldScores}>
      {scores.map((score, index) => (
        <button
          key={index}
          type="button"
          className={`${styles.foldScore} ${
            index === selectedFold ? styles.activeFoldScore : ""
          }`}
          onClick={() => onSelectFold(index)}
          aria-pressed={index === selectedFold}
          aria-label={`Validation fold ${index + 1}, accuracy ${formatPercent(score)}`}
        >
          <span>Fold {index + 1}</span>
          <i><b style={{ height: `${score * 100}%` }} /></i>
          <strong>{formatPercent(score)}</strong>
        </button>
      ))}
    </div>
  );
}

export default function Ml4Sim() {
  const [trainingPercent, setTrainingPercent] = useState(75);
  const [foldCount, setFoldCount] = useState(5);
  const [positivePercent, setPositivePercent] = useState(40);
  const [threshold, setThreshold] = useState(0.5);
  const [selectedFold, setSelectedFold] = useState(0);

  const samples = useMemo(() => makeData(positivePercent), [positivePercent]);
  const split = useMemo(
    () => stratifiedSplit(samples, trainingPercent),
    [samples, trainingPercent],
  );
  const folds = useMemo(
    () => makeFolds(samples, foldCount),
    [samples, foldCount],
  );
  const testScores = useMemo(
    () => scoreSamples(split.train, split.test),
    [split],
  );
  const rates = useMemo(
    () => calculateRates(testScores, threshold),
    [testScores, threshold],
  );
  const roc = useMemo(() => rocPoints(testScores), [testScores]);
  const foldScores = useMemo(
    () =>
      folds.map((validation) => {
        const validationIds = new Set(validation.map((sample) => sample.id));
        const training = samples.filter((sample) => !validationIds.has(sample.id));
        const validationScores = scoreSamples(training, validation);
        return calculateRates(validationScores, 0.5).accuracy;
      }),
    [folds, samples],
  );
  const safeSelectedFold = Math.min(selectedFold, foldCount - 1);

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-4</p>
        <h2 className={common.title}>Model Evaluation & Cross-Validation</h2>
        <p className={common.subtitle}>
          Hold out data to estimate how a model performs on examples it has not
          seen. The same small 5-nearest-neighbor classifier is used throughout.
        </p>
      </header>

      <section className={common.panel} aria-label="Evaluation controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml4-training">
            Training share: {trainingPercent}%
            <input
              id="ml4-training"
              type="range"
              min="50"
              max="85"
              step="5"
              value={trainingPercent}
              onChange={(event) => setTrainingPercent(Number(event.target.value))}
            />
          </label>
          <label className={common.control} htmlFor="ml4-folds">
            Cross-validation folds (K): {foldCount}
            <input
              id="ml4-folds"
              type="range"
              min="3"
              max="8"
              value={foldCount}
              onChange={(event) => {
                setFoldCount(Number(event.target.value));
                setSelectedFold(0);
              }}
            />
          </label>
          <label className={common.control} htmlFor="ml4-imbalance">
            Class 1 in dataset: {positivePercent}%
            <input
              id="ml4-imbalance"
              type="range"
              min="20"
              max="80"
              step="10"
              value={positivePercent}
              onChange={(event) => setPositivePercent(Number(event.target.value))}
            />
          </label>
          <label className={common.control} htmlFor="ml4-threshold">
            Decision threshold: {threshold.toFixed(2)}
            <input
              id="ml4-threshold"
              type="range"
              min="0.05"
              max="0.95"
              step="0.05"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
            />
          </label>
        </div>
      </section>

      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>One train/test split</h3>
              <p>Filled dots train the model; outlined dots are held out.</p>
            </div>
          </div>
          <div className={styles.splitRows}>
            <div>
              <strong>Train · {split.train.length}</strong>
              <SplitDots samples={split.train} kind="train" />
            </div>
            <div>
              <strong>Test · {split.test.length}</strong>
              <SplitDots samples={split.test} kind="test" />
            </div>
          </div>
          <div className={common.legend}>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classZero}`} />Class 0</span>
            <span className={common.legendItem}><i className={`${common.swatch} ${styles.classOne}`} />Class 1</span>
          </div>
          <p className={styles.note}>
            Each class is shuffled and split separately, so both sides keep
            examples from each class.
          </p>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>K-fold validation</h3>
              <p>Each round validates on one fold and trains on the rest.</p>
            </div>
          </div>
          <div className={styles.foldRows}>
            {folds.map((fold, foldIndex) => (
              <button
                type="button"
                key={foldIndex}
                className={`${styles.foldRow} ${
                  safeSelectedFold === foldIndex ? styles.selectedFold : ""
                }`}
                onClick={() => setSelectedFold(foldIndex)}
                aria-pressed={safeSelectedFold === foldIndex}
                aria-label={`Fold ${foldIndex + 1}, ${fold.length} samples; ${safeSelectedFold === foldIndex ? "validation" : "training"} round`}
              >
                <strong>Fold {foldIndex + 1}</strong>
                <span className={styles.foldDots}>
                  {fold.map((sample) => (
                    <i
                      key={sample.id}
                      className={sample.label === 1 ? styles.classOne : styles.classZero}
                      title={`Sample ${sample.id + 1}, class ${sample.label}`}
                    />
                  ))}
                </span>
                <span>{safeSelectedFold === foldIndex ? "Validate" : "Train"}</span>
              </button>
            ))}
          </div>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>Held-out test results</h3>
              <p>Threshold changes which probability scores become class 1.</p>
            </div>
          </div>
          <div className={styles.metrics}>
            {[
              ["Accuracy", rates.accuracy],
              ["Precision", rates.precision],
              ["Recall", rates.recall],
              ["F1-score", rates.f1],
            ].map(([label, value]) => (
              <div key={label} className={styles.metric}>
                <span>{label}</span>
                <strong>{formatPercent(Number(value))}</strong>
              </div>
            ))}
          </div>
          <table className={styles.confusion} aria-label="Confusion matrix">
            <caption>Confusion matrix · actual rows, predicted columns</caption>
            <thead>
              <tr><th scope="col">Actual ↓ / Predicted →</th><th scope="col">0</th><th scope="col">1</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">0</th><td>{rates.tn}<small>TN</small></td><td>{rates.fp}<small>FP</small></td></tr>
              <tr><th scope="row">1</th><td>{rates.fn}<small>FN</small></td><td>{rates.tp}<small>TP</small></td></tr>
            </tbody>
          </table>
          <p className={styles.note}>
            TP/TN are correct positive/negative predictions; FP/FN are false
            alarms and missed positives. A zero denominator gives 0%.
          </p>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>ROC and score variation</h3>
              <p>The dot on the ROC curve moves with your threshold.</p>
            </div>
          </div>
          <RocChart points={roc} rates={rates} />
          <div className={common.panelHeading}>
            <div>
              <h3>Accuracy across folds</h3>
              <p>Selected validation round: fold {safeSelectedFold + 1}.</p>
            </div>
          </div>
          <FoldScores
            scores={foldScores}
            selectedFold={safeSelectedFold}
            onSelectFold={setSelectedFold}
          />
        </section>
      </div>
    </div>
  );
}
