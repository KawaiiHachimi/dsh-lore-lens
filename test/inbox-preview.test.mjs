import test from 'node:test';
import assert from 'node:assert/strict';
import { inboxRow } from '../dist/shared/inbox.js';

const summary = { id: 'root', baseSubject: 'Fix resume', fromName: 'Sam', fromEmail: 's@qa' };
const topic = { kind: 'topic', rootId: 'root', latestId: 'root', ...summary, messages: [] };

test('mail previews omit patch trailers and never turn missing diff data into zeroes', () => {
  const row = inboxRow({ kind: 'mail', summary: { ...summary, excerpt: 'Keep power on. Signed-off-by: Sam' } });
  assert.equal(row.preview, 'Keep power on.');
  assert.equal(row.additions, undefined);
  assert.equal(inboxRow({ kind: 'mail', summary: { ...summary, excerpt: 'Fix resume' } }).preview, undefined);
});

test('topic previews distinguish replies and series parts and use the full file count', () => {
  const reply = { id: 'reply', inReplyTo: 'root', excerpt: 'Please test suspend.' };
  const row = inboxRow({ ...topic, latestId: reply.id, excerpt: reply.excerpt, messages: [reply],
    files: ['a.c'], fileCount: 45, additions: 7, deletions: 0 });
  assert.equal(row.previewSource, 'reply');
  assert.equal(row.fileCountLabel, '45');
  assert.equal(row.deletions, 0);
  const part = { id: 'part', baseSubject: 'Keep USB power on' };
  const series = inboxRow({ ...topic, parts: [part] });
  assert.equal(series.previewSource, 'part');
  assert.equal(series.preview, part.baseSubject);
});
