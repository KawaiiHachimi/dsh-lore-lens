import test from 'node:test';
import assert from 'node:assert/strict';
import { appendRecentSearch } from '../dist/shared/search-history.js';

test('recent search history deduplicates and keeps newest entries', () => {
  let history = [];
  history = appendRecentSearch(history, '  foo  ');
  history = appendRecentSearch(history, 'bar');
  history = appendRecentSearch(history, 'foo');
  assert.deepEqual(history, ['foo', 'bar']);
  history = appendRecentSearch(history, '   ');
  assert.deepEqual(history, ['foo', 'bar']);
  for (let i = 0; i < 10; i += 1) history = appendRecentSearch(history, `q${i}`, 4);
  assert.equal(history.length, 4);
  assert.equal(history[0], 'q9');
});
