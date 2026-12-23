import { Tick } from '../Icons';

// For choosing several. Pass type="radio" and a shared name to allow only one.
export function ChoicePill({ label, ...props }) {
  return (
    <label className="cl-pill">
      <input type="checkbox" {...props} />
      <Tick size={16} />
      {label}
    </label>
  );
}
