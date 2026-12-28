import { Plus, SetToReference } from '../Icons';
import { cx, drawIcon, kebab } from '../shared.jsx';
import apple from './images/apple.png';
import google from './images/google.png';
import { Assistant } from './icons.jsx';
import { MobileHomeIndicator } from './Navigation.jsx';

// Type: Primary, Secondary, Outline, Danger, White, Disabled. Size: Large, Small.
export function MobileButton({ type = 'Primary', size = 'Large', className, children, ...props }) {
  return <button type="button" className={cx('cl-m-button', `is-${kebab(type)}`, size === 'Small' && 'is-small', className)} disabled={type === 'Disabled'} {...props}>{children}</button>;
}

export function MobileSyncButton({ children = 'Sync Now', ...props }) {
  return <button type="button" className="cl-m-sync" {...props}><SetToReference size={20} />{children}</button>;
}

export function MobileFloatingButton({ icon = Plus, children, ...props }) {
  return <button type="button" className="cl-m-floating" {...props}>{drawIcon(icon, 20)}{children}</button>;
}

export function MobileTextLink({ children = 'View All', ...props }) {
  return <button type="button" className="cl-m-link" {...props}>{children}</button>;
}

// Provider: Google, Apple.
export function MobileSocialButton({ provider = 'Google', label = 'Sign in with', ...props }) {
  return <button type="button" className="cl-m-social" {...props}>{label}<img src={provider === 'Apple' ? apple : google} alt={provider} height="20" /></button>;
}

export function MobileAssistantButton({ label = 'Open the assistant', ...props }) {
  return <button type="button" className="cl-m-assistant" aria-label={label} {...props}><Assistant /></button>;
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
