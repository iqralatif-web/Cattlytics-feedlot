import { useEffect, useRef, useState } from 'react';
import { Icon } from './Figma.jsx';
import { TEMPLATES } from './library.js';

const FILE = import.meta.env.DEV ? 'templates/index.html' : 'templates.html';

// The screens are laid out for a whole window, so they run in a frame of their own.
export function TemplatePage({ template }) {
  const { page } = template;
  const frame = useRef(null);
  const shown = useRef(page);
  const section = useRef(null);
  const [full, setFull] = useState(false);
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
      if (e.data?.escape) leave();
      const next = TEMPLATES.find((t) => t.page === e.data?.template);
      if (!next || next.page === shown.current) return;
      shown.current = next.page;
      window.location.replace('#' + next.id);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // The template fills this page's window. The browser's own full screen comes on top where it is allowed.
  const enter = () => {
    setFull(true);
    section.current.requestFullscreen?.()?.catch(() => {});
  };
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
  function leave() {
    setFull(false);
    if (document.fullscreenElement) document.exitFullscreen();
  }

  return (
    <section className={'template' + (full ? ' full' : '')} ref={section}>
      <div className="view-bar">
        <nav aria-label="Templates">
          {TEMPLATES.map((t) => (
            <a key={t.id} href={'#' + t.id} aria-current={t === template ? 'page' : undefined}>
              {t.name}
            </a>
          ))}
        </nav>
        <button aria-label={full ? 'Exit full screen' : 'Full screen'} onClick={full ? leave : enter}>
          <Icon name={full ? 'Close' : 'Expand'} />
          <span>{full ? 'Exit full screen' : 'Full screen'}</span>
        </button>
      </div>
      <iframe ref={frame} src={src} title={`${template.name} template`} />
    </section>
  );
}
