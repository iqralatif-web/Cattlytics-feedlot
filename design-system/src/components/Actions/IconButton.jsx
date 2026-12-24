import { cx, drawIcon, kebab } from '../shared.jsx';

const LARGE = ['Outline', 'Square', 'Dark', 'Soft'];

// Type: Outline, Filled, Tint, Square, Dark, Plain, Plain Destructive, Soft. Always pass a label for screen readers.
export function IconButton({ type = 'Outline', icon, label, ...props }) {
  return (
    <button type="button" className={cx('cl-icon-button', `is-${kebab(type)}`)} aria-label={label} {...props}>
      {drawIcon(icon, LARGE.includes(type) ? 20 : 16)}
    </button>
  );
}
