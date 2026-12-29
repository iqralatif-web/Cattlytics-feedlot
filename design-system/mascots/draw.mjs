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
const views = { logo: [-38, -85, 950], simple: [-25, -10, 1620], 'simple-full': [-120, 80, 1830], 'logo-full': [-215, -105, 1310] };
// The simple rancher has the colours of the picture that the rancher is cut from, dark to light.
const moss = ['#33602f', '#477a47', '#5c9860', '#67a36a', '#6fab73', '#7ab57d', '#8cc28c', '#9fcd9d'];
const rope = ['#45703f', '#53844f', '#689966', '#70a16e', '#7dad7a', '#94c193', '#a6cea4'];
const straw = ['#826745', '#9d7954', '#b69169', '#caaa84', '#d8ba95', '#e6d2b6'];
// Points on the speech bubble's circle, at angles in degrees.
const round = (r, angles) => angles.map((a) => [785 + r * Math.cos(a * Math.PI / 180), 785 + r * Math.sin(a * Math.PI / 180)]);
const bubble = [...round(708, Array.from({ length: 33 }, (_, i) => 142 + i * 10.1)), [410, 1412], [205, 1478], [238, 1310]];
const shapes = {
  'simple-bubble': { view: views.simple, line: 94, greens: rope, points: bubble },
  'simple-ears': { view: views.simple, greens: moss, ovals: [[352, 600, 118, 122, 0], [1220, 600, 118, 122, 0]] },
  simple: { view: views.simple, greens: moss, points: [[785, 376], [980, 408], [1145, 535], [1245, 740], [1290, 980], [1300, 1200], ...round(705, [45, 60, 75, 90, 105, 120, 135]), [270, 1200], [280, 980], [325, 740], [425, 535], [590, 408]] },
  'simple-crown': { view: views.simple, greens: straw, points: [[815, 350], [850, 268], [890, 214], [940, 200], [990, 238], [1055, 238], [1104, 262], [1124, 330], [1128, 440], [1000, 440], [850, 390]] },
  'simple-brim': { view: views.simple, greens: straw, points: [[706, 288], [738, 264], [778, 292], [850, 372], [980, 424], [1112, 436], [1190, 404], [1226, 424], [1204, 484], [1130, 512], [1030, 514], [920, 488], [826, 434], [746, 370], [710, 328]] },
  // The whole characters: their arms hang from the shoulders, behind the body.
  'simple-full': { view: views['simple-full'], greens: moss, points: [[785, 376], [980, 408], [1145, 535], [1250, 740], [1318, 980], [1345, 1220], [1312, 1420], [1236, 1560], [1216, 1690], [1200, 1772], [1110, 1798], [960, 1798], [882, 1764], [868, 1690], [850, 1650], [785, 1640], [720, 1650], [702, 1690], [688, 1764], [610, 1798], [460, 1798], [370, 1772], [354, 1690], [334, 1560], [258, 1420], [225, 1220], [252, 980], [320, 740], [425, 535], [590, 408]] },
  'simple-arm': { view: views['simple-full'], greens: moss, points: [[320, 870], [375, 980], [325, 1150], [190, 1280], [170, 1390], [95, 1430], [5, 1400], [-30, 1310], [15, 1170], [125, 1000], [235, 880]] },
  'simple-wave': { view: views['simple-full'], greens: moss, points: [[1230, 1070], [1330, 990], [1440, 910], [1415, 810], [1445, 755], [1498, 775], [1520, 835], [1560, 750], [1630, 720], [1682, 770], [1676, 900], [1610, 1040], [1490, 1170], [1310, 1250], [1230, 1200]] },
  'logo-full': { view: views['logo-full'], points: [[437, 640], [590, 690], [680, 820], [706, 950], [672, 1040], [655, 1110], [640, 1152], [560, 1166], [500, 1160], [472, 1130], [460, 1104], [437, 1098], [414, 1104], [402, 1130], [374, 1160], [314, 1166], [234, 1152], [219, 1110], [202, 1040], [168, 950], [194, 820], [284, 690]] },
  'logo-arm': { view: views['logo-full'], points: [[235, 760], [270, 830], [215, 920], [130, 985], [100, 1045], [30, 1050], [-12, 1000], [10, 920], [90, 820], [170, 760]] },
  'logo-wave': { view: views['logo-full'], points: [[620, 800], [740, 790], [850, 730], [905, 670], [890, 600], [925, 570], [962, 600], [975, 640], [1010, 590], [1052, 590], [1070, 640], [1045, 740], [950, 850], [800, 930], [650, 920]] },
  'logo-bubble': { view: views.simple, line: 94, points: bubble },
  'logo-bust': { view: views.simple, points: [[785, 1000], [980, 1060], [1130, 1160], [1225, 1290], ...round(705, [50, 65, 80, 90, 100, 115, 130]), [345, 1290], [440, 1160], [590, 1060]] },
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
