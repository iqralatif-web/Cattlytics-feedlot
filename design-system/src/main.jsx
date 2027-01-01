import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './browser/App.jsx';
import { indexLibrary } from './browser/library.js';
import './components';
import './browser/browser.css';

const root = createRoot(document.getElementById('root'));
const message = (text) =>
  root.render(
    <main className="wrap">
      <h1>Cattlytics Design System</h1>
      <p className="lead" role="status">{text}</p>
    </main>,
  );

async function load() {
  const [response, mobile] = await Promise.all([fetch('library.json'), fetch('mobile.json')]);
  if (!response.ok) throw new Error(`library.json: ${response.status}`);
  if (!mobile.ok) throw new Error(`mobile.json: ${mobile.status}`);
  const reader = response.body.getReader();
  const parts = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    bytes += value.length;
    message(`Loading components, ${(bytes / 1e6).toFixed(1)} MB received`);
  }
  return { web: indexLibrary(JSON.parse(await new Blob(parts).text())), mobile: indexLibrary(await mobile.json()) };
}

message('Loading components');
load().then(
  (library) => {
    const start = (saved) =>
      root.render(
        <StrictMode>
          <App library={library} saved={saved || {}} />
        </StrictMode>,
      );
    const hot = window.claude?.hot;
    if (hot?.ready) hot.ready(start);
    else start(hot?.data);
  },
  (error) => {
    console.error(error);
    message('The component library could not be loaded. Reload the page to try again.');
  },
);
