import test from 'node:test';
import assert from 'node:assert/strict';
import { revisionSearchQuery } from '../dist/host/mail/series.js';

test('revision search query uses author and clean subject title', () => {
  assert.equal(
    revisionSearchQuery({
      fromEmail: 'dev@example.com',
      subject: '[PATCH v6 1/2] drm: fix "demo"',
      baseSubject: 'drm: fix "demo"',
    }),
    'author:"dev@example.com" subject:"drm: fix demo"',
  );
  assert.equal(
    revisionSearchQuery({ fromEmail: '', subject: 'plain title', baseSubject: 'plain title' }),
    'subject:"plain title"',
  );
});
