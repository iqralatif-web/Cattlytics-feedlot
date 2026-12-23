import { useEffect, useRef, useState } from 'react';
import { Header, IconButton, Icons as I, RanchSwitcher, Sidebar } from '../components';
import { RANCHES } from '../templates/data.js';
import '../templates/templates.css';
import { BuilderFrame, DeleteButton, label, NEW, useParts, useScale, useSteps, VariantSelect, variantOf } from './BuilderFrame.jsx';
import { Icon } from './Figma.jsx';
import { FreeBuilder } from './FreeBuilder.jsx';
import { demoFor } from './demos.jsx';
import { parseVariant } from './library.js';
import { EditText, TextLayer } from './TextLayer.jsx';
import { addBelow, addBeside, cellOf, cellsOf, MAX_CELLS, movePiece, removeCell, resizeCell, SCREEN, stepPiece, withItems } from './screen.js';

const PLACED = 'application/x-cattlytics-placed';

export const Builder = (props) => (props.record.rows ? <LayoutBuilder {...props} /> : <FreeBuilder {...props} />);

// The same top bar and side menu as in the screen templates.
function Shell({ menu, onMenu, children }) {
  const side = useRef(null);
  useEffect(() => {
    const top = side.current.querySelector('[aria-current]')?.offsetTop;
    if (top > side.current.clientHeight - 100) side.current.scrollTop = top - side.current.clientHeight / 2;
  }, []);
  return (
    <div className="tpl">
      <div className="tpl-header" inert>
        <Header count={2} initials="BC" name="Ben Carter">
          <div className="tpl-ranches"><RanchSwitcher ranches={RANCHES} current={RANCHES[1]} /><IconButton type="Soft" icon={I.Plus} label="Add Ranch" /></div>
        </Header>
      </div>
      <div className="tpl-side" ref={side}><Sidebar active={menu} onSelect={onMenu} state="Expanded" /></div>
      <main className="tpl-main">{children}</main>
    </div>
  );
}

function LayoutBuilder({ record, onSave, onBrowse, ...frame }) {
  const { listed, byName } = useParts();
  const [save, undo] = useSteps(record, onSave);
  const [area, scale] = useScale();
  const [height, setHeight] = useState(SCREEN.h);
  const [picked, setPicked] = useState(() => record.rows[0].cells[0].key);
  const [target, setTarget] = useState(null);
  // The rows while an edge is being dragged.
  const [live, setLive] = useState(null);
  const grip = useRef(null);
  const screen = useRef(null);
  const rows = live || record.rows;

  useEffect(() => {
    const observer = new ResizeObserver(() => setHeight(screen.current.offsetHeight));
    observer.observe(screen.current);
    return () => observer.disconnect();
  }, []);

  const change = (next) => save({ rows: next });
  const holder = cellOf(rows, picked);
  const piece = holder?.items.find((o) => o.key === picked);
  const part = piece && byName[piece.component];
  const cell = cellsOf(rows).find((c) => c.key === picked);

  const insert = (to, item, variant = item.variants[0].name, index = Infinity, extra) => {
    const key = crypto.randomUUID();
    change(withItems(rows, to, (items) => items.toSpliced(index, 0, { key, component: item.name, variant, ...extra })));
    setPicked(key);
  };
  const addTo = () => (cell || holder || cellsOf(rows).find((c) => !c.items.length) || cellsOf(rows).at(-1)).key;
  const added = (next) => {
    change(next);
    const before = new Set(cellsOf(rows).map((c) => c.key));
    setPicked(cellsOf(next).find((c) => !before.has(c.key))?.key ?? picked);
  };
  const beside = (key) => added(addBeside(rows, key));
  const below = (key) => added(addBelow(rows, key));
  const dropCell = (key) => {
    change(removeCell(rows, key));
    setPicked(null);
  };
  const dropPiece = (key) => {
    const from = cellOf(rows, key);
    change(withItems(rows, from.key, (items) => items.filter((o) => o.key !== key)));
    setPicked(from.key);
  };

  const invite = (key) => {
    setPicked(key);
    onBrowse();
    requestAnimationFrame(() => document.getElementById('picker-filter')?.focus());
  };

  // Dragging a component, from the list or from another place on the screen.
  const onDragOver = (e, c) => {
    if (!e.dataTransfer.types.some((t) => t === NEW || t === PLACED)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = e.dataTransfer.types.includes(NEW) ? 'copy' : 'move';
    const boxes = [...e.currentTarget.querySelectorAll('.placed')].map((o) => o.getBoundingClientRect());
    // Before the first component that starts after the pointer, reading line by line.
    const found = boxes.findIndex((b) => (b.width > e.currentTarget.getBoundingClientRect().width * 0.8 ? e.clientY < b.top + b.height / 2 : e.clientY < b.top || (e.clientY < b.bottom && e.clientX < b.left + b.width / 2)));
    const index = found < 0 ? c.items.length : found;
    if (target?.cell !== c.key || target.index !== index) setTarget({ cell: c.key, index });
  };
  const onDrop = (e, c) => {
    const item = byName[e.dataTransfer.getData(NEW)];
    const moved = e.dataTransfer.getData(PLACED);
    const index = target?.index ?? c.items.length;
    setTarget(null);
    if (!item && !cellOf(rows, moved)) return;
    e.preventDefault();
    if (item) return insert(c.key, item, undefined, index);
    change(movePiece(rows, moved, c.key, index));
    setPicked(moved);
  };

  const setRowHeight = (key, h) => rows.map((r) => (r.key === key ? { ...r, h: Math.max(80, Math.round(h / 8) * 8) } : r));
  const gripProps = (row, c, axis) => ({
    className: `grip ${axis}`,
    role: 'separator',
    tabIndex: 0,
    title: axis === 'x' ? 'Drag to change the width' : 'Drag to change the height',
    'aria-label': axis === 'x' ? 'Container width' : 'Row height',
    'aria-orientation': axis === 'x' ? 'vertical' : 'horizontal',
    'aria-valuenow': Math.round(axis === 'x' ? c.f * 100 : row.h || 0),
    onPointerDown: (e) => {
      if (e.button) return;
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      const box = e.currentTarget.parentElement.getBoundingClientRect();
      grip.current = { x: e.clientX, y: e.clientY, f: c.f, w: e.currentTarget.closest('.lay-row').getBoundingClientRect().width, h: box.height / scale };
    },
    onPointerMove: (e) => {
      const g = grip.current;
      if (!g) return;
      setLive(axis === 'x' ? resizeCell(record.rows, c.key, g.f + (e.clientX - g.x) / g.w) : setRowHeight(row.key, g.h + (e.clientY - g.y) / scale));
    },
    onPointerUp: () => {
      grip.current = null;
      if (live) change(live);
      setLive(null);
    },
    onPointerCancel: () => {
      grip.current = null;
      setLive(null);
    },
    onKeyDown: (e) => {
      const by = { x: { ArrowLeft: -1, ArrowRight: 1 }, y: { ArrowUp: -1, ArrowDown: 1 } }[axis][e.key];
      if (!by) return;
      e.preventDefault();
      e.stopPropagation();
      change(axis === 'x' ? resizeCell(rows, c.key, c.f + by / 48) : setRowHeight(row.key, e.currentTarget.parentElement.offsetHeight + by * 8));
    },
  });
  const onPieceKey = (e, o) => {
    const by = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (by) change(stepPiece(rows, o.key, by));
    else if (e.key === 'Enter' || e.key === ' ') setPicked(o.key);
    else if (e.key === 'Delete' || e.key === 'Backspace') dropPiece(o.key);
    else return;
    if (by) setPicked(o.key);
    e.preventDefault();
    e.stopPropagation();
  };

  const tools = part && (
    <>
      <b>{label(part)}</b>
      <VariantSelect item={part} shown={variantOf(part, piece.variant)} onChange={(variant) => change(withItems(rows, holder.key, (items) => items.map((o) => (o === piece ? { ...o, variant } : o))))} />
      {part.category !== 'Icons' && <EditText />}
      <button onClick={() => change(stepPiece(rows, picked, -1))}>Move back</button>
      <button onClick={() => change(stepPiece(rows, picked, 1))}>Move forward</button>
      <button onClick={() => insert(holder.key, part, piece.variant, holder.items.indexOf(piece) + 1, piece.texts && { texts: piece.texts })}>Duplicate</button>
      <button className="del" onClick={() => dropPiece(picked)}>Delete</button>
    </>
  );

  return (
    <BuilderFrame {...frame} {...{ record, onSave, onBrowse, listed, tools, undo }} onDelete={part ? () => dropPiece(picked) : cell && (() => dropCell(picked))} onAdd={(item) => insert(addTo(), item)}>
      <div className="canvas" onPointerDown={(e) => !e.target.closest('.lay-cell') && setPicked(null)}>
        <div ref={area}>
          <div className="board" style={{ width: SCREEN.w * scale, height: height * scale }}>
            <div ref={screen} style={{ width: SCREEN.w, transform: `scale(${scale})`, '--px': `${1 / scale}px` }}>
              <Shell menu={record.menu} onMenu={(menu) => menu !== record.menu && save({ menu })}>
                {rows.map((row, r) => (
                  <div key={row.key} className="lay-row" style={{ '--h': row.h && `${row.h}px` }}>
                    {row.cells.map((c, i) => (
                      <section
                        key={c.key}
                        className={'lay-cell' + (c.items.length ? '' : ' bare') + (c.items.length === 1 ? ' one' : '') + (c.key === picked ? ' on' : '') + (target?.cell === c.key ? ' over' : '')}
                        style={{ width: `calc((100% - ${(row.cells.length - 1) * 8}px) * ${c.f})` }}
                        tabIndex={0}
                        aria-label={`Container ${i + 1} in row ${r + 1}`}
                        onClick={() => setPicked(c.key)}
                        onKeyDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          if (e.key === 'Enter' || e.key === ' ') setPicked(c.key);
                          else if (e.key === 'Delete' || e.key === 'Backspace') dropCell(c.key);
                          else return;
                          e.preventDefault();
                        }}
                        onDragOver={(e) => onDragOver(e, c)}
                        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setTarget(null)}
                        onDrop={(e) => onDrop(e, c)}
                      >
                        {c.items.map((o, at) => {
                          const item = byName[o.component];
                          if (!item) return null;
                          const shown = variantOf(item, o.variant);
                          const wide = item.line === false || (!item.line && shown.w >= 400);
                          return (
                            <div
                              key={o.key}
                              className={'placed' + (!wide && shown.w < 200 && !item.line ? ' small' : '') + (o.key === picked ? ' on' : '') + (target?.cell === c.key && target.index === at ? ' before' : '')}
                              style={wide ? { width: '100%' } : { width: shown.w, flexGrow: item.line ? 1 : 0 }}
                              role="group"
                              tabIndex={0}
                              draggable
                              aria-label={label(item)}
                              onClick={(e) => {
                                e.stopPropagation();
                                setPicked(o.key);
                              }}
                              onKeyDown={(e) => onPieceKey(e, o)}
                              onDragStart={(e) => {
                                e.dataTransfer.setData(PLACED, o.key);
                                e.dataTransfer.effectAllowed = 'move';
                              }}
                              onDragEnd={() => setTarget(null)}
                            >
                              <TextLayer key={shown.node} texts={o.texts} selected={o.key === picked} onChange={(texts) => change(withItems(rows, c.key, (items) => items.map((i) => (i === o ? { ...o, texts } : i))))}>
                                {(item.render || demoFor(item).render)(parseVariant(shown.name))}
                              </TextLayer>
                              <DeleteButton name={label(item)} onDelete={() => dropPiece(o.key)} />
                            </div>
                          );
                        })}
                        {!c.items.length && (
                          <button className="invite" onClick={(e) => { e.stopPropagation(); invite(c.key); }}>
                            <Icon name="Plus" />
                            Add a widget
                            <small>Drag one here, or click to choose</small>
                          </button>
                        )}
                        <DeleteButton name="container" onDelete={() => dropCell(c.key)} />
                        <div {...gripProps(row, c, 'x')} />
                        <div {...gripProps(row, c, 'y')} />
                        {row.cells.length < MAX_CELLS && (
                          <button className="more beside" title="Add a container beside" aria-label="Add a container beside" onClick={(e) => { e.stopPropagation(); beside(c.key); }}>
                            <Icon name="Plus" />
                          </button>
                        )}
                        <button className="more below" title="Add a container below" aria-label="Add a container below" onClick={(e) => { e.stopPropagation(); below(c.key); }}>
                          <Icon name="Plus" />
                        </button>
                      </section>
                    ))}
                  </div>
                ))}
              </Shell>
            </div>
          </div>
        </div>
      </div>
    </BuilderFrame>
  );
}
