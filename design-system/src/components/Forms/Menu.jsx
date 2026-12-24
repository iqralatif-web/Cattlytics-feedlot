import { cx } from '../shared.jsx';
import { Checkbox } from './Checkbox.jsx';

export function Option({ label, selected = false, active, showCheckbox, ...props }) {
  return (
    <div role="option" aria-selected={selected} className={cx('cl-option', (selected || active) && 'is-selected')} {...props}>
      {showCheckbox && <Checkbox checked={selected} readOnly tabIndex={-1} aria-hidden="true" />}
      <span>{label}</span>
    </div>
  );
}

export function Menu({ children, ...props }) {
  return (
    <div role="listbox" className="cl-menu" {...props}>
      {children}
    </div>
  );
}
