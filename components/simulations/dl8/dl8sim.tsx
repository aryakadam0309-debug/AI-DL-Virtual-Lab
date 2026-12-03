
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./dl8sim.module.css";

type TopPrediction = {
  label: string;
  p: number;
};

type FeatureMapInfo = {
  file: string;
  layer: string;
  channels_shown: number[];
};

type Sample = {
  id: string;
  source_file: string;
  image: string;
  top5: TopPrediction[];
  fmaps: {
    early: FeatureMapInfo;
    middle: FeatureMapInfo;
    late: FeatureMapInfo;
  };
};

type LayerInfo = {
  depth: string;
  layer: string;
  description: string;
  shape: number[];
};

type Dataset = {
  precomputed: boolean;
  note: string;
  model: string;
  feature_map_picture: string;
  random_weights: boolean;
  layers: LayerInfo[];
  images: Sample[];
};

type Depth = "early" | "middle" | "late";

const DEPTHS: Depth[] = ["early", "middle", "late"];

const DEPTH_LABELS: Record<Depth, string> = {
  early: "Early layers",
  middle: "Middle layers",
  late: "Late layers",
};

function readableLabel(label: string) {
  return label.replaceAll("_", " ");
}

function formatShape(shape: number[]) {
  return shape.join(" × ");
}

export default function Dl8Sim() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState("img01");
  const [selectedDepth, setSelectedDepth] = useState<Depth>("early");
  const [selectedChannel, setSelectedChannel] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDataset() {
      try {
        setLoading(true);

        const response = await fetch("/data/dl8/dl8_samples.json");

        if (!response.ok) {
          throw new Error(
            "Could not load DL-8 sample data. Check public/data/dl8/dl8_samples.json.",
          );
        }

        const data = (await response.json()) as Dataset;

        if (!Array.isArray(data.images) || !Array.isArray(data.layers)) {
          throw new Error("The DL-8 sample JSON has an unexpected structure.");
        }

        if (active) {
          setDataset(data);

          if (data.images.length > 0) {
            setSelectedSampleId(data.images[0].id);
          }
        }
      } catch (error) {
        console.error("DL-8 dataset error:", error);

        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Could not load the DL-8 dataset.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDataset();

    return () => {
      active = false;
    };
  }, []);

  const selectedSample = useMemo(
    () =>
      dataset?.images.find((sample) => sample.id === selectedSampleId) ??
      dataset?.images[0] ??
      null,
    [dataset, selectedSampleId],
  );

  const selectedLayer = dataset?.layers.find(
    (layer) => layer.depth === selectedDepth,
  );

  const selectedFeatureMap = selectedSample?.fmaps[selectedDepth];

  const imageUrl = selectedSample
    ? `/data/dl8/${selectedSample.image}`
    : "";

  const featureMapUrl = selectedFeatureMap
    ? `/data/dl8/${selectedFeatureMap.file}`
    : "";

  const channelNumbers = selectedFeatureMap?.channels_shown ?? [];

  function selectSample(id: string) {
    setSelectedSampleId(id);
    setSelectedChannel(0);
  }

  function selectDepth(depth: Depth) {
    setSelectedDepth(depth);
    setSelectedChannel(0);
  }

  if (loading) {
    return (
      <main className={styles.container}>
        <div className={styles.loadingState}>
          Loading DL-8 precomputed feature maps...
        </div>
      </main>
    );
  }

  if (errorMessage || !dataset || !selectedSample) {
    return (
      <main className={styles.container}>
        <div className={styles.errorMessage}>
          {errorMessage || "No DL-8 sample images were found."}
        </div>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>DEEP LEARNING · DL-8</p>
          <h2>Inception-ResNet Feature Map Explorer</h2>
          <p className={styles.subtitle}>
            Explore how a deep convolutional neural network transforms an
            image from low-level visual patterns into high-level features.
          </p>
        </div>

        <span className={styles.modelTag}>Inception-ResNet-v2</span>
      </header>

      <div className={styles.precomputedNotice}>
        <span className={styles.noticeIcon}>i</span>
        <div>
          <strong>Precomputed model results</strong>
          <p>
            These visualizations were generated in advance using pretrained
            ImageNet weights. They are real saved outputs, not live browser
            inference.
          </p>
        </div>
      </div>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Choose an input image</h3>
            <p>Select one of the 12 supplied ImageNet examples.</p>
          </div>
          <span className={styles.countTag}>
            {dataset.images.length} samples
          </span>
        </div>

        <div className={styles.sampleGrid}>
          {dataset.images.map((sample, index) => (
            <button
              key={sample.id}
              className={
                selectedSample.id === sample.id
                  ? styles.selectedSample
                  : styles.sampleButton
              }
              onClick={() => selectSample(sample.id)}
            >
              <img
                src={`/data/dl8/${sample.image}`}
                alt={`Input ${sample.source_file}`}
                loading="lazy"
              />
              <span>Sample {String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Selected input</h3>
            <p>{selectedSample.source_file}</p>
          </div>
          <span className={styles.sampleTag}>{selectedSample.id}</span>
        </div>

        <div className={styles.inputLayout}>
          <div className={styles.inputImageWrap}>
            <img
              src={imageUrl}
              alt={`Selected image ${selectedSample.source_file}`}
              className={styles.inputImage}
            />
          </div>

          <div className={styles.predictionSection}>
            <h4>ImageNet top-5 predictions</h4>

            {selectedSample.top5.map((prediction, index) => (
              <div className={styles.predictionRow} key={prediction.label}>
                <div className={styles.predictionInfo}>
                  <span className={styles.rank}>#{index + 1}</span>
                  <span className={styles.predictionName}>
                    {readableLabel(prediction.label)}
                  </span>
                  <strong>
                    {(prediction.p * 100).toFixed(2)}%
                  </strong>
                </div>

                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, prediction.p * 100),
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>Explore network depth</h3>
            <p>
              Compare the representations produced at three stages of the
              network.
            </p>
          </div>
        </div>

        <div className={styles.depthTabs}>
          {DEPTHS.map((depth) => (
            <button
              key={depth}
              className={
                selectedDepth === depth
                  ? styles.activeDepthTab
                  : styles.depthTab
              }
              onClick={() => selectDepth(depth)}
            >
              {DEPTH_LABELS[depth]}
            </button>
          ))}
        </div>

        {selectedLayer && selectedFeatureMap && (
          <>
            <div className={styles.depthDescription}>
              <div>
                <span className={styles.depthEyebrow}>
                  {selectedDepth.toUpperCase()} REPRESENTATION
                </span>
                <h4>{selectedLayer.layer}</h4>
                <p>{selectedLayer.description}</p>
              </div>

              <div className={styles.shapeBadge}>
                <span>Feature tensor shape</span>
                <strong>{formatShape(selectedLayer.shape)}</strong>
              </div>
            </div>

            <div className={styles.featureLayout}>
              <div className={styles.featureImageWrap}>
                <img
                  key={`${selectedSample.id}-${selectedDepth}`}
                  src={featureMapUrl}
                  alt={`${selectedDepth} feature map visualization`}
                  className={styles.featureImage}
                />
              </div>

              <div className={styles.featureInfo}>
                <h4>Feature map details</h4>

                <div className={styles.metric}>
                  <span>Network layer</span>
                  <strong>{selectedFeatureMap.layer}</strong>
                </div>

                <div className={styles.metric}>
                  <span>Feature dimensions</span>
                  <strong>{formatShape(selectedLayer.shape)}</strong>
                </div>

                <div className={styles.metric}>
                  <span>Total channels</span>
                  <strong>
                    {selectedLayer.shape[selectedLayer.shape.length - 1]}
                  </strong>
                </div>

                <div className={styles.metric}>
                  <span>Channels visualized</span>
                  <strong>{channelNumbers.length}</strong>
                </div>

                <p className={styles.featureNote}>
                  The saved picture displays the 16 most varied channels of
                  this layer, with each channel scaled to its own range.
                </p>
              </div>
            </div>

            <div className={styles.channelSection}>
              <h4>Channels included in this visualization</h4>
              <p>
                These are the original channel indices selected during
                preprocessing.
              </p>

              <div className={styles.channelList}>
                {channelNumbers.map((channel, index) => (
                  <span className={styles.channelChip} key={`${channel}-${index}`}>
                    {channel}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <h3>How representations change</h3>
            <p>Understand what the three network depths represent.</p>
          </div>
        </div>

        <div className={styles.depthCards}>
          {dataset.layers.map((layer) => (
            <button
              key={layer.depth}
              className={
                selectedDepth === layer.depth
                  ? styles.activeDepthCard
                  : styles.depthCard
              }
              onClick={() => selectDepth(layer.depth as Depth)}
            >
              <span>{layer.depth.toUpperCase()}</span>
              <strong>{layer.layer}</strong>
              <small>{layer.description}</small>
              <b>{formatShape(layer.shape)}</b>
            </button>
          ))}
        </div>

        <p className={styles.note}>
          Early layers retain more spatial detail and respond to edges,
          colours, and textures. Deeper layers have smaller spatial maps and
          represent increasingly complex patterns and object-level features.
        </p>
      </section>

      <footer className={styles.footer}>
        <strong>Model information</strong>
        <span>{dataset.model}</span>
        <span>Precomputed: {dataset.precomputed ? "Yes" : "No"}</span>
        <span>Random weights: {dataset.random_weights ? "Yes" : "No"}</span>
      </footer>
    </main>
  );
}
