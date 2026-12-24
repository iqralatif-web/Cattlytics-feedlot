import { DownChevron } from '../Icons';
import { useListbox, useValue } from '../shared.jsx';
import { Field } from './Field.jsx';
import { Menu, Option } from './Menu.jsx';

// Shows the first two choices as chips and counts the rest.
export function MultiSelect({ label, options, value, defaultValue = [], onChange, placeholder = 'Select', helper, error, required, disabled }) {
  const [current, change] = useValue(value, defaultValue, onChange);
  const toggle = (o) => change(current.includes(o) ? current.filter((x) => x !== o) : [...current, o]);
  const list = useListbox({ count: options.length, onPick: (i) => toggle(options[i]), disabled, multiple: true });
  return (
    <div className="cl-dropdown" ref={list.box}>
      <Field label={label} helper={helper} error={error} required={required} state={disabled ? 'Disabled' : undefined}>
        <button {...list.trigger} aria-label={label}>
          <span className={current.length ? 'cl-multi' : 'is-placeholder'}>
            {current.length ? current.slice(0, 2).map((o) => <b key={o}>{o}</b>) : placeholder}
            {current.length > 2 && <span>+{current.length - 2} more</span>}
          </span>
          <DownChevron />
        </button>
      </Field>
      {list.open && (
        <Menu aria-label={label} aria-multiselectable="true">
          {options.map((o, i) => <Option key={o} label={o} showCheckbox selected={current.includes(o)} active={i === list.active} {...list.option(i)} />)}
        </Menu>
      )}
    </div>
  );
}
