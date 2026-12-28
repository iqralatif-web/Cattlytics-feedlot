import { useContext, useEffect, useRef, useState } from 'react';
import { CATEGORIES, componentsIn, matchesName, MOBILE_TEMPLATES, slug, TEMPLATES } from './library.js';
import { Icon, LibraryContext, Logo } from './Figma.jsx';
import { DeleteTemplate, UNNAMED } from './BuilderFrame.jsx';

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
  Web: 'M4 4.5H20A1.5 1.5 0 0 1 21.5 6V15A1.5 1.5 0 0 1 20 16.5H4A1.5 1.5 0 0 1 2.5 15V6A1.5 1.5 0 0 1 4 4.5ZM8.5 20H15.5M12 16.5V20',
  'Mobile App': 'M8.5 2.5H15.5A2 2 0 0 1 17.5 4.5V19.5A2 2 0 0 1 15.5 21.5H8.5A2 2 0 0 1 6.5 19.5V4.5A2 2 0 0 1 8.5 2.5ZM11 18.5H13',
  Icons: 'M7 3.25 10.75 10H3.25ZM3.75 14.25H10.25V20.75H3.75ZM17 13.1 18.35 15.85 21.4 16.3 19.2 18.4 19.7 21.4 17 20 14.3 21.4 14.8 18.4 12.6 16.3 15.65 15.85ZM20.5 6.75A3.5 3.5 0 1 1 13.5 6.75A3.5 3.5 0 1 1 20.5 6.75Z',
};

const PageIcon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PAGE_ICONS[name]} />
  </svg>
);

const address = (c, mobile) => (mobile ? 'mobile' + (c && '-' + slug(c)) : c ? slug(c) : 'all');

function IconRail({ category, folded, mobile }) {
  const { items } = useContext(LibraryContext);
  const [tip, setTip] = useState(null);
  const show = (c) => (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setTip({ c, at: folded ? { top: box.top + box.height / 2, left: box.right + 12, transform: 'translateY(-50%)' } : { top: box.bottom + 8, left: Math.max(72, box.left + box.width / 2) } });
  };
  return (
    <div className="rail" role="navigation" aria-label="Categories">
      {['', ...CATEGORIES.filter((c) => items.some((o) => o.category === c))].map((c) => (
        <a
          key={c}
          href={'#' + address(c, mobile)}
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
      const family = o.path.split('/')[1];
      groups.set(family, [...(groups.get(family) || []), o]);
    }
    return [...groups].map(([family, members]) => {
      const key = `${category}/${family}`;
      const total = items.filter((o) => o.path === key || o.path.startsWith(key + '/')).length;
      if (total === 1) return link(members[0], members[0].path.split('/').slice(1).join('/'));
      const parent = members.find((o) => o.path === key);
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
            <div className="kids">{members.filter((o) => o !== parent).map((o) => link(o, o.path.split('/').slice(2).join('/')))}</div>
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
          <a href={'#' + address(category, route.mobile)} aria-current={route.category === category && !route.item ? 'page' : undefined}>
            {category}
            <span className="n">{components.length || ''}</span>
          </a>
          <Toggle open={isOpen(category)} label={category} onClick={() => onToggle(category)} />
        </div>
        {isOpen(category) && (
          <div className="kids">
            {category === 'Icons' ? components.map((o) => link(o, o.path.slice('Icons/'.length))) : families(category, components)}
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

function Templates({ current, mobile, saved, onNavigate }) {
  const [asking, setAsking] = useState(null);
  return (
    <nav className="tpls" aria-label="Templates">
      {(mobile ? MOBILE_TEMPLATES : TEMPLATES).map((t) => (
        <a key={t.id} className="lk" href={'#' + t.id} aria-current={t === current ? 'page' : undefined} onClick={onNavigate}>
          {t.name}
        </a>
      ))}
      {!mobile && (saved.list.length > 0 || saved.loading || saved.failed) && <h3 className="sub">Your templates</h3>}
      {!mobile && saved.list.map((t) => (
        <div key={t.id} className="own">
          <a className="lk" href={'#' + t.id} aria-current={t.id === current.id ? 'page' : undefined} onClick={onNavigate}>
            {t.name || UNNAMED}
          </a>
          <button title="Delete template" aria-label={`Delete ${t.name || UNNAMED}`} onClick={() => setAsking(t)}>
            <Icon name="Delete" />
          </button>
        </div>
      ))}
      {asking && <DeleteTemplate record={asking} onClose={() => setAsking(null)} onDelete={async () => ((await saved.remove(asking.id)) ? setAsking(null) : false)} />}
      {!mobile && saved.loading && !saved.list.length && <p className="none">Loading...</p>}
      {!mobile && saved.failed && <p className="none">The templates in your account could not be loaded. Reload the page to try again.</p>}
    </nav>
  );
}

// `components` is the address of the last component page, so its tab returns there. On a component page the tab opens the overview.
export function Sidebar({ route, components, filter, onFilter, filterRef, folded, onFold, saved, pickerRef, ...tree }) {
  // The same place on the other side: templates stay templates, and a category stays where both sides have it.
  const counterpart = (mobile) => (route.template ? (mobile ? 'mobile-templates' : 'templates') : address(route.category === 'Foundations' ? '' : route.category, mobile));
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
        <div className="platform" role="navigation" aria-label="Web or mobile app">
          {['Web', 'Mobile App'].map((name) => (
            <a key={name} href={'#' + counterpart(name !== 'Web')} title={folded ? name : undefined} aria-current={(name !== 'Web') === Boolean(route.mobile) ? 'true' : undefined}>
              <PageIcon name={name} />
              <span>{name}</span>
            </a>
          ))}
        </div>
        <div className="tabs" role="navigation" aria-label="Components or templates">
          {Object.entries({ Components: (route.template && components) || address('', route.mobile), Templates: route.mobile ? 'mobile-templates' : 'templates' }).map(([name, id]) => (
            <a key={name} href={'#' + id} title={folded ? name : undefined} aria-current={name === tab ? 'true' : undefined}>
              <PageIcon name={name} />
              <span>{name}</span>
            </a>
          ))}
        </div>
        {!route.template && (
          <>
            <IconRail mobile={route.mobile} category={route.category} folded={folded} />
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
      {route.template?.edit ? (
        <div className="picker" ref={pickerRef} />
      ) : route.template ? (
        <Templates current={route.template} mobile={route.mobile} onNavigate={tree.onNavigate} saved={saved} />
      ) : (
        <Tree route={route} filter={filter} {...tree} />
      )}
    </aside>
  );
}
