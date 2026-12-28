import { useState } from 'react';
import { DownCaret, EyeClosed, EyeOpen, MediaLibrary, Scheduler, Search, TagFilled, Tick } from '../Icons';
import { Radio } from '../Forms/Radio.jsx';
import { Toggle } from '../Forms/Toggle.jsx';
import { cx } from '../shared.jsx';

const Label = ({ label, required }) => <span>{label}{required && <i aria-hidden="true">*</i>}</span>;

// Type: Text, Select, Date, Unit, Password. Select takes options.
export function MobileInput({ type = 'Text', label = 'Field label', required = false, placeholder = 'Placeholder', unit = 'Kg', options = [], ...props }) {
  const [shown, setShown] = useState(false);
  const Eye = shown ? EyeOpen : EyeClosed;
  return (
    <label className="cl-m-input">
      <Label label={label} required={required} />
      {type === 'Select' ? (
        <select required={required} {...(props.value === undefined && { defaultValue: '' })} {...props}>
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type === 'Password' && !shown ? 'password' : 'text'} inputMode={type === 'Unit' ? 'decimal' : undefined} required={required} placeholder={placeholder} {...props} />
      )}
      {type === 'Select' && <DownCaret size={20} />}
      {type === 'Date' && <Scheduler size={24} />}
      {type === 'Unit' && <em>{unit}</em>}
      {type === 'Password' && <button type="button" aria-label={shown ? 'Hide password' : 'Show password'} onClick={() => setShown(!shown)}><Eye size={20} /></button>}
    </label>
  );
}

export function MobileTextArea({ label = 'Notes', required = false, ...props }) {
  return <label className="cl-m-input is-area"><Label label={label} required={required} /><textarea required={required} {...props} /></label>;
}

// Background: White, Tinted.
export function MobileSearch({ background = 'White', placeholder = 'Search by tags', ...props }) {
  return <label className={cx('cl-m-search', background === 'Tinted' && 'is-tinted')}><Search size={16} /><input type="search" aria-label={placeholder} placeholder={placeholder} {...props} /></label>;
}

export function MobileRadioCard({ label, ...props }) {
  return <label className="cl-m-radio-card"><Radio {...props} /><span>{label}</span></label>;
}

export function MobileSelectionCheck({ label = 'Select', ...props }) {
  return <span className="cl-m-check"><input type="checkbox" aria-label={label} {...props} /><Tick size={14} /></span>;
}

export function MobileToggleRow({ label, ...props }) {
  return <label className="cl-m-toggle-row"><span>{label}</span><Toggle {...props} /></label>;
}

export function MobileFileUpload({ label = 'File Upload', ...props }) {
  return <label className="cl-m-upload"><MediaLibrary size={24} />{label}<input type="file" {...props} /></label>;
}

export function MobileWeightRow({ tag, unit = 'Kg', ...props }) {
  return (
    <div className="cl-m-weight">
      <span><TagFilled size={16} color="#000" />{tag}</span>
      <label><input inputMode="decimal" aria-label={`Weight of ${tag}`} {...props} />{unit}</label>
    </div>
  );
}
