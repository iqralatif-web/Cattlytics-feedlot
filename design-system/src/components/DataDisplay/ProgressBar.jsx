import { cx } from '../shared.jsx';

// Tone: Primary or Warning.
export function ProgressBar({ value, max = 100, tone = 'Primary', current, capacity }) {
  return (
    <div className={cx('cl-progress', tone === 'Warning' && 'is-warning')}>
      <div role="progressbar" aria-label={capacity} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        <i style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      <span>
        <span>{current}</span>
        <span>{capacity}</span>
      </span>
    </div>
  );
}
