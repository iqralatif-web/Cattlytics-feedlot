import { useEffect, useRef, useState } from 'react';
import { DeleteTemplate, UNNAMED } from './BuilderFrame.jsx';
import { Icon } from './Figma.jsx';
import { TEMPLATES } from './library.js';
import { FILE, Page, Screen } from './Shared.jsx';

// A template to look at. `record` is an own one; without it, `template` is one of the ready-made screens.
export function TemplatePage({ template, record, onEdit, onShare, onDelete }) {
  const section = useRef(null);
  const [full, setFull] = useState(false);
  const [asking, setAsking] = useState(false);
  const name = record ? record.name || UNNAMED : template.name;

  // The template fills this page's window. The browser's own full screen comes on top where it is allowed.
  const enter = () => {
    setFull(true);
    section.current.requestFullscreen?.()?.catch(() => {});
  };
  function leave() {
    setFull(false);
    if (document.fullscreenElement) document.exitFullscreen();
  }
  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement));
    const onKey = (e) => e.key === 'Escape' && leave();
    document.addEventListener('fullscreenchange', onChange);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <section className={'template' + (full ? ' full' : '')} ref={section}>
      <div className={'view-bar' + (full ? ' is-slim' : '')}>
        {!full && (
          <>
            <b>{name}</b>
            <button onClick={onEdit}>Edit</button>
            {onShare && <button onClick={onShare}>Share</button>}
            {onDelete && <button className="is-delete" onClick={() => setAsking(true)}>Delete</button>}
          </>
        )}
        <button aria-label={full ? 'Exit full screen' : 'Full screen'} onClick={full ? leave : enter}>
          <Icon name={full ? 'Close' : 'Expand'} />
          <span>{full ? 'Exit full screen' : 'Full screen'}</span>
        </button>
      </div>
      {record ? (
        // The side panel takes some of the window, so the menu folds earlier than in a shared template.
        <div className="shared">{record.rows ? <Page record={record} side={window.innerWidth < 1420 ? 'Collapsed' : 'Expanded'} /> : <Screen record={record} />}</div>
      ) : (
        <Ready template={template} onEscape={leave} />
      )}
      {asking && <DeleteTemplate record={record} onDelete={onDelete} onClose={() => setAsking(false)} />}
    </section>
  );
}

// The ready-made screens are laid out for a whole window, so they run in a frame of their own.
function Ready({ template, onEscape }) {
  const { page } = template;
  const frame = useRef(null);
  const shown = useRef(page);
  const [src] = useState(`${FILE}#${page.toLowerCase()}`);

  // Both directions replace the address, so Back is never needed twice.
  useEffect(() => {
    if (shown.current === page) return;
    shown.current = page;
    frame.current.contentWindow.location.replace(`${frame.current.src.split('#')[0]}#${page.toLowerCase()}`);
  }, [page]);
  useEffect(() => {
    const onMessage = (e) => {
      if (e.source !== frame.current.contentWindow) return;
      if (e.data?.escape) onEscape();
      const next = TEMPLATES.find((t) => t.page === e.data?.template);
      if (!next || next.page === shown.current) return;
      shown.current = next.page;
      window.location.replace('#' + next.id);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return <iframe ref={frame} src={src} title={`${template.name} template`} />;
}
