import test from 'node:test';
import assert from 'node:assert/strict';
import {
  b4CommandText,
  b4DiffCommandText,
  isSafeMessageId,
  shellQuote,
} from '../dist/shared/b4.js';

test('b4 helpers validate message ids and quote commands', () => {
  assert.equal(isSafeMessageId('20261209.123-1-dev@example.com'), true);
  assert.equal(isSafeMessageId('-1@example.com'), false);
  assert.equal(isSafeMessageId('not-an-id'), false);
  assert.equal(isSafeMessageId('bad id@example.com'), false);
  assert.equal(shellQuote("a'b"), "'a'\\''b'");
  assert.equal(b4CommandText('mbox', 'id@example.com'), "b4 mbox 'id@example.com'");
  const diff = b4DiffCommandText('old@example.com', 'new@example.com');
  assert.ok(diff.includes("b4 am --no-cover -n ver1 'old@example.com'"));
  assert.ok(diff.includes('b4 diff -m ver1.mbx ver2.mbx'));
});
