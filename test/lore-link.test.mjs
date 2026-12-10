import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCitationId, parseLoreCitation } from '../dist/shared/lore-link.js';

test('lore citation links resolve ids and anchors across URL forms', () => {
  assert.deepEqual(parseLoreCitation('https://lore.kernel.org/r/abc%40example.com/'), {
    id: 'abc@example.com',
  });
  assert.deepEqual(parseLoreCitation('https://lore.kernel.org/all/%3Cabc@example.com%3E/#P12'), {
    id: 'abc@example.com',
    anchor: { kind: 'P', value: 12 },
  });
  assert.deepEqual(parseLoreCitation('https://lore.kernel.org/linux-block/abc@example.com/#L42'), {
    id: 'abc@example.com',
    anchor: { kind: 'L', value: 42 },
  });
  assert.equal(parseLoreCitation('https://example.com/r/abc@example.com'), undefined);
  assert.equal(parseLoreCitation('not a url'), undefined);
  assert.equal(normalizeCitationId('<ABC@Example.com>'), 'abc@example.com');
});
