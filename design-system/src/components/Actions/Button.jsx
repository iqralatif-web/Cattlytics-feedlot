import { cx, drawIcon, kebab } from '../shared.jsx';

// Type: Primary, Secondary, Tertiary, Destructive. Size: Large, Medium, Small. State: Default, Pressed, Disabled, Unavailable.
export function Button({ type = 'Primary', size = 'Large', state = 'Default', icon, className, children, ...props }) {
  return (
    <button type="button" className={cx('cl-button', `is-${kebab(type)}`, `is-${kebab(size)}`, `is-${kebab(state)}`, className)} disabled={state === 'Disabled' || state === 'Unavailable'} {...props}>
      {drawIcon(icon, 20)}
      {children}
    </button>
  );
}
