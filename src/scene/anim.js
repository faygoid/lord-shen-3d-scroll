export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
// Nilai 0..1 di dalam rentang progress a..b, halus di kedua ujung.
export const segment = (p, a, b) => smooth((p - a) / (b - a));
// Interpolasi mengikuti titik-titik kunci [progress, nilai].
export function keys(p, points) {
  if (p <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i += 1) {
    if (p <= points[i][0]) {
      const [p0, v0] = points[i - 1];
      const [p1, v1] = points[i];
      return lerp(v0, v1, smooth((p - p0) / (p1 - p0)));
    }
  }
  return points[points.length - 1][1];
}
