import { useValue } from '../shared.jsx';

// Two native sliders share one track.
export function RangeSlider({ min = 0, max = 100, value, defaultValue = [min, max], onChange, label = 'Range' }) {
  const [[from, to], change] = useValue(value, defaultValue, onChange);
  const at = (v) => `${((v - min) / (max - min)) * 100}%`;
  return (
    <div className="cl-range" role="group" aria-label={label} style={{ '--from': at(from), '--to': at(to) }}>
      <i />
      <input type="range" aria-label="From" min={min} max={max} value={from} onChange={(e) => change([Math.min(+e.target.value, to), to])} />
      <input type="range" aria-label="To" min={min} max={max} value={to} onChange={(e) => change([from, Math.max(+e.target.value, from)])} />
      <b>{from}</b>
      <b>{to}</b>
      <span>{min}</span>
      <span>{max}</span>
    </div>
  );
}
