// The blank screen: its size, and where a component may sit on it.
export const SCREEN = { w: 1440, h: 900 };
const GRID = 8;

export function snap(x, y, w) {
  const step = (n) => Math.max(0, Math.round(n / GRID) * GRID);
  return { x: Math.min(step(x), Math.max(0, SCREEN.w - w)), y: step(y) };
}

const list = (value) => (Array.isArray(value) ? value : []).filter((o) => o && typeof o === 'object');
const piece = ({ key, component, variant, texts }) => {
  const own = list(texts).filter((t) => typeof t.from === 'string' && typeof t.to === 'string').map((t) => ({ from: t.from, at: Number(t.at) || 0, to: t.to.slice(0, MAX_TEXT) }));
  return { key: String(key ?? crypto.randomUUID()), component, variant: String(variant ?? ''), ...(own.length && { texts: own }) };
};
const known = (o) => typeof o.component === 'string';

function tidyRows(rows) {
  return list(rows).flatMap((r) => {
    const cells = list(r.cells).slice(0, MAX_CELLS).map((c) => ({ key: String(c.key), f: Math.min(1, Math.max(MIN, Number(c.f) || MIN)), items: list(c.items).filter(known).map(piece) }));
    const over = Math.max(1, total(cells));
    return cells.length ? [{ key: String(r.key), ...(r.h > 0 && { h: Number(r.h) }), cells: cells.map((c) => ({ ...c, f: c.f / over })) }] : [];
  });
}

// The top bar shows the page's title. Templates from before that had it in a container, which moves up with its texts.
export const TOP = 'Widgets/Page Header';
export const BLANK_TOP = { title: 'Page title', description: 'Short description of the page' };
const RENAMED = { 'Open an animal to view its details. Add animals one by one or as a whole herd.': 'View details by clicking Ear Tag. Add animals or use Bulk Import.' };
function topOf(record, rows) {
  const old = cellsOf(rows).flatMap((c) => c.items).filter((o) => o.component === TOP);
  const { variant = 'Show=Blank', texts = [] } = record?.head?.component === TOP ? piece(record.head) : old[0] ?? {};
  for (const { key } of old) {
    const from = cellOf(rows, key);
    rows = from.items.length > 1 ? withItems(rows, from.key, (items) => items.filter((o) => o.key !== key)) : removeCell(rows, from.key);
  }
  return { rows, head: { component: TOP, variant, texts: texts.map((t) => ({ ...t, from: RENAMED[t.from] ?? t.from })) } };
}
// A blank one takes the template's name, and leaves the description out until someone writes one.
export const topTexts = ({ name, head }, editing) =>
  head.variant === 'Show=Blank' ? [...head.texts, { from: BLANK_TOP.title, at: 0, to: name }, ...(editing ? [] : [{ from: BLANK_TOP.description, at: 0, to: '' }])] : head.texts;

// Contact Us left the library's menu for the profile menu. One that someone renamed, gave another icon or added stays.
const moved = (o) => [o.key, o.label, o.icon].every((v) => v === 'Contact Us');
// null stands for the menu as the library has it.
const tidySide = (side) => (Array.isArray(side) ? list(side).filter((o) => typeof o.label === 'string' && !moved(o)).map((o) => ({ key: String(o.key ?? crypto.randomUUID()), label: o.label.slice(0, MAX_TEXT), icon: String(o.icon ?? '') })) : null);

// Puts the item at `from` before the one that is at `to` now.
export function moveTo(items, from, to) {
  if (to < 0 || to > items.length) return items;
  return items.toSpliced(from, 1).toSpliced(to > from ? to - 1 : to, 0, items[from]);
}

// Saved templates come from outside the page, so anything that does not fit is dropped.
// The first templates had no rows: their components sit freely on the screen, and they stay that way.
export function tidy(record) {
  const { rows, head } = topOf(record, tidyRows(record?.rows));
  const side = tidySide(record?.side);
  const menu = typeof record?.menu === 'string' && (record.menu !== 'Contact Us' || side?.some((o) => o.key === record.menu)) ? record.menu : 'Dashboard';
  const items = list(record?.items).filter((o) => known(o) && Number.isFinite(o.x) && Number.isFinite(o.y)).map((o) => ({ ...piece(o), x: o.x, y: o.y }));
  return { id: String(record?.id), name: String(record?.name ?? ''), at: Number(record?.at) || 0, menu, side, head, shares: list(record?.shares).filter((o) => typeof o.id === 'string').map((o) => ({ id: o.id, at: Number(o.at) || 0 })), items, ...((rows.length || !items.length) && { rows: rows.length ? rows : startRows() }) };
}

// Texts someone changed: { from, at, to }. `from` is the component's own text, `at` counts the same text again.
export const MAX_TEXT = 300;
export const textOf = (texts, from, at) => texts.find((t) => t.from === from && t.at === at)?.to ?? from;
export const withText = (texts, from, at, to) => [...texts.filter((t) => t.from !== from || t.at !== at), ...(to === from ? [] : [{ from, at, to }])];

// The newest copy of each template, newest template first.
export function merge(...lists) {
  const byId = new Map();
  for (const o of lists.flat()) if (!(byId.get(o.id)?.at >= o.at)) byId.set(o.id, o);
  return [...byId.values()].sort((a, b) => b.at - a.at);
}

// A page layout is a list of rows: { key, h, cells: [{ key, f, items }] }. f is the container's share of the row,
// and the shares may add up to less than 1. h is the row's height, left out until someone sets it.
export const MAX_CELLS = 7;
const MIN = 0.1;
const STEP = 48;
const cell = (f = 1) => ({ key: crypto.randomUUID(), f, items: [] });
const total = (cells) => cells.reduce((sum, c) => sum + c.f, 0);
const inRow = (rows, key, change) => rows.map((r) => (r.cells.some((c) => c.key === key) ? { ...r, cells: change(r.cells, r.cells.findIndex((c) => c.key === key)) } : r));

export const startRows = () => [{ key: crypto.randomUUID(), cells: [cell()] }];

// Takes the free space at the end of the row, or an equal share of a full row.
export const addBeside = (rows, key) =>
  inRow(rows, key, (cells, i) => {
    if (cells.length >= MAX_CELLS) return cells;
    const free = 1 - total(cells);
    const share = free > MIN ? free : 1 / (cells.length + 1);
    const rest = free > MIN ? 1 : (1 - share) / total(cells);
    return cells.map((c) => ({ ...c, f: c.f * rest })).toSpliced(i + 1, 0, cell(share));
  });

export const addBelow = (rows, key) => rows.toSpliced(rows.findIndex((r) => r.cells.some((c) => c.key === key)) + 1, 0, ...startRows());

// The container to the right gives or takes the difference. The last one leaves the row's end empty.
export const resizeCell = (rows, key, f) =>
  inRow(rows, key, (cells, i) => {
    const next = cells[i + 1];
    const most = next ? cells[i].f + next.f - MIN : 1 - total(cells) + cells[i].f;
    const size = Math.min(most, Math.max(MIN, Math.round(f * STEP) / STEP));
    return cells.map((c) => (c === cells[i] ? { ...c, f: size } : c === next ? { ...c, f: c.f + cells[i].f - size } : c));
  });

export function removeCell(rows, key) {
  const left = inRow(rows, key, (cells, i) => {
    const kept = cells.toSpliced(i, 1);
    const grow = total(cells) / total(kept);
    return kept.map((c) => ({ ...c, f: c.f * grow }));
  }).filter((r) => r.cells.length);
  return left.length ? left : startRows();
}

export const withItems = (rows, key, change) => inRow(rows, key, (cells, i) => cells.with(i, { ...cells[i], items: change(cells[i].items) }));

export const cellsOf = (rows) => rows.flatMap((r) => r.cells);
export const cellOf = (rows, piece) => cellsOf(rows).find((c) => c.items.some((o) => o.key === piece));

export function movePiece(rows, piece, to, index) {
  const from = cellOf(rows, piece);
  const at = from.items.findIndex((o) => o.key === piece);
  const spot = from.key === to && at < index ? index - 1 : index;
  const without = withItems(rows, from.key, (items) => items.toSpliced(at, 1));
  return withItems(without, to, (items) => items.toSpliced(spot, 0, from.items[at]));
}

// One place earlier or later, and on into the container before or after.
export function stepPiece(rows, piece, by) {
  const cells = cellsOf(rows);
  const from = cellOf(rows, piece);
  const at = from.items.findIndex((o) => o.key === piece) + by;
  if (at >= 0 && at < from.items.length) return withItems(rows, from.key, (items) => items.toSpliced(at - by, 1).toSpliced(at, 0, items[at - by]));
  const next = cells[cells.indexOf(from) + by];
  return next ? movePiece(rows, piece, next.key, by > 0 ? 0 : next.items.length) : rows;
}
