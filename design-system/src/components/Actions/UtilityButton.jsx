import { Back } from '../Icons';
import { cx, drawIcon } from '../shared.jsx';

// State Hover also applies on pointer hover.
export function UtilityButton({ icon = Back, state = 'Default', children, ...props }) {
  return (
    <button type="button" className={cx('cl-utility', state === 'Hover' && 'is-hover')} {...props}>
      {drawIcon(icon, 16)}
      {children}
    </button>
  );
}
