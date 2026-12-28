import { useContext, useRef } from 'react';
import { iconSvg, useCopy } from './copy.js';
import { componentsIn, matchesAll } from './library.js';
import { Icon, LibraryContext, Preview, SvgCopied } from './Figma.jsx';

function Card({ item }) {
  return (
    <div className="card">
      <Preview item={item} variants={item.variants} />
      <div className="meta">
        <h3>
          <a className="go" href={'#' + item.id}>
            {item.path}
          </a>
        </h3>
        {item.desc && <p>{item.desc}</p>}
        {item.variants.length > 1 && <span className="n">{item.variants.length} variants</span>}
      </div>
    </div>
  );
}

// The Figma library has no copy icon, so this one belongs to the page only.
const COPY = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></svg>;

// `svg` is set where a component is only a picture from Figma.
const isIcon = (o) => o.category === 'Icons' && !o.variants[0].svg;

function IconTile({ item }) {
  const [state, copy] = useCopy();
  const label = state || 'Copy SVG';
  return (
    <div>
      <Icon name={item.name.slice('Icons/'.length)} />
      <a className="go" href={'#' + item.id}>
        Icons/
        <wbr />
        {item.name.slice('Icons/'.length)}
      </a>
      <button className={state ? 'grab done' : 'grab'} title={label} aria-label={`Copy SVG for ${item.name}`} onClick={(e) => copy(iconSvg(e.currentTarget.parentElement.querySelector('svg'), item.id))}>
        {state ? <Icon name={state === 'Copied' ? 'Tick' : 'Warning'} /> : COPY}
      </button>
      <SvgCopied state={state} />
    </div>
  );
}

function Grid({ items }) {
  const icons = items.filter(isIcon);
  const rest = items.filter((o) => !isIcon(o));
  return (
    <>
      {rest.length > 0 && <div className="grid">{rest.map((o) => <Card key={o.id} item={o} />)}</div>}
      {rest.length > 0 && icons.length > 0 && <h2>Icons</h2>}
      {icons.length > 0 && <div className="icons">{icons.map((o) => <IconTile key={o.id} item={o} />)}</div>}
    </>
  );
}

function intro(category, components, mobile) {
  if (mobile) return `${components.length} mobile app component${components.length === 1 ? '' : 's'}${category ? '' : ' from the Cattlytics Figma library'}. Shown as in Figma, not built in React yet.`;
  const icons = components.filter((o) => o.category === 'Icons').length;
  const count = components.length - icons;
  if (!category)
    return `${count} components and ${icons} icons from the Cattlytics Figma library. Browse by category, filter by name, or open one to see its variants.`;
  if (category === 'Foundations') return '';
  if (category === 'Icons') return `${icons} icons. Open one to see it larger, or copy its SVG code from its corner.`;
  return `${count} components, grouped as in the Figma file.`;
}

export function ListPage({ category, mobile, query, onQuery }) {
  const { items } = useContext(LibraryContext);
  const input = useRef(null);
  const components = componentsIn(items, category);
  const references = items.filter((o) => o.ref && category === 'Foundations');
  const found = [...components, ...references].filter((o) => !query.trim() || matchesAll(o, query));
  const lead = intro(category, components, mobile);
  const grouped = category && category !== 'Icons';

  return (
    <>
      <h1>{category || (mobile ? 'All Mobile Components' : 'All Components')}</h1>
      {lead && <p className="lead">{lead}</p>}
      <div className="tools">
        <label className="field">
          <Icon name="Search" />
          <input
            id="search"
            ref={input}
            type="search"
            placeholder="Search components"
            aria-label="Search components"
            autoComplete="off"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
          />
        </label>
      </div>
      <div id="res">
        {grouped
          ? [...new Set(found.map((o) => o.group))].map((group) => (
              <section key={group}>
                <h2>{group}</h2>
                <Grid items={found.filter((o) => o.group === group)} />
              </section>
            ))
          : <Grid items={found} />}
        {!found.length && (
          <div className="empty">
            <p>No component matches “{query}”.</p>
            <button
              id="clear"
              onClick={() => {
                onQuery('');
                input.current.focus();
              }}
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </>
  );
}
