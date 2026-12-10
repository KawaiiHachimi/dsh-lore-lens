import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAtomEntries } from '../dist/host/providers/lore-http.js';
import { detectAnubis, fetchWithPolicy, RateLimiter } from '../dist/host/providers/http.js';
import { ProviderRegistry } from '../dist/host/providers/registry.js';
import { ProviderError } from '../dist/host/providers/types.js';
import { defaultSettings } from '../dist/host/store.js';

test('public-inbox Atom parser extracts summaries and thread relation', () => {
  const xml = `<?xml version="1.0" encoding="us-ascii"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:thr="http://purl.org/syndication/thread/1.0">
<entry><author><name>Dev One</name><email>dev@example.com</email></author>
<title>[PATCH v2 1/2] foo: fix &amp; test</title>
<updated>2026-12-09T03:22:06Z</updated>
<link href="https://lore.kernel.org/linux-block/msg-1@example.com/"/>
<id>urn:uuid:abc</id>
<thr:in-reply-to ref="urn:uuid:cover" href="https://lore.kernel.org/linux-block/cover@example.com/"/>
<content type="xhtml"><div xmlns="http://www.w3.org/1999/xhtml"><pre>Patch excerpt here</pre></div></content>
</entry>
</feed>`;
  const entries = parseAtomEntries(xml, 'linux-block');
  assert.equal(entries.length, 1);
  const e = entries[0];
  assert.equal(e.id, 'msg-1@example.com');
  assert.equal(e.subject, '[PATCH v2 1/2] foo: fix & test');
  assert.equal(e.inReplyTo, 'cover@example.com');
  assert.equal(e.isPatch, true);
  assert.equal(e.patchIndex, 1);
  assert.equal(e.patchTotal, 2);
  assert.equal(e.fromEmail, 'dev@example.com');
  assert.equal(e.list, 'linux-block');
  assert.ok(e.date > 0);
});

test('Atom parser keeps /all/ entries and extracts patch diffstat metadata', () => {
  const xml = `<feed>
<entry><author><name>Dev</name><email>dev@example.com</email></author>
<title>[PATCH] foo: adjust driver</title>
<updated>2026-12-09T03:22:06Z</updated>
<link href="https://lore.kernel.org/all/patch-1@example.com/"/>
<content type="xhtml"><div><pre>Adjust driver.

--- 
 drivers/foo.c | 10 +++++-----
 1 file changed, 6 insertions(+), 4 deletions(-)

diff --git a/drivers/foo.c b/drivers/foo.c
--- a/drivers/foo.c
+++ b/drivers/foo.c
@@ -1 +1 @@
-old
+new
</pre></div></content>
</entry>
</feed>`;
  const entries = parseAtomEntries(xml, 'all');
  assert.equal(entries.length, 1);
  const entry = entries[0];
  assert.equal(entry.id, 'patch-1@example.com');
  assert.equal(entry.list, 'all');
  assert.deepEqual(entry.files, ['drivers/foo.c']);
  assert.equal(entry.additions, 6);
  assert.equal(entry.deletions, 4);
});

test('Anubis detection and error mapping', () => {
  const anubis = Buffer.from('<!doctype html><html><head><title>Making sure you&#39;re not a bot!</title><script src="/.within.website/x/anubis.js"></script>');
  assert.equal(detectAnubis(anubis, 'text/html; charset=utf-8'), true);
  assert.equal(detectAnubis(Buffer.from('<html>ok</html>'), 'text/html'), false);
  assert.equal(detectAnubis(anubis, 'application/atom+xml'), false);
  const err = new ProviderError('lore-http', 'anubis', 'blocked', { status: 200 });
  assert.equal(err.kind, 'anubis');
  assert.equal(err.retryable, false);
});

test('provider registry falls back when primary fails with unsupported', async () => {
  const settings = { ...defaultSettings(), primarySource: 'lore-nntp', fallbackSource: 'lore-http' };
  const registry = new ProviderRegistry(settings);
  try {
    assert.deepEqual(registry.order(), ['lore-nntp', 'lore-http']);
    const result = await registry.run(async (provider) => {
      if (provider.id === 'lore-nntp') throw new ProviderError('lore-nntp', 'unsupported', 'not on nntp');
      return provider.id;
    });
    assert.equal(result.providerId, 'lore-http');
    assert.equal(result.value, 'lore-http');
    assert.equal(result.attempts.length, 1);
    assert.equal(result.attempts[0].providerId, 'lore-nntp');
    const statuses = registry.statuses();
    assert.equal(statuses.find(s => s.id === 'lore-nntp')?.role, 'primary');
    assert.equal(statuses.find(s => s.id === 'lore-http')?.role, 'fallback');
    assert.equal(statuses.find(s => s.id === 'lore-nntp')?.lastError, 'not on nntp');
  } finally {
    registry.dispose();
  }
});

test('provider registry refreshes the HTTP default list when watched lists change', () => {
  const settings = { ...defaultSettings(), watchedLists: ['linux-block'] };
  const registry = new ProviderRegistry(settings);
  try {
    assert.equal(registry.getProvider('lore-http')?.defaultList, 'linux-block');
    registry.update({ ...settings, watchedLists: ['linux-mm', 'netdev'] });
    assert.equal(registry.getProvider('lore-http')?.defaultList, 'linux-mm');
  } finally {
    registry.dispose();
  }
});

test('NNTP provider honors aborts before opening a connection', async () => {
  const { LoreNntpProvider } = await import('../dist/host/providers/lore-nntp.js');
  const provider = new LoreNntpProvider({
    host: '127.0.0.1',
    port: 1,
    tls: false,
    timeoutMs: 1000,
    minIntervalMs: 0,
  });
  try {
    await assert.rejects(
      () => provider.recent('linux-block', {}, AbortSignal.abort()),
      (error) => error instanceof ProviderError && error.kind === 'aborted',
    );
  } finally {
    provider.dispose();
  }
});

test('archive search cursor starts at the first result not shown', async () => {
  const { LoreHttpProvider } = await import('../dist/host/providers/lore-http.js');
  const { createServer } = await import('node:http');
  const server = createServer((req, res) => {
    const offset = Number(new URL(req.url, 'http://localhost').searchParams.get('o'));
    const entries = ['one', 'two', 'three'].slice(offset).map(id =>
      `<entry><title>Test</title><link href="https://lore.kernel.org/test/${id}@example.com/"/></entry>`);
    res.end('<feed>' + entries.join('') + '</feed>');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const provider = new LoreHttpProvider({ baseUrl: 'http://127.0.0.1:' + server.address().port, timeoutMs: 1000, minIntervalMs: 0, userAgent: 'test' });
  try {
    const first = await provider.search('test', 'Test', { limit: 2 });
    assert.equal(first.nextOffset, 2);
    const second = await provider.search('test', 'Test', { limit: 2, offset: first.nextOffset });
    assert.equal(second.items[0].id, 'three@example.com');
    assert.equal(second.nextOffset, undefined);
  } finally {
    provider.dispose();
    await new Promise(resolve => server.close(resolve));
  }
});

test('HTTP client rejects responses above the configured byte limit', async () => {
  const { createServer } = await import('node:http');
  const server = createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'application/atom+xml' });
    res.end('<feed>' + 'x'.repeat(256) + '</feed>');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const url = `http://127.0.0.1:${server.address().port}/feed.atom`;
    await assert.rejects(
      () => fetchWithPolicy(
        url,
        'lore-http',
        { userAgent: 'test', timeoutMs: 1000, minIntervalMs: 0, maxRetries: 0 },
        new RateLimiter(0),
        { maxBytes: 32 },
      ),
      (error) => error instanceof ProviderError && error.kind === 'http' && error.retryable === false,
    );
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('catalog loads and caches the upstream manifest', async () => {
  const { gzipSync } = await import('node:zlib');
  const { createServer } = await import('node:http');
  const { mkdtemp, rm } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { Store } = await import('../dist/host/store.js');
  const { LoreCatalog } = await import('../dist/host/catalog.js');
  const manifest = gzipSync(Buffer.from(JSON.stringify({
    '/linux-block/git/0.git': { description: 'Block layer' },
    '/linux-block/git/1.git': { description: 'Block layer [epoch 1]' },
    '/netdev/git/0.git': { description: 'Networking' },
    '/not-a-list/': { description: 'ignored' },
  })));
  const server = createServer((req, res) => {
    if (req.url === '/manifest.js.gz') {
      res.writeHead(200, { 'content-type': 'application/gzip' });
      res.end(manifest);
      return;
    }
    res.writeHead(404);
    res.end();
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-catalog-'));
  const store = new Store({ dataDir: dir });
  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    store.updateSettings({ http: { baseUrl } });
    const catalog = new LoreCatalog(store);
    try {
      const result = await catalog.load(true);
      assert.equal(result.source, 'upstream');
      assert.deepEqual(result.entries.map((entry) => entry.name), ['linux-block', 'netdev']);
      assert.equal(store.readCatalog(baseUrl)?.entries.length, 2);
    } finally {
      catalog.dispose();
    }
  } finally {
    store.dispose();
    await new Promise((resolve) => server.close(resolve));
    await rm(dir, { recursive: true, force: true });
  }
});
