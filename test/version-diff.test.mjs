import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVersionRows,
  countVersionChanges,
  isUnchangedRow,
} from '../dist/shared/version-diff.js';

test('version diff pairs removed and added lines with original line numbers', () => {
  const rows = buildVersionRows([
    { value: 'one\n' },
    { value: 'old\n', removed: true },
    { value: 'new\n', added: true },
    { value: 'three\n' },
  ]);
  assert.equal(rows.length, 3);
  assert.deepEqual(rows[0], { left: { no: 1, text: 'one' }, right: { no: 1, text: 'one' } });
  assert.deepEqual(rows[1], { left: { no: 2, text: 'old' }, right: { no: 2, text: 'new' } });
  assert.deepEqual(rows[2], { left: { no: 3, text: 'three' }, right: { no: 3, text: 'three' } });
  assert.equal(isUnchangedRow(rows[0]), true);
  assert.equal(isUnchangedRow(rows[1]), false);
  assert.deepEqual(countVersionChanges(rows), { added: 1, removed: 1 });
});

test('version diff keeps line numbers stable for unmatched changes', () => {
  const rows = buildVersionRows([
    { value: 'gone\nold\n', removed: true },
    { value: 'added\n', added: true },
    { value: 'same\n' },
  ]);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].left.text, 'gone');
  assert.equal(rows[0].right.text, 'added');
  assert.equal(rows[1].left.text, 'old');
  assert.equal(rows[1].left.no, 2);
  assert.equal(rows[1].right, undefined);
  assert.equal(rows[2].left.no, 3);
  assert.equal(rows[2].right.no, 2);
});
