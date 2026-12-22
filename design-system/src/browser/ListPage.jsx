import { useContext, useRef } from 'react';
import { componentsIn, matchesAll } from './library.js';
import { Icon, LibraryContext, Preview } from './Figma.jsx';

function Card({ item }) {
  return (
    <div className="card">
      <Preview item={item} variants={item.variants} />
      <div className="meta">
        <h3>
          <a className="go" href={'#' + item.id}>
            {item.name}
          </a>
        </h3>
        {item.desc && <p>{item.desc}</p>}
        {item.variants.length > 1 && <span className="n">{item.variants.length} variants</span>}
      </div>
    </div>
  );
}

function IconTile({ item }) {
  return (
    <div>
      <Icon name={item.name.slice('Icons/'.length)} />
      <a className="go" href={'#' + item.id}>
        Icons/
        <wbr />
        {item.name.slice('Icons/'.length)}
      </a>
    </div>
  );
}

function Grid({ items }) {
  const icons = items.filter((o) => o.category === 'Icons');
  const rest = items.filter((o) => o.category !== 'Icons');
  return (
    <>
      {rest.length > 0 && <div className="grid">{rest.map((o) => <Card key={o.id} item={o} />)}</div>}
      {rest.length > 0 && icons.length > 0 && <h2>Icons</h2>}
      {icons.length > 0 && <div className="icons">{icons.map((o) => <IconTile key={o.id} item={o} />)}</div>}
    </>
  );
}

function intro(category, components) {
  const icons = components.filter((o) => o.category === 'Icons').length;
  const count = components.length - icons;
  if (!category)
    return `${count} components and ${icons} icons from the Cattlytics Figma library. Browse by category, filter by name, or open one to see its variants.`;
  if (category === 'Foundations') return '';
  if (category === 'Icons') return `${icons} icons. Open one to see it larger.`;
  return `${count} components, grouped as in the Figma file.`;
}

export function ListPage({ category, query, onQuery }) {
  const { items } = useContext(LibraryContext);
  const input = useRef(null);
  const components = componentsIn(items, category);
  const references = items.filter((o) => o.ref && category === 'Foundations');
  const found = [...components, ...references].filter((o) => !query.trim() || matchesAll(o, query));
  const lead = intro(category, components);
  const grouped = category && category !== 'Icons';

  return (
    <>
      <h1>{category || 'All Components'}</h1>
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
