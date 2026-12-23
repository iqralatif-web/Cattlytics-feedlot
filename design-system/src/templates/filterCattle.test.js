import test from 'node:test';
import assert from 'node:assert/strict';
import { filterCattle } from './filterCattle.js';

const herd = [
  { earTag: 'K1', name: 'N/A', type: 'Cow', detail: 'Pregnant', location: 'North Pen', breed: 'Angus' },
  { earTag: 'K2', name: 'Leo', type: 'Bull', detail: '', location: 'North Pen', breed: 'Angus' },
  { earTag: 'T3', name: 'Bella', type: 'Cow', detail: 'Open', location: 'South Pen', breed: 'Hereford' },
];
const tags = (filters) => filterCattle(herd, filters).map((c) => c.earTag).join();

test('filters narrow the herd together', () => {
  assert.equal(tags({}), 'K1,K2,T3');
  assert.equal(tags({ type: 'Cow' }), 'K1,T3');
  assert.equal(tags({ type: 'Pregnant Cow' }), 'K1');
  assert.equal(tags({ type: 'Cow', location: 'South Pen' }), 'T3');
  assert.equal(tags({ query: ' k ', breed: 'Angus' }), 'K1,K2');
});

test('the filters panel takes any of several choices', () => {
  assert.equal(tags({ types: ['Bull', 'Cow'], statuses: [], colors: [] }), 'K1,K2,T3');
  assert.equal(tags({ types: ['Bull'] }), 'K2');
  assert.equal(tags({ types: ['Bull', 'Cow'], breed: 'Hereford' }), 'T3');
  assert.equal(tags({ locks: ['Locked'] }), '');
});

test('a missing name never matches a search', () => {
  assert.equal(tags({ query: 'n/a', field: 'name' }), '');
  assert.equal(tags({ query: 'l', field: 'name' }), 'K2,T3');
});
