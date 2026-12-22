const COLORS = ['#25A96D', '#FFC069'];
const TOP = 12;
const BASE = 212;

// Two series, as in Figma. A row is { label, values: [income, expenses] }. The axis runs from 0 to max.
export function BarChart({ title, series, data, max, steps = 4, format = String }) {
  const slot = 82;
  const height = (v) => Math.max(0, Math.min(1, v / max)) * (BASE - TOP);
  return (
    <div className="cl-chart is-bar">
      <header>
        <b>{title}</b>
        <span>{series.map((name, i) => <span key={name}><i style={{ background: COLORS[i] }} />{name}</span>)}</span>
      </header>
      <svg viewBox="0 0 556 244" role="img" aria-label={`${title}. ${data.map((o) => `${o.label}: ${series.map((s, i) => `${s} ${format(o.values[i])}`).join(', ')}`).join('. ')}`}>
        {Array.from({ length: steps + 1 }, (_, i) => {
          const y = TOP + (i * (BASE - TOP)) / steps;
          return (
            <g key={i}>
              <rect x="48" y={y} width="510" height="1" fill="#E9EAED" />
              <text y={y + 4.11}>{format(max - (i * max) / steps)}</text>
            </g>
          );
        })}
        {data.map((o, i) => {
          const x = 72 + i * ((slot * 6) / data.length);
          return (
            <g key={o.label} style={{ '--i': i }}>
              {o.values.map((v, s) => {
                const h = height(v);
                const r = Math.min(8, h);
                return h > 0 && <path key={s} className="cl-bar" fill={COLORS[s]} d={`M${x + s * 16} ${BASE}v${-(h - r)}a8 ${r} 0 0 1 16 0v${h - r}Z`} />;
              })}
              <text x={x + 7} y="236.11">{o.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
