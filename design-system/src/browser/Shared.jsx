import { useEffect, useState } from 'react';
import { Backdrop, Button, EmptyState, Modal, Sidebar, Spinner } from '../components';
import { Shell, sizeOf } from './Builder.jsx';
import { useParts, useScale, variantOf } from './BuilderFrame.jsx';
import { useCopy } from './copy.js';
import { demoFor } from './demos.jsx';
import { Live } from './Figma.jsx';
import { parseVariant } from './library.js';
import { SCREEN, tidy } from './screen.js';
import { drawing } from './SideMenu.jsx';
import { TextLayer } from './TextLayer.jsx';

// The page runs in a frame that cannot read its own public address.
const PAGE = 'https://claude.ai/artifact/2poJJnM3dA1T4QYC5N1xty';
export const sharedId = (hash) => /^shared-([\w-]{8,64})$/.exec(hash)?.[1];

// What someone with a link sees: one template that fills the window, with nothing to edit it.
export function SharedTemplate({ id }) {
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
  const active = record.side?.find((o) => o.key === record.menu)?.label ?? (record.side ? '' : record.menu);
  const items = record.side?.map((o) => ({ label: o.label, icon: drawing(o.icon) }));
  return (
    <Shell side={<div className="tpl-side"><Sidebar items={items} defaultActive={active} defaultState={side} /></div>}>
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

const when = (at) => new Date(at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function ShareDialog({ record, onShare, onUnshare, onClose }) {
  const [state, copy] = useCopy();
  const [copied, setCopied] = useState(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');
  const attempt = (work, message) => async () => {
    setBusy(true);
    setFailed((await work()) ? '' : message);
    setBusy(false);
  };
  const shares = record.shares.toReversed();
  return (
    <Backdrop label="Share template" onClose={onClose}>
      <Modal title="Share template" alert={failed} primaryAction={busy ? 'Working' : shares.length ? 'New link' : 'Create link'} onPrimary={busy ? undefined : attempt(onShare, 'The link could not be created. Try again.')} secondaryAction="Close" onSecondary={onClose}>
        <p className="share-note">Anyone with the link sees only this template, full size, and cannot change it. A link keeps showing the template as it was when you made the link, so later changes need a new one.</p>
        {shares.map((share) => (
          <div key={share.id} className="share-link">
            <input aria-label={`Link made ${when(share.at)}`} readOnly value={`${PAGE}#shared-${share.id}`} onFocus={(e) => e.target.select()} />
            <Button size="Small" onClick={() => { setCopied(share.id); copy(`${PAGE}#shared-${share.id}`); }}>{(copied === share.id && state) || 'Copy link'}</Button>
            <small>Made {when(share.at)}</small>
            <button disabled={busy} onClick={attempt(() => onUnshare(share.id), 'Sharing could not be stopped. The link still works. Try again.')}>Stop sharing</button>
          </div>
        ))}
      </Modal>
    </Backdrop>
  );
}
