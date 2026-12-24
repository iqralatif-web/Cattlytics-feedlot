import test from 'node:test';
import assert from 'node:assert/strict';
import { filterHistory, groupSimilar, NO_HISTORY_FILTERS } from './filterHistory.js';

test('history filters: one animal has to fit both the ear tag and the type, and empty months go', () => {
  const months = [
    { title: 'Dec', activities: [{ id: 1, title: 'Calving', user: 'A', date: '2026-12-03', animals: [{ earTag: 'H1', type: 'Cow' }, { earTag: 'K2', type: 'Steer' }] }] },
    { title: 'Aug', activities: [{ id: 2, title: 'Weight Measurement', user: 'B', date: '2026-08-31', animals: [{ earTag: 'K2', type: 'Steer' }] }] },
  ];
  const ids = (change) => filterHistory(months, { ...NO_HISTORY_FILTERS, ...change }).flatMap((m) => m.activities.map((a) => a.id));
  assert.deepEqual(ids({}), [1, 2]);
  assert.deepEqual(ids({ query: ' k2 ' }), [1, 2]);
  assert.deepEqual(ids({ query: 'h1', type: 'Steer' }), []);
  assert.deepEqual(ids({ activity: 'Calving', user: 'A' }), [1]);
  assert.deepEqual(ids({ dates: ['2026-08-31', '2026-12-02'] }), [2]);
  assert.equal(filterHistory(months, { ...NO_HISTORY_FILTERS, user: 'B' }).length, 1);
});

test('activities of one kind on one day go together', () => {
  const list = [['A', 3], ['A', 3], ['A', 2], ['B', 2], ['A', 2]].map(([title, date], id) => ({ id, title, date }));
  assert.deepEqual(groupSimilar(list).map((a) => [a.id, a.similar.map((o) => o.id)]), [[0, [1]], [2, []], [3, []], [4, []]]);
  assert.deepEqual(groupSimilar([]), []);
});
