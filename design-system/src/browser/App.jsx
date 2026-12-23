import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { resolveRoute } from './library.js';
import { Icon, LibraryContext, Logo } from './Figma.jsx';
import { Sidebar } from './Sidebar.jsx';
import { ListPage } from './ListPage.jsx';
import { TemplatePage } from './TemplatePage.jsx';
import { DetailPage } from './DetailPage.jsx';
import { CreateTemplate } from './CreateTemplate.jsx';

const currentHash = () => window.location.hash.slice(1);

function useHash() {
  const [hash, setHash] = useState(currentHash);
  useEffect(() => {
    const update = () => setHash(currentHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return hash;
}

const ancestors = ({ category, item }) => [category, item && !item.ref && item.name.split('/').slice(0, 2).join('/')].filter(Boolean);

export function App({ library, saved }) {
  const hash = useHash();
  const route = useMemo(() => resolveRoute(library, hash), [library, hash]);
  const [query, setQuery] = useState(saved.q || '');
  const [filter, setFilter] = useState(saved.f || '');
  const [open, setOpen] = useState(() => new Set(['Foundations', 'Navigation', 'Actions', ...ancestors(route)]));
  const [folded, setFolded] = useState(Boolean(saved.c));
  const [menuOpen, setMenuOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [components, setComponents] = useState(route.template ? '' : hash);
  const main = useRef(null);
  const menuButton = useRef(null);
  const filterInput = useRef(null);

  // Adjusting state during render opens the sidebar branch in the same paint, so it can scroll into view.
  const [shownRoute, setShownRoute] = useState(route);
  if (shownRoute !== route) {
    setShownRoute(route);
    setOpen(new Set([...open, ...ancestors(route)]));
    // Changing tab keeps the phone menu open, so its list can be used.
    setMenuOpen(menuOpen && !route.template !== !shownRoute.template);
    if (!route.template) setComponents(hash);
  }
  useLayoutEffect(() => {
    main.current.scrollTop = 0;
  }, [route]);

  // The claude.ai viewer reloads open pages on a new version; this keeps what was typed.
  const typed = useRef();
  typed.current = { q: query, f: filter, c: folded };
  useEffect(() => window.claude?.hot?.snapshot?.(() => typed.current) && undefined, []);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (menuOpen) (filterInput.current || document.querySelector('#side .tabs [aria-current]')).focus();
    else if (wasOpen.current) menuButton.current.focus();
    wasOpen.current = menuOpen;
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const toggle = (key) =>
    setOpen((o) => {
      const next = new Set(o);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <LibraryContext.Provider value={library}>
      <div className={'app' + (menuOpen ? ' open' : '') + (folded ? ' folded' : '')}>
        <header className="mob">
          <button id="menu" ref={menuButton} aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="side" onClick={() => setMenuOpen(true)}>
            <Icon name="Menu" />
          </button>
          <Logo />
          <b>Design System</b>
        </header>
        <Sidebar
          route={route}
          components={components}
          onCreate={() => setCreating(true)}
          filter={filter}
          onFilter={setFilter}
          filterRef={filterInput}
          folded={folded}
          onFold={() => setFolded(!folded)}
          open={open}
          onToggle={toggle}
          onNavigate={() => setMenuOpen(false)}
        />
        <main id="main" ref={main} tabIndex={-1}>
          {route.template ? (
            <TemplatePage template={route.template} />
          ) : (
            <div className="wrap" id="view">
              {route.item ? (
                <DetailPage key={route.item.id} item={route.item} />
              ) : (
                <ListPage category={route.category} query={query} onQuery={setQuery} />
              )}
            </div>
          )}
        </main>
        {creating && <CreateTemplate onClose={() => setCreating(false)} />}
        <div id="shade" onClick={() => setMenuOpen(false)} />
      </div>
    </LibraryContext.Provider>
  );
}
