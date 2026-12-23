import { useContext, useEffect, useRef, useState } from 'react';
import { CATEGORIES, componentsIn, matchesName, slug, TEMPLATES } from './library.js';
import { Icon, LibraryContext, Logo } from './Figma.jsx';
import { DeleteTemplate } from './BuilderFrame.jsx';

const CATEGORY_ICONS = {
  Foundations: 'Draw',
  Navigation: 'Menu',
  Actions: 'Plus',
  Forms: 'Edit Line',
  'Data Display': 'Table',
  Feedback: 'Bell',
  States: 'Loading',
};

// Drawn for this page: no library icon stands for components, templates or a set of icons.
const PAGE_ICONS = {
  Components: 'M12 3 15.5 6.5 12 10 8.5 6.5ZM12 14 15.5 17.5 12 21 8.5 17.5ZM6.5 8.5 10 12 6.5 15.5 3 12ZM17.5 8.5 21 12 17.5 15.5 14 12Z',
  Templates: 'M12 3.5 20.5 8.5 12 13.5 3.5 8.5ZM6.5 10.25 3.5 12 12 17 20.5 12 17.5 10.25M6.5 13.75 3.5 15.5 12 20.5 20.5 15.5 17.5 13.75',
  Icons: 'M7 3.25 10.75 10H3.25ZM3.75 14.25H10.25V20.75H3.75ZM17 13.1 18.35 15.85 21.4 16.3 19.2 18.4 19.7 21.4 17 20 14.3 21.4 14.8 18.4 12.6 16.3 15.65 15.85ZM20.5 6.75A3.5 3.5 0 1 1 13.5 6.75A3.5 3.5 0 1 1 20.5 6.75Z',
};

const PageIcon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PAGE_ICONS[name]} />
  </svg>
);

function IconRail({ category, folded }) {
  const { items } = useContext(LibraryContext);
  const [tip, setTip] = useState(null);
  const show = (c) => (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setTip({ c, at: folded ? { top: box.top + box.height / 2, left: box.right + 12, transform: 'translateY(-50%)' } : { top: box.bottom + 8, left: Math.max(72, box.left + box.width / 2) } });
  };
  return (
    <div className="rail" role="navigation" aria-label="Categories">
      {['', ...CATEGORIES].map((c) => (
        <a
          key={c}
          href={'#' + (c ? slug(c) : 'all')}
          aria-label={c || 'All Components'}
          aria-current={c === category ? 'page' : undefined}
          onMouseEnter={show(c)}
          onMouseLeave={() => setTip(null)}
          onFocus={show(c)}
          onBlur={() => setTip(null)}
        >
          {c === 'Icons' ? <PageIcon name={c} /> : <Icon name={c ? CATEGORY_ICONS[c] : 'Grid View'} />}
        </a>
      ))}
      {tip && (
        <div id="tip" role="tooltip" style={tip.at}>
          {tip.c || 'All Components'}
          <b>{componentsIn(items, tip.c).length}</b>
        </div>
      )}
    </div>
  );
}

function Highlight({ text, term }) {
  const i = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

function Toggle({ open, label, onClick }) {
  return (
    <button className="tg" aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${label}`} onClick={onClick}>
      <Icon name="Down Caret" />
    </button>
  );
}

function Tree({ route, filter, open, onToggle, onNavigate }) {
  const { items } = useContext(LibraryContext);
  const nav = useRef(null);
  const term = filter.trim();
  const isOpen = (key) => !!term || open.has(key);

  useEffect(() => {
    nav.current.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [route]);

  const link = (item, label) => (
    <a key={item.id} className="lk" href={'#' + item.id} title={item.name} aria-current={route.item === item ? 'page' : undefined}>
      <Highlight text={label} term={term} />
    </a>
  );

  // Second level of the Figma name, such as Table in Data Display/Table/Row.
  const families = (category, shown) => {
    const groups = new Map();
    for (const o of shown) {
      const family = o.name.split('/')[1];
      groups.set(family, [...(groups.get(family) || []), o]);
    }
    return [...groups].map(([family, members]) => {
      const key = `${category}/${family}`;
      const total = items.filter((o) => o.name === key || o.name.startsWith(key + '/')).length;
      if (total === 1) return link(members[0], members[0].name.split('/').slice(1).join('/'));
      const parent = members.find((o) => o.name === key);
      return (
        <div key={key}>
          <div className="fam">
            {parent ? (
              link(parent, family)
            ) : (
              <button className="lk" onClick={() => onToggle(key)}>
                <Highlight text={family} term={term} />
              </button>
            )}
            <Toggle open={isOpen(key)} label={family} onClick={() => onToggle(key)} />
          </div>
          {isOpen(key) && (
            <div className="kids">{members.filter((o) => o !== parent).map((o) => link(o, o.name.split('/').slice(2).join('/')))}</div>
          )}
        </div>
      );
    });
  };

  const sections = CATEGORIES.map((category) => {
    const shown = items.filter((o) => o.category === category && (!term || matchesName(o, term)));
    if (!shown.length) return null;
    const components = shown.filter((o) => !o.ref);
    const references = shown.filter((o) => o.ref);
    return (
      <div key={category}>
        <div className="cat">
          <a href={'#' + slug(category)} aria-current={route.category === category && !route.item ? 'page' : undefined}>
            {category}
            <span className="n">{components.length || ''}</span>
          </a>
          <Toggle open={isOpen(category)} label={category} onClick={() => onToggle(category)} />
        </div>
        {isOpen(category) && (
          <div className="kids">
            {category === 'Icons' ? components.map((o) => link(o, o.name.slice('Icons/'.length))) : families(category, components)}
            {references.length > 0 && <div className="sub">References</div>}
            {references.map((o) => link(o, o.name))}
          </div>
        )}
      </div>
    );
  }).filter(Boolean);

  return (
    <nav id="tree" ref={nav} aria-label="Components" onClick={(e) => e.target.closest('a') && onNavigate()}>
      {sections.length ? sections : <p className="none">Nothing matches “{filter}”.</p>}
    </nav>
  );
}

function Templates({ current, saved, onNavigate, onCreate }) {
  const [asking, setAsking] = useState(null);
  return (
    <nav className="tpls" aria-label="Templates">
      {TEMPLATES.map((t) => (
        <a key={t.id} className="lk" href={'#' + t.id} aria-current={t === current ? 'page' : undefined} onClick={onNavigate}>
          {t.name}
        </a>
      ))}
      {(saved.list.length > 0 || saved.loading || saved.failed) && <h3 className="sub">Your templates</h3>}
      {saved.list.map((t) => (
        <div key={t.id} className="own">
          <a className="lk" href={'#' + t.id} onClick={onNavigate}>
            {t.name || 'Untitled template'}
          </a>
          <button title="Delete template" aria-label={`Delete ${t.name || 'Untitled template'}`} onClick={() => setAsking(t)}>
            <Icon name="Delete" />
          </button>
        </div>
      ))}
      {asking && <DeleteTemplate name={asking.name} onClose={() => setAsking(null)} onDelete={() => { saved.remove(asking.id); setAsking(null); }} />}
      {saved.loading && !saved.list.length && <p className="none">Loading...</p>}
      {saved.failed && <p className="none">The templates in your account could not be loaded. Reload the page to try again.</p>}
      <button className="new" title="Create new template" onClick={onCreate}>
        <Icon name="Plus" />
        <span>Create new template</span>
      </button>
    </nav>
  );
}

// `components` is the address of the last component page, so its tab returns there. On a component page the tab opens the overview,
// and from an own template the Templates tab goes back to the list.
export function Sidebar({ route, components, filter, onFilter, filterRef, folded, onFold, onCreate, saved, pickerRef, ...tree }) {
  const tab = route.template ? 'Templates' : 'Components';
  return (
    <aside id="side" aria-label="Design system navigation">
      <div className="top">
        <div className="head">
          <a className="brand" href="#all" aria-label="Cattlytics Design System, all components">
            <Logo />
            <b>Design System</b>
          </a>
          <button className="fold" aria-expanded={!folded} aria-label="Side panel" title={folded ? 'Expand side panel' : 'Collapse side panel'} onClick={onFold}>
            <Icon name="Collapse" />
          </button>
        </div>
        <div className="tabs" role="navigation" aria-label="Components or templates">
          {Object.entries({ Components: (route.template && components) || 'all', Templates: (!route.template?.own && route.template?.id) || TEMPLATES[0].id }).map(([name, id]) => (
            <a key={name} href={'#' + id} title={folded ? name : undefined} aria-current={name === tab ? 'true' : undefined}>
              <PageIcon name={name} />
              <span>{name}</span>
            </a>
          ))}
        </div>
        {!route.template && (
          <>
            <IconRail category={route.category} folded={folded} />
            <label className="field">
              <Icon name="Search" />
              <input
                id="filter"
                ref={filterRef}
                type="search"
                placeholder="Filter..."
                aria-label="Filter the component list"
                autoComplete="off"
                value={filter}
                onChange={(e) => onFilter(e.target.value)}
              />
            </label>
          </>
        )}
      </div>
      {route.template?.own ? (
        <div className="picker" ref={pickerRef} />
      ) : route.template ? (
        <Templates current={route.template} onNavigate={tree.onNavigate} onCreate={onCreate} saved={saved} />
      ) : (
        <Tree route={route} filter={filter} {...tree} />
      )}
    </aside>
  );
}
