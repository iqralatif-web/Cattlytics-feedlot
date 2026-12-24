import { useEffect, useRef, useState } from 'react';
import { Backdrop, Icons, InputSearch, Modal, SIDEBAR_ITEMS, SidebarItem, SidebarLogo } from '../components';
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
  // The item whose icon is being chosen, and the key of the one whose name is being typed.
  const [asking, setAsking] = useState(null);
  const [naming, setNaming] = useState(null);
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
  const edit = (item) => onChange({ side: own.map((o) => (o.key === item.key ? item : o)) });
  const add = () => {
    const item = { key: crypto.randomUUID(), label: 'New item', icon: 'Dashboard' };
    // Next to the highlighted item, where it can be seen in a long menu.
    const at = own.findIndex((o) => o.key === active);
    onChange({ side: own.toSpliced(at < 0 ? own.length : at + 1, 0, item) });
    setNaming(item.key);
  };
  // The menu listens as a whole, so the gaps between the items take a drop too.
  const onDragOver = (e) => {
    if (!e.dataTransfer.types.includes(MOVED)) return;
    e.preventDefault();
    const { top, bottom } = side.current.getBoundingClientRect();
    if (e.clientY < top + 40) side.current.scrollTop -= 12;
    if (e.clientY > bottom - 80) side.current.scrollTop += 12;
    const boxes = [...side.current.querySelectorAll('.side-item')].map((o) => o.getBoundingClientRect());
    setTarget(boxes.filter((o) => e.clientY > o.top + o.height / 2).length);
  };
  const onDrop = (e) => {
    const from = own.findIndex((o) => o.key === e.dataTransfer.getData(MOVED));
    setTarget(null);
    if (from < 0) return;
    e.preventDefault();
    if (target !== from && target !== from + 1) onChange({ side: moveTo(own, from, target) });
  };
  const onKeyDown = (e, item, at) => {
    if (e.target !== e.currentTarget) return;
    const by = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (by) onChange({ side: moveTo(own, at, by > 0 ? at + 2 : at - 1) });
    else if (e.key === 'Enter' || e.key === ' ') item.key === active ? setNaming(item.key) : select(item.key);
    else if (e.key === 'Delete' || e.key === 'Backspace') remove(at);
    else return;
    e.preventDefault();
  };

  return (
    <div className="tpl-side" ref={side} onDragOver={onDragOver} onDragLeave={(e) => side.current.contains(e.relatedTarget) || setTarget(null)} onDrop={onDrop}>
      <nav className="cl-sidebar" aria-label="Main">
        <SidebarLogo />
        {own.map((item, at) => (
          <div
            key={item.key}
            className={'side-item' + (item.key === active ? ' on' : '') + (target === at ? ' before' : '') + (target === own.length && at === own.length - 1 ? ' after' : '')}
            role="group"
            tabIndex={0}
            draggable={naming !== item.key}
            aria-label={item.label}
            aria-current={item.key === active ? 'page' : undefined}
            title={item.key === active ? 'Click to change the name' : item.label}
            onClick={(e) => {
              if (item.key !== active) return select(item.key);
              // The icon's button leaves the pointer to the row: on a phone, taps on a small name would snap to it.
              const { left, width } = e.currentTarget.getBoundingClientRect();
              if (e.clientX - left < width * 0.29) setAsking(item);
              else setNaming(item.key);
            }}
            onKeyDown={(e) => onKeyDown(e, item, at)}
            onDragStart={(e) => {
              e.dataTransfer.setData(MOVED, item.key);
              e.dataTransfer.effectAllowed = 'move';
            }}
            onDragEnd={() => setTarget(null)}
          >
            <div inert><SidebarItem label={item.label} icon={drawing(item.icon)} state={item.key === active ? 'Active' : 'Default'} /></div>
            {item.key === active && <button className="side-icon" title="Change the icon" aria-label={`Change the icon of ${item.label}`} onClick={(e) => { e.stopPropagation(); setAsking(item); }} />}
            {naming === item.key && <NameInput name={item.label} onClose={(label) => { setNaming(null); if (label && label !== item.label) edit({ ...item, label }); }} />}
            <button className="bin pen" title={`Rename ${item.label}`} aria-label={`Rename ${item.label}`} onClick={(e) => { e.stopPropagation(); setNaming(item.key); }}><Icon name="Edit Line" /></button>
            <DeleteButton name={item.label} onDelete={() => remove(at)} />
          </div>
        ))}
        <button className="side-add" onClick={add}>
          <Icon name="Plus" />
          Add item
        </button>
      </nav>
      {asking && <IconDialog item={asking} icons={icons} onSave={(icon) => { edit({ ...asking, icon }); setAsking(null); }} onClose={() => setAsking(null)} />}
    </div>
  );
}

// Typed where the name stands. An empty name keeps the old one.
function NameInput({ name, onClose }) {
  const input = useRef(null);
  const done = useRef(false);
  const finish = (label, back) => {
    if (done.current) return;
    done.current = true;
    if (back) input.current.parentElement.focus();
    onClose(label);
  };
  useEffect(() => {
    input.current.focus();
    input.current.select();
  }, []);
  return (
    <input
      ref={input}
      className="side-name"
      aria-label="Name"
      maxLength={MAX_TEXT}
      enterKeyHint="done"
      defaultValue={name}
      onClick={(e) => e.stopPropagation()}
      onBlur={(e) => finish(e.target.value.trim())}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') finish(e.target.value.trim(), true);
        if (e.key === 'Escape') finish('', true);
      }}
    />
  );
}

function IconDialog({ item, icons, onSave, onClose }) {
  const [icon, setIcon] = useState(item.icon);
  const [filter, setFilter] = useState('');
  const grid = useRef(null);
  useEffect(() => {
    grid.current.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
  }, []);
  const title = `Icon of ${item.label}`;
  return (
    <Backdrop label={title} onClose={onClose}>
      <Modal title={title} primaryAction="Save" onPrimary={() => onSave(icon)} secondaryAction="Cancel" onSecondary={onClose}>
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
