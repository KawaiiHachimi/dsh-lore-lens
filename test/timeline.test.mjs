import test from 'node:test';
import assert from 'node:assert/strict';
import { relatedMail, searchTerms, timelineWindow } from '../dist/shared/timeline.js';
import { migrateQuery, migrateMailboxFilter } from '../dist/shared/query-syntax.js';
import { parseQuery, evaluateQuery } from '../dist/host/search/query.js';

const now = Date.parse('2026-12-09T10:00:00Z'),
  day = 86400000;
const seed = {
  id: 'root@test',
  subject: 'drm/amdgpu: handle GPU suspend',
  baseSubject: 'drm/amdgpu: handle GPU suspend',
  references: [],
  files: ['drivers/gpu/amdgpu_pm.c'],
  date: now - 30 * day,
  excerpt: 'Avoid waking the idle device.',
};
const candidate = (id, date, rest = {}) => ({
  id,
  date,
  subject: 'Message',
  baseSubject: 'Message',
  references: [],
  ...rest,
});
test('rolling N-day window excludes future mail, the anchor, and out-of-window relatives', () => {
  assert.equal(timelineWindow(3, now).from, now - 3 * day);
  for (const v of [0, -1, 1.5, Infinity]) assert.throws(() => timelineWindow(v, now));
  const hits = relatedMail(
    seed,
    [
      seed,
      candidate('boundary', now - 3 * day, { inReplyTo: seed.id }),
      candidate('older', now - 3 * day - 1, { inReplyTo: seed.id }),
      candidate('future', now + 1, { inReplyTo: seed.id }),
      candidate('random', now),
    ],
    new Map(),
    3,
    now,
    [],
  );
  assert.deepEqual(
    hits.map((h) => h.mail.id),
    ['boundary'],
  );
});
test('related mail uses references, linked versions and files; ignores author alone and deduplicates deliveries', () => {
  const hits = relatedMail(
    seed,
    [
      candidate('A', now, { references: [seed.id] }),
      candidate('a', now, { references: [seed.id], excerpt: 'A review' }),
      candidate('v2', now - day),
      candidate('file', now, { files: seed.files }),
      candidate('same-sender', now, { fromEmail: 'dev@x' }),
      candidate('word', now, { baseSubject: 'amdgpu suspend on different hardware' }),
    ],
    new Map([['v2', 'revision']]),
    7,
    now,
    ['amdgpu', 'suspend'],
  );
  assert.deepEqual(
    hits.map((h) => [h.mail.id, h.reason]),
    [
      ['a', 'thread'],
      ['v2', 'revision'],
      ['file', 'files'],
      ['word', 'terms'],
    ],
  );
  assert(!searchTerms(seed, ['fabricated', 'amdgpu_pm']).includes('fabricated'));
});
test('legacy views preserve read terms and the remaining boolean expression', () => {
  assert.equal(migrateMailboxFilter('unread'), 'unread');
  assert.equal(migrateMailboxFilter('watch'), 'watch');
  assert.equal(migrateMailboxFilter('favorite'), 'favorite');
  assert.equal(migrateQuery('NOT is:read'), 'NOT is:read');
  assert.equal(migrateQuery('"is:unread"'), '"is:unread"');
  const q = parseQuery(migrateQuery('(author:Sam OR author:Kim) AND -is:read AND type:patch'));
  const check = (name, isPatch) =>
    evaluateQuery(
      q,
      { ...seed, fromName: name, fromEmail: 's@x', type: isPatch ? 'patch' : 'discuss', isPatch },
      { now, isFavorite: () => false, isRead: () => false },
    );
  assert(check('Kim', true));
  assert(!check('Kim', false));
  assert(!check('John', true));
});
