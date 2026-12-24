// A smooth line through [x, y] points (Catmull-Rom as cubic curves).
export function smoothPath(points) {
  const n = points.length;
  let d = `M${points[0]}`;
  for (let i = 0; i < n - 1; i++) {
    const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(n - 1, i + 2)]];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
}

// Ring slices as SVG paths, clockwise from three o'clock like the Figma donut.
export function donutSlices(values, size = 177, hole = 0.6) {
  const total = values.reduce((sum, v) => sum + v, 0) || 1;
  const r = size / 2;
  const at = (turn, radius) => `${r + radius * Math.cos(2 * Math.PI * turn)} ${r + radius * Math.sin(2 * Math.PI * turn)}`;
  let from = 0;
  return values.map((v) => {
    // A full circle needs an end that differs from its start.
    const to = from + Math.min(v / total, 0.99999);
    const big = to - from > 0.5 ? 1 : 0;
    const d = `M${at(from, r)}A${r} ${r} 0 ${big} 1 ${at(to, r)}L${at(to, r * hole)}A${r * hole} ${r * hole} 0 ${big} 0 ${at(from, r * hole)}Z`;
    from = to;
    return d;
  });
}

// Dashes the way Figma draws them: stretched to fit the line, with half a dash at each end.
export function dashes(length, dash, gap) {
  const fit = length / (dash + gap) / Math.max(1, Math.round(length / (dash + gap)));
  return { strokeDasharray: `${dash * fit} ${gap * fit}`, strokeDashoffset: (dash * fit) / 2 };
}

// Straight segments through [x, y] points.
export const straightPath = (points) => `M${points.map((p) => p.join(' ')).join('L')}`;

// Stacks values from 0 up. Only the highest visible one is marked as the top.
export function stack(values) {
  let from = 0;
  const parts = values.map((v) => ({ from, to: (from += Math.max(0, v)) }));
  const top = parts.findLastIndex((p) => p.to > p.from);
  return parts.map((p, i) => ({ ...p, top: i === top }));
}
