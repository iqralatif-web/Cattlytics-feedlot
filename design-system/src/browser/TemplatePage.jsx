import { useEffect, useRef, useState } from 'react';
import { TEMPLATES } from './library.js';

const FILE = import.meta.env.DEV ? 'templates/index.html' : 'templates.html';

// The screens are laid out for a whole window, so they run in a frame of their own.
export function TemplatePage({ template }) {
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
      const next = TEMPLATES.find((t) => t.page === e.data?.template);
      if (!next || next.page === shown.current) return;
      shown.current = next.page;
      window.location.replace('#' + next.id);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return <iframe className="screen" ref={frame} src={src} title={`${template.name} template`} />;
}
