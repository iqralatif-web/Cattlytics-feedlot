import { useId } from 'react';
import { straightPath } from './chart.js';
import { Dot, LEFT, Plot, RIGHT } from './Plot.jsx';

const BASE = 266;

// `values` are spread evenly across the chart. `highlight` is the index of the marked value.
export function AreaChart({ title, labels, values, highlight, max = 100, step = 20, format = String }) {
  const id = useId();
  const column = (RIGHT - LEFT) / labels.length;
  const marked = values[highlight] !== undefined;
  return (
    <Plot title={title} summary={`From ${format(values[0])} to ${format(values.at(-1))}${marked ? `, marked value ${format(values[highlight])}` : ''}`} base={BASE} height={262} max={max} step={step} format={format} dash={[2, 3]} baseline>
      {(y) => {
        const points = values.map((v, i) => [LEFT + (i * (RIGHT - LEFT)) / Math.max(1, values.length - 1), y(v)]);
        const line = straightPath(points);
        return (
          <>
            <linearGradient id={`${id}a`} x1="0" y1={y(Math.max(...values))} x2="0" y2={BASE} gradientUnits="userSpaceOnUse"><stop stopColor="#1F9A63" stopOpacity=".3" /><stop offset="1" stopColor="#1F9A63" stopOpacity="0" /></linearGradient>
            <linearGradient id={`${id}b`} x1={LEFT} y1="0" x2={RIGHT} y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#6EC297" /><stop offset="1" stopColor="#188856" /></linearGradient>
            <g className="cl-line-plot">
              <path d={`${line}V${BASE}H${LEFT}Z`} fill={`url(#${id}a)`} />
              {marked && <path d={`M${points[highlight].join(' ')}V${BASE}`} stroke="#1F9A63" />}
              <path d={line} stroke={`url(#${id}b)`} strokeWidth="2" strokeLinejoin="round" fill="none" />
              {marked && <Dot x={points[highlight][0]} y={points[highlight][1]} />}
            </g>
            {labels.map((label, i) => <text key={label} x={LEFT + (i + 0.5) * column} y="290.11" textAnchor="middle">{label}</text>)}
          </>
        );
      }}
    </Plot>
  );
}
