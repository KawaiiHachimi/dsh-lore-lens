import test from 'node:test';
import assert from 'node:assert/strict';
import { inboxDates } from '../dist/shared/mail-date.js';

test('inbox dates use local calendar days across midnight and the year boundary', () => {
  const format = inboxDates(new Date(2027, 0, 1, 0, 3), 'zh');
  assert.equal(format(+new Date(2027, 0, 1, 0, 0)).label, '今天 00:00');
  assert.equal(format(+new Date(2026, 11, 31, 23, 59)).label, '昨天 23:59');
  const older = format(+new Date(2026, 11, 30, 19, 42));
  assert.equal(older.label, '2026-12-30');
  assert.equal(older.full, '2026-12-30 19:42');
  assert.equal(format(+new Date(2027, 0, 2, 0, 0)).heading, '2027-01-02');
  assert.equal(format(NaN).label, '—');
});
