import { useState } from 'react';
import { DeleteTemplate, UNNAMED, useScale } from './BuilderFrame.jsx';
import { Icon } from './Figma.jsx';
import { TEMPLATES } from './library.js';
import { SCREEN } from './screen.js';
import { Page, Screen } from './Shared.jsx';
import { FILE } from './TemplatePage.jsx';

// A template at its own size, scaled down to the card.
function Thumb({ children }) {
  const [area, scale] = useScale(0.1);
  return (
    <div className="thumb" ref={area} inert>
      <div style={{ width: SCREEN.w, height: SCREEN.h, transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

function Card({ id, name, children, tools }) {
  return (
    <div className="card">
      <Thumb>{children}</Thumb>
      <div className="meta">
        <h3><a className="go" href={'#' + id}>{name}</a></h3>
      </div>
      {tools && <div className="card-tools">{tools}</div>}
    </div>
  );
}

export function TemplatesPage({ saved, onCreate, onShare }) {
  const [asking, setAsking] = useState(null);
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
                tools={
                  <>
                    <a href={'#' + t.id}>Edit</a>
                    {onShare && <button onClick={() => onShare(t.id)}>Share</button>}
                    <button className="is-delete" onClick={() => setAsking(t)}>Delete</button>
                  </>
                }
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
            <Card key={t.id} id={t.id} name={t.name}>
              <iframe src={`${FILE}#${t.page.toLowerCase()}`} title={`${t.name} preview`} loading="lazy" tabIndex={-1} />
            </Card>
          ))}
        </div>
      </section>
      {asking && <DeleteTemplate record={asking} onClose={() => setAsking(null)} onDelete={async () => ((await saved.remove(asking.id)) ? setAsking(null) : false)} />}
    </>
  );
}
