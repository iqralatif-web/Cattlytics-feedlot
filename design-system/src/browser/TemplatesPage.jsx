import { UNNAMED, useScale } from './BuilderFrame.jsx';
import { Icon } from './Figma.jsx';
import { TEMPLATES } from './library.js';
import { SCREEN } from './screen.js';
import { FILE, Page, Screen } from './Shared.jsx';

// A template at its own size, scaled down to the card.
function Thumb({ children }) {
  const [area, scale] = useScale(0.1);
  return (
    <div className="thumb" ref={area} inert>
      <div style={{ width: SCREEN.w, height: SCREEN.h, transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

// Not in the icon library.
const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M8.6 10.7l6.8-3.9M8.6 13.3l6.8 3.9" />
    <circle cx="6" cy="12" r="3" /><circle cx="18" cy="5.5" r="3" /><circle cx="18" cy="18.5" r="3" />
  </svg>
);

function Card({ id, name, children, onShare }) {
  return (
    <div className="card">
      <Thumb>{children}</Thumb>
      <div className="meta">
        <h3><a className="go" href={'#' + id}>{name}</a></h3>
      </div>
      {onShare && <button className="card-share" title="Share" aria-label={`Share ${name}`} onClick={onShare}><ShareIcon /></button>}
    </div>
  );
}

export function TemplatesPage({ saved, onCreate, onShare, onShareReady }) {
  return (
    <>
      <div className="title-row">
        <h1>Templates</h1>
        <button className="save" onClick={onCreate}><Icon name="Plus" />Create new template</button>
      </div>
      {saved.failed && <p className="lead">The templates in your account could not be loaded. Reload the page to try again.</p>}
      {saved.list.length > 0 && (
        <section aria-label="Your templates">
          <h2>Your templates</h2>
          <div className="grid">
            {saved.list.map((t) => (
              <Card
                key={t.id}
                id={t.id}
                name={t.name || UNNAMED}
                onShare={onShare && (() => onShare(t))}
              >
                <div className="board">{t.rows ? <Page record={t} side="Expanded" /> : <Screen record={t} />}</div>
              </Card>
            ))}
          </div>
        </section>
      )}
      <section aria-label="Cattlytics templates">
        <h2>Cattlytics templates</h2>
        <div className="grid">
          {TEMPLATES.map((t) => (
            <Card key={t.id} id={t.id} name={t.name} onShare={() => onShareReady(t)}>
              <iframe src={`${FILE}#${t.page.toLowerCase()}`} title={`${t.name} preview`} loading="lazy" tabIndex={-1} />
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
