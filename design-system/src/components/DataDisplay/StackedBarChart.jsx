import { stack } from './chart.js';
import { labelStep, LEFT, Plot, TOP, WIDTH } from './Plot.jsx';

const COLORS = ['#188856', '#4DB682', '#99D3B4'];
const BASE = 246;

// Three series, as in Figma, from the bottom up. A row is { label, values: [first, second, third] }.
export function StackedBarChart({ title, series, data, max, step, format = String, width = WIDTH }) {
  const column = (16 + width - LEFT) / data.length;
  const bar = Math.min(28, column * 0.65);
  const legend = <footer>{series.map((name, i) => <span key={name}><i style={{ background: COLORS[i] }} />{name}</span>)}</footer>;
  const summary = data.map((o) => `${o.label}: ${series.map((s, i) => `${s} ${format(o.values[i])}`).join(', ')}`).join('. ');
  return (
    <Plot width={width} title={title} summary={summary} base={BASE} height={238} max={max} step={step} format={format} dash={[4, 4]} baseline legend={legend}>
      {(y) => (
        <>
          <path d={`M${LEFT} ${TOP}V${BASE}`} stroke="#E9EAED" />
          {data.map((o, i) => {
            const x = LEFT + i * column + column / 2 - bar / 2;
            return (
              <g key={o.label}>
                <g className="cl-bar" style={{ '--i': i }}>
                  {stack(o.values).map(({ from, to, top }, s) => {
                    const h = y(from) - y(to);
                    const r = top ? Math.min(6, h) : 0;
                    return h > 0 && <path key={s} fill={COLORS[s]} d={`M${x} ${y(from)}v${r - h}a${r} ${r} 0 0 1 ${r} ${-r}h${bar - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - r}Z`} />;
                  })}
                </g>
                {i % labelStep(column) === 0 && <text x={x + bar / 2} y="266.11" textAnchor="middle">{o.label}</text>}
              </g>
            );
          })}
        </>
      )}
    </Plot>
  );
}
