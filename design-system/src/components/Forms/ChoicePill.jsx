import { Tick } from '../Icons';

// Control: Checkbox or Radio.
export function ChoicePill({ control = 'Checkbox', label, ...props }) {
  return (
    <label className="cl-pill">
      <input type={control.toLowerCase()} {...props} />
      {control === 'Checkbox' ? <Tick size={16} /> : <i />}
      {label}
    </label>
  );
}
