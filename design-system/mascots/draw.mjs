// Draws the smooth parts of the chatbot mascots into src/components/DataDisplay/mascots/*.webp, in the Cattlytics primary greens unless a shape has its own colours.
// Needs Playwright installed globally: NODE_PATH=$(npm root -g) node mascots/draw.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const src = new URL('../src/components/', import.meta.url);
const css = readFileSync(new URL('tokens.css', src), 'utf8');
const ramp = (...steps) => steps.map((n) => css.match(new RegExp(`--cl-primary-${n}: (#\\w+)`))[1]);
const greens = ramp(900, 800, 700, 600, 500, 400, 300, 200);
// The first two outlines of the logo are its mark: the ring and the horns. The mascot shows them 34 times larger.
const [ring, horns] = [...readFileSync(new URL('Foundations/Logo.jsx', src), 'utf8').matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);

// `view` is the same square the component uses as its viewBox.
const views = { logo: [-38, -85, 950], simple: [-25, -10, 1620] };
// The simple rancher has the colours of the picture that the rancher is cut from, dark to light.
const moss = ['#33602f', '#477a47', '#5c9860', '#67a36a', '#6fab73', '#7ab57d', '#8cc28c', '#9fcd9d'];
const rope = ['#45703f', '#53844f', '#689966', '#70a16e', '#7dad7a', '#94c193', '#a6cea4'];
const straw = ['#826745', '#9d7954', '#b69169', '#caaa84', '#d8ba95', '#e6d2b6'];
const felt = ['#0f2319', '#163028', '#1e3d33', '#2b5142'];
// Points on the speech bubble's circle, at angles in degrees.
const round = (r, angles) => angles.map((a) => [785 + r * Math.cos(a * Math.PI / 180), 785 + r * Math.sin(a * Math.PI / 180)]);
const shapes = {
  'simple-bubble': { view: views.simple, line: 94, greens: rope, points: [...round(708, Array.from({ length: 33 }, (_, i) => 142 + i * 10.1)), [410, 1412], [205, 1478], [238, 1310]] },
  'simple-ears': { view: views.simple, greens: moss, ovals: [[352, 600, 118, 122, 0], [1220, 600, 118, 122, 0]] },
  simple: { view: views.simple, greens: moss, points: [[785, 376], [980, 408], [1145, 535], [1245, 740], [1290, 980], [1300, 1200], ...round(705, [45, 60, 75, 90, 105, 120, 135]), [270, 1200], [280, 980], [325, 740], [425, 535], [590, 408]] },
  'simple-crown': { view: views.simple, greens: straw, points: [[815, 350], [850, 268], [890, 214], [940, 200], [990, 238], [1055, 238], [1104, 262], [1124, 330], [1128, 440], [1000, 440], [850, 390]] },
  'simple-brim': { view: views.simple, greens: straw, points: [[706, 288], [738, 264], [778, 292], [850, 372], [980, 424], [1112, 436], [1190, 404], [1226, 424], [1204, 484], [1130, 512], [1030, 514], [920, 488], [826, 434], [746, 370], [710, 328]] },
  'simple-bow': { view: views.simple, greens: felt, points: [[610, 1042], [648, 1022], [740, 1064], [785, 1066], [830, 1064], [922, 1022], [960, 1042], [966, 1112], [960, 1184], [926, 1204], [830, 1162], [785, 1160], [740, 1162], [644, 1204], [610, 1184], [604, 1112]] },
  'logo-face': { view: views.logo, ovals: [[437, 414, 304, 304, 0]], greens: ramp(300, 200, 100, 50) },
  'logo-ring': { view: views.logo, d: ring },
  'logo-horns': { view: views.logo, d: horns, ovals: [[48, 4, 48, 34, 0], [825, 4, 49, 34, 0]] },
};

function draw({ shape: { view: [vx, vy, vs], ovals, points, d, line }, greens }) {
  const N = 768, G = 192, OUT = 384;
  const canvas = (n) => Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true });
  const path = new Path2D();
  for (const [x, y, rx, ry, a] of ovals ?? []) { const p = new Path2D(); p.ellipse(x, y, rx, ry, a * Math.PI / 180, 0, 7); path.addPath(p); }
  if (points) {
    const at = (i) => points[(i + points.length) % points.length];
    path.moveTo(...at(0));
    points.forEach((_, i) => {
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      path.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, ...c);
    });
  }
  const outline = (n) => {
    const c = canvas(n);
    c.scale(n / vs, n / vs); c.translate(-vx, -vy);
    if (line) { c.lineWidth = line; c.lineJoin = 'round'; c.stroke(path); } else c.fill(path);
    // Filled on its own, because joined to the ovals it would cut holes where they overlap.
    if (d) { c.scale(34, 34); c.fill(new Path2D(d)); }
    return c;
  };
  const mask = (n) => outline(n).getImageData(0, 0, n, n).data.filter((_, i) => i % 4 === 3);
  // A soft dome over the outline gives a part its volume.
  const small = mask(G), h = new Float32Array(G * G);
  for (let k = 0; k < 900; k++) for (let y = 1; y < G - 1; y++) for (let x = 1; x < G - 1; x++) {
    const i = y * G + x;
    if (small[i] > 127) h[i] += 1.9 * ((h[i - 1] + h[i + 1] + h[i - G] + h[i + G] + 1) / 4 - h[i]);
  }
  const dome = h.map((v) => Math.sqrt(Math.max(v, 0)));
  const height = (x, y) => {
    x = Math.min(Math.max(x / N * G - .5, 0), G - 2); y = Math.min(Math.max(y / N * G - .5, 0), G - 2);
    const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * G + i;
    return (dome[k] * (1 - u) + dome[k + 1] * u) * (1 - v) + (dome[k + G] * (1 - u) + dome[k + G + 1] * u) * v;
  };
  const slope = (x, y) => [(height(x + 10, y) - height(x - 10, y)) / 5, (height(x, y + 10) - height(x, y - 10)) / 5];
  const light = (x, y) => {
    const [a, b] = slope(x, y), z = 1 / Math.hypot(a, b, 1), nx = -a * z, ny = -b * z;
    const lit = Math.max(0, -.38 * nx - .62 * ny + .68 * z);
    const rim = Math.max(0, ny) ** 2 * (1 - z) * .95;
    return .72 * lit ** 1.5 + .1 * (1 - y / N) + rim;
  };
  const rgb = greens.map((g) => [1, 3, 5].map((i) => parseInt(g.slice(i, i + 2), 16)));
  const ramp = (t) => {
    t = Math.min(Math.max(t, 0), .999) * (rgb.length - 1);
    const i = t | 0;
    return `rgb(${rgb[i].map((v, k) => Math.round(v + (rgb[i + 1][k] - v) * (t - i)))})`;
  };
  const c = canvas(N), big = mask(N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (big[y * N + x]) { c.fillStyle = ramp(light(x, y)); c.fillRect(x, y, 1, 1); }
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(outline(N).canvas, 0, 0);
  const o = canvas(OUT);
  o.imageSmoothingQuality = 'high';
  o.drawImage(c.canvas, 0, 0, OUT, OUT);
  return o.canvas.toDataURL('image/webp', .82);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, shape] of Object.entries(shapes)) {
  const url = await page.evaluate(draw, { shape, greens: shape.greens ?? greens });
  writeFileSync(new URL(`DataDisplay/mascots/${name}.webp`, src), Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close();
