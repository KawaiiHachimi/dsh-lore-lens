import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Store, sanitizeSettingsInput } from '../dist/host/store.js';
import { parseRawMail } from '../dist/host/mail/parser.js';

test('store persists mails, flags, settings, views and clears cache safely', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-store-'));
  try {
    const raw = Buffer.from('From: Dev <d@example.com>\nTo: list@vger.kernel.org\nSubject: [PATCH v2 1/2] foo: part\nMessage-ID: <store-1@example.com>\nIn-Reply-To: <store-cover@example.com>\nReferences: <store-cover@example.com>\nDate: Wed, 09 Dec 2026 01:01:00 +0000\n\nBody with Signed-off-by: Dev <d@example.com>\n');
    const mail = parseRawMail(raw, { list: 'linux-block', source: 'test' });
    const store = new Store({ dataDir: dir });
    await store.upsertParsedMail(mail, raw);
    store.setFavorite(mail.id, true);
    store.setRead(mail.id, true);
    store.setFlags('watch', [mail.id], true);
    store.updateSettings({ watchedLists: ['linux-block'], pageSize: 42, http: { baseUrl: 'https://lore.kernel.org', userAgent: 'custom-ua', timeoutMs: 5000, minIntervalMs: 200 } });
    const view = store.saveView({ name: 'My view', query: 'type:patch', mode: 'patch' });
    assert.ok(view.id);
    assert.ok(store.listViews().some(v => v.id === view.id));
    assert.equal(store.getSummary(mail.id)?.subject, mail.subject);
    assert.equal(store.isFavorite(mail.id), true);
    await store.flush();
    store.dispose();

    const reloaded = new Store({ dataDir: dir });
    await reloaded.ready();
    assert.equal(reloaded.getSettings().pageSize, 42);
    assert.equal(reloaded.getSettings().http.userAgent, 'custom-ua');
    assert.equal(reloaded.isFavorite(mail.id), true);
    assert.equal(reloaded.isRead(mail.id), true);
    assert.ok(reloaded.getFlags().watch[mail.id.toLowerCase()] !== undefined);
    assert.ok(reloaded.listViews().some(v => v.id === view.id));
    const parsed = await reloaded.getParsedMail(mail.id);
    assert.ok(parsed);
    assert.equal(parsed.id, mail.id);
    const rawBack = await reloaded.getRawMail(mail.id);
    assert.ok(rawBack && rawBack.length === raw.length);
    const stats = await reloaded.cacheStats();
    assert.equal(stats.mailCount, 1);
    assert.equal(stats.rawCount, 1);
    assert.ok(stats.favorites >= 1);

    // Clearing mail cache keeps settings, flags and views.
    await reloaded.clearCache('mails');
    assert.equal(reloaded.summaryCount(), 0);
    assert.equal(await reloaded.getParsedMail(mail.id), undefined);
    assert.equal(reloaded.getSettings().pageSize, 42);
    assert.equal(reloaded.isFavorite(mail.id), true);
    assert.equal(reloaded.isRead(mail.id), true);
    assert.ok(reloaded.listViews().some(v => v.id === view.id));
    reloaded.dispose();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('store flushes a pending index update when disposed', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-dispose-'));
  try {
    const store = new Store({ dataDir: dir });
    store.upsertSummaries([{
      id: '<flush@example.com>',
      list: 'linux-block',
      subject: 'Flush me',
      baseSubject: 'Flush me',
      fromName: 'Dev',
      fromEmail: 'dev@example.com',
      date: Date.now(),
      references: [],
      source: 'test',
      type: 'discuss',
      isPatch: false,
      isCover: false,
    }]);
    store.dispose();
    const saved = JSON.parse(gunzipSync(await readFile(join(dir, 'index.json.gz'))).toString('utf8'));
    assert.equal(saved.summaries.length, 1);
    assert.equal(saved.summaries[0].subject, 'Flush me');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('settings sanitization clamps values and validates selections', () => {
  const storeDir = join(tmpdir(), `lore-lens-settings-${Date.now()}`);
  return (async () => {
    const { mkdir: mkd, rm: r } = await import('node:fs/promises');
    await mkd(storeDir, { recursive: true });
    try {
      const store = new Store({ dataDir: storeDir });
      const base = store.getSettings();
      const sanitized = sanitizeSettingsInput({
        primarySource: 'bad',
        fallbackSource: 'none',
        syncIntervalMinutes: 0,
        pageSize: 9999,
        watchedLists: ['LKML', 'linux-block', 'bad list!!', 'LKML'],
        http: { baseUrl: 'not-a-url', timeoutMs: 50, userAgent: ' ' },
      }, base);
      assert.equal(sanitized.primarySource, base.primarySource);
      assert.equal(sanitized.fallbackSource, 'none');
      assert.equal(sanitized.syncIntervalMinutes, 1);
      assert.equal(sanitized.pageSize, 200);
      assert.deepEqual(sanitized.watchedLists, ['lkml', 'linux-block', 'badlist']);
      assert.equal(sanitized.http.baseUrl, base.http.baseUrl);
      assert.equal(sanitized.http.timeoutMs, 2000);
      assert.equal(sanitized.http.userAgent, base.http.userAgent);
      const extended = sanitizeSettingsInput(
        {
          ...base,
          autoSync: false,
          markReadOnOpen: false,
          translationProvider: 'tp',
          translationModel: 'tm',
          translationReasoningEffort: 'high',
          listMode: 'mail',
          diffMode: 'split',
          pageSize: 80,
        },
        base,
      );
      assert.equal(extended.autoSync, false);
      assert.equal(extended.markReadOnOpen, false);
      assert.equal(extended.translationProvider, 'tp');
      assert.equal(extended.translationModel, 'tm');
      assert.equal(extended.translationReasoningEffort, 'high');
      assert.equal(extended.listMode, 'mail');
      assert.equal(extended.diffMode, 'split');
      assert.equal(extended.pageSize, 80);
      store.dispose();
    } finally {
      await r(storeDir, { recursive: true, force: true });
    }
  })();
});

test('settings persist customized follow-up prompt presets', () => {
  const dir = join(tmpdir(), `lore-lens-prompts-${Date.now()}`);
  return (async () => {
    const { mkdir: mkd, rm: r } = await import('node:fs/promises');
    await mkd(dir, { recursive: true });
    try {
      const store = new Store({ dataDir: dir });
      store.updateSettings({
        followUpPrompts: [
          { id: 'custom-1', scope: 'patch', text: '自定义追问', visible: false },
          { id: 'bad', scope: 'unknown', text: 'bad', visible: true },
          { id: 'empty', scope: 'mail', text: '   ', visible: true },
        ],
      });
      assert.deepEqual(store.getSettings().followUpPrompts, [
        { id: 'custom-1', scope: 'patch', text: '自定义追问', visible: false },
      ]);
      await store.flush();
      store.dispose();
      const reopened = new Store({ dataDir: dir });
      await reopened.ready();
      assert.deepEqual(reopened.getSettings().followUpPrompts, [
        { id: 'custom-1', scope: 'patch', text: '自定义追问', visible: false },
      ]);
      reopened.updateSettings({ ...reopened.getSettings(), followUpPrompts: [] });
      assert.deepEqual(reopened.getSettings().followUpPrompts, []);
      reopened.dispose();
    } finally {
      await r(dir, { recursive: true, force: true });
    }
  })();
});

test('saved views start empty, preserve scope and can all be removed across restarts', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'kernel-post-views-'));
  try {
    const store = new Store({ dataDir: dir });
    assert.deepEqual(store.listViews(), []);
    const v = store.saveView({name:'Starred power', query:'', scope:'linux-pm', readFilter:'favorite', mode:'topic'});
    store.dispose();
    const reopened = new Store({dataDir:dir});
    await reopened.ready();
    assert.deepEqual(reopened.listViews(), [v]);
    assert.equal(reopened.removeView(v.id), true);
    reopened.dispose();
    const empty = new Store({dataDir:dir});
    assert.deepEqual(empty.listViews(), []);
    empty.dispose();
  } finally { await rm(dir,{recursive:true,force:true}); }
});
