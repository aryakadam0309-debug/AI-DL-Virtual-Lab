export type FeatureSample = {
  id: number;
  features: number[];
  label: 0 | 1;
};

export type ClassificationTreeNode = {
  depth: number;
  sampleCount: number;
  classCounts: [number, number];
  probability: number;
  feature?: number;
  threshold?: number;
  gain: number;
  left?: ClassificationTreeNode;
  right?: ClassificationTreeNode;
};

function gini(counts: [number, number]) {
  const total = counts[0] + counts[1];
  if (total === 0) return 0;
  const first = counts[0] / total;
  const second = counts[1] / total;
  return 1 - first * first - second * second;
}

export function fitClassificationTree(
  samples: FeatureSample[],
  maxDepth: number,
  featuresPerSplit: number,
  random: () => number,
  minSamplesLeaf = 2,
): ClassificationTreeNode {
  function grow(current: FeatureSample[], depth: number): ClassificationTreeNode {
    const counts: [number, number] = [0, 0];
    for (const sample of current) counts[sample.label] += 1;

    const node: ClassificationTreeNode = {
      depth,
      sampleCount: current.length,
      classCounts: counts,
      probability: current.length === 0 ? 0.5 : counts[1] / current.length,
      gain: 0,
    };

    if (
      depth >= maxDepth ||
      counts[0] === 0 ||
      counts[1] === 0 ||
      current.length < minSamplesLeaf * 2
    ) {
      return node;
    }

    const featureIndices = Array.from(
      { length: current[0].features.length },
      (_, index) => index,
    );
    for (let index = featureIndices.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [featureIndices[index], featureIndices[swapIndex]] = [
        featureIndices[swapIndex],
        featureIndices[index],
      ];
    }

    const selectedFeatures = featureIndices.slice(
      0,
      Math.max(1, Math.min(featuresPerSplit, featureIndices.length)),
    );
    const parentImpurity = gini(counts);
    let bestGain = 0;
    let bestFeature: number | undefined;
    let bestThreshold: number | undefined;

    for (const feature of selectedFeatures) {
      const sorted = [...current].sort(
        (first, second) =>
          first.features[feature] - second.features[feature] ||
          first.id - second.id,
      );
      const leftCounts: [number, number] = [0, 0];

      for (let index = 0; index < sorted.length - 1; index += 1) {
        leftCounts[sorted[index].label] += 1;
        const leftSize = index + 1;
        const rightSize = sorted.length - leftSize;
        if (leftSize < minSamplesLeaf || rightSize < minSamplesLeaf) continue;

        const currentValue = sorted[index].features[feature];
        const nextValue = sorted[index + 1].features[feature];
        if (currentValue === nextValue) continue;
        const rightCounts: [number, number] = [
          counts[0] - leftCounts[0],
          counts[1] - leftCounts[1],
        ];
        const gain =
          parentImpurity -
          (leftSize / sorted.length) * gini(leftCounts) -
          (rightSize / sorted.length) * gini(rightCounts);

        if (gain > bestGain + 1e-12) {
          bestGain = gain;
          bestFeature = feature;
          bestThreshold = currentValue + (nextValue - currentValue) / 2;
        }
      }
    }

    if (bestFeature === undefined || bestThreshold === undefined) return node;

    const leftSamples = current.filter(
      (sample) => sample.features[bestFeature] <= bestThreshold,
    );
    const rightSamples = current.filter(
      (sample) => sample.features[bestFeature] > bestThreshold,
    );
    if (
      leftSamples.length < minSamplesLeaf ||
      rightSamples.length < minSamplesLeaf
    ) {
      return node;
    }

    return {
      ...node,
      feature: bestFeature,
      threshold: bestThreshold,
      gain: bestGain,
      left: grow(leftSamples, depth + 1),
      right: grow(rightSamples, depth + 1),
    };
  }

  return grow(samples, 0);
}

export function predictTreeProbability(
  tree: ClassificationTreeNode,
  features: number[],
): number {
  let current = tree;
  while (
    current.left &&
    current.right &&
    current.feature !== undefined &&
    current.threshold !== undefined
  ) {
    current =
      features[current.feature] <= current.threshold
        ? current.left
        : current.right;
  }
  return current.probability;
}
