import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Backdrop, InputText, Modal } from '../components';
import { Icon, LibraryContext, Preview } from './Figma.jsx';
import { foldersOf } from './folders.js';
import { matchesName } from './library.js';
import { SCREEN } from './screen.js';
import { partsOf } from './widgets.jsx';

export const NEW = 'application/x-cattlytics-new';
export const label = (item) => item.name.split('/').slice(1).join('/').replace(/\/Default$/, '');
export const UNNAMED = 'Untitled template';
const variantLabel = (name) => name.split(', ').map((p) => p.slice(p.indexOf('=') + 1)).join(', ');

export function useParts() {
  const { items } = useContext(LibraryContext);
  return useMemo(() => partsOf(items), [items]);
}

export const variantOf = (item, name) => item.variants.find((v) => v.name === name) || item.variants[0];

// Changes to what is on the screen, with the steps to go back. The name is not part of it.
export function useSteps(record, onSave) {
  const [past, setPast] = useState([]);
  const change = (patch) => {
    setPast((p) => [...p, Object.fromEntries(Object.keys(patch).map((k) => [k, record[k]]))].slice(-50));
    onSave({ ...record, ...patch });
  };
  const undo = past.length ? () => {
    onSave({ ...record, ...past.at(-1) });
    setPast(past.slice(0, -1));
  } : null;
  return [change, undo];
}

// How much smaller than its real size the screen is shown.
export function useScale(least = 0.4) {
  const area = useRef(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, Math.max(least, entry.contentRect.width / SCREEN.w))));
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);
  return [area, scale];
}

export const VariantSelect = ({ item, shown, onChange }) =>
  item.variants.length > 1 && (
    <select id="piece-variant" aria-label="Variant" value={shown.name} onChange={(e) => onChange(e.target.value)}>
      {item.variants.map((v) => <option key={v.name} value={v.name}>{variantLabel(v.name)}</option>)}
    </select>
  );

// The list beside the screen: folders, and the components of the open one. The filter looks in all of them.
function Picker({ listed, onAdd }) {
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState('');
  const left = useRef('');
  const folders = useMemo(() => foldersOf(listed), [listed]);
  const query = filter.trim();
  const found = query
    ? folders.flatMap((f) => f.items.filter((o) => matchesName(o, query) || matchesName(f, query)))
    : folders.find((f) => f.name === open)?.items;
  return (
    <>
      <label className="field">
        <Icon name="Search" />
        <input id="picker-filter" type="search" placeholder="Filter..." aria-label="Filter the components to add" autoComplete="off" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      {!query && open && (
        <button className="folder-back" autoFocus aria-label={`${open}, back to all folders`} onClick={() => { left.current = open; setOpen(''); }}>
          <Icon name="Left Caret" />
          {open}
        </button>
      )}
      {/* A new list starts at its top. */}
      <div className="parts" key={query ? '?' : open}>
        {found ? (
          <div className="part-grid">
            {found.map((item) => <Part key={item.id} item={item} onAdd={onAdd} />)}
          </div>
        ) : (
          folders.map(({ name, cover }) => (
            <button key={name} className="folder" autoFocus={name === left.current} onClick={() => setOpen(name)}>
              <Thumbnail item={cover} size={48} />
              <span>{name}</span>
              <Icon name="Left Caret" />
            </button>
          ))
        )}
        {found?.length === 0 && <p className="none">No components match "{query}".</p>}
      </div>
    </>
  );
}

const Thumbnail = ({ item, size }) =>
  item.category === 'Icons' ? <div className="pv"><Icon name={item.name.slice('Icons/'.length)} /></div> : <Preview item={item} variants={item.variants.slice(0, 1)} width={size} height={size} least={0.15} />;

// Not a button element: Firefox does not drag those.
const Part = ({ item, onAdd }) => (
  <div
    className="part"
    role="button"
    tabIndex={0}
    draggable
    title={label(item)}
    aria-label={`Add ${label(item)}`}
    onDragStart={(e) => {
      e.dataTransfer.setData(NEW, item.name);
      e.dataTransfer.effectAllowed = 'copy';
    }}
    onClick={() => onAdd(item)}
    onKeyDown={(e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      onAdd(item);
    }}
  >
    <Thumbnail item={item} size={116} />
    <span>{label(item)}</span>
  </div>
);

export const DeleteButton = ({ name, onDelete }) => (
  <button
    className="bin"
    title={`Delete ${name}`}
    aria-label={`Delete ${name}`}
    onPointerDown={(e) => e.stopPropagation()}
    onKeyDown={(e) => e.stopPropagation()}
    onClick={(e) => {
      e.stopPropagation();
      onDelete();
    }}
  >
    <Icon name="Delete" />
  </button>
);

export function DeleteTemplate({ record, onDelete, onClose }) {
  const [failed, setFailed] = useState('');
  const done = async () => (await onDelete()) === false && setFailed('A shared link could not be turned off, so the template was kept. Try again.');
  return (
    <Backdrop label="Delete template" onClose={onClose}>
      <Modal title="Delete template?" alert={failed} primaryAction="Delete" onPrimary={done} secondaryAction="Cancel" onSecondary={onClose}>
        {`"${record.name || UNNAMED}" will be deleted for good.${record.shares.length ? ' Its shared links stop working too.' : ''}`}
      </Modal>
    </Backdrop>
  );
}

function NameTemplate({ onSave, onClose }) {
  const [name, setName] = useState('');
  const done = () => name.trim() && onSave(name);
  return (
    <Backdrop label="Name your template" onClose={onClose}>
      <Modal title="Name your template" primaryAction="Save" onPrimary={done} secondaryAction="Cancel" onSecondary={onClose}>
        <form onSubmit={(e) => { e.preventDefault(); done(); }}>
          <InputText label="Template name" autoFocus maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        </form>
      </Modal>
    </Backdrop>
  );
}

// The buttons for what is selected, next to it. The screen scrolls, resizes and changes under them, so they follow it.
function Tools({ children }) {
  const bar = useRef(null);
  useLayoutEffect(() => {
    let frame;
    const follow = () => {
      frame = requestAnimationFrame(follow);
      const { offsetParent: host, offsetWidth: w, offsetHeight: h, style } = bar.current;
      const on = host?.querySelector(':is(.placed, .piece).on');
      if (!on) return;
      const area = host.querySelector('.canvas').getBoundingClientRect();
      const box = on.getBoundingClientRect();
      const { left, top } = host.getBoundingClientRect();
      const x = Math.max(area.left + 8, Math.min(box.left, area.right - w - 20));
      const others = [...host.querySelectorAll(':is(.placed, .piece):not(.on), .lay-cell:has(> .on) > :is(.more, .bin)')].map((o) => o.getBoundingClientRect());
      const free = (y) => y >= area.top + 4 && y + h <= area.bottom - 4 && !others.some((o) => o.top < y + h && o.bottom > y && o.left < x + w && o.right > x);
      // Above or below, where it hides no other component or button. Else at the bottom edge, out of the way.
      const y = [box.top - h - 16, box.bottom + 20].find(free) ?? area.bottom - h - 12;
      style.translate = `${x - left}px ${y - top}px`;
      style.visibility = box.bottom < area.top || box.top > area.bottom ? 'hidden' : 'visible';
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="piece-bar" role="toolbar" aria-label="Selected component" ref={bar}>{children}</div>;
}

// The bar above the screen and the list beside it. `tools` are the buttons for what is selected.
export function BuilderFrame({ record, status, slot, listed, tools, undo, onDelete, onAdd, onSave, onSaveNow, onSaved, onTell, onBrowse, onAdded, children }) {
  const [naming, setNaming] = useState(false);
  // Changes also save by themselves. The button saves at once and leads to the saved template.
  const saveNow = async (name = record.name) => {
    if (!name.trim() || (name === UNNAMED && !naming)) return setNaming(true);
    setNaming(false);
    const { ok, text } = await onSaveNow({ ...record, name: name.trim() });
    onTell(ok ? { type: 'Success', text: 'Template saved' } : { type: 'Error', text: text === 'Not saved' ? 'Template not saved. Try again.' : 'Not saved to your account. This browser has a copy.' });
    if (ok) onSaved();
  };
  useEffect(() => {
    const onKey = (e) => {
      // Also when the focus is elsewhere, such as in the list right after adding something.
      if ((e.key === 'Delete' || e.key === 'Backspace') && onDelete && !e.defaultPrevented && !e.target.closest?.('input, select, textarea, dialog')) {
        e.preventDefault();
        return onDelete();
      }
      if (e.key.toLowerCase() !== 'z' || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.target.closest?.('input, textarea, dialog')) return;
      e.preventDefault();
      undo?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <section className="template">
      {slot && createPortal(<Picker listed={listed} onAdd={(item) => { onAdd(item); onAdded(); }} />, slot)}
      <div className="view-bar">
        <input id="template-name" aria-label="Template name" placeholder="Template name" maxLength={60} value={record.name} onChange={(e) => onSave({ ...record, name: e.target.value })} />
        <span className="state" role="status">{status === 'Not saved' && status}</span>
        <button disabled={!undo} onClick={undo}>Undo</button>
        <button className="save" onClick={() => saveNow()}>Save</button>
      </div>
      {children}
      {tools && <Tools>{tools}</Tools>}
      <button className="browse" onClick={onBrowse}><Icon name="Plus" />Add component</button>
      {naming && <NameTemplate onSave={saveNow} onClose={() => setNaming(false)} />}
    </section>
  );
}
