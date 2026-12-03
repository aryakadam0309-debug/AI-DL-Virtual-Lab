export type MlPoint = {
  id: number;
  x: number;
  y: number;
  label: number;
};

export type BinaryDatasetKind = "moons" | "separable" | "overlap" | "circles";

export function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createNormalRandom(random: () => number) {
  return () => {
    const first = Math.max(random(), Number.EPSILON);
    const second = random();
    return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
  };
}

export function makeBinaryDataset(
  kind: BinaryDatasetKind,
  perClass: number,
  noise: number,
  seed: number,
): MlPoint[] {
  const random = createRandom(seed);
  const normal = createNormalRandom(random);
  const points: MlPoint[] = [];

  for (let index = 0; index < perClass; index += 1) {
    const angle = (2 * Math.PI * index) / perClass;
    for (const label of [0, 1]) {
      let x: number;
      let y: number;

      if (kind === "moons") {
        const theta = (Math.PI * index) / (perClass - 1);
        x = label === 0 ? Math.cos(theta) : 1 - Math.cos(theta);
        y = label === 0 ? Math.sin(theta) : 0.5 - Math.sin(theta);
      } else if (kind === "circles") {
        const radius = label === 0 ? 0.55 : 1.25;
        x = radius * Math.cos(angle);
        y = radius * Math.sin(angle);
      } else {
        const center = kind === "separable" ? 1.05 : 0.62;
        x = (label === 0 ? -center : center) + normal() * noise;
        y = (label === 0 ? -0.2 : 0.2) + normal() * noise;
      }

      if (kind === "moons" || kind === "circles") {
        x += normal() * noise;
        y += normal() * noise;
      }

      points.push({
        id: label * perClass + index,
        x,
        y,
        label,
      });
    }
  }

  return points;
}

export function splitData(
  points: MlPoint[],
  testFraction = 0.25,
  seed = 90210,
) {
  const random = createRandom(seed);
  const train: MlPoint[] = [];
  const test: MlPoint[] = [];
  const labels = [...new Set(points.map((point) => point.label))].sort(
    (first, second) => first - second,
  );

  for (const label of labels) {
    const group = points.filter((point) => point.label === label);
    for (let index = group.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [group[index], group[swapIndex]] = [group[swapIndex], group[index]];
    }
    const testCount = Math.max(
      1,
      Math.floor(group.length * testFraction),
    );
    test.push(...group.slice(0, testCount));
    train.push(...group.slice(testCount));
  }

  return { train, test };
}

export function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

export function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, value));
}

export function makeFeatures(point: Pick<MlPoint, "x" | "y">) {
  return [point.x, point.y];
}
