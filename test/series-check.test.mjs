import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkSeriesApplies } from '../dist/host/series-check.js';

test('series check applies patches sequentially on a temporary index', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-series-check-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8' });
  try {
    git('init', '-q');
    git('config', 'user.email', 'test@example.com');
    git('config', 'user.name', 'Test');
    await writeFile(join(dir, 'a.txt'), 'one\n');
    git('add', 'a.txt');
    git('commit', '-q', '-m', 'init');
    const head = git('rev-parse', '--short', 'HEAD').trim();
    const patch1 = {
      id: 'p1@example.com',
      subject: '[PATCH 1/2] one',
      diffText:
        'diff --git a/a.txt b/a.txt\n--- a/a.txt\n+++ b/a.txt\n@@ -1 +1 @@\n-one\n+two\n',
    };
    const patch2 = {
      id: 'p2@example.com',
      subject: '[PATCH 2/2] two',
      diffText:
        'diff --git a/a.txt b/a.txt\n--- a/a.txt\n+++ b/a.txt\n@@ -1 +1 @@\n-two\n+three\n',
    };
    const ok = await checkSeriesApplies({ dir, patches: [patch1, patch2], baseCommit: head });
    assert.equal(ok.clean, true);
    assert.equal(ok.applied, 2);
    assert.equal(ok.head, head);
    assert.equal(ok.baseCommit?.present, true);
    assert.equal(git('status', '--porcelain').trim(), '');

    const bad = {
      id: 'bad@example.com',
      subject: '[PATCH] conflict',
      diffText:
        'diff --git a/a.txt b/a.txt\n--- a/a.txt\n+++ b/a.txt\n@@ -1 +1 @@\n-one\n+conflict\n',
    };
    const failed = await checkSeriesApplies({ dir, patches: [patch1, bad] });
    assert.equal(failed.clean, false);
    assert.equal(failed.applied, 1);
    assert.equal(failed.failed?.id, 'bad@example.com');
    assert.ok(failed.failed?.error);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
