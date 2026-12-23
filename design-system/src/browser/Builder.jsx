import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Backdrop, Modal } from '../components';
import { Icon, LibraryContext, Live, Preview } from './Figma.jsx';
import { CATEGORIES, componentsIn, matchesName } from './library.js';
import { SCREEN, snap } from './screen.js';

const TYPE = 'application/x-cattlytics';
const label = (item) => item.name.split('/').slice(1).join('/').replace(/\/Default$/, '');
const variantLabel = (name) => name.split(', ').map((p) => p.slice(p.indexOf('=') + 1)).join(', ');

// The list beside the screen. Drag a component from it, or click one to place it.
function Picker({ onAdd }) {
  const { items } = useContext(LibraryContext);
  const [filter, setFilter] = useState('');
  const groups = CATEGORIES.map((c) => [c, componentsIn(items, c).filter((o) => !filter.trim() || matchesName(o, filter))]).filter(([, found]) => found.length);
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
                    e.dataTransfer.setData(TYPE, item.name);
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

export function Builder({ record, status, slot, onSave, onRemove, onBrowse, onAdded }) {
  const { byName } = useContext(LibraryContext);
  const [selected, setSelected] = useState(null);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(false);
  const [past, setPast] = useState([]);
  const [asking, setAsking] = useState(false);
  const [scale, setScale] = useState(0.6);
  const area = useRef(null);
  const board = useRef(null);

  const pieces = useMemo(
    () =>
      record.items.flatMap((o) => {
        const item = byName[o.component];
        const variant = item && (item.variants.find((v) => v.name === o.variant) || item.variants[0]);
        return item ? [{ ...o, item, shown: variant }] : [];
      }),
    [record.items, byName],
  );
  const current = pieces.find((o) => o.key === selected);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, Math.max(0.4, entry.contentRect.width / SCREEN.w))));
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);

  const change = (items) => {
    setPast((p) => [...p, record.items].slice(-50));
    onSave({ ...record, items });
  };
  const edit = (key, patch) => change(record.items.map((o) => (o.key === key ? { ...o, ...patch } : o)));
  const undo = () => {
    if (!past.length) return;
    onSave({ ...record, items: past.at(-1) });
    setPast(past.slice(0, -1));
  };
  const drop = (key) => {
    change(record.items.filter((o) => o.key !== key));
    setSelected(null);
  };
  const place = (component, variant, x, y) => {
    while (record.items.some((o) => o.x === x && o.y === y)) [x, y] = [x + 24, y + 24];
    const key = crypto.randomUUID();
    change([...record.items, { key, component, variant, ...snap(x, y, byName[component].variants[0].w) }]);
    setSelected(key);
  };
  // The middle of what is on show, at the given point of the window or at the centre.
  const at = (item, clientX, clientY) => {
    const { left, top } = board.current.getBoundingClientRect();
    const { w, h } = item.variants[0];
    return snap((clientX - left) / scale - w / 2, (clientY - top) / scale - h / 2, w);
  };
  const add = (item, clientX, clientY) => {
    const box = area.current.getBoundingClientRect();
    const { x, y } = at(item, clientX ?? box.left + box.width / 2, clientY ?? box.top + box.height / 2);
    place(item.name, item.variants[0].name, x, y);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() !== 'z' || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.target.closest?.('input, dialog')) return;
      e.preventDefault();
      undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onPieceKey = (e, o) => {
    const move = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
    if (move) edit(o.key, snap(o.x + move[0], o.y + move[1], o.shown.w));
    else if (e.key === 'Delete' || e.key === 'Backspace') drop(o.key);
    else if (e.key === 'Escape') setSelected(null);
    else if (e.key === 'Enter' || e.key === ' ') setSelected(o.key);
    else return;
    e.preventDefault();
  };
  const moved = (e) => snap(drag.x + (e.clientX - drag.fromX) / scale, drag.y + (e.clientY - drag.fromY) / scale, drag.w);
  const onPieceMove = (e) => {
    if (drag && (drag.to || Math.hypot(e.clientX - drag.fromX, e.clientY - drag.fromY) > 3)) setDrag({ ...drag, to: moved(e) });
  };
  const onPieceUp = () => {
    if (drag?.to) edit(drag.key, drag.to);
    setDrag(null);
  };
  const spot = (o) => (drag?.key === o.key && drag.to) || o;
  const height = Math.max(SCREEN.h, ...pieces.map((o) => spot(o).y + o.shown.h));

  return (
    <section className="template">
      {slot && createPortal(<Picker onAdd={(item) => { add(item); onAdded(); }} />, slot)}
      <div className="view-bar">
        <input id="template-name" aria-label="Template name" placeholder="Template name" maxLength={60} value={record.name} onChange={(e) => onSave({ ...record, name: e.target.value })} />
        <span className="state" role="status">{status}</span>
        <button disabled={!past.length} onClick={undo}>Undo</button>
        <button aria-label="Delete template" onClick={() => setAsking(true)}>
          <Icon name="Delete" />
        </button>
      </div>
      <div className="piece-bar">
        <button className="browse" onClick={onBrowse}>
          <Icon name="Plus" />
          Add component
        </button>
        {current ? (
          <>
            <b>{label(current.item)}</b>
            {current.item.variants.length > 1 && (
              <select id="piece-variant" aria-label="Variant" value={current.shown.name} onChange={(e) => edit(current.key, { variant: e.target.value })}>
                {current.item.variants.map((v) => <option key={v.name} value={v.name}>{variantLabel(v.name)}</option>)}
              </select>
            )}
            <button onClick={() => change([...record.items.filter((o) => o.key === current.key), ...record.items.filter((o) => o.key !== current.key)])}>Send to back</button>
            <button onClick={() => place(current.component, current.shown.name, current.x + 24, current.y + 24)}>Duplicate</button>
            <button onClick={() => drop(current.key)}>Remove</button>
          </>
        ) : (
          <span>Drag a component from the list onto the screen. Click one here to change or remove it.</span>
        )}
      </div>
      <div
        className={'canvas' + (over ? ' over' : '')}
        onPointerDown={(e) => !e.target.closest('.piece') && setSelected(null)}
        onDragOver={(e) => {
          if (!e.dataTransfer.types.includes(TYPE)) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          setOver(true);
        }}
        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(false)}
        onDrop={(e) => {
          setOver(false);
          const item = byName[e.dataTransfer.getData(TYPE)];
          if (!item) return;
          e.preventDefault();
          add(item, e.clientX, e.clientY);
        }}
      >
        <div ref={area}>
          <div className="board" ref={board} style={{ width: SCREEN.w * scale, height: height * scale }}>
            <div style={{ width: SCREEN.w, height, transform: `scale(${scale})` }}>
              {pieces.map((o) => (
                <div
                  key={o.key}
                  className="piece"
                  role="button"
                  tabIndex={0}
                  aria-label={label(o.item)}
                  aria-pressed={o.key === selected}
                  style={{ left: spot(o).x, top: spot(o).y, width: o.shown.w, height: o.shown.h, outlineWidth: 2 / scale }}
                  onKeyDown={(e) => onPieceKey(e, o)}
                  onPointerDown={(e) => {
                    if (e.button) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setSelected(o.key);
                    setDrag({ key: o.key, x: o.x, y: o.y, w: o.shown.w, fromX: e.clientX, fromY: e.clientY });
                  }}
                  onPointerMove={onPieceMove}
                  onPointerUp={onPieceUp}
                  onPointerCancel={() => setDrag(null)}
                >
                  <div inert>
                    <Live key={o.shown.node} item={o.item} variant={o.shown} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {asking && (
        <Backdrop label="Delete template" onClose={() => setAsking(false)}>
          <Modal title="Delete template?" primaryAction="Delete" onPrimary={onRemove} secondaryAction="Cancel" onSecondary={() => setAsking(false)}>
            {`"${record.name || 'Untitled template'}" will be deleted for good.`}
          </Modal>
        </Backdrop>
      )}
    </section>
  );
}
