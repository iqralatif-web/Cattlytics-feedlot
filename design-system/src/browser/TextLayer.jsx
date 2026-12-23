import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MAX_TEXT, textOf, withText } from './screen.js';

const FIELDS = 'textarea, input:not([type]), input[type=text], input[type=search], input[type=email]';

// Every piece of text on show: neighbouring text nodes count as one, and so does what a field holds.
function runsIn(root, seen) {
  const runs = [];
  const add = (node, run) => {
    const now = run.read();
    const known = seen.get(node);
    // Text that changed by itself, such as a chart drawn again, is a new original.
    if (!known || known.shown !== now) seen.set(node, { from: now, shown: now });
    const { from } = seen.get(node);
    if (from.trim()) runs.push({ ...run, node, from, at: runs.filter((r) => r.from === from).length });
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (!node.matches(FIELDS)) continue;
      const key = seen.get(node)?.key ?? (node.value ? 'value' : 'placeholder');
      add(node, { el: node, read: () => node[key], write: (text) => (node[key] = text), box: () => node.getBoundingClientRect() });
      seen.get(node).key = key;
    } else if (node.previousSibling?.nodeType !== Node.TEXT_NODE && !node.parentElement.closest('style, title, textarea')) {
      const nodes = [node];
      while (nodes.at(-1).nextSibling?.nodeType === Node.TEXT_NODE) nodes.push(nodes.at(-1).nextSibling);
      add(node, {
        el: node.parentElement,
        read: () => nodes.map((n) => n.data).join(''),
        // The nodes stay, because React still holds on to them.
        write: (text) => nodes.forEach((n, i) => (n.data = i ? '' : text)),
        box: () => {
          const range = document.createRange();
          range.setStartBefore(nodes[0]);
          range.setEndAfter(nodes.at(-1));
          return range.getBoundingClientRect();
        },
      });
    }
  }
  return runs;
}

const within = (box, x, y, pad = 4) => box.width > 0 && x >= box.left - pad && x <= box.right + pad && y >= box.top - pad && y <= box.bottom + pad;

// Shows a component with the texts someone gave it. In a selected one, a click on a text opens it for editing.
export function TextLayer({ texts = [], selected, usable, onChange, children }) {
  const content = useRef(null);
  const seen = useRef(new WeakMap());
  const latest = useRef({});
  const [open, setOpen] = useState(null);

  const runs = () => runsIn(content.current, seen.current);
  const apply = () => {
    for (const run of runs()) {
      const to = textOf(latest.current.texts, run.from, run.at);
      if (run.read() === to) continue;
      run.write(to);
      seen.current.get(run.node).shown = to;
    }
  };
  const start = (run) => {
    if (!run) return false;
    run.el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const host = content.current.parentElement;
    const outer = host.getBoundingClientRect();
    const scale = outer.width / host.offsetWidth;
    const css = getComputedStyle(run.el);
    const drawn = run.el instanceof SVGElement;
    const own = run.box();
    const box = own.width ? own : run.el.getBoundingClientRect();
    const size = parseFloat(css.fontSize) * (drawn ? run.el.getScreenCTM().a / scale : 1);
    const align = drawn ? { middle: 'center', end: 'right' }[css.textAnchor] : css.textAlign;
    const width = Math.max(box.width / scale + 24, 80 / scale);
    const left = (box.left - outer.left) / scale;
    const spare = width - box.width / scale;
    setOpen({
      from: run.from,
      at: run.at,
      text: run.read(),
      style: {
        left: align === 'center' ? left - spare / 2 : align === 'right' ? left - spare + 6 : left - 6,
        top: (box.top - outer.top) / scale - 4,
        width,
        minHeight: box.height / scale + 8,
        // Large enough to read while typing, also where the screen is shown small.
        fontSize: Math.max(size, 13 / scale),
        fontWeight: css.fontWeight,
        textAlign: align,
      },
    });
    return true;
  };
  latest.current = { texts, selected, start, runs, apply };

  useLayoutEffect(apply);
  useEffect(() => {
    const host = content.current.parentElement;
    const observer = new MutationObserver(() => latest.current.apply());
    observer.observe(content.current, { subtree: true, childList: true, characterData: true });
    let down = null;
    const editable = () => latest.current.runs().filter((r) => r.box().width > 2 || !r.read());
    const hit = (e) => latest.current.runs().find((r) => within(r.box(), e.clientX, e.clientY));
    const on = {
      // The click that selects a component must not open its text as well.
      pointerdown: (e) => (down = latest.current.selected && !e.target.closest('button, textarea') ? { x: e.clientX, y: e.clientY } : null),
      pointermove: (e) => (host.style.cursor = latest.current.selected && !e.target.closest('button') && hit(e) ? 'text' : ''),
      click: (e) => {
        if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) <= 3) latest.current.start(hit(e));
        down = null;
      },
      keydown: (e) => {
        if (e.key !== 'Enter' || e.target !== host || !latest.current.selected) return;
        if (!latest.current.start(editable()[0])) return;
        e.preventDefault();
        e.stopPropagation();
      },
      edittext: () => latest.current.start(editable()[0]),
    };
    for (const [type, listener] of Object.entries(on)) host.addEventListener(type, listener);
    return () => {
      observer.disconnect();
      for (const [type, listener] of Object.entries(on)) host.removeEventListener(type, listener);
    };
  }, []);

  const close = (text, by) => {
    const list = runs().filter((r) => r.box().width > 2 || !r.read());
    const next = by && list[list.findIndex((r) => r.from === open.from && r.at === open.at) + by];
    if (text !== undefined && text !== open.text) onChange(withText(texts, open.from, open.at, text));
    if (!start(next)) {
      setOpen(null);
      // Reaching a text may have scrolled a table, and nobody can scroll it back by hand.
      for (const el of content.current.querySelectorAll('*')) if (el.scrollLeft || el.scrollTop) el.scrollTo(0, 0);
    }
    return Boolean(next);
  };

  return (
    <>
      <div inert={!usable} ref={content}>{children}</div>
      {open && <TextInput key={`${open.at} ${open.from}`} open={open} onClose={close} />}
    </>
  );
}

function TextInput({ open, onClose }) {
  const input = useRef(null);
  const done = useRef(false);
  const fit = () => {
    input.current.style.height = 0;
    input.current.style.height = `${input.current.scrollHeight}px`;
  };
  const finish = (text, by) => {
    if (done.current) return;
    done.current = true;
    const host = input.current.parentElement;
    if (!onClose(text?.replace(/\s+/g, ' ').trim(), by) && by !== undefined) host.focus();
  };
  useEffect(() => {
    const host = input.current.parentElement;
    const { draggable } = host;
    // Firefox drags the component instead of selecting text.
    host.draggable = false;
    fit();
    input.current.focus();
    input.current.select();
    return () => {
      host.draggable = draggable;
    };
  }, []);
  return (
    <textarea
      ref={input}
      className="text-edit"
      aria-label="Edit text"
      rows={1}
      maxLength={MAX_TEXT}
      enterKeyHint="done"
      defaultValue={open.text}
      style={open.style}
      onInput={fit}
      onBlur={(e) => finish(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.nativeEvent.isComposing) return;
        const by = { Enter: 0, Escape: 0, Tab: e.shiftKey ? -1 : 1 }[e.key];
        if (by === undefined) return;
        e.preventDefault();
        finish(e.key === 'Escape' ? undefined : e.target.value, by);
      }}
    />
  );
}

export const EditText = () => <button onClick={() => document.querySelector(':is(.placed, .piece).on')?.dispatchEvent(new Event('edittext'))}>Edit text</button>;
