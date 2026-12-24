import { useCallback, useEffect, useRef, useState } from 'react';
import { AddRanch, Backdrop, Header, IconButton, Icons as I, NotificationPanel, ProfileMenu, RanchSwitcher, Sidebar, Toast } from '../components';
import { Analytics } from './Analytics.jsx';
import { Dashboard } from './Dashboard.jsx';
import { CATTLE, NOTICES, ORGANIZATIONS, RANCHES } from './data.js';
import { ManageCattle } from './ManageCattle.jsx';
import { SampleChatbot } from './SampleChatbot.jsx';

const PAGES = { Dashboard, Cattle: ManageCattle, Analytics };
const pageFromHash = () => Object.keys(PAGES).find((name) => name.toLowerCase() === window.location.hash.slice(1)) || 'Dashboard';

export function App() {
  const [page, setPage] = useState(pageFromHash);
  const [cattle, setCattle] = useState(CATTLE);
  const [ranches, setRanches] = useState(RANCHES);
  const [ranch, setRanch] = useState(RANCHES[1]);
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState(null);
  const [notices, setNotices] = useState(NOTICES);
  const [header, setHeader] = useState('Default');
  const [sidebar, setSidebar] = useState(() => (window.innerWidth < 1100 ? 'Collapsed' : 'Expanded'));
  const top = useRef(null);
  const side = useRef(null);

  useEffect(() => {
    const update = () => setPage(pageFromHash());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    // The design system page shows these screens in a frame and highlights the current one in its side panel.
    if (window.parent !== window) window.parent.postMessage({ template: page }, '*');
    // The menu is longer than the screen, so bring the current page's item into view.
    const item = side.current.querySelector('[aria-current]');
    const { top: from, height } = side.current.getBoundingClientRect();
    const at = item.getBoundingClientRect().top - from;
    if (at < 0 || at > height - 120) side.current.scrollTop += at - height / 2;
  }, [page]);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1100px)');
    const fit = () => setSidebar(wide.matches ? 'Expanded' : 'Collapsed');
    // The design system page leaves full screen on Escape, unless Escape closes something here first.
    const escape = (e) => {
      if (e.key === 'Escape' && window.parent !== window && !document.querySelector('dialog[open], [role=dialog], [aria-expanded=true]:not(.cl-side-collapse, .cl-history *)')) window.parent.postMessage({ escape: true }, '*');
    };
    wide.addEventListener('change', fit);
    window.addEventListener('keydown', escape, true);
    return () => {
      wide.removeEventListener('change', fit);
      window.removeEventListener('keydown', escape, true);
    };
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (header === 'Default') return;
    const outside = (e) => top.current.contains(e.target) || setHeader('Default');
    const escape = (e) => e.key === 'Escape' && setHeader('Default');
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [header]);

  const notify = useCallback((message, type = 'Success') => setToast({ message, type, key: Date.now() }), []);
  // Menu entries without a template do nothing.
  const go = (name) => {
    if (PAGES[name]) window.location.hash = name.toLowerCase();
  };
  const read = (id) => {
    const mark = (list) => list.map((n) => (n.id === id ? { ...n, state: 'Read' } : n));
    setNotices({ today: mark(notices.today), earlier: mark(notices.earlier) });
  };
  const unread = [...notices.today, ...notices.earlier].filter((n) => n.state === 'Unread').length;
  const Page = PAGES[page];

  return (
    <div className="tpl">
      <div className="tpl-header" ref={top}>
        <Header state={header} onStateChange={setHeader} count={unread} initials="BC" name="Ben Carter" profileOpen={header === 'Profile open'} onProfile={() => setHeader(header === 'Profile open' ? 'Default' : 'Profile open')}>
          <div className="tpl-ranches" onClickCapture={() => setHeader('Default')}><RanchSwitcher ranches={ranches} current={ranch} onChange={setRanch} /><IconButton type="Soft" icon={I.Plus} label="Add Ranch" title="Add Ranch" onClick={() => setAdding(true)} /></div>
        </Header>
        {header === 'Profile open' && <div className="tpl-profile"><ProfileMenu autoFocus onSelect={() => setHeader('Default')} /></div>}
        {header === 'Notifications open' && <div className="tpl-notices"><NotificationPanel {...notices} onOpen={read} /></div>}
      </div>
      <div className="tpl-side" ref={side}><Sidebar active={page} onSelect={go} state={sidebar} onStateChange={setSidebar} /></div>
      <main className="tpl-main"><Page ranch={ranch.name} cattle={cattle} setCattle={setCattle} notify={notify} go={go} /></main>
      {page === 'Dashboard' && <div className="tpl-chat"><SampleChatbot /></div>}
      {adding && <Backdrop label="Add Ranch" onClose={() => setAdding(false)}><AddRanch ranches={ranches} organizations={ORGANIZATIONS} onClose={() => setAdding(false)} onAdd={(added) => { setRanches([...ranches, added]); setRanch(added); setAdding(false); notify(`${added.name} added.`); }} /></Backdrop>}
      {toast && <div className="tpl-toast"><Toast key={toast.key} type={toast.type} onClose={() => setToast(null)}>{toast.message}</Toast></div>}
    </div>
  );
}
