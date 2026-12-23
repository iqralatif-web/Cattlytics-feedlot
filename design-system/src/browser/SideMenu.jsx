import { useEffect, useRef, useState } from 'react';
import { Backdrop, Icons, InputSearch, InputText, Modal, SIDEBAR_ITEMS, SidebarItem } from '../components';
import { DeleteButton, useParts } from './BuilderFrame.jsx';
import { iconExport } from './demos.jsx';
import { Icon } from './Figma.jsx';
import { matchesName } from './library.js';
import { MAX_TEXT, moveTo } from './screen.js';

const MOVED = 'application/x-cattlytics-menu';
export const drawing = (name) => Icons[iconExport('Icons/' + name)] || Icons.Dashboard;

// The template's own side menu. Until someone changes it, it has the items of the library's Sidebar.
export function SideMenu({ items, active, onChange }) {
  const { listed } = useParts();
  const icons = listed.filter((o) => o.category === 'Icons');
  const side = useRef(null);
  const [asking, setAsking] = useState(null);
  const [target, setTarget] = useState(null);
  const own = items || SIDEBAR_ITEMS.map(({ label, icon }) => ({ key: label, label, icon: icons.find((o) => drawing(o.name.slice('Icons/'.length)) === icon)?.name.slice('Icons/'.length) }));

  useEffect(() => {
    const top = side.current.querySelector('[aria-current]')?.offsetTop;
    if (top > side.current.clientHeight - 100) side.current.scrollTop = top - side.current.clientHeight / 2;
  }, []);

  const select = (key) => key !== active && onChange({ menu: key });
  const remove = (at) => {
    const side = own.toSpliced(at, 1);
    onChange({ side, ...(own[at].key === active && { menu: side[Math.min(at, side.length - 1)]?.key ?? '' }) });
  };
  const save = (item) => {
    if (own.some((o) => o.key === item.key)) onChange({ side: own.map((o) => (o.key === item.key ? item : o)) });
    else {
      // Next to the highlighted item, where it can be seen in a long menu.
      const at = own.findIndex((o) => o.key === active);
      onChange({ side: own.toSpliced(at < 0 ? own.length : at + 1, 0, item) });
    }
    setAsking(null);
  };
  const onDragOver = (e, at) => {
    if (!e.dataTransfer.types.includes(MOVED)) return;
    e.preventDefault();
    const box = e.currentTarget.getBoundingClientRect();
    setTarget(at + (e.clientY > box.top + box.height / 2 ? 1 : 0));
  };
  const onKeyDown = (e, item, at) => {
    if (e.target !== e.currentTarget) return;
    const by = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (by) onChange({ side: moveTo(own, at, by > 0 ? at + 2 : at - 1) });
    else if (e.key === 'Enter' || e.key === ' ') item.key === active ? setAsking(item) : select(item.key);
    else if (e.key === 'Delete' || e.key === 'Backspace') remove(at);
    else return;
    e.preventDefault();
  };

  return (
    <div className="tpl-side" ref={side}>
      <nav className="cl-sidebar" aria-label="Main">
        {own.map((item, at) => (
          <div
            key={item.key}
            className={'side-item' + (item.key === active ? ' on' : '') + (target === at ? ' before' : '') + (target === own.length && at === own.length - 1 ? ' after' : '')}
            role="group"
            tabIndex={0}
            draggable
            aria-label={item.label}
            aria-current={item.key === active ? 'page' : undefined}
            title={item.key === active ? 'Click to change the name or icon' : undefined}
            onClick={() => (item.key === active ? setAsking(item) : select(item.key))}
            onKeyDown={(e) => onKeyDown(e, item, at)}
            onDragStart={(e) => {
              e.dataTransfer.setData(MOVED, item.key);
              e.dataTransfer.effectAllowed = 'move';
            }}
            onDragOver={(e) => onDragOver(e, at)}
            onDragEnd={() => setTarget(null)}
            onDrop={(e) => {
              const from = own.findIndex((o) => o.key === e.dataTransfer.getData(MOVED));
              setTarget(null);
              if (from < 0) return;
              e.preventDefault();
              if (target !== from && target !== from + 1) onChange({ side: moveTo(own, from, target) });
            }}
          >
            <div inert><SidebarItem label={item.label} icon={drawing(item.icon)} state={item.key === active ? 'Active' : 'Default'} /></div>
            <DeleteButton name={item.label} onDelete={() => remove(at)} />
          </div>
        ))}
        <button className="side-add" onClick={() => setAsking({ key: crypto.randomUUID(), label: '', icon: 'Dashboard' })}>
          <Icon name="Plus" />
          Add item
        </button>
      </nav>
      {asking && <MenuItemDialog item={asking} isNew={!own.some((o) => o.key === asking.key)} icons={icons} onSave={save} onClose={() => setAsking(null)} />}
    </div>
  );
}

function MenuItemDialog({ item, isNew, icons, onSave, onClose }) {
  const [label, setLabel] = useState(item.label);
  const [icon, setIcon] = useState(item.icon);
  const [filter, setFilter] = useState('');
  const grid = useRef(null);
  useEffect(() => {
    grid.current.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
  }, []);
  const title = isNew ? 'Add menu item' : 'Edit menu item';
  const done = () => label.trim() && onSave({ ...item, label: label.trim(), icon });
  return (
    <Backdrop label={title} onClose={onClose}>
      <Modal title={title} primaryAction={isNew ? 'Add' : 'Save'} onPrimary={done} secondaryAction="Cancel" onSecondary={onClose}>
        <form onSubmit={(e) => { e.preventDefault(); done(); }}>
          <InputText label="Name" autoFocus maxLength={MAX_TEXT} value={label} onChange={(e) => setLabel(e.target.value)} onFocus={(e) => e.target.select()} />
        </form>
        <InputSearch placeholder="Search icons" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <div className="icon-pick" ref={grid} role="group" aria-label="Icon">
          {icons.filter((o) => !filter.trim() || matchesName(o, filter)).map((o) => {
            const name = o.name.slice('Icons/'.length);
            return <button key={o.id} title={name} aria-label={name} aria-pressed={name === icon} onClick={() => setIcon(name)}><Icon name={name} /></button>;
          })}
        </div>
      </Modal>
    </Backdrop>
  );
}
