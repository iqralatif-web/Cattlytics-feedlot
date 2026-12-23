import { IconButton } from '../Actions/IconButton.jsx';
import { Menu } from '../Forms/Menu.jsx';
import { CaretSmall, Plus, RanchManagement, Tick } from '../Icons';
import { cx, useListbox } from '../shared.jsx';

export function RanchOption({ name, organization, selected = false, highlighted, ...props }) {
  return (
    <div role="option" aria-selected={selected} className={cx('cl-ranch-option', highlighted && 'is-active')} {...props}>
      <span>
        <b>{name}</b>
        <small>{organization}</small>
      </span>
      {selected && <Tick size={20} />}
    </div>
  );
}

// A ranch is { name, organization }. current is one of ranches.
export function RanchSwitcher({ ranches, current, onChange, onAdd }) {
  const list = useListbox({ count: ranches.length, onPick: (i) => onChange(ranches[i]) });
  return (
    <div className="cl-ranches">
      <div className="cl-ranch" ref={list.box}>
        <button {...list.trigger} aria-label={`Ranch: ${current.name}`} title={current.name}>
          <RanchManagement size={20} />
          <span>{current.name}</span>
          <CaretSmall size={16} />
        </button>
        {list.open && (
          <Menu aria-label="Ranches">
            {ranches.map((r, i) => (
              <RanchOption key={r.name} name={r.name} organization={r.organization} selected={r === current} highlighted={i === list.active} {...list.option(i)} />
            ))}
          </Menu>
        )}
      </div>
      <IconButton icon={Plus} label="Add Ranch" title="Add Ranch" onClick={onAdd} />
    </div>
  );
}
