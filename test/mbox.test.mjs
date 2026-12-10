import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMbox, mboxEntryText, mboxFromLine } from '../dist/shared/mbox.js';

test('mbox export escapes From lines and normalizes entries', () => {
  assert.equal(mboxFromLine({ raw: '', from: 'dev@example.com', date: 0 }), 'From dev@example.com Thu Jan  1 00:00:00 1970 +0000');
  const entry = mboxEntryText({
    raw: 'From: Dev <dev@example.com>\r\nSubject: Test\r\n\r\nFrom the start\r\n>From quoted\r\nend',
    from: 'dev@example.com',
    date: 0,
  });
  assert.ok(entry.startsWith('From dev@example.com '));
  assert.ok(entry.includes('From: Dev <dev@example.com>\nSubject: Test\n\n'));
  assert.ok(entry.includes('\n>From the start\n>>From quoted\nend\n\n'));
  const mbox = buildMbox([
    { raw: 'Subject: A\n\nbody', from: 'a@x' },
    { raw: 'Subject: B\n\nbody', from: 'b@x' },
  ]);
  assert.equal(mbox.match(/^From /gm)?.length, 2);
});
