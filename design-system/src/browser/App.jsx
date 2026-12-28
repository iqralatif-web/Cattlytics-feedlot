import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Toast } from '../components';
import { EDIT, resolveRoute } from './library.js';
import { Icon, LibraryContext, Logo } from './Figma.jsx';
import { Sidebar } from './Sidebar.jsx';
import { ListPage } from './ListPage.jsx';
import { TemplatePage } from './TemplatePage.jsx';
import { COPIES } from './copies.js';
import { TemplatesPage } from './TemplatesPage.jsx';
import { DetailPage } from './DetailPage.jsx';
import { Builder } from './Builder.jsx';
import { UNNAMED } from './BuilderFrame.jsx';
import { SharedTemplate, ShareDialog, sharedId } from './Shared.jsx';
import { tidy } from './screen.js';
import { useSaved } from './useSaved.js';
import { MobileTemplate, MobileTemplates } from './Mobile.jsx';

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

const ancestors = ({ category, item }) => [category, item && !item.ref && item.path.split('/').slice(0, 2).join('/')].filter(Boolean);

export function App(props) {
  const hash = useHash();
  const shared = sharedId(hash);
  if (!shared) return <Browser {...props} hash={hash} />;
  return <LibraryContext.Provider value={props.library.web}><SharedTemplate key={shared} id={shared} /></LibraryContext.Provider>;
}

function Browser({ library, saved, hash }) {
  const route = useMemo(() => resolveRoute(library, hash), [library, hash]);
  const [query, setQuery] = useState(saved.q || '');
  const [filter, setFilter] = useState(saved.f || '');
  const [open, setOpen] = useState(() => new Set(['Foundations', 'Navigation', 'Actions', ...ancestors(route)]));
  const [folded, setFolded] = useState(Boolean(saved.c));
  const [menuOpen, setMenuOpen] = useState(false);
  const templates = useSaved();
  const [created, setCreated] = useState(null);
  // The link in the share dialog: { link }, { failed } or, while it is made, {}.
  const [sharing, setSharing] = useState(null);
  const [told, setTold] = useState(null);
  useEffect(() => {
    const timer = told && setTimeout(setTold, 4000, null);
    return () => clearTimeout(timer);
  }, [told]);
  const [picker, setPicker] = useState(null);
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
    else if (Boolean(route.mobile) !== Boolean(shownRoute.mobile)) setComponents('');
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

  const create = (start) => {
    const id = 'my-' + crypto.randomUUID();
    setCreated(tidy({ id, name: UNNAMED, ...start }));
    window.location.hash = id + EDIT;
  };
  const copyOf = ({ id, name }) => {
    create({ name: `${name} copy`, ...COPIES[id]() });
    setTold({ type: 'Info', text: `You are editing a copy. ${name} itself stays as it is.` });
  };
  const template = (id) => templates.list.find((t) => t.id === id) || (created?.id === id && created);
  const own = route.template?.own && template(route.template.id);
  const share = async (record) => {
    const wait = {};
    setSharing(wait);
    const link = await templates.share(record);
    // Unless the dialog was closed meanwhile.
    setSharing((now) => (now === wait ? { link, failed: !link, own: record.id } : now));
  };

  const toggle = (key) =>
    setOpen((o) => {
      const next = new Set(o);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <LibraryContext.Provider value={route.mobile ? library.mobile : library.web}>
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
          saved={templates}
          pickerRef={setPicker}
          filter={filter}
          onFilter={setFilter}
          filterRef={filterInput}
          folded={folded}
          onFold={() => setFolded(!folded)}
          open={open}
          onToggle={toggle}
          onNavigate={() => setMenuOpen(false)}
        />
        {sharing && <ShareDialog
            {...sharing}
            onStop={sharing.own && (async () => {
              if (!(await templates.unshare(template(sharing.own)))) return false;
              setSharing(null);
              setTold({ type: 'Success', text: 'Sharing stopped. The links no longer work.' });
              return true;
            })}
            onClose={() => setSharing(null)}
          />}
        <div className="toast">{told && <Toast type={told.type}>{told.text}</Toast>}</div>
        <main id="main" ref={main} tabIndex={-1}>
          {route.mobile && route.template ? (
            route.template.all ? <MobileTemplates /> : <MobileTemplate template={route.template} />
          ) : own && route.template.edit ? (
            <Builder
              key={own.id}
              record={own}
              status={templates.status[own.id]}
              slot={picker}
              onSave={templates.save}
              onSaveNow={templates.saveNow}
              onTell={setTold}
              onSaved={() => {
                setCreated(null);
                window.location.replace('#' + own.id);
              }}
              onBrowse={() => {
                setFolded(false);
                setMenuOpen(window.innerWidth <= 880);
              }}
              onAdded={() => setMenuOpen(false)}
            />
          ) : own ? (
            <TemplatePage
              key={own.id}
              record={own}
              onEdit={() => (window.location.hash = own.id + EDIT)}
              onShare={templates.share && (() => share(own))}
              onDelete={async () => {
                if (!(await templates.remove(own.id))) return false;
                setCreated(null);
                window.location.replace('#templates');
              }}
            />
          ) : route.template?.own ? (
            <div className="wrap">
              <h1>{templates.loading ? 'Loading template' : 'Template not found'}</h1>
              {!templates.loading && <p className="lead">It was deleted, or it belongs to someone else. Only the person who made a template can open it.</p>}
            </div>
          ) : route.template?.all ? (
            <div className="wrap">
              <TemplatesPage saved={templates} onCreate={() => create()} onShare={templates.share && share} onShareReady={(t) => setSharing({ link: t.id })} />
            </div>
          ) : route.template ? (
            <TemplatePage template={route.template} onEdit={() => copyOf(route.template)} onShare={() => setSharing({ link: route.template.id })} />
          ) : (
            <div className="wrap" id="view">
              {route.item ? (
                <DetailPage key={route.item.id} item={route.item} mobile={route.mobile} />
              ) : (
                <ListPage category={route.category} mobile={route.mobile} query={query} onQuery={setQuery} />
              )}
            </div>
          )}
        </main>
        <div id="shade" onClick={() => setMenuOpen(false)} />
      </div>
    </LibraryContext.Provider>
  );
}
