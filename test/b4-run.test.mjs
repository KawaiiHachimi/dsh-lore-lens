import test from 'node:test';
import assert from 'node:assert/strict';
import { b4RunArgv, resolveWorkingDirectory, B4RunError } from '../dist/host/b4-run.js';

test('b4 run validates commands, ids and directories', async () => {
  assert.deepEqual(b4RunArgv('mbox', 'id@example.com'), ['mbox', 'id@example.com']);
  assert.deepEqual(b4RunArgv('am', ' id@example.com '), ['am', 'id@example.com']);
  assert.throws(() => b4RunArgv('mbox', '--help@example.com'), B4RunError);
  assert.throws(() => b4RunArgv('mbox', 'no-at'), B4RunError);
  assert.throws(() => b4RunArgv('rm', 'id@example.com'), B4RunError);
  await assert.rejects(() => resolveWorkingDirectory('relative/path'), B4RunError);
  await assert.rejects(() => resolveWorkingDirectory('/definitely/missing/lore-lens-dir'), B4RunError);
  assert.equal(await resolveWorkingDirectory(process.cwd()), process.cwd());
});
