import { useCallback, useEffect, useRef, useState } from 'react';
import { Header, NotificationPanel, ProfileMenu, Sidebar, Toast } from '../components';
import { Analytics } from './Analytics.jsx';
import { Dashboard } from './Dashboard.jsx';
import { CATTLE, NOTICES, TOPS } from './data.js';
import { History } from './History.jsx';
import { ManageCattle } from './ManageCattle.jsx';
import { SampleChatbot } from './SampleChatbot.jsx';

const PAGES = { Dashboard, Cattle: ManageCattle, Analytics, History };
const pageFromHash = () => Object.keys(PAGES).find((name) => name.toLowerCase() === window.location.hash.slice(1)) || 'Dashboard';

// chat is the chatbot that floats over the dashboard.
export function App({ chat = <SampleChatbot /> }) {
  const [page, setPage] = useState(pageFromHash);
  const [cattle, setCattle] = useState(CATTLE);
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState(null);
  const [notices, setNotices] = useState(NOTICES);
  const [header, setHeader] = useState('Default');
  const [sidebar, setSidebar] = useState(() => (window.innerWidth < 1100 ? 'Collapsed' : 'Expanded'));
  const bar = useRef(null);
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
    // 80 is the logo, which stays on top.
    if (at < 80 || at > height - 120) side.current.scrollTop += at - height / 2;
  }, [page]);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1100px)');
    const fit = () => setSidebar(wide.matches ? 'Expanded' : 'Collapsed');
    // The design system page leaves full screen on Escape, unless Escape closes something here first.
    const escape = (e) => {
      if (e.key === 'Escape' && window.parent !== window && !document.querySelector('dialog[open], [role=dialog], [aria-expanded=true]:not(.cl-side-collapse, :is(.cl-history, .cl-history-month) *)')) window.parent.postMessage({ escape: true }, '*');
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
    const outside = (e) => bar.current.contains(e.target) || setHeader('Default');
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
  const top = TOPS[page === 'Cattle' ? 'Manage Cattle' : page];
  const actions = top.actions.map((o) => (o.label === 'Add Animal' ? { ...o, onClick: () => setAdding(true) } : o));

  return (
    <div className="tpl">
      <div className="tpl-side" ref={side}><Sidebar active={page} onSelect={go} state={sidebar} onStateChange={setSidebar} /></div>
      <div className="tpl-header" ref={bar}>
        <Header {...top} actions={actions} state={header} onStateChange={setHeader} count={unread} initials="BC" name="Ben Carter" profileOpen={header === 'Profile open'} onProfile={() => setHeader(header === 'Profile open' ? 'Default' : 'Profile open')} />
        {header === 'Profile open' && <div className="tpl-profile"><ProfileMenu autoFocus onSelect={() => setHeader('Default')} /></div>}
        {header === 'Notifications open' && <div className="tpl-notices"><NotificationPanel {...notices} onOpen={read} /></div>}
      </div>
      <main className="tpl-main"><Page cattle={cattle} setCattle={setCattle} notify={notify} go={go} adding={adding} onAddingChange={setAdding} /></main>
      {page === 'Dashboard' && <div className="tpl-chat">{chat}</div>}
      {toast && <div className="tpl-toast"><Toast key={toast.key} type={toast.type} onClose={() => setToast(null)}>{toast.message}</Toast></div>}
    </div>
  );
}
