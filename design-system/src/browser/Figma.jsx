import { createContext, useContext, useId, useMemo } from 'react';
import { svgSize } from './library.js';

export const LibraryContext = createContext(null);

// Draws an SVG exported from Figma. Exports share internal ids, so each copy gets its own prefix.
export function FigmaSvg({ svg, scale = 1 }) {
  const prefix = useId().replace(/[^a-zA-Z0-9]/g, '') + '_';
  const html = useMemo(() => {
    const [w, h] = svgSize(svg);
    return svg
      .replace(/ id="/g, ` id="${prefix}`)
      .replace(/url\(#/g, `url(#${prefix}`)
      .replace(/href="#/g, `href="#${prefix}`)
      .replace(/^<svg width="[\d.]+" height="[\d.]+"/, `<svg aria-hidden="true" width="${+(w * scale).toFixed(2)}" height="${+(h * scale).toFixed(2)}"`);
  }, [svg, scale, prefix]);
  return <span className="fig" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Icon({ name }) {
  const { byName } = useContext(LibraryContext);
  return <FigmaSvg svg={byName['Icons/' + name].variants[0].svg} />;
}

export function Logo() {
  const { byName } = useContext(LibraryContext);
  return <FigmaSvg svg={byName['Foundations/Logo/Default'].variants[0].svg} />;
}

// Small sets show as many variants as fit. Oversized ones keep a readable scale and fade at the edge.
export function Preview({ variants, width = 300, height = 190 }) {
  const sizes = variants.map((v) => svgSize(v.svg));
  if (variants.length > 1 && sizes.every(([w, h]) => w <= 170 && h <= 64)) {
    const gap = 14;
    const rowHeight = Math.max(...sizes.map(([, h]) => h)) + gap;
    const maxRows = Math.max(1, Math.floor((height + gap) / rowHeight));
    let shown = 0;
    let x = 0;
    let row = 0;
    for (const [w] of sizes) {
      if (x + w + gap > width + gap) {
        row++;
        x = 0;
      }
      if (row >= maxRows || shown >= 9) break;
      x += w + gap;
      shown++;
    }
    return (
      <div className="pv">
        {variants.slice(0, shown).map((v) => (
          <FigmaSvg key={v.node} svg={v.svg} />
        ))}
      </div>
    );
  }
  const [w, h] = sizes[0];
  const scale = Math.max(Math.min(1, width / w, height / h), 0.5);
  const edges = (w * scale > width + 4 ? ' x' : '') + (h * scale > height + 4 ? ' y' : '');
  return (
    <div className={'pv' + edges}>
      <FigmaSvg svg={variants[0].svg} scale={scale} />
    </div>
  );
}
