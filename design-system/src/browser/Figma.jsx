import { createContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Toast } from '../components/Feedback/Toast.jsx';
import * as Icons from '../components/Icons';
import { demoFor, iconExport } from './demos.jsx';
import { parseVariant } from './library.js';

export { Logo } from '../components/Foundations/Logo.jsx';

export const LibraryContext = createContext(null);

// Draws a reference panel exported from Figma. Exports share internal ids, so each copy gets its own prefix.
export function FigmaSvg({ svg, width, height }) {
  const prefix = useId().replace(/[^a-zA-Z0-9]/g, '') + '_';
  const html = useMemo(
    () =>
      svg
        .replace(/ id="/g, ` id="${prefix}`)
        .replace(/url\(#/g, `url(#${prefix}`)
        .replace(/href="#/g, `href="#${prefix}`)
        .replace(/^<svg width="[\d.]+" height="[\d.]+"/, `<svg aria-hidden="true" width="${width}" height="${height}"`),
    [svg, width, height, prefix],
  );
  return <span className="fig" dangerouslySetInnerHTML={{ __html: html }} />;
}

// The React component for a variant, at its Figma size. Only the reference panels are still pictures.
export function Live({ item, variant, scale = 1 }) {
  const { w, h, svg } = variant;
  if (svg) return <FigmaSvg svg={svg} width={+(w * scale).toFixed(2)} height={+(h * scale).toFixed(2)} />;
  return (
    <div className="live" style={{ width: w * scale, minHeight: h * scale, height: scale < 1 ? h * scale : undefined }}>
      <div style={{ width: w, transform: scale === 1 ? undefined : `scale(${scale})` }}>{(item.render || demoFor(item).render)(parseVariant(variant.name))}</div>
    </div>
  );
}

export function Icon({ name }) {
  const Drawing = Icons[iconExport('Icons/' + name)];
  return <Drawing />;
}

// Says that an icon's SVG was copied. The outer element stays, so screen readers hear the change.
export function SvgCopied({ state }) {
  return (
    <div className="toast" role="status">
      {state && <Toast role="presentation" type={state === 'Copied' ? 'Success' : 'Error'}>{state === 'Copied' ? 'SVG copied' : 'SVG not copied. Try again.'}</Toast>}
    </div>
  );
}

// Components mount when they scroll into view, so their entrance is seen and long lists stay light.
function useSeen() {
  const box = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && (setSeen(true), observer.disconnect()), { rootMargin: '40px' });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  return [box, seen];
}

// Small sets show as many variants as fit. Oversized ones keep a readable scale and fade at the edge.
export function Preview({ item, variants, width = 300, height = 190, least = 0.5 }) {
  const [box, seen] = useSeen();
  let shown = 1;
  let scale = 1;
  let edges = '';
  if (variants.length > 1 && variants.every(({ w, h }) => w <= 170 && h <= 64)) {
    const gap = 14;
    const rowHeight = Math.max(...variants.map(({ h }) => h)) + gap;
    const maxRows = Math.max(1, Math.floor((height + gap) / rowHeight));
    let x = 0;
    let row = 0;
    shown = 0;
    for (const { w } of variants) {
      if (x + w + gap > width + gap) {
        row++;
        x = 0;
      }
      if (row >= maxRows || shown >= 9) break;
      x += w + gap;
      shown++;
    }
  } else {
    const { w, h } = variants[0];
    scale = Math.max(Math.min(1, width / w, height / h), least);
    edges = (w * scale > width + 4 ? ' x' : '') + (h * scale > height + 4 ? ' y' : '');
  }
  return (
    <div className={'pv' + edges} ref={box} inert>
      {seen && variants.slice(0, shown).map((v) => <Live key={v.name} item={item} variant={v} scale={scale} />)}
    </div>
  );
}
