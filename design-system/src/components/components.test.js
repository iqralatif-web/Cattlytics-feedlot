import test from 'node:test';
import assert from 'node:assert/strict';
import { csvOf } from './DataDisplay/csv.js';
import { dashes, donutSlices, smoothPath, stack } from './DataDisplay/chart.js';
import { pageList } from './Navigation/pages.js';

test('page numbers keep the ends, the current page and its neighbours', () => {
  assert.deepEqual(pageList(1, 3), [1, 2, 3]);
  assert.deepEqual(pageList(1, 10), [1, 2, 3, '...', 10]);
  assert.deepEqual(pageList(3, 10), [1, 2, 3, 4, '...', 10]);
  assert.deepEqual(pageList(5, 10), [1, '...', 4, 5, 6, '...', 10]);
  assert.deepEqual(pageList(8, 10), [1, '...', 7, 8, 9, 10]);
  assert.deepEqual(pageList(10, 10), [1, '...', 8, 9, 10]);
  for (let n = 1; n < 13; n++) for (let p = 1; p <= n; p++) assert.ok(pageList(p, n).includes(p) && pageList(p, n).includes(n), `${p} of ${n}`);
});

test('chart shapes', () => {
  const [half] = donutSlices([1, 1]);
  assert.match(half, /^M177 88.5A88.5 88.5 0 0 1 0 88.5/);
  assert.ok(donutSlices([5]).every((d) => !d.includes('NaN')));
  assert.ok(donutSlices([0, 0]).every((d) => !d.includes('NaN')));
  assert.equal(smoothPath([[0, 0]]), 'M0,0');
  assert.match(smoothPath([[0, 0], [10, 5], [20, 0]]), /10 5C.* 20 0$/);
});

test('stacked bars start at 0 and round only the top, and dashes fit the line', () => {
  assert.deepEqual(stack([2, 0, 3]), [{ from: 0, to: 2, top: false }, { from: 2, to: 2, top: false }, { from: 2, to: 5, top: true }]);
  assert.deepEqual(stack([2, 1, 0]).map((p) => p.top), [false, true, false]);
  assert.equal(dashes(210, 4, 4).strokeDasharray, `${(4 * 210) / 208} ${(4 * 210) / 208}`);
});

test('a downloaded table keeps commas and quotes inside their cell', () => {
  assert.equal(csvOf({ columns: ['Tag', 'Name'], rows: [['A1', 'Big "Red", Jr'], [7, '']] }), '"Tag","Name"\n"A1","Big ""Red"", Jr"\n"7",""');
});
