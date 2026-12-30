import { Plus, SetToReference } from '../Icons';
import { cx, kebab } from '../shared.jsx';
import apple from './images/apple.png';
import google from './images/google.png';
import { MobileHomeIndicator } from './Navigation.jsx';

// Type: Primary, Secondary, Outline, Danger, White, Disabled. Size: Large, Small.
export function MobileButton({ type = 'Primary', size = 'Large', className, children, ...props }) {
  return <button type="button" className={cx('cl-m-button', `is-${kebab(type)}`, size === 'Small' && 'is-small', className)} disabled={type === 'Disabled'} {...props}>{children}</button>;
}

const LOGOS = { Google: google, Apple: apple };

// Icon: Sync, Add, Google, Apple.
export function MobileButtonWithIcon({ icon = 'Sync', children, ...props }) {
  return (
    <button type="button" className={`cl-m-with-icon is-${kebab(icon)}`} {...props}>
      {icon === 'Sync' && <SetToReference size={20} />}
      {icon === 'Add' && <Plus size={20} />}
      {children}
      {LOGOS[icon] && <img src={LOGOS[icon]} alt={icon} height="20" />}
    </button>
  );
}

export function MobileTextLink({ children = 'View All', ...props }) {
  return <button type="button" className="cl-m-link" {...props}>{children}</button>;
}

// Type: Two Buttons, Cancel and Button, One Button.
export function MobileBottomActions({ type = 'Two Buttons', cancel = 'Cancel', action = 'Save', onCancel, onAction }) {
  return (
    <div className={`cl-m-bottom is-${kebab(type)}`}>
      <div>
        {type === 'Two Buttons' && <MobileButton type="Secondary" onClick={onCancel}>{cancel}</MobileButton>}
        {type === 'Cancel and Button' && <button type="button" onClick={onCancel}>{cancel}</button>}
        <MobileButton onClick={onAction}>{action}</MobileButton>
      </div>
      <MobileHomeIndicator />
    </div>
  );
}

// Type: With Actions, Compact.
export function MobileSelectionBar({ type = 'With Actions', count = 'Selected animals: 2', action = 'Choose Activity', onDeselectAll, onSelectAll, onDelete, onAction }) {
  const full = type === 'With Actions';
  return (
    <div className="cl-m-selection">
      <div>
        <span>{count}</span>
        {full && <button type="button" onClick={onDeselectAll}>Deselect All</button>}
        <button type="button" onClick={onSelectAll}>Select All</button>
        {!full && <button type="button" onClick={onDelete}>Delete</button>}
      </div>
      {full && <div><MobileButton type="Danger" onClick={onDelete}>Delete</MobileButton><MobileButton type="White" onClick={onAction}>{action}</MobileButton></div>}
      <MobileHomeIndicator />
    </div>
  );
}
