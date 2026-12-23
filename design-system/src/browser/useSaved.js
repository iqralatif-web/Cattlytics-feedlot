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
      asked.current[id]?.({ ok, text, at: record?.at });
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

  function remove(id) {
    setList((l) => l.filter((o) => o.id !== id));
    writeLocal(readLocal().filter((o) => o.id !== id));
    clearTimeout(timers.current[id]);
    waiting.current[id] = {};
    send(id);
  }

  useEffect(() => {
    let live = true;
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

  return { list, status, loading, failed, save, saveNow, remove };
}
