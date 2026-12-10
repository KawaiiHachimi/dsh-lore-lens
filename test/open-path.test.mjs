import test from 'node:test';
import assert from 'node:assert/strict';
import { fileManagerCommand } from '../dist/host/open-path.js';

test('file manager command maps supported desktop platforms', () => {
  assert.deepEqual(fileManagerCommand('/tmp/data', 'darwin'), { command: 'open', args: ['/tmp/data'] });
  assert.deepEqual(fileManagerCommand('C:\\data', 'win32'), {
    command: 'explorer.exe',
    args: ['C:\\data'],
  });
  assert.deepEqual(fileManagerCommand('/tmp/data', 'linux'), {
    command: 'xdg-open',
    args: ['/tmp/data'],
  });
  assert.equal(fileManagerCommand('/tmp/data', 'plan9'), undefined);
});
