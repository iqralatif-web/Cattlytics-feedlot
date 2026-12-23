import { useMemo, useRef, useState } from 'react';
import { BuilderFrame, DeleteButton, label, NEW, useParts, useScale, useSteps, VariantSelect, variantOf } from './BuilderFrame.jsx';
import { Live } from './Figma.jsx';
import { SCREEN, snap } from './screen.js';
import { EditText, TextLayer } from './TextLayer.jsx';

// Templates from before page layouts: their components sit anywhere on the screen.
export function FreeBuilder({ record, onSave, ...frame }) {
  const { listed, byName } = useParts();
  const [selected, setSelected] = useState(null);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(false);
  const [save, undo] = useSteps(record, onSave);
  const [area, scale] = useScale();
  const board = useRef(null);

  const pieces = useMemo(
    () =>
      record.items.flatMap((o) => {
        const item = byName[o.component];
        return item ? [{ ...o, item, shown: variantOf(item, o.variant) }] : [];
      }),
    [record.items, byName],
  );
  const current = pieces.find((o) => o.key === selected);

  const change = (items) => save({ items });
  const edit = (key, patch) => change(record.items.map((o) => (o.key === key ? { ...o, ...patch } : o)));
  const drop = (key) => {
    change(record.items.filter((o) => o.key !== key));
    setSelected(null);
  };
  const place = (component, variant, x, y, extra) => {
    while (record.items.some((o) => o.x === x && o.y === y)) [x, y] = [x + 24, y + 24];
    const key = crypto.randomUUID();
    change([...record.items, { key, component, variant, ...snap(x, y, byName[component].variants[0].w), ...extra }]);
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

  const tools = current && (
    <>
      <b>{label(current.item)}</b>
      <VariantSelect item={current.item} shown={current.shown} onChange={(variant) => edit(current.key, { variant })} />
      {current.item.category !== 'Icons' && <EditText />}
      <button onClick={() => change([...record.items.filter((o) => o.key === current.key), ...record.items.filter((o) => o.key !== current.key)])}>Send to back</button>
      <button onClick={() => place(current.component, current.shown.name, current.x + 24, current.y + 24, current.texts && { texts: current.texts })}>Duplicate</button>
      <button className="del" onClick={() => drop(current.key)}>Delete</button>
    </>
  );

  return (
    <BuilderFrame {...frame} {...{ record, onSave, listed, tools, undo }} onDelete={current && (() => drop(current.key))} onAdd={(item) => add(item)}>
      <div
        className={'canvas' + (over ? ' over' : '')}
        onPointerDown={(e) => !e.target.closest('.piece') && setSelected(null)}
        onDragOver={(e) => {
          if (!e.dataTransfer.types.includes(NEW)) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          setOver(true);
        }}
        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(false)}
        onDrop={(e) => {
          setOver(false);
          const item = byName[e.dataTransfer.getData(NEW)];
          if (!item) return;
          e.preventDefault();
          add(item, e.clientX, e.clientY);
        }}
      >
        <div ref={area}>
          <div className="board" ref={board} style={{ width: SCREEN.w * scale, height: height * scale }}>
            <div style={{ width: SCREEN.w, height, transform: `scale(${scale})`, '--px': `${1 / scale}px` }}>
              {pieces.map((o) => (
                <div
                  key={o.key}
                  className={'piece' + (o.shown.w < 200 ? ' small' : '') + (o.key === selected ? ' on' : '')}
                  role="group"
                  tabIndex={0}
                  aria-label={label(o.item)}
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
                  <TextLayer key={o.shown.node} texts={o.texts} selected={o.key === selected} onChange={(texts) => edit(o.key, { texts })}>
                    <Live item={o.item} variant={o.shown} />
                  </TextLayer>
                  <DeleteButton name={label(o.item)} onDelete={() => drop(o.key)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BuilderFrame>
  );
}
