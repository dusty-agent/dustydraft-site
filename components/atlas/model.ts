export const TAU = 2 * Math.PI;
export const THETA_MAX = 6 * Math.PI;

export const COMPONENTS = [
  { frequency: 1, amplitude: 0.18, phase: 0.4, label: "1차 · 저주파" },
  { frequency: 3, amplitude: 0.10, phase: 1.2, label: "3차 · 중주파" },
  { frequency: 7, amplitude: 0.06, phase: -0.7, label: "7차 · 고주파" },
] as const;

export type Selection = readonly boolean[];
export const ALL: Selection = [true, true, true];

export function fourier(theta: number, active: Selection = ALL): number {
  return COMPONENTS.reduce(
    (sum, term, index) =>
      sum + (active[index] ? term.amplitude * Math.cos(term.frequency * theta + term.phase) : 0),
    0
  );
}

export function spiralPoint(
  theta: number,
  influence: number,
  active: Selection = ALL,
  cx = 300,
  cy = 235,
  size = 1
): [number, number] {
  const radius = 13 * Math.exp(0.128 * theta) * (1 + influence * fourier(theta, active)) * size;
  return [cx + radius * Math.cos(theta), cy - radius * Math.sin(theta)];
}

export function samplePath(
  count: number,
  end: number,
  point: (t: number) => [number, number]
): string {
  return Array.from({ length: count + 1 }, (_, i) => {
    const [x, y] = point(end * i / count);
    return (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }).join(" ");
}

export function spiralPath(
  influence: number,
  active: Selection = ALL,
  cx = 300,
  cy = 235,
  size = 1
): string {
  return samplePath(900, THETA_MAX, (t) => spiralPoint(t, influence, active, cx, cy, size));
}
