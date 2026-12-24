import { Sort, SortAscending } from '../Icons';
import { cx } from '../shared.jsx';

// State: Default or Selected.
export function SortControl({ label, state = 'Default', ...props }) {
  const selected = state === 'Selected';
  return (
    <button type="button" className={cx('cl-sort', selected && 'is-selected')} aria-pressed={selected} {...props}>
      {label}
      <Sort size={20} color="currentColor" />
    </button>
  );
}

export function SortOrder({ label, ...props }) {
  return (
    <button type="button" className="cl-sort is-order" {...props}>
      {label}
      <SortAscending size={20} />
    </button>
  );
}
