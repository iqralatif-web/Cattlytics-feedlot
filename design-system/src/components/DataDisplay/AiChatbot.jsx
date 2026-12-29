import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Close, Microphone } from '../Icons';
import { cx } from '../shared.jsx';
import { csvOf } from './csv.js';

// Drawn from the reference site, because the icon library has none of these.
const draw = (children, viewBox = 24) => ({ size }) => (
  <svg width={size} height={size} viewBox={`0 0 ${viewBox} ${viewBox}`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const Paperclip = draw(<path strokeWidth="1.3" d="m13.5 7.5-6 6a4 4 0 0 1-5.66-5.66l6.5-6.5a2.5 2.5 0 0 1 3.54 3.54l-6.5 6.5a1 1 0 0 1-1.42-1.42l6-6" />, 16);
const ArrowUp = draw(<path strokeWidth="1.4" d="M6 10V2M2.5 5.5 6 2l3.5 3.5" />, 12);
const Download = draw(<path strokeWidth="1.4" d="M7 1v8M4 6l3 3 3-3M2 11h10" />, 14);

// Redrawn in Cattlytics green from the picture of the icon that was asked for.
const Robot = ({ size }) => (
  <svg width={size} height={size} viewBox="127 127 358 358" aria-hidden="true">
    <circle cx="306" cy="306" r="179" fill="var(--cl-primary-600)" />
    <g fill="var(--cl-primary-100)"><path d="M302 190h8v32h-8z" /><rect x="185" y="276" width="40" height="56" rx="18" /><path d="M279 227a79 79 0 0 0 0 158Z" /></g>
    <g fill="#fff">
      <circle cx="306" cy="184" r="13" />
      <rect x="387" y="276" width="40" height="56" rx="18" />
      <path d="M277 228q29-21 58 0Z" />
      <path d="M279 227h55a79 79 0 0 1 79 79c0 40-28 66-68 81-20 7-45 16-66 22v-24a69 79 0 0 1 0-158Z" />
    </g>
    <rect x="224" y="264" width="164" height="85" rx="42.5" fill="var(--cl-primary-600)" />
    <g fill="#fff"><circle cx="268" cy="306" r="11.5" /><circle cx="344" cy="306" r="11.5" /></g>
  </svg>
);

// The chatbot when it is closed: its icon, in the corner of a screen.
export function ChatbotButton({ label = 'Ask Cattlytics', ...props }) {
  return <button type="button" className="cl-ai-launcher" aria-label={label} {...props}><Robot size={48} /></button>;
}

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
// mascot is one of the Mascot components, such as MascotStar. Without it the chatbot shows the robot.
export function AiChatbot({
  mascot: Mascot,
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

  const icon = (size) => (Mascot ? <Mascot still size={size} /> : <Robot size={size} />);
  const Launcher = Mascot ?? ChatbotButton;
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
          {icon(28)}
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
          {icon(24)}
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
        <Launcher ref={launcher} aria-expanded={open} label={title} onClick={() => toggle(!open)} />
      </div>
    </div>
  );
}
