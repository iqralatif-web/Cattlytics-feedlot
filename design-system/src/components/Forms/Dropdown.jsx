import { DownChevron } from '../Icons';
import { useListbox, useValue } from '../shared.jsx';
import { Field } from './Field.jsx';
import { Menu, Option } from './Menu.jsx';

export function Dropdown({ label, options, value, defaultValue = '', onChange, placeholder = 'Select', helper, error, required, disabled, defaultOpen }) {
  const [current, change] = useValue(value, defaultValue, onChange);
  const list = useListbox({ count: options.length, onPick: (i) => change(options[i]), disabled, defaultOpen });
  return (
    <div className="cl-dropdown" ref={list.box}>
      <Field label={label} helper={helper} error={error} required={required} state={disabled ? 'Disabled' : undefined}>
        <button {...list.trigger} aria-label={label}>
          <span className={current ? undefined : 'is-placeholder'}>{current || placeholder}</span>
          <DownChevron />
        </button>
      </Field>
      {list.open && (
        <Menu aria-label={label}>
          {options.map((o, i) => <Option key={o} label={o} selected={o === current} active={i === list.active} {...list.option(i)} />)}
        </Menu>
      )}
    </div>
  );
}
