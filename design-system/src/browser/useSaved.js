import { useEffect, useRef, useState } from 'react';
import { merge, tidy } from './screen.js';

const KEY = 'cattlytics-templates';
const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)).map(tidy);
  } catch {
    return [];
  }
};
const writeLocal = (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
};

// Each signed-in person has a private part of the page's database that nobody else can read, the owner included.
async function openAccount() {
  const [db, user] = await Promise.all(['db', 'user'].map((name) => window.claude?.use?.(name)));
  const id = db && (await user?.id());
  return id ? db.collection(`data/users/${id}`) : null;
}

// Every change is kept in this browser at once, then moved to the person's account where there is one.
export function useSaved() {
  const [list, setList] = useState(readLocal);
  const [status, setStatus] = useState({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  // Only people who can edit the page are given its file store, so only they can share.
  const [files, setFiles] = useState(null);
  const account = useRef(null);
  const waiting = useRef({});
  const timers = useRef({});
  const busy = useRef({});
  // Who waits to hear how the next write of a template went.
  const asked = useRef({});

  const say = (id, text) => setStatus((s) => ({ ...s, [id]: text }));

  // One write at a time for each template.
  async function send(id) {
    if (busy.current[id]) return;
    busy.current[id] = true;
    while (waiting.current[id]) {
      const { record, kept } = waiting.current[id];
      delete waiting.current[id];
      let text = kept ? 'Saved in this browser only' : 'Not saved';
      let ok = kept && !account.current;
      if (account.current) {
        try {
          const doc = account.current.doc(id);
          await (record ? doc.set(record) : doc.delete());
          text = 'Saved to your account';
          ok = true;
          if (record) writeLocal(readLocal().filter((o) => o.id !== id || o.at > record.at));
        } catch (error) {
          console.error(error);
        }
      }
      if (waiting.current[id]) continue;
      say(id, text);
      asked.current[id]?.({ ok, text });
      delete asked.current[id];
    }
    busy.current[id] = false;
  }

  function save(record, wait = 600) {
    const next = { ...record, at: Date.now() };
    setList((l) => merge([next], l));
    say(next.id, 'Saving');
    waiting.current[next.id] = { record: next, kept: writeLocal(merge([next], readLocal())) };
    clearTimeout(timers.current[next.id]);
    timers.current[next.id] = setTimeout(send, wait, next.id);
  }

  // Without the wait, and with word of how it went.
  const saveNow = (record) =>
    new Promise((resolve) => {
      asked.current[record.id] = resolve;
      save(record, 0);
    });

  // A shared template is a copy in a file of its own that anyone with its id can read. Nothing else is in it.
  // A file cannot be changed, so a template that changed since its last link gets another. Gives the id, or nothing.
  async function share(record) {
    const { name, menu, side, head, items, rows } = tidy(record);
    const copy = JSON.stringify({ name, menu, side, head, items, rows });
    try {
      const last = record.shares.at(-1)?.id;
      const stored = last && (await fetch('/_blob/' + last, { cache: 'no-store' }).then((r) => r.ok && r.text(), () => ''));
      if (stored === copy) return last;
      const { id } = await files.upload(new Blob([copy], { type: 'application/json' }));
      if ((await saveNow({ ...record, shares: [...record.shares, { id, at: Date.now() }] })).ok) return id;
      await files.delete(id);
    } catch (error) {
      console.error(error);
    }
  }
  // Turns off every link of a template. Gives false when one could not be.
  async function unshare(record) {
    let left = record.shares;
    try {
      for (const { id } of record.shares) {
        await files.delete(id);
        left = left.slice(1);
      }
    } catch (error) {
      console.error(error);
    }
    if (left !== record.shares) await saveNow({ ...record, shares: left });
    return !left.length;
  }

  // Gives false, and keeps the template, when one of its links could not be turned off.
  async function remove(id) {
    try {
      for (const o of list.find((t) => t.id === id)?.shares ?? []) await files.delete(o.id);
    } catch (error) {
      console.error(error);
      return false;
    }
    setList((l) => l.filter((o) => o.id !== id));
    writeLocal(readLocal().filter((o) => o.id !== id));
    clearTimeout(timers.current[id]);
    waiting.current[id] = {};
    send(id);
    return true;
  }

  useEffect(() => {
    let live = true;
    window.claude?.use?.('assets').then((store) => live && setFiles(store), console.error);
    (async () => {
      try {
        const opened = await openAccount();
        if (!live || !opened) return;
        account.current = opened;
        const stored = (await opened.get()).docs.map((d) => tidy({ ...d.data(), id: d.id }));
        if (!live) return;
        setList((l) => merge(l, stored));
        for (const o of readLocal()) save(o, 0);
      } catch (error) {
        console.error(error);
        setFailed(true);
      } finally {
        if (live) setLoading(false);
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  return { list, status, loading, failed, save, saveNow, remove, share: files && share, unshare };
}
