import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CATEGORIES, closestVariant, componentsIn, indexLibrary, matchesAll, parseVariant, promptFor, resolveRoute } from './library.js';
import { addBelow, addBeside, cellsOf, merge, movePiece, moveTo, removeCell, resizeCell, snap, startRows, stepPiece, textOf, tidy, topTexts, withItems, withText } from './screen.js';

const library = indexLibrary(JSON.parse(readFileSync(new URL('../../public/library.json', import.meta.url))));
const mobile = indexLibrary(JSON.parse(readFileSync(new URL('../../public/mobile.json', import.meta.url))));

test('every entry has a unique address, a known category and sized variants', () => {
  assert.equal(Object.keys(library.byId).length, library.items.length);
  for (const o of library.items) {
    assert.ok(CATEGORIES.includes(o.category), o.name);
    for (const v of o.variants) assert.ok(v.w > 0 && v.h > 0, o.name);
    for (const d of o.deps) assert.ok(library.byName[d], `${o.name} uses ${d}`);
  }
  assert.equal(componentsIn(library.items, '').length, 256);
});

test('choosing a value picks the closest variant that exists', () => {
  const options = library.byName['Actions/Button'].variants.map((v) => parseVariant(v.name));
  assert.deepEqual(options[closestVariant(options, 0, 'Type', 'Destructive')], { Type: 'Destructive', Size: 'Medium', State: 'Default' });
  assert.deepEqual(options[closestVariant(options, 0, 'State', 'Pressed')], { Type: 'Primary', Size: 'Large', State: 'Pressed' });
});

test('routes, search and prompt', () => {
  assert.equal(resolveRoute({ web: library, mobile }, 'data-display').category, 'Data Display');
  assert.equal(resolveRoute({ web: library, mobile }, 'nope').category, '');
  assert.equal(resolveRoute({ web: library, mobile }, 't-cattle').template.name, 'Manage Cattle');
  const button = resolveRoute({ web: library, mobile }, 'c-actions-button').item;
  assert.equal(button.name, 'Actions/Button');
  assert.equal(library.items.filter((o) => o.category === 'Data Display' && matchesAll(o, 'card locked')).length, 3);
  assert.match(promptFor(button, button.variants[0], { name: 'Button', file: 'src/components/Actions/Button.jsx' }), /"Actions\/Button", variant "Type=Primary.*Button in design-system.*node 48931:2805/);
});

test('own templates: position, saved copies and broken data', () => {
  assert.equal(resolveRoute({ web: library, mobile }, 'my-1').template.own, true);
  assert.deepEqual(snap(-20, 101, 200), { x: 0, y: 104 });
  assert.deepEqual(snap(1400, 0, 200), { x: 1240, y: 0 });
  assert.deepEqual(snap(50, 0, 1600), { x: 0, y: 0 });
  const [a, newer, b] = [{ id: 'a', at: 1 }, { id: 'a', at: 5 }, { id: 'b', at: 3 }];
  assert.deepEqual(merge([a, b], [newer]), [newer, b]);
  assert.deepEqual(merge([newer], [a, b]), [newer, b]);
  assert.deepEqual(tidy({ id: 'a', items: [null, { component: 'X', x: 'no', y: 1 }, { key: 'k', component: 'X', variant: 'V', x: 1, y: 2 }] }).items, [{ key: 'k', component: 'X', variant: 'V', x: 1, y: 2 }]);
  assert.deepEqual(tidy(null).items, []);
  assert.equal(tidy(null).menu, 'Dashboard');
});

test('page layout: shares of a row, moving and removing', () => {
  const shares = (rows) => rows.map((r) => r.cells.map((c) => +c.f.toFixed(3)));
  let rows = startRows();
  const [first] = cellsOf(rows);
  rows = addBeside(rows, first.key);
  assert.deepEqual(shares(rows), [[0.5, 0.5]]);
  rows = resizeCell(rows, first.key, 0.75);
  assert.deepEqual(shares(rows), [[0.75, 0.25]]);
  assert.deepEqual(shares(resizeCell(rows, first.key, 2)), [[0.9, 0.1]]);
  const second = cellsOf(rows)[1].key;
  const short = resizeCell(rows, second, 0.125);
  assert.deepEqual(shares(short), [[0.75, 0.125]]);
  assert.deepEqual(shares(addBeside(short, second)), [[0.75, 0.125, 0.125]]);
  assert.deepEqual(shares(removeCell(rows, first.key)), [[1]]);
  assert.equal(cellsOf(removeCell(startRows(), 'none')).length, 1);
  rows = addBelow(rows, first.key);
  assert.deepEqual(shares(rows), [[0.75, 0.25], [1]]);
  assert.deepEqual(shares(removeCell(rows, rows[1].cells[0].key)), [[0.75, 0.25]]);

  const keys = (r) => cellsOf(r).map((c) => c.items.map((o) => o.key).join(''));
  rows = withItems(rows, first.key, () => ['a', 'b', 'c'].map((key) => ({ key, component: 'X', variant: '' })));
  assert.deepEqual(keys(movePiece(rows, 'a', first.key, 2)), ['bac', '', '']);
  assert.deepEqual(keys(movePiece(rows, 'c', first.key, 0)), ['cab', '', '']);
  assert.deepEqual(keys(movePiece(rows, 'a', second, 0)), ['bc', 'a', '']);
  assert.deepEqual(keys(stepPiece(rows, 'a', 1)), ['bac', '', '']);
  assert.deepEqual(keys(stepPiece(rows, 'c', 1)), ['ab', 'c', '']);
  assert.deepEqual(keys(stepPiece(rows, 'a', -1)), ['abc', '', '']);

  assert.deepEqual(tidy({ id: 'a', at: 1, rows }).rows, rows);
  assert.equal(cellsOf(tidy({ id: 'a' }).rows).length, 1);
  assert.deepEqual(shares(tidy({ id: 'a', rows: [{ cells: [{ f: 1 }, { f: 'x' }] }, null, {}] }).rows), [[0.909, 0.091]]);
  assert.equal(tidy({ id: 'a', items: [{ component: 'X', x: 0, y: 0 }] }).rows, undefined);
});

test('changed texts are kept, counted apart and put back', () => {
  let texts = withText([], '192', 1, '250');
  assert.deepEqual([textOf(texts, '192', 0), textOf(texts, '192', 1)], ['192', '250']);
  texts = withText(texts, '192', 1, '');
  assert.equal(textOf(texts, '192', 1), '');
  const [saved] = tidy({ items: [{ key: 'k', component: 'X', variant: '', x: 1, y: 1, texts: [...texts, null, { from: 1 }] }] }).items;
  assert.deepEqual(saved.texts, texts);
  assert.deepEqual(withText(texts, '192', 1, '192'), []);
});

test('the side menu keeps its own items and their order', () => {
  assert.equal(tidy({ id: 'a' }).side, null);
  const side = [{ key: 'a', label: 'Pens', icon: 'Lots' }];
  assert.deepEqual(tidy({ side: [...side, null, { key: 'b' }] }).side, side);
  assert.deepEqual(tidy({ side: [] }).side, []);
  const contact = { key: 'Contact Us', label: 'Contact Us', icon: 'Contact Us' };
  const old = tidy({ menu: 'Contact Us', side: [...side, contact] });
  assert.deepEqual([old.side, old.menu], [side, 'Dashboard']);
  const own = [{ ...contact, label: 'Help' }, { ...contact, key: 'new' }];
  assert.deepEqual(tidy({ side: own }).side, own);
  assert.deepEqual([moveTo('abc'.split(''), 0, 3), moveTo('abc'.split(''), 2, 0), moveTo('abc'.split(''), 0, -1)].map((o) => o.join('')), ['bca', 'cab', 'abc']);
});

test('a page title in a container moves to the top bar', () => {
  const old = { key: 'h', component: 'Widgets/Page Header', variant: 'Show=Analytics', texts: [{ from: 'Export Report', at: 0, to: 'Print' }] };
  const card = { key: 'c', component: 'X', variant: '' };
  const { head, rows } = tidy({ rows: [{ key: 'r', cells: [{ key: 'a', f: 1, items: [old] }] }, { key: 's', cells: [{ key: 'b', f: 1, items: [card] }] }] });
  assert.deepEqual(head, { component: old.component, variant: old.variant, texts: old.texts });
  assert.deepEqual(rows.map((r) => r.key), ['s']);
  assert.deepEqual(tidy({ head, rows }), { ...tidy({ rows }), head });
  assert.equal(textOf(topTexts({ name: 'Mine', head: tidy({}).head }), 'Page title', 0), 'Mine');
});

test('every component is in one folder of the builder', async () => {
  const { foldersOf } = await import('./folders.js');
  const names = ['Widgets/KPI Card', 'Widgets/Rainfall', 'Data Display/Table/Row', 'Data Display/Tag', 'Data Display/Widget/Task Item', 'Foundations/Logo/Default', 'Something/New'];
  const folders = foldersOf(names.map((name) => ({ name })));
  assert.deepEqual(folders.map((f) => [f.name, f.items.length]), [['Cards', 2], ['Charts', 1], ['Tables', 1], ['Tags and details', 1], ['Icons and logo', 2]]);
});

test('editable copies of the ready-made screens survive being saved', async () => {
  const { COPIES } = await import('./copies.js');
  for (const copy of Object.values(COPIES)) {
    const { menu, head, rows } = copy();
    const { rows: kept, head: top } = tidy({ id: 'my-1', menu, head, rows });
    assert.equal(top.variant, head.variant);
    assert.deepEqual(kept.map((r) => r.cells.map((c) => c.items.map((o) => o.component))), rows.map((r) => r.cells.map((c) => c.items.map((o) => o.component))));
  }
});
test('the address of a template says whether it is being edited', () => {
  assert.deepEqual(['my-1', 'my-1.edit'].map((hash) => resolveRoute({ web: { byId: {} } }, hash).template).map(({ id, edit }) => [id, edit]), [['my-1', false], ['my-1', true]]);
});

test('mobile addresses open the mobile app side and leave the web ones alone', () => {
  const at = (hash) => resolveRoute({ web: library, mobile }, hash);
  assert.equal(mobile.items.length, 62);
  assert.deepEqual([at('mobile').category, at('mobile').mobile], ['', true]);
  assert.equal(at('mobile-data-display').category, 'Data Display');
  assert.equal(at('mobile-templates').template.all, true);
  assert.equal(at('mobile-t-cattle').template.page, 'Cattle');
  const card = at('c-mobile-data-display-card-animal');
  assert.deepEqual([card.item.name, card.category, card.mobile], ['Mobile/Data Display/Card/Animal', 'Data Display', true]);
  assert.equal(at('data-display').mobile, undefined);
  for (const item of mobile.items) assert.equal(at(item.id).item, item);
});
