import { useId } from 'react';
import { donutSlices } from './chart.js';

const COLORS = ['#1F9A63', '#1A9DA4', '#FF7F40', '#4371BC', '#FFAC04'];

// An item is { label, value }. Colours repeat after five, because Figma defines five.
export function DonutChart({ items }) {
  const id = useId();
  const color = (i) => COLORS[i % COLORS.length];
  return (
    <div className="cl-donut">
      <svg width="177" height="177" viewBox="0 0 177 177" role="img" aria-label={items.map((o) => o.label).join(', ')}>
        {donutSlices(items.map((o) => o.value)).map((d, i) => (
          <g key={i}>
            <clipPath id={`${id}${i}`}><path d={d} /></clipPath>
            <path d={d} fill={color(i)} stroke="#fff" strokeWidth="4" clipPath={`url(#${id}${i})`} />
          </g>
        ))}
      </svg>
      <ul>
        {items.map((o, i) => (
          <li key={o.label}>
            <i style={{ background: color(i) }} />
            {o.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
