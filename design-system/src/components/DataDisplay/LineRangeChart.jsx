import { useId } from 'react';
import { dashes, straightPath } from './chart.js';
import { Dot, LEFT, Plot, RIGHT, TOP } from './Plot.jsx';

const BASE = 266;

// One value per column edge, so there is one more value than labels. `selected` is the index of the highlighted column.
export function LineRangeChart({ title, change, labels, values, selected, min, max, step, format = String }) {
  const id = useId();
  const column = (RIGHT - LEFT) / labels.length;
  const x = (i) => LEFT + i * column;
  return (
    <Plot title={title} summary={`${labels[selected]}: ${format(values[selected])} to ${format(values[selected + 1])}, ${change}`} base={BASE} height={262} min={min} max={max} step={step} format={format}>
      {(y) => {
        const points = values.map((v, i) => [x(i), y(v)]);
        const [from, to] = [points[selected], points[selected + 1]];
        const top = Math.min(from[1], to[1]);
        const width = 48 + (change.length - 2) * 7;
        const middle = (from[0] + to[0]) / 2;
        return (
          <>
            {values.map((_, i) => <path key={i} d={`M${x(i)} ${TOP}V${BASE}`} stroke="#E9EAED" />)}
            {labels.map((label, i) => <text key={label} className={i === selected ? 'is-selected' : undefined} x={x(i) + column / 2} y="290.11" textAnchor="middle">{label}</text>)}
            <linearGradient id={id} x1="0" y1={top} x2="0" y2={BASE} gradientUnits="userSpaceOnUse"><stop stopColor="#1F9A63" stopOpacity=".35" /><stop offset="1" stopColor="#1F9A63" stopOpacity=".05" /></linearGradient>
            <g className="cl-line-plot">
              <path d={`${straightPath([from, to])}V${BASE}H${from[0]}Z`} fill={`url(#${id})`} />
              {[from, to].map(([at]) => <path key={at} d={`M${at} ${TOP}V${BASE}`} stroke="#B6B7B9" {...dashes(BASE - TOP, 4, 4)} />)}
              <path d={straightPath(points)} stroke="#1F9A63" strokeWidth="2" strokeLinejoin="round" fill="none" />
              <Dot x={from[0]} y={from[1]} />
              <Dot x={to[0]} y={to[1]} />
            </g>
            <g className="cl-plot-tip" transform={`translate(${middle - width / 2} ${Math.max(TOP, top - 36)})`}>
              <g>
                <rect width={width} height="24" rx="6" fill="#1B1C1E" />
                <text x="8" y="16.11">{change}</text>
                <path d={to[1] > from[1] ? 'M0 7V17M4 13L0 17L-4 13' : 'M0 17V7M4 11L0 7L-4 11'} transform={`translate(${width - 12})`} stroke="#6EC297" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            </g>
          </>
        );
      }}
    </Plot>
  );
}
