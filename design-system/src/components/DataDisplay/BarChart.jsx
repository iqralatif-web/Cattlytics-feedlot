const COLORS = ['#25A96D', '#FFC069'];
const TOP = 12;
const BASE = 212;

// Two series, as in Figma. A row is { label, values: [income, expenses] }. The axis runs from 0 to max. Children go after the legend, such as a year filter.
export function BarChart({ title, series, data, max, steps = 4, format = String, children }) {
  // Figma draws six months with 16 px bars. More months get slimmer bars with a small gap, so the chart stays light.
  const slot = 492 / data.length;
  const bar = Math.min(16, 96 / data.length);
  const gap = data.length > 6 ? 2 : 0;
  const height = (v) => Math.max(0, Math.min(1, v / max)) * (BASE - TOP);
  return (
    <div className="cl-chart is-bar">
      <header>
        <b>{title}</b>
        <span>{series.map((name, i) => <span key={name}><i style={{ background: COLORS[i] }} />{name}</span>)}</span>
        {children}
      </header>
      {/* the key replays the entrance animation when the title changes, such as for another year */}
      <svg key={title} viewBox="0 0 556 244" role="img" aria-label={`${title}. ${data.map((o) => `${o.label}: ${series.map((s, i) => `${s} ${format(o.values[i])}`).join(', ')}`).join('. ')}`}>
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
          const x = 47 + i * slot + (slot - bar * 2 - gap) / 2;
          return (
            <g key={o.label} style={{ '--i': i }}>
              {o.values.map((v, s) => {
                const h = height(v);
                const r = Math.min(bar / 2, h);
                return h > 0 && <path key={s} className="cl-bar" fill={COLORS[s]} d={`M${x + s * (bar + gap)} ${BASE}v${-(h - r)}a${bar / 2} ${r} 0 0 1 ${bar} 0v${h - r}Z`} />;
              })}
              <text x={x + bar + gap / 2 - 9} y="236.11">{o.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
