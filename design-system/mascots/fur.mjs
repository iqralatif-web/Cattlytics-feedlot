// Draws the bodies of the chatbot mascots, the logo ones and the hat smooth and the rest furry, in the Cattlytics primary greens, into src/components/DataDisplay/mascots/*.webp.
// Needs Playwright installed globally: NODE_PATH=$(npm root -g) node mascots/fur.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const src = new URL('../src/components/', import.meta.url);
const css = readFileSync(new URL('tokens.css', src), 'utf8');
const colours = (name, ...steps) => steps.map((n) => css.match(new RegExp(`--cl-${name}-${n}: (#\\w+)`))[1]);
const ramp = (...steps) => colours('primary', ...steps);
const felt = colours('black', 900, 900, 800, 700, 600);
const pale = ramp(300, 200, 100, 50);
const greens = ramp(900, 800, 700, 600, 500, 400, 300, 200);
// The first two outlines of the logo are its mark: the ring and the horns. The mascot shows them 34 times larger.
const [ring, horns] = [...readFileSync(new URL('Foundations/Logo.jsx', src), 'utf8').matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);

// The star and the flower are traced from the picture of the mascots at 4x. `view` is the same square the component uses as its viewBox.
const views = {
  // The rancher and the calf are drawn from scratch.
  own: [0, 0, 900],
  star: [1080, 200, 1100], flower: [340, 190, 940], logo: [-38, -85, 950],
};
const flower = Array.from({ length: 12 }, (_, i) => [800 + 318 * Math.cos(i * Math.PI / 6 + .2), 650 + 318 * Math.sin(i * Math.PI / 6 + .2), 98, 98, 0]);
const shapes = {
  rancher: { view: views.own, ovals: [[450, 565, 300, 280, 0]] },
  'hat-crown': { view: views.own, smooth: true, greens: felt, points: [[450, 95], [540, 48], [625, 120], [668, 380], [450, 445], [232, 380], [275, 120], [360, 48]] },
  'hat-brim': { view: views.own, smooth: true, greens: felt, points: [[450, 392], [620, 375], [750, 318], [845, 232], [882, 245], [855, 330], [745, 412], [600, 458], [450, 472], [300, 458], [155, 412], [45, 330], [18, 245], [55, 232], [150, 318], [280, 375]] },
  'calf-ears': { view: views.own, ovals: [[172, 330, 152, 84, -18], [728, 330, 152, 84, 18]] },
  calf: { view: views.own, ovals: [[450, 400, 248, 285, 0], [450, 640, 218, 185, 0], [395, 128, 52, 70, -24], [470, 105, 52, 74, 10]] },
  'calf-pale': { view: views.own, greens: pale, ovals: [[450, 660, 196, 140, 0], [566, 375, 108, 128, 12]] },
  star: { view: views.star, points: [[1665, 250], [1790, 285], [1862, 365], [1900, 390], [1990, 405], [2075, 470], [2108, 590], [2095, 690], [2076, 748], [2095, 810], [2118, 900], [2090, 1010], [2000, 1080], [1890, 1095], [1840, 1130], [1780, 1205], [1665, 1247], [1560, 1220], [1490, 1150], [1440, 1095], [1330, 1080], [1230, 1010], [1195, 890], [1215, 790], [1232, 730], [1190, 620], [1145, 520], [1145, 430], [1190, 365], [1270, 350], [1360, 380], [1430, 398], [1475, 365], [1545, 285]] },
  flower: { view: views.flower, ovals: [[800, 650, 330, 330, 0], ...flower] },
  'logo-face': { view: views.logo, smooth: true, ovals: [[437, 414, 304, 304, 0]], greens: pale },
  'logo-head': { view: views.logo, smooth: true, ovals: [[437, 422, 374, 374, 0]], greens: ramp(900, 800, 800, 700, 600, 500, 400) },
  'logo-ring': { view: views.logo, smooth: true, d: ring },
  'logo-horns': { view: views.logo, smooth: true, d: horns, ovals: [[48, 4, 48, 34, 0], [825, 4, 49, 34, 0]] },
};

function fur({ shape: { view: [vx, vy, vs], ovals, points, d, smooth }, greens }) {
  const N = 768, G = 192, OUT = 384;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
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
    c.scale(n / vs, n / vs); c.translate(-vx, -vy); c.fill(path);
    // Filled on its own, because joined to the ovals it would cut holes where they overlap.
    if (d) { c.scale(34, 34); c.fill(new Path2D(d)); }
    return c;
  };
  const mask = (n) => outline(n).getImageData(0, 0, n, n).data.filter((_, i) => i % 4 === 3);
  // A soft dome over the outline gives the plush its volume.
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
  if (smooth) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (big[y * N + x]) { c.fillStyle = ramp(light(x, y)); c.fillRect(x, y, 1, 1); }
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(outline(N).canvas, 0, 0);
  } else for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) if (big[y * N + x] > 127) { c.fillStyle = ramp(light(x, y) - .08); c.fillRect(x, y, 2.5, 2.5); }
  c.lineCap = 'round';
  for (let k = 0; !smooth && k < 90000; k++) {
    const x = rnd() * N, y = rnd() * N;
    if (big[(y | 0) * N + (x | 0)] < 128) continue;
    const [a, b] = slope(x, y), steep = Math.hypot(a, b) || 1, out = Math.min(steep / 2.5, 1);
    const wave = Math.sin(x / 61 + 1.3) * Math.cos(y / 53) + Math.sin((x + y) / 97);
    const angle = Math.atan2(.9 * (1 - out) - b / steep * out, .35 * (1 - out) - a / steep * out) + wave * .45 + (rnd() - .5) * .8;
    const len = (9 + rnd() * 12) * (1 - .55 * out), bend = angle + (rnd() - .5);
    c.strokeStyle = ramp(light(x, y) + (rnd() - .5) * .3);
    c.globalAlpha = .35 + rnd() * .4;
    c.lineWidth = .8 + rnd() * 1.1;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(angle) * len / 2, y + Math.sin(angle) * len / 2, x + Math.cos(bend) * len, y + Math.sin(bend) * len);
    c.stroke();
  }
  const o = canvas(OUT);
  o.imageSmoothingQuality = 'high';
  o.drawImage(c.canvas, 0, 0, OUT, OUT);
  return o.canvas.toDataURL('image/webp', .82);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, shape] of Object.entries(shapes)) {
  const url = await page.evaluate(fur, { shape, greens: shape.greens ?? greens });
  writeFileSync(new URL(`DataDisplay/mascots/${name}.webp`, src), Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close();
