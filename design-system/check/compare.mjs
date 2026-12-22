// Compares every variant with its Figma export: node check/compare.mjs [name filter]
// Needs Playwright (not a dependency) and `npm run dev` on port 5173.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const filter = process.argv[2] || '';
const out = new URL('./out/', import.meta.url).pathname;
rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1560, height: 1860 }, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' });
page.on('pageerror', (e) => console.log('ERROR', e.message));
page.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 300)));
await page.goto(process.env.URL || 'http://localhost:5173/check/');
await page.waitForFunction(() => window.ready);
await page.evaluate(() => Promise.all(['400 16px Rubik', '500 16px Rubik', '600 16px Rubik', '600 12px Inter'].map((f) => document.fonts.load(f))));

const diff = (pair) =>
  page.evaluate(async ([a, b]) => {
    const read = async (data) => {
      const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
      const c = new OffscreenCanvas(image.width, image.height).getContext('2d');
      c.drawImage(image, 0, 0);
      return c.getImageData(0, 0, image.width, image.height).data;
    };
    const [p, q] = await Promise.all([read(a), read(b)]);
    let bad = 0;
    for (let i = 0; i < p.length; i += 4) if (Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])) > 48) bad++;
    return bad;
  }, pair);

const rows = [];
for (const o of await page.evaluate(() => window.list)) {
  if (!o.name.toLowerCase().includes(filter.toLowerCase())) continue;
  const clip = { x: 0, y: 0, width: Math.ceil(o.w) + 120, height: Math.ceil(o.h) + 120 };
  const shots = [];
  let size;
  for (const live of [false, true]) {
    size = await page.evaluate(([n, i, l]) => window.show(n, i, l), [o.name, o.i, live]);
    if (live && process.env.MOTION) await page.waitForTimeout(1700);
    shots.push(await page.screenshot({ clip }));
  }
  const bad = await diff(shots.map((s) => s.toString('base64')));
  const share = (100 * bad) / (o.w * o.h);
  rows.push({ ...o, bad, share, size });
  if (bad > 40) {
    const file = `${out}${o.name.replace(/\W+/g, '-')}-${o.i}`;
    writeFileSync(`${file}-figma.png`, shots[0]);
    writeFileSync(`${file}-react.png`, shots[1]);
  }
}
rows.sort((a, b) => b.bad - a.bad);
for (const r of rows.filter((r) => r.bad > 40)) console.log(`${r.bad}px ${r.share.toFixed(2)}%  ${r.name} {${r.variant}}  Figma ${r.w}x${r.h}  React ${r.size.width.toFixed(1)}x${r.size.height.toFixed(1)}`);
console.log(`${rows.length} variants, ${rows.filter((r) => r.bad <= 40).length} within 40 pixels, ${rows.filter((r) => !r.bad).length} identical`);
await browser.close();
