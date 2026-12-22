import { useId } from 'react';
import { DownCaret } from '../Icons';
import { smoothPath } from './chart.js';
import { FIGMA_AREA, FIGMA_DOTS, FIGMA_HIGHLIGHT, FIGMA_LINE } from './lineChartFigma.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
const BASE = 267;

function plotFor(data, max, threshold) {
  const step = 1069 / Math.max(1, data.length - 1);
  const points = data.map((o, i) => [101 + i * step, BASE - (o.value / max) * (BASE - 97)]);
  // The line runs one step past both ends and the plot area clips it.
  const [first, last] = [points[0], points.at(-1)];
  const line = smoothPath([[first[0] - step, first[1]], ...points, [last[0] + step, last[1]]]);
  return { line, area: `${line}V${BASE}H${first[0] - step}Z`, dots: points.map(([x, y], i) => [x, y, data[i].value > threshold]) };
}

// Without data it draws the Figma example. A data row is { label, value }. Values above the threshold get a red dot.
export function LineChart({ title, value, period, location, onPeriod, onLocation, data, max = 25, threshold = 19, unit = 'mm' }) {
  const id = useId();
  const plot = data?.length ? plotFor(data, max, threshold) : { line: FIGMA_LINE, area: FIGMA_AREA, dots: FIGMA_DOTS };
  const limit = data?.length ? BASE - (threshold / max) * (BASE - 97) : 137.75;
  const labels = data?.length ? data.map((o) => o.label) : DAYS;
  return (
    <div className="cl-chart is-line">
      <header>
        <span>
          <small>{title}</small>
          <b>{value}</b>
        </span>
        <span>
          {period && <button type="button" onClick={onPeriod}>{period}<DownCaret size={16} /></button>}
          {location && <button type="button" onClick={onLocation}>{location}<DownCaret size={16} /></button>}
        </span>
      </header>
      <svg viewBox="17 77 1184 223" role="img" aria-label={`${title}, ${value}`}>
        <defs>
          <linearGradient id={`${id}a`} x1="683" y1="152" x2="683" y2="267" gradientUnits="userSpaceOnUse"><stop stopColor="#34C188" /><stop offset="1" stopColor="#34C188" stopOpacity="0" /></linearGradient>
          <linearGradient id={`${id}b`} x1="636" y1={limit - 59.75} x2="636" y2={limit + 31.25} gradientUnits="userSpaceOnUse"><stop stopColor="#F5222D" stopOpacity="0" /><stop offset="1" stopColor="#F5222D" /></linearGradient>
          <clipPath id={`${id}c`}><rect x="67" y={limit} width="1136" height="161" /></clipPath>
          <clipPath id={`${id}d`}><rect x="67" y="0" width="1136" height={data?.length ? limit : 300} /></clipPath>
        </defs>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const tick = max - (i * max) / 5;
          return <text key={i} x="21" y={93.11 + i * 35.6}>{tick ? `${tick} ${unit}` : 0}</text>;
        })}
        {labels.map((label, i) => <text key={label} x={91 + (i * 1089) / Math.max(1, labels.length - 1)} y="292.11" textAnchor="middle">{label}</text>)}
        <path d="M67.5 77V279M67 268H1201" stroke="#D9D9D9" strokeDasharray="3 3" />
        <g className="cl-line-plot">
          <g clipPath={`url(#${id}c)`}>
            <path d={plot.line} stroke="#1F9A63" strokeWidth="2" fill="none" />
            <path d={plot.area} fill={`url(#${id}a)`} fillOpacity=".1" />
          </g>
          {/* the part above the threshold is red */}
          <path d={data?.length ? plot.line : FIGMA_HIGHLIGHT} stroke="#F5222D" strokeWidth="2" fill="none" clipPath={`url(#${id}d)`} />
          {plot.dots.map(([x, y, high], i) => <circle key={i} cx={x} cy={y} r="4.8" fill={high ? '#F5222D' : '#1F9A63'} stroke="#FAFAFA" strokeWidth="1.6" />)}
        </g>
        <path d={`M67 ${limit}H1203`} stroke="#F5222D" strokeWidth=".5" strokeDasharray="3 3" />
        <rect x="67" y={limit - 59.75} width="1136" height="60" fill={`url(#${id}b)`} fillOpacity=".1" />
      </svg>
    </div>
  );
}
