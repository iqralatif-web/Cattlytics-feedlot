import { Close } from '../Icons';

// Leave out onClose to hide the close button.
export function TrialBanner({ children, onClose }) {
  return (
    <div className="cl-trial" role="status">
      <span>{children}</span>
      {onClose && <button type="button" aria-label="Close" onClick={onClose}><Close size={20} /></button>}
    </div>
  );
}
