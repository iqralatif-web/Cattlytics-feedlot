import { useEffect, useRef, useState } from 'react';
import { Backdrop, Button, EmptyState, Modal, Sidebar, Spinner } from '../components';
import { Shell, sizeOf, TopBar } from './Builder.jsx';
import { useParts, useScale, variantOf } from './BuilderFrame.jsx';
import { useCopy } from './copy.js';
import { demoFor } from './demos.jsx';
import { Icon, Live } from './Figma.jsx';
import { parseVariant, TEMPLATES } from './library.js';
import { SCREEN, tidy } from './screen.js';
import { drawing } from './SideMenu.jsx';
import { TextLayer } from './TextLayer.jsx';

export const FILE = import.meta.env.DEV ? 'templates/index.html' : 'templates.html';
// The page runs in a frame that cannot read its own public address.
const PAGE = 'https://claude.ai/artifact/2poJJnM3dA1T4QYC5N1xty';
export const sharedId = (hash) => /^shared-([\w-]{8,64})$/.exec(hash)?.[1];

// What someone with a link sees: one template that fills the window, with nothing to edit it.
export function SharedTemplate({ id }) {
  const ready = TEMPLATES.find((t) => t.id === id);
  return ready ? <iframe className="shared" src={`${FILE}#${ready.page.toLowerCase()}`} title={`${ready.name} template`} /> : <SharedCopy id={id} />;
}

function SharedCopy({ id }) {
  const [record, setRecord] = useState();
  useEffect(() => {
    let live = true;
    // Past any stored copy, so a link that was turned off stops at once.
    fetch('/_blob/' + id, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((found) => live && setRecord(found && tidy(found)));
    return () => {
      live = false;
    };
  }, [id]);
  if (record === undefined) return <div className="shared is-note"><Spinner /></div>;
  if (!record) return <div className="shared is-note"><EmptyState title="Template not available" description="This link was turned off, or it is incomplete. Ask the person who sent it for a new one." /></div>;
  return <div className="shared">{record.rows ? <Page record={record} /> : <Screen record={record} />}</div>;
}

export function Page({ record, side = window.innerWidth < 1100 ? 'Collapsed' : 'Expanded' }) {
  const { byName } = useParts();
  const menu = useRef(null);
  // The menu can be longer than the window, so its highlighted item is brought into view.
  useEffect(() => {
    const top = menu.current.querySelector('[aria-current]')?.offsetTop;
    if (top > menu.current.clientHeight - 120) menu.current.scrollTop = top - menu.current.clientHeight / 2;
  }, []);
  const active = record.side?.find((o) => o.key === record.menu)?.label ?? (record.side ? '' : record.menu);
  const items = record.side?.map((o) => ({ label: o.label, icon: drawing(o.icon) }));
  return (
    <Shell side={<div className="tpl-side" ref={menu}><Sidebar items={items} defaultActive={active} defaultState={side} /></div>} top={<div><TopBar record={record} usable /></div>}>
      {record.rows.map((row) => (
        <div key={row.key} className="lay-row" style={{ '--h': row.h && `${row.h}px` }}>
          {row.cells.map((c) => (
            <section key={c.key} className={'lay-cell' + (c.items.length === 1 ? ' one' : '')} style={{ width: `calc((100% - ${(row.cells.length - 1) * 8}px) * ${c.f})` }}>
              {c.items.map((o) => {
                const item = byName[o.component];
                if (!item) return null;
                const shown = variantOf(item, o.variant);
                return (
                  <div key={o.key} className="placed" style={sizeOf(item, shown).style}>
                    <TextLayer texts={o.texts} usable>{(item.render || demoFor(item).render)(parseVariant(shown.name))}</TextLayer>
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      ))}
    </Shell>
  );
}

// Templates from before page layouts.
export function Screen({ record }) {
  const { byName } = useParts();
  const [area, scale] = useScale();
  const pieces = record.items.filter((o) => byName[o.component]).map((o) => ({ ...o, item: byName[o.component], shown: variantOf(byName[o.component], o.variant) }));
  const height = Math.max(SCREEN.h, ...pieces.map((o) => o.y + o.shown.h));
  return (
    <div ref={area}>
      <div className="board" style={{ width: SCREEN.w * scale, height: height * scale }}>
        <div style={{ width: SCREEN.w, height, transform: `scale(${scale})` }}>
          {pieces.map((o) => (
            <div key={o.key} className="piece" style={{ left: o.x, top: o.y, width: o.shown.w, height: o.shown.h }}>
              <TextLayer texts={o.texts} usable><Live item={o.item} variant={o.shown} /></TextLayer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// `link` is what follows #shared- once there is one.
export function ShareDialog({ link, failed, onStop, onClose }) {
  const [state, copy] = useCopy();
  const [problem, setProblem] = useState('');
  const url = `${PAGE}#shared-${link}`;
  return (
    <Backdrop label="Share template" onClose={onClose}>
      <Modal title="Share template" alert={problem || (failed && 'The link could not be made. Close this and press Share again.')}>
        <button className="share-close" aria-label="Close" onClick={onClose}><Icon name="Close" /></button>
        {!failed && <p>Anyone with this link can view this template.</p>}
        {!failed && (
          <div className="share-link">
            <input aria-label="Link" readOnly placeholder="Getting the link" value={link ? url : ''} onFocus={(e) => e.target.select()} />
            <Button size="Medium" disabled={!link} onClick={() => copy(url)}>{state || 'Copy'}</Button>
            {link && onStop && <button onClick={async () => (await onStop()) || setProblem('A link could not be turned off and still works. Try again.')}>Stop sharing</button>}
          </div>
        )}
      </Modal>
    </Backdrop>
  );
}
