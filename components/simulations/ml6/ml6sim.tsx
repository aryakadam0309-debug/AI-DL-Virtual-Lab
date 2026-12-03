"use client";

import { useMemo, useState } from "react";
import common from "../ml-common.module.css";
import styles from "./ml6sim.module.css";
import {
  clamp,
  createNormalRandom,
  createRandom,
  formatPercent,
} from "../ml-common";

type Method = "mean" | "median" | "knn";
type Mechanism = "mcar" | "feature";
type Row = {
  id: number;
  features: [number, number];
  original: number;
};
type MaskedRow = Row & { missing: boolean };
type Imputation = {
  values: number[];
  rmse: number;
  mae: number;
};
type Imputations = Record<Method, Imputation>;

const ROW_COUNT = 72;
const METHODS: Method[] = ["mean", "median", "knn"];
const METHOD_LABELS: Record<Method, string> = {
  mean: "Mean",
  median: "Median",
  knn: "K-nearest neighbors",
};

function makeRows(): Row[] {
  const random = createRandom(6117);
  const normal = createNormalRandom(random);
  return Array.from({ length: ROW_COUNT }, (_, id) => {
    const first = 5 + normal() * 1.6;
    const second = 5 + normal() * 1.25 + 0.55 * (first - 5);
    const score = clamp(
      5 + 0.55 * (first - 5) + 0.4 * (second - 5) + normal() * 1.15,
      0,
      10,
    );
    return { id, features: [first, second], original: score };
  });
}

function createMissingMask(
  rows: Row[],
  missingPercent: number,
  mechanism: Mechanism,
): Set<number> {
  const missingCount = Math.round((rows.length * missingPercent) / 100);
  if (mechanism === "feature") {
    return new Set(
      [...rows]
        .sort(
          (first, second) =>
            second.features[1] - first.features[1] || first.id - second.id,
        )
        .slice(0, missingCount)
        .map((row) => row.id),
    );
  }
  const random = createRandom(619);
  const indices = rows.map((row) => row.id);
  for (let index = indices.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [indices[index], indices[swap]] = [indices[swap], indices[index]];
  }
  return new Set(indices.slice(0, missingCount));
}

function mean(values: number[]) {
  return values.length === 0
    ? 0
    : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function median(values: number[]) {
  if (values.length === 0) return 0;
  const ordered = [...values].sort((first, second) => first - second);
  const middle = Math.floor(ordered.length / 2);
  return ordered.length % 2 === 0
    ? (ordered[middle - 1] + ordered[middle]) / 2
    : ordered[middle];
}

function knnEstimate(row: Row, observed: Row[]) {
  if (observed.length === 0) return 0;
  const featureMeans = [0, 1].map((feature) =>
    mean(observed.map((item) => item.features[feature])),
  );
  const featureScales = [0, 1].map((feature) => {
    const values = observed.map((item) => item.features[feature]);
    const center = featureMeans[feature];
    return (
      Math.sqrt(
        mean(values.map((value) => (value - center) ** 2)),
      ) || 1
    );
  });
  const neighbors = observed
    .map((candidate) => ({
      candidate,
      distance: Math.hypot(
        (candidate.features[0] - row.features[0]) / featureScales[0],
        (candidate.features[1] - row.features[1]) / featureScales[1],
      ),
    }))
    .sort(
      (first, second) =>
        first.distance - second.distance ||
        first.candidate.id - second.candidate.id,
    )
    .slice(0, Math.min(5, observed.length));
  const exact = neighbors.filter((neighbor) => neighbor.distance < 1e-10);
  const voters = exact.length > 0 ? exact : neighbors;
  return mean(voters.map((neighbor) => neighbor.candidate.original));
}

function calculateImputations(rows: MaskedRow[]): Imputations {
  const observed = rows.filter((row) => !row.missing);
  const observedValues = observed.map((row) => row.original);
  const average = mean(observedValues);
  const middle = median(observedValues);
  const methods: Record<Method, (row: Row) => number> = {
    mean: () => average,
    median: () => middle,
    knn: (row) => knnEstimate(row, observed),
  };
  const results = {} as Imputations;

  for (const method of METHODS) {
    const values = rows.map((row) =>
      row.missing ? methods[method](row) : row.original,
    );
    const errors = rows
      .flatMap((row, index) =>
        row.missing ? [values[index] - row.original] : [],
      );
    results[method] = {
      values,
      rmse: Math.sqrt(mean(errors.map((error) => error ** 2))),
      mae: mean(errors.map(Math.abs)),
    };
  }
  return results;
}

function knnRegressionPrediction(
  training: { row: Row; value: number }[],
  query: Row,
) {
  if (training.length === 0) return 0;
  const featureMeans = [0, 1].map(
    (feature) =>
      mean(training.map((item) => item.row.features[feature])),
  );
  const featureScales = [0, 1].map((feature) => {
    const values = training.map((item) => item.row.features[feature]);
    const center = featureMeans[feature];
    return Math.sqrt(mean(values.map((value) => (value - center) ** 2))) || 1;
  });
  const neighbors = training
    .map((item) => ({
      item,
      distance: Math.hypot(
        (item.row.features[0] - query.features[0]) / featureScales[0],
        (item.row.features[1] - query.features[1]) / featureScales[1],
      ),
    }))
    .sort((first, second) => first.distance - second.distance)
    .slice(0, Math.min(5, training.length));
  const exact = neighbors.filter((neighbor) => neighbor.distance < 1e-10);
  const selected = exact.length > 0 ? exact : neighbors;
  return mean(selected.map((neighbor) => neighbor.item.value));
}

function downstreamRmse(
  rows: Row[],
  missingIds: Set<number>,
  method: Method,
) {
  const trainingRows: MaskedRow[] = rows
    .filter((row) => row.id % 5 !== 0)
    .map((row) => ({ ...row, missing: missingIds.has(row.id) }));
  const testRows = rows.filter((row) => row.id % 5 === 0);
  const trainingImputations = calculateImputations(trainingRows);
  const observed = trainingRows
    .filter((row) => !row.missing)
    .map((row) => ({ row, value: row.original }));
  const filled = trainingRows.map((row, index) => ({
    row,
    value: trainingImputations[method].values[index],
  }));
  const predictionError = (training: { row: Row; value: number }[]) =>
    Math.sqrt(
      mean(
        testRows.map(
          (row) => (knnRegressionPrediction(training, row) - row.original) ** 2,
        ),
      ),
    );
  return {
    observedOnly: predictionError(observed),
    imputed: predictionError(filled),
  };
}

function DistributionChart({
  rows,
  missing,
  imputed,
}: {
  rows: Row[];
  missing: MaskedRow[];
  imputed: number[];
}) {
  const width = 520;
  const height = 220;
  const left = 38;
  const top = 14;
  const plotWidth = 458;
  const plotHeight = 155;
  const binCount = 10;
  const histogram = (values: number[]) =>
    Array.from({ length: binCount }, () => 0).map((_, index) =>
      values.filter((value) => {
        const bin = Math.min(binCount - 1, Math.floor(value));
        return bin === index;
      }).length,
    );
  const original = histogram(rows.map((row) => row.original));
  const observed = histogram(
    missing.filter((row) => !row.missing).map((row) => row.original),
  );
  const filled = histogram(imputed);
  const maximum = Math.max(1, ...original, ...observed, ...filled);
  const groupWidth = plotWidth / binCount;
  const barWidth = groupWidth * 0.2;
  const series = [
    { values: original, color: "#74243a" },
    { values: observed, color: "#d18b42" },
    { values: filled, color: "#3d7191" },
  ];

  return (
    <svg
      className={`${common.plot} ${styles.distributionChart}`}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Score distributions before missingness, among observed values, and after imputation"
    >
      {[0, 0.5, 1].map((fraction) => {
        const y = top + (1 - fraction) * plotHeight;
        return (
          <g key={fraction}>
            <line x1={left} x2={left + plotWidth} y1={y} y2={y} className={common.svgGrid} />
            <text x={left - 7} y={y + 3} textAnchor="end" className={common.axisText}>
              {Math.round(maximum * fraction)}
            </text>
          </g>
        );
      })}
      {series.map((item, seriesIndex) =>
        item.values.map((count, index) => {
          const barHeight = (count / maximum) * plotHeight;
          return (
            <rect
              key={`${seriesIndex}-${index}`}
              x={left + index * groupWidth + groupWidth * 0.1 + seriesIndex * (barWidth + 2)}
              y={top + plotHeight - barHeight}
              width={barWidth}
              height={barHeight}
              rx="2"
              fill={item.color}
            >
              <title>{count} {seriesIndex === 0 ? "original" : seriesIndex === 1 ? "observed" : "imputed"} values in score bin {index}–{index + 1}</title>
            </rect>
          );
        }),
      )}
      {Array.from({ length: binCount }, (_, index) => (
        <text
          key={index}
          x={left + index * groupWidth + groupWidth / 2}
          y={top + plotHeight + 16}
          textAnchor="middle"
          className={common.axisText}
        >
          {index}
        </text>
      ))}
      <text x={left + plotWidth / 2} y={height - 5} textAnchor="middle" className={common.axisText}>
        Target score
      </text>
    </svg>
  );
}

function ErrorComparison({
  imputations,
  selected,
}: {
  imputations: Imputations;
  selected: Method;
}) {
  const maximum = Math.max(0.1, ...METHODS.map((method) => imputations[method].rmse));
  return (
    <div className={styles.errorComparison} role="img" aria-label="Imputation RMSE against known original values for each method">
      {METHODS.map((method) => (
        <div key={method} className={method === selected ? styles.selectedMethod : ""}>
          <span>{METHOD_LABELS[method]}</span>
          <i><b style={{ width: `${(imputations[method].rmse / maximum) * 100}%` }} /></i>
          <strong>{imputations[method].rmse.toFixed(2)}</strong>
        </div>
      ))}
    </div>
  );
}

export default function Ml6Sim() {
  const [missingPercent, setMissingPercent] = useState(20);
  const [mechanism, setMechanism] = useState<Mechanism>("mcar");
  const [method, setMethod] = useState<Method>("knn");

  const rows = useMemo(() => makeRows(), []);
  const missingIds = useMemo(
    () => createMissingMask(rows, missingPercent, mechanism),
    [rows, missingPercent, mechanism],
  );
  const maskedRows = useMemo(
    () => rows.map((row) => ({ ...row, missing: missingIds.has(row.id) })),
    [rows, missingIds],
  );
  const imputations = useMemo(
    () => calculateImputations(maskedRows),
    [maskedRows],
  );
  const selected = imputations[method];
  const downstream = useMemo(
    () => downstreamRmse(rows, missingIds, method),
    [rows, missingIds, method],
  );
  const sampleRows = [
    ...maskedRows.filter((row) => row.missing),
    ...maskedRows.filter((row) => !row.missing),
  ].slice(0, 12);

  return (
    <div className={common.root}>
      <header className={common.header}>
        <p className={common.eyebrow}>MACHINE LEARNING · ML-6</p>
        <h2 className={common.title}>Missing Data Imputation</h2>
        <p className={common.subtitle}>
          Hide some known values, fill them using the remaining data, then
          compare each estimate with the original ground truth.
        </p>
      </header>

      <section className={common.panel} aria-label="Missing data controls">
        <div className={common.controls}>
          <label className={common.control} htmlFor="ml6-missing">
            Missing values: {missingPercent}%
            <input
              id="ml6-missing"
              type="range"
              min="5"
              max="45"
              step="5"
              value={missingPercent}
              onChange={(event) => setMissingPercent(Number(event.target.value))}
            />
          </label>
          <label className={common.control} htmlFor="ml6-mechanism">
            Missingness mechanism
            <select
              id="ml6-mechanism"
              value={mechanism}
              onChange={(event) => setMechanism(event.target.value as Mechanism)}
            >
              <option value="mcar">MCAR · random rows</option>
              <option value="feature">Feature-dependent · high Feature B</option>
            </select>
          </label>
          <label className={common.control} htmlFor="ml6-method">
            Imputation method
            <select
              id="ml6-method"
              value={method}
              onChange={(event) => setMethod(event.target.value as Method)}
            >
              <option value="mean">Mean</option>
              <option value="median">Median</option>
              <option value="knn">K-nearest neighbors</option>
            </select>
          </label>
        </div>
      </section>

      <div className={common.metrics}>
        <div className={common.metric}>
          <span>Hidden values</span>
          <strong>{missingIds.size} / {rows.length}</strong>
          <small>{mechanism === "mcar" ? "Selected randomly" : "Feature B influences missingness"}</small>
        </div>
        <div className={common.metric}>
          <span>{METHOD_LABELS[method]} RMSE</span>
          <strong>{selected.rmse.toFixed(2)}</strong>
          <small>Compared with hidden ground truth</small>
        </div>
        <div className={common.metric}>
          <span>{METHOD_LABELS[method]} MAE</span>
          <strong>{selected.mae.toFixed(2)}</strong>
          <small>Average absolute imputation error</small>
        </div>
      </div>

      <div className={common.grid}>
        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>Original → missing → imputed</h3>
              <p>Scores are hidden; the two input features help estimate them.</p>
            </div>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Input A</th>
                  <th>Input B</th>
                  <th>True score</th>
                  <th>Observed score</th>
                  <th>Imputed score</th>
                </tr>
              </thead>
              <tbody>
                {sampleRows.map((row) => (
                  <tr key={row.id} className={row.missing ? styles.missingRow : ""}>
                    <th scope="row">{row.id + 1}</th>
                    <td>{row.features[0].toFixed(1)}</td>
                    <td>{row.features[1].toFixed(1)}</td>
                    <td>{row.original.toFixed(1)}</td>
                    <td>{row.missing ? <span className={styles.missingTag}>Missing</span> : row.original.toFixed(1)}</td>
                    <td>{row.missing ? selected.values[row.id].toFixed(1) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={common.legend}>
            <span className={styles.originalKey}>Original values</span>
            <span className={styles.missingTag}>Hidden in observed data</span>
            <span className={styles.filledKey}>Imputed value</span>
          </div>
        </section>

        <section className={common.panel}>
          <div className={common.panelHeading}>
            <div>
              <h3>Distribution and error</h3>
              <p>Bars compare true, observed, and completed score distributions.</p>
            </div>
          </div>
          <DistributionChart rows={rows} missing={maskedRows} imputed={selected.values} />
          <div className={common.legend}>
            <span className={common.legendItem}><i className={styles.originalSwatch} />Original</span>
            <span className={common.legendItem}><i className={styles.observedSwatch} />Observed</span>
            <span className={common.legendItem}><i className={styles.imputedSwatch} />After imputation</span>
          </div>
          <div className={styles.errorHeading}>
            <strong>RMSE on known hidden values</strong>
            <span>Lower is better</span>
          </div>
          <ErrorComparison imputations={imputations} selected={method} />
          <div className={styles.downstreamResult}>
            <strong>Downstream: 5-NN score prediction on held-out rows</strong>
            <span>
              Drop missing rows: {downstream.observedOnly.toFixed(2)} RMSE
              {" · "}
              Impute first: {downstream.imputed.toFixed(2)} RMSE
            </span>
          </div>
          <p className={styles.note}>
            KNN averages the five nearest observed rows using standardized
            input-feature distances; mean and median use observed scores.
          </p>
        </section>
      </div>
    </div>
  );
}
