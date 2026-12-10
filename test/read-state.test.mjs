import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../dist/host/store.js';
import { SyncEngine } from '../dist/host/sync/engine.js';
import { inboxPage } from '../dist/shared/inbox.js';

test('read filters and bulk matching ids track unread state', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-read-'));
  const store = new Store({ dataDir: dir });
  await store.ready();
  const base = {
    list: 'linux-block',
    fromEmail: 'dev@example.com',
    fromName: 'Dev',
    date: 1000,
    references: [],
    source: 'test',
    type: 'patch',
    isPatch: true,
    isCover: false,
  };
  const a = { ...base, id: 'a@example.com', subject: 'A', baseSubject: 'A' };
  const b = {
    ...base,
    id: 'b@example.com',
    subject: 'B',
    baseSubject: 'B',
    date: 2000,
    inReplyTo: a.id,
    references: [a.id],
  };
  store.upsertSummaries([a, b]);
  const engine = new SyncEngine({ store, registry: {} });
  try {
    const initial = inboxPage(await engine.listQuery({ mode: 'mail', readFilter: 'unread' }));
    assert.deepEqual(initial.rows.map((row) => row.id), [b.id, a.id]);

    store.setRead(a.id, true);
    assert.equal(store.isRead(a.id), true);
    assert.equal(store.isRead(b.id), false);

    const unread = inboxPage(await engine.listQuery({ mode: 'mail', readFilter: 'unread' }));
    assert.deepEqual(unread.rows.map((row) => row.id), [b.id]);
    const read = inboxPage(await engine.listQuery({ mode: 'mail', query: 'is:read' }));
    assert.deepEqual(read.rows.map((row) => row.id), [a.id]);

    const ids = await engine.listMatchingIds({ mode: 'mail', readFilter: 'unread' });
    assert.deepEqual(ids, [b.id]);
    store.setFlags('read', ids, true);
    assert.equal(store.isRead(b.id), true);
    assert.equal((await engine.listQuery({ mode: 'mail', readFilter: 'unread' })).items.length, 0);

    store.setFlags('watch', [a.id], true);
    const watched = inboxPage(await engine.listQuery({ mode: 'mail', readFilter: 'watch' }));
    assert.deepEqual(watched.rows.map((row) => row.id), [b.id, a.id]);
    store.setFlags('watch', [a.id], false);
    assert.equal((await engine.listQuery({ mode: 'mail', readFilter: 'watch' })).items.length, 0);
  } finally {
    engine.dispose();
    store.dispose();
    await rm(dir, { recursive: true, force: true });
  }
});
