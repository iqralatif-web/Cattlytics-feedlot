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
const views = { logo: [-38, -85, 950], simple: [-25, -10, 1620], 'simple-full': [-75, 85, 1720], 'logo-full': [-230, -75, 1340] };
// The simple rancher has the colours of the picture that the rancher is cut from, dark to light.
const moss = ['#33602f', '#477a47', '#5c9860', '#67a36a', '#6fab73', '#7ab57d', '#8cc28c', '#9fcd9d'];
const rope = ['#45703f', '#53844f', '#689966', '#70a16e', '#7dad7a', '#94c193', '#a6cea4'];
const straw = ['#826745', '#9d7954', '#b69169', '#caaa84', '#d8ba95', '#e6d2b6'];
// Points on the speech bubble's circle, at angles in degrees.
const round = (r, angles) => angles.map((a) => [785 + r * Math.cos(a * Math.PI / 180), 785 + r * Math.sin(a * Math.PI / 180)]);
const bubble = [...round(708, Array.from({ length: 33 }, (_, i) => 142 + i * 10.1)), [410, 1412], [205, 1478], [238, 1310]];
// The arms and legs of the furry rancher, traced from its picture. The legs are one outline that meets behind the body.
const limbs = {
  legs: [[172, 520], [182, 580], [188, 626], [203, 649], [246, 656], [286, 650], [300, 630], [302, 600], [322, 584], [342, 600], [344, 630], [358, 650], [398, 656], [441, 649], [456, 626], [462, 580], [472, 520], [322, 490]],
  arm: [[185, 372], [190, 430], [152, 468], [130, 498], [126, 518], [117, 522], [110, 514], [103, 528], [85, 532], [69, 518], [68, 490], [84, 450], [112, 408], [146, 380]],
  wave: [[470, 392], [500, 374], [516, 358], [509, 338], [521, 324], [534, 330], [540, 342], [554, 321], [574, 319], [586, 338], [581, 374], [562, 406], [530, 432], [494, 450], [470, 446]],
};
// Places the limbs on a body: `x` and `y` are where the picture's (322, 607), the middle of the body's lower edge, goes.
const place = (points, x, y, size) => points.map(([a, b]) => [x + (a - 322) * size, y + (b - 607) * size]);
const simpleFull = place([[322, 182], [388, 192], [440, 224], [474, 282], [491, 350], [501, 430], [501, 500], [482, 552], [440, 586], [384, 602], [322, 606], [260, 602], [204, 586], [162, 552], [143, 500], [143, 430], [153, 350], [170, 282], [204, 224], [256, 192]], 791, 1614, 2.918);
const logoFull = [[437, 300], [640, 380], [772, 520], [826, 650], [848, 780], [840, 890], [792, 985], [700, 1050], [580, 1082], [437, 1090], [294, 1082], [174, 1050], [82, 985], [34, 890], [26, 780], [48, 650], [102, 520], [234, 380]];
const full = (name, greens, body, ...at) => Object.fromEntries(Object.entries(limbs).map(([limb, points]) => [`${name}-${limb}`, { view: views[`${name}-full`], greens, points: place(points, ...at), rim: .4, under: body }]));
const shapes = {
  'simple-bubble': { view: views.simple, line: 94, greens: rope, points: bubble },
  'simple-ears': { view: views.simple, greens: moss, ovals: [[352, 600, 118, 122, 0], [1220, 600, 118, 122, 0]] },
  simple: { view: views.simple, greens: moss, points: [[785, 376], [980, 408], [1145, 535], [1245, 740], [1290, 980], [1300, 1200], ...round(705, [45, 60, 75, 90, 105, 120, 135]), [270, 1200], [280, 980], [325, 740], [425, 535], [590, 408]] },
  'simple-crown': { view: views.simple, greens: straw, points: [[815, 350], [850, 268], [890, 214], [940, 200], [990, 238], [1055, 238], [1104, 262], [1124, 330], [1128, 440], [1000, 440], [850, 390]] },
  'simple-brim': { view: views.simple, greens: straw, points: [[706, 288], [738, 264], [778, 292], [850, 372], [980, 424], [1112, 436], [1190, 404], [1226, 424], [1204, 484], [1130, 512], [1030, 514], [920, 488], [826, 434], [746, 370], [710, 328]] },
  'simple-full': { view: views['simple-full'], greens: moss, points: simpleFull, rim: .25 },
  ...full('simple', moss, simpleFull, 791, 1614, 2.918),
  'logo-full': { view: views['logo-full'], points: logoFull, rim: .25, under: Array.from({ length: 24 }, (_, i) => [437 + 388 * Math.cos(i * Math.PI / 12), 414 + 388 * Math.sin(i * Math.PI / 12)]) },
  ...full('logo', undefined, logoFull, 437, 1088, 2.3),
  'logo-bubble': { view: views.simple, line: 94, points: bubble },
  'logo-bust': { view: views.simple, points: [[785, 1000], [980, 1060], [1130, 1160], [1225, 1290], ...round(705, [50, 65, 80, 90, 100, 115, 130]), [345, 1290], [440, 1160], [590, 1060]] },
  'logo-face': { view: views.logo, ovals: [[437, 414, 304, 304, 0]], greens: ramp(300, 200, 100, 50) },
  'logo-ring': { view: views.logo, d: ring },
  'logo-horns': { view: views.logo, d: horns, ovals: [[48, 4, 48, 34, 0], [825, 4, 49, 34, 0]] },
};

function draw({ shape: { view: [vx, vy, vs], ovals, points, d, line, under, rim = .95 }, greens }) {
  const N = 768, G = 192, OUT = 384;
  const canvas = (n) => Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true });
  const path = new Path2D();
  for (const [x, y, rx, ry, a] of ovals ?? []) { const p = new Path2D(); p.ellipse(x, y, rx, ry, a * Math.PI / 180, 0, 7); path.addPath(p); }
  const smooth = (to, points) => {
    const at = (i) => points[(i + points.length) % points.length];
    to.moveTo(...at(0));
    points.forEach((_, i) => {
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      to.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, ...c);
    });
  };
  if (points) smooth(path, points);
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
    const edge = Math.max(0, ny) ** 2 * (1 - z) * rim;
    return .72 * lit ** 1.5 + .1 * (1 - y / N) + edge;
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
  // The soft shadow of the part in front, which sets the two apart.
  if (under) {
    const front = new Path2D();
    smooth(front, under);
    c.globalCompositeOperation = 'source-atop';
    c.scale(N / vs, N / vs); c.translate(-vx, -vy + vs * .012);
    c.filter = `blur(${N * .014}px)`;
    c.fillStyle = greens[0]; c.globalAlpha = .85;
    c.fill(front);
  }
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
