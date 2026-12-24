import { dashes } from './chart.js';

export const LEFT = 56;
export const RIGHT = 574;
export const TOP = 56;
export const WIDTH = 558;

// In a narrow chart, only every second or third label fits.
export const labelStep = (column) => Math.ceil(30 / column);

const round = (n) => +n.toFixed(6);

// The card, title and value axis shared by the range, area and stacked bar charts. Children draw with y(value).
// A smaller `width` narrows the drawing and keeps its text size, for cards in a tight row.
export function Plot({ title, summary, base, height, min = 0, max, step, format = String, dash, baseline, legend, width = WIDTH, children }) {
  const right = 16 + width;
  const y = (value) => base - ((value - min) / (max - min)) * (base - TOP);
  const ticks = Array.from({ length: Math.floor(round((max - min) / step)) + 1 }, (_, i) => round(min + i * step));
  return (
    <div className="cl-chart is-plot">
      <b>{title}</b>
      <svg viewBox={`16 40 ${width} ${height}`} role="img" aria-label={`${title}. ${summary}`}>
        {ticks.map((tick) => (
          <g key={tick}>
            <path d={`M${LEFT} ${y(tick)}H${right}`} stroke={baseline && tick === min ? '#D9DADD' : '#E9EAED'} {...(dash && !(baseline && tick === min) && dashes(right - LEFT, ...dash))} />
            <text x="48" y={y(tick) + 4.11} textAnchor="end">{format(tick)}</text>
          </g>
        ))}
        {children(y)}
      </svg>
      {legend}
    </div>
  );
}

export function Dot({ x, y }) {
  return <circle cx={x} cy={y} r="4.8" fill="#1F9A63" stroke="#fff" strokeWidth="1.6" />;
}
