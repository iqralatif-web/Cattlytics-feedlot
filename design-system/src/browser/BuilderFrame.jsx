import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Backdrop, Modal } from '../components';
import { Icon, LibraryContext, Preview } from './Figma.jsx';
import { CATEGORIES, matchesName } from './library.js';
import { SCREEN } from './screen.js';
import { partsOf } from './widgets.jsx';

export const NEW = 'application/x-cattlytics-new';
export const label = (item) => item.name.split('/').slice(1).join('/').replace(/\/Default$/, '');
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
export function useScale() {
  const area = useRef(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, Math.max(0.4, entry.contentRect.width / SCREEN.w))));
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

// The list beside the screen. Drag a component from it, or click one to place it.
function Picker({ listed, onAdd }) {
  const [filter, setFilter] = useState('');
  const groups = ['Widgets', ...CATEGORIES].map((c) => [c, listed.filter((o) => o.category === c && (!filter.trim() || matchesName(o, filter)))]).filter(([, found]) => found.length);
  return (
    <>
      <label className="field">
        <Icon name="Search" />
        <input id="picker-filter" type="search" placeholder="Filter..." aria-label="Filter the components to add" autoComplete="off" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      <div className="parts">
        {groups.map(([category, found]) => (
          <section key={category} aria-label={category}>
            <h3>{category}</h3>
            <div className={category === 'Icons' ? 'glyphs' : undefined}>
              {found.map((item) => (
                // Not a button element: Firefox does not drag those.
                <div
                  key={item.id}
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
                  {category === 'Icons' ? <Icon name={item.name.slice('Icons/'.length)} /> : <Preview item={item} variants={item.variants.slice(0, 1)} width={240} height={76} />}
                  {category !== 'Icons' && <span>{label(item)}</span>}
                </div>
              ))}
            </div>
          </section>
        ))}
        {!groups.length && <p className="none">No components match "{filter.trim()}".</p>}
      </div>
    </>
  );
}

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

export const DeleteTemplate = ({ name, onDelete, onClose }) => (
  <Backdrop label="Delete template" onClose={onClose}>
    <Modal title="Delete template?" primaryAction="Delete" onPrimary={onDelete} secondaryAction="Cancel" onSecondary={onClose}>
      {`"${name || 'Untitled template'}" will be deleted for good.`}
    </Modal>
  </Backdrop>
);

// The bar above the screen and the list beside it. `tools` are the buttons for what is selected.
export function BuilderFrame({ record, status, slot, listed, tools, undo, onDelete, onAdd, onSave, onRemove, onBrowse, onAdded, children }) {
  const [asking, setAsking] = useState(false);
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
        <span className="state" role="status">{status}</span>
        <div className="piece-bar">
          <button className="browse" onClick={onBrowse}>
            <Icon name="Plus" />
            Add component
          </button>
          {tools}
        </div>
        <button disabled={!undo} onClick={undo}>Undo</button>
        <button aria-label="Delete template" onClick={() => setAsking(true)}>
          <Icon name="Delete" />
        </button>
      </div>
      {children}
      {asking && <DeleteTemplate name={record.name} onDelete={onRemove} onClose={() => setAsking(false)} />}
    </section>
  );
}
