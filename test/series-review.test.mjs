import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../dist/host/store.js';
import { SyncEngine } from '../dist/host/sync/engine.js';
import { parseRawMail } from '../dist/host/mail/parser.js';

function rawMail({ id, subject, inReplyTo, trailers = '' }) {
  return Buffer.from([
    'From: Dev <dev@example.com>',
    'To: linux-block@vger.kernel.org',
    `Subject: ${subject}`,
    `Message-ID: <${id}>`,
    ...(inReplyTo ? [`In-Reply-To: <${inReplyTo}>`, `References: <${inReplyTo}>`] : []),
    'Date: Wed, 09 Dec 2026 01:01:00 +0000',
    '',
    'Demo series change.',
    '',
    'Signed-off-by: Dev <dev@example.com>',
    ...(trailers ? [trailers] : []),
    '---',
    'diff --git a/foo.c b/foo.c',
    '--- a/foo.c',
    '+++ b/foo.c',
    '@@ -1 +1 @@',
    '-old',
    '+new',
    '',
  ].join('\n'));
}

test('series review aggregates trailers across patches', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-series-review-'));
  const store = new Store({ dataDir: dir });
  await store.ready();
  try {
    const cover = parseRawMail(rawMail({
      id: 'cover@example.com',
      subject: '[PATCH v2 0/2] demo: update foo',
    }), { list: 'linux-block', source: 'test' });
    const patch = parseRawMail(rawMail({
      id: 'patch@example.com',
      subject: '[PATCH v2 1/2] demo: fix foo',
      inReplyTo: cover.id,
      trailers: [
        'Reviewed-by: Alice <alice@example.com>',
        'Acked-by: Bob <bob@example.com>',
        'Tested-by: Carol <carol@example.com>',
      ].join('\n'),
    }), { list: 'linux-block', source: 'test' });
    await store.upsertParsedMail(cover);
    await store.upsertParsedMail(patch);
    const engine = new SyncEngine({ store, registry: {} });
    try {
      const result = await engine.seriesReview(patch.id);
      assert.ok(result);
      assert.equal(result.parts.length, 2);
      assert.equal(result.missing, 0);
      const part = result.parts.find((entry) => entry.id === patch.id);
      assert.ok(part);
      assert.deepEqual(part.reviewedBy, ['Alice <alice@example.com>']);
      assert.deepEqual(part.ackedBy, ['Bob <bob@example.com>']);
      assert.deepEqual(part.testedBy, ['Carol <carol@example.com>']);
      assert.ok(part.signedOffBy.includes('Dev <dev@example.com>'));
    } finally {
      engine.dispose();
    }
  } finally {
    store.dispose();
    await rm(dir, { recursive: true, force: true });
  }
});
