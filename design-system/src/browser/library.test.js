import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CATEGORIES, closestVariant, componentsIn, indexLibrary, matchesAll, parseVariant, promptFor, resolveRoute, svgSize } from './library.js';

const library = indexLibrary(JSON.parse(readFileSync(new URL('../../public/library.json', import.meta.url))));

test('every entry has a unique address, a known category and a sized preview', () => {
  assert.equal(Object.keys(library.byId).length, library.items.length);
  for (const o of library.items) {
    assert.ok(CATEGORIES.includes(o.category), o.name);
    for (const v of o.variants) assert.ok(svgSize(v.svg)[0] > 0, o.name);
    for (const d of o.deps) assert.ok(library.byName[d], `${o.name} uses ${d}`);
  }
  assert.equal(componentsIn(library.items, '').length, 234);
});

test('choosing a value picks the closest variant that exists', () => {
  const options = library.byName['Actions/Button'].variants.map((v) => parseVariant(v.name));
  assert.deepEqual(options[closestVariant(options, 0, 'Type', 'Destructive')], { Type: 'Destructive', Size: 'Medium', State: 'Default' });
  assert.deepEqual(options[closestVariant(options, 0, 'State', 'Pressed')], { Type: 'Primary', Size: 'Large', State: 'Pressed' });
});

test('routes, search and prompt', () => {
  assert.equal(resolveRoute(library, 'data-display').category, 'Data Display');
  assert.equal(resolveRoute(library, 'nope').category, '');
  const button = resolveRoute(library, 'c-actions-button').item;
  assert.equal(button.name, 'Actions/Button');
  assert.equal(library.items.filter((o) => o.category === 'Data Display' && matchesAll(o, 'card locked')).length, 3);
  assert.match(promptFor(button, button.variants[0]), /"Actions\/Button", variant "Type=Primary.*node 48931:2805/);
});
