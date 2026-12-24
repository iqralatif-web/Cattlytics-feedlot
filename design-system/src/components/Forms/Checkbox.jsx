import { Tick } from '../Icons';
import { cx } from '../shared.jsx';

// Shape: Square or Round.
export function Checkbox({ shape = 'Square', ...props }) {
  const round = shape === 'Round';
  return (
    <span className={cx('cl-check', round && 'is-round')}>
      <input type="checkbox" {...props} />
      <Tick size={round ? 16.8 : 11.2} />
    </span>
  );
}

export function CheckboxField({ label, ...props }) {
  return (
    <label className="cl-check-field">
      <Checkbox {...props} />
      {label}
    </label>
  );
}
