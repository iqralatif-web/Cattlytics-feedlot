import { useRef } from 'react';
import { cx, useValue } from '../shared.jsx';

export function TabItem({ label, state = 'Default', badge, ...props }) {
  const selected = state === 'Selected';
  return (
    <button type="button" role="tab" aria-selected={selected} tabIndex={selected ? 0 : -1} className={cx('cl-tab', selected && 'is-selected')} {...props}>
      {label}
      {badge && <span>{badge}</span>}
    </button>
  );
}

export function Tabs({ items, value, defaultValue = items[0], onChange, ...props }) {
  const [current, select] = useValue(value, defaultValue, onChange);
  const list = useRef(null);
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const i = (items.indexOf(current) + step + items.length) % items.length;
    select(items[i]);
    list.current.children[i].focus();
  };
  return (
    <div className="cl-tabs" role="tablist" ref={list} onKeyDown={onKeyDown} {...props}>
      {items.map((label) => (
        <TabItem key={label} label={label} state={label === current ? 'Selected' : 'Default'} onClick={() => select(label)} />
      ))}
    </div>
  );
}
