import { useRef } from 'react';
import { Back, Scheduler } from '../Icons';
import { useValue } from '../shared.jsx';
import { Field } from './Field.jsx';

const show = (iso) => iso.replace(/^(\d+)-(\d+)-(\d+)$/, '$2/$3/$1');

// Figma has no open calendar, so the browser's own date picker opens.
function DatePart({ value, onChange, placeholder, label, min, max, input }) {
  return (
    <span className={value ? 'cl-date' : 'cl-date is-empty'}>
      {value ? show(value) : placeholder}
      <input ref={input} type="date" aria-label={label} value={value} min={min} max={max} onChange={(e) => onChange(e.target.value)} onClick={(e) => e.currentTarget.showPicker?.()} />
    </span>
  );
}

const openPicker = (input) => {
  input.current.focus();
  input.current.showPicker?.();
};

// Type: Single takes an ISO date ("2024-12-08"). Range takes a pair of them.
export function InputDate({ type = 'Single', label, helper, error, required, value, defaultValue, onChange, startPlaceholder = 'Start date', endPlaceholder = 'End Date', placeholder = 'mm/dd/yyyy' }) {
  const range = type === 'Range';
  const [current, change] = useValue(value, defaultValue ?? (range ? ['', ''] : ''), onChange);
  const input = useRef(null);
  return (
    <Field label={label} helper={helper} error={error} required={required}>
      {range ? (
        <span className="cl-date-range">
          <DatePart input={input} label={`${label}, start`} value={current[0]} max={current[1]} placeholder={startPlaceholder} onChange={(v) => change([v, current[1]])} />
          <Back size={16} />
          <DatePart label={`${label}, end`} value={current[1]} min={current[0]} placeholder={endPlaceholder} onChange={(v) => change([current[0], v])} />
        </span>
      ) : (
        <DatePart input={input} label={label} value={current} placeholder={placeholder} onChange={change} />
      )}
      <button type="button" aria-label="Open calendar" onClick={() => openPicker(input)}>
        <Scheduler />
      </button>
    </Field>
  );
}
