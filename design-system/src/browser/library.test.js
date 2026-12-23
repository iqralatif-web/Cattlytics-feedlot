import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CATEGORIES, closestVariant, componentsIn, indexLibrary, matchesAll, parseVariant, promptFor, resolveRoute } from './library.js';
import { merge, snap, tidy } from './screen.js';

const library = indexLibrary(JSON.parse(readFileSync(new URL('../../public/library.json', import.meta.url))));

test('every entry has a unique address, a known category and sized variants', () => {
  assert.equal(Object.keys(library.byId).length, library.items.length);
  for (const o of library.items) {
    assert.ok(CATEGORIES.includes(o.category), o.name);
    for (const v of o.variants) assert.ok(v.w > 0 && v.h > 0, o.name);
    for (const d of o.deps) assert.ok(library.byName[d], `${o.name} uses ${d}`);
  }
  assert.equal(componentsIn(library.items, '').length, 245);
});

test('choosing a value picks the closest variant that exists', () => {
  const options = library.byName['Actions/Button'].variants.map((v) => parseVariant(v.name));
  assert.deepEqual(options[closestVariant(options, 0, 'Type', 'Destructive')], { Type: 'Destructive', Size: 'Medium', State: 'Default' });
  assert.deepEqual(options[closestVariant(options, 0, 'State', 'Pressed')], { Type: 'Primary', Size: 'Large', State: 'Pressed' });
});

test('routes, search and prompt', () => {
  assert.equal(resolveRoute(library, 'data-display').category, 'Data Display');
  assert.equal(resolveRoute(library, 'nope').category, '');
  assert.equal(resolveRoute(library, 't-cattle').template.name, 'Manage Cattle');
  const button = resolveRoute(library, 'c-actions-button').item;
  assert.equal(button.name, 'Actions/Button');
  assert.equal(library.items.filter((o) => o.category === 'Data Display' && matchesAll(o, 'card locked')).length, 3);
  assert.match(promptFor(button, button.variants[0], { name: 'Button', file: 'src/components/Actions/Button.jsx' }), /"Actions\/Button", variant "Type=Primary.*Button in design-system.*node 48931:2805/);
});

test('own templates: position, saved copies and broken data', () => {
  assert.equal(resolveRoute(library, 'my-1').template.own, true);
  assert.deepEqual(snap(-20, 101, 200), { x: 0, y: 104 });
  assert.deepEqual(snap(1400, 0, 200), { x: 1240, y: 0 });
  assert.deepEqual(snap(50, 0, 1600), { x: 0, y: 0 });
  const [a, newer, b] = [{ id: 'a', at: 1 }, { id: 'a', at: 5 }, { id: 'b', at: 3 }];
  assert.deepEqual(merge([a, b], [newer]), [newer, b]);
  assert.deepEqual(merge([newer], [a, b]), [newer, b]);
  assert.deepEqual(tidy({ id: 'a', items: [null, { component: 'X', x: 'no', y: 1 }, { key: 'k', component: 'X', variant: 'V', x: 1, y: 2 }] }).items, [{ key: 'k', component: 'X', variant: 'V', x: 1, y: 2 }]);
  assert.deepEqual(tidy(null).items, []);
});
