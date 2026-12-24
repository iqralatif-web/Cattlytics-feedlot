import { cx, useListbox, useValue } from '../shared.jsx';

// State: Default or Highlighted.
export function FilterOption({ label, state = 'Default', ...props }) {
  return (
    <div role="option" className={cx('cl-filter-option', state === 'Highlighted' && 'is-highlighted')} {...props}>
      {label}
    </div>
  );
}

export function FilterDropdown({ options, value, defaultValue = '', onChange, placeholder, defaultOpen }) {
  const [current, change] = useValue(value, defaultValue, onChange);
  const list = useListbox({ count: options.length, onPick: (i) => change(options[i]), defaultOpen });
  return (
    <div className="cl-filter" ref={list.box}>
      <button {...list.trigger} aria-label={placeholder}>
        <span className={current ? undefined : 'is-placeholder'}>{current || placeholder}</span>
        <svg width="9" height="5" viewBox="0 0 9 5" aria-hidden="true"><path d="M0 0H9L4.5 5L0 0Z" fill="currentColor" /></svg>
      </button>
      {list.open && (
        <div role="listbox" aria-label={placeholder}>
          {options.map((o, i) => <FilterOption key={o} label={o} aria-selected={o === current} state={i === list.active ? 'Highlighted' : 'Default'} {...list.option(i)} />)}
        </div>
      )}
    </div>
  );
}
