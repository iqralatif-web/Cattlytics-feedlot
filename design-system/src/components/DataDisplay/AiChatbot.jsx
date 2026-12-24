import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Close, Microphone } from '../Icons';
import { cx } from '../shared.jsx';
import { csvOf } from './csv.js';

// Drawn from the reference site, because the icon library has none of these.
const draw = (children, viewBox = 24) => ({ size }) => (
  <svg width={size} height={size} viewBox={`0 0 ${viewBox} ${viewBox}`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const Robot = draw(<g strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="3" /><path d="M12 4v4M3 12H1M23 12h-2" /><g fill="currentColor" stroke="none"><circle cx="8.5" cy="14" r="1.5" /><circle cx="15.5" cy="14" r="1.5" /><circle cx="12" cy="3" r="1" /></g></g>);
const Paperclip = draw(<path strokeWidth="1.3" d="m13.5 7.5-6 6a4 4 0 0 1-5.66-5.66l6.5-6.5a2.5 2.5 0 0 1 3.54 3.54l-6.5 6.5a1 1 0 0 1-1.42-1.42l6-6" />, 16);
const ArrowUp = draw(<path strokeWidth="1.4" d="M6 10V2M2.5 5.5 6 2l3.5 3.5" />, 12);
const Download = draw(<path strokeWidth="1.4" d="M7 1v8M4 6l3 3 3-3M2 11h10" />, 14);

const TICK = 18;
// The table follows the text above it by this many ticks.
const PAUSE = 22;

function saveFile({ filename, data }) {
  const url = URL.createObjectURL(new Blob([data], { type: 'text/csv' }));
  Object.assign(document.createElement('a'), { href: url, download: filename }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const Table = ({ columns, rows }) => (
  <div className="cl-ai-table">
    <table>
      <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{rows.map((row, r) => <tr key={r}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

// onAsk gets the question and gives the answer, or a promise of it: { intro, table: { columns, rows }, text }, or only a text.
// The intro shows at once, then the table, then the text is typed out. onDownload gets { filename, data }; null hides the button.
export function AiChatbot({
  title = 'Ask Cattlytics',
  placeholder = 'Ask anything about your ranch...',
  note = 'Cattlytics Chat AI can make mistakes. Check important info, just in case, before proceeding',
  defaultOpen = false,
  defaultQuestion,
  onAsk,
  onMicrophone,
  onAttach,
  onDownload = saveFile,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [chatting, setChatting] = useState(false);
  const [question, setQuestion] = useState('');
  // Nothing while the answer is on its way.
  const [answer, setAnswer] = useState(null);
  const [typed, setTyped] = useState(0);
  const input = useRef(null);
  const launcher = useRef(null);
  const log = useRef(null);
  // Follows the text down, until someone scrolls up to read.
  const follow = useRef(true);
  // Counts the questions, so an answer that comes after the chat was closed is dropped.
  const asked = useRef(0);

  const text = answer?.text ?? '';
  const typing = chatting && (!answer || typed < text.length);

  const ask = async (value) => {
    const id = ++asked.current;
    follow.current = true;
    setAnswer(null);
    setChatting(true);
    let next;
    try {
      next = await onAsk?.(value);
    } catch (error) {
      console.error(error);
      next = 'Something went wrong. Please ask again.';
    }
    if (id !== asked.current) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTyped(still ? Infinity : next?.table ? -PAUSE : 0);
    setAnswer(typeof next === 'string' ? { text: next } : next ?? {});
  };
  const toggle = (next) => {
    // At once, because the box takes the focus only after it is open.
    flushSync(() => setOpen(next));
    (next ? input : launcher).current.focus({ preventScroll: true });
  };
  const close = () => {
    asked.current++;
    setChatting(false);
    toggle(false);
  };

  useEffect(() => {
    if (defaultQuestion) ask(defaultQuestion);
  }, []);
  useEffect(() => {
    if (!chatting || !answer || typed >= text.length) return;
    const timer = setTimeout(() => setTyped(typed + 1), TICK);
    return () => clearTimeout(timer);
  }, [chatting, answer, typed]);
  useEffect(() => {
    if (follow.current) log.current.scrollTop = log.current.scrollHeight;
  }, [answer, typed]);

  return (
    <div
      className={cx('cl-ai', open && 'is-open', open && chatting && 'is-chatting')}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return;
        e.stopPropagation();
        toggle(false);
      }}
    >
      <section className="cl-ai-panel" aria-label={title} inert={!open || !chatting}>
        <header>
          <i className="cl-ai-face"><Robot size={14} /></i>
          <h2>{title}</h2>
          <span role="status">{typing && 'Typing...'}</span>
          <button type="button" aria-label="Close chat" onClick={close}><Close size={16} /></button>
        </header>
        <div
          className="cl-ai-log"
          ref={log}
          role="log"
          aria-label="Answer"
          aria-busy={typing}
          tabIndex={0}
          onScroll={(e) => {
            const { scrollHeight, scrollTop, clientHeight } = e.currentTarget;
            follow.current = scrollHeight - scrollTop - clientHeight < 24;
          }}
        >
          <i className="cl-ai-face"><Robot size={12} /></i>
          {answer ? (
            <div>
              {answer.intro && <p>{answer.intro}</p>}
              {answer.table && typed >= 0 && <Table {...answer.table} />}
              {text && typed >= 0 && <p className={typing ? 'is-typing' : undefined}>{text.slice(0, typed)}</p>}
              {answer.table && !typing && onDownload && <button type="button" onClick={() => onDownload({ filename: 'cattlytics-data.csv', data: csvOf(answer.table) })}><Download size={13} />Download Data</button>}
            </div>
          ) : <div className="cl-ai-dots"><b /><b /><b /></div>}
        </div>
        <footer>{note}</footer>
      </section>
      <div className="cl-ai-bar">
        <form
          inert={!open}
          onSubmit={(e) => {
            e.preventDefault();
            if (!question.trim() || typing) return;
            ask(question.trim());
            setQuestion('');
          }}
        >
          <input ref={input} value={question} autoComplete="off" aria-label={placeholder} placeholder={placeholder} onChange={(e) => setQuestion(e.target.value)} />
          <button type="button" aria-label="Record a message" onClick={onMicrophone}><Microphone size={15} /></button>
          <button type="button" aria-label="Attach a file" onClick={onAttach}><Paperclip size={13} /></button>
          <button className="cl-ai-send" aria-label="Send" disabled={!question.trim() || typing}><ArrowUp size={12} /></button>
        </form>
        <button type="button" className="cl-ai-launcher" ref={launcher} aria-expanded={open} aria-label={title} onClick={() => toggle(!open)}>
          <span className="cl-ai-face">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor" opacity=".25" aria-hidden="true"><path d="m20 6 2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8Z" /></svg>
            <Robot size={20} />
          </span>
        </button>
      </div>
    </div>
  );
}
