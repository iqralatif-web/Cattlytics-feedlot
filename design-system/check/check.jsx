// Shows one variant at a time, as its Figma export or as the React component. compare.mjs drives it.
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { demoFor } from '../src/browser/demos.jsx';
import { indexLibrary, parseVariant } from '../src/browser/library.js';

const root = createRoot(document.getElementById('root'));
const read = async (file) => (await fetch(file)).json();
const mobile = (await read('/check/mobile-exports.json')).map((o) => ({ ...o, variants: o.variants.map((v) => ({ ...v, w: v.fw, h: v.fh })) }));
const { items } = indexLibrary([...(await read('/check/figma-exports.json')), ...mobile]);
// Exports include the shadow, so find where the component itself starts.
function origin(v) {
  const [, w, h] = v.svg.match(/^<svg width="([\d.]+)" height="([\d.]+)"/);
  if (!v.svg.includes('<feOffset')) return [0, 0];
  const offset = (axis) => +(v.svg.match(new RegExp(`<feOffset[^>]* ${axis}="(-?[\\d.]+)"`))?.[1] ?? 0);
  return [Math.max(0, (w - v.w) / 2 - offset('dx')), Math.max(0, (h - v.h) / 2 - offset('dy'))];
}
window.list = items.filter((o) => !o.ref).flatMap((o) => o.variants.map((v, i) => ({ name: o.name, i, variant: v.name, w: v.w, h: v.h })));
window.show = (name, i, live) => {
  const item = items.find((o) => o.name === name);
  const v = item.variants[i];
  flushSync(() =>
    root.render(
      <div key={`${v.node}${live}`} id="box" style={{ width: v.w }}>
        {live ? demoFor(item).render(parseVariant(v.name)) : <span className="fig" style={{ position: 'relative', left: -origin(v)[0], top: -origin(v)[1] }} dangerouslySetInnerHTML={{ __html: v.svg }} />}
      </div>,
    ),
  );
  const child = document.querySelector('#box > *');
  return child.getBoundingClientRect().toJSON();
};
window.ready = true;
