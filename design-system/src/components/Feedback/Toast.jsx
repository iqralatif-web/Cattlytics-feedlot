import { Close, Tick } from '../Icons';
import { kebab } from '../shared.jsx';

const mark = (d) => <svg width="12" height="12" viewBox="28 28 12 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>;
const ICONS = {
  Success: <Tick size={16} />,
  Error: <Close size={18} />,
  Warning: mark('M34 28.5V35.5M34 39.5V39.51'),
  Info: mark('M34 28.5V28.51M34 32.5V39.5'),
};

// The close button shows when there is an onClose. Where the toast sits and how long it stays are up to the page.
export function Toast({ type = 'Success', onClose, children, ...props }) {
  return (
    <div className={`cl-toast is-${kebab(type)}`} role={type === 'Error' ? 'alert' : 'status'} {...props}>
      <i><span>{ICONS[type]}</span></i>
      <p>{children}</p>
      {onClose && <button type="button" aria-label="Close" onClick={onClose}><Close size={20} /></button>}
    </div>
  );
}
