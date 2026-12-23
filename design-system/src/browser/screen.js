// The blank screen: its size, and where a component may sit on it.
export const SCREEN = { w: 1440, h: 900 };
const GRID = 8;

export function snap(x, y, w) {
  const step = (n) => Math.max(0, Math.round(n / GRID) * GRID);
  return { x: Math.min(step(x), Math.max(0, SCREEN.w - w)), y: step(y) };
}

// Saved templates come from outside the page, so anything that is not a placed component is dropped.
export const tidy = (record) => ({
  id: String(record?.id),
  name: String(record?.name ?? ''),
  at: Number(record?.at) || 0,
  items: (Array.isArray(record?.items) ? record.items : [])
    .filter((o) => o && typeof o.component === 'string' && Number.isFinite(o.x) && Number.isFinite(o.y))
    .map(({ key, component, variant, x, y }, i) => ({ key: String(key ?? i), component, variant: String(variant ?? ''), x, y })),
});

// The newest copy of each template, newest template first.
export function merge(...lists) {
  const byId = new Map();
  for (const o of lists.flat()) if (!(byId.get(o.id)?.at >= o.at)) byId.set(o.id, o);
  return [...byId.values()].sort((a, b) => b.at - a.at);
}
