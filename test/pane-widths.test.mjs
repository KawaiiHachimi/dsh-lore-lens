import test from 'node:test';
import assert from 'node:assert/strict';
import { paneWidths } from '../dist/shared/pane-widths.js';

test('pane limits leave room for the reader even with two oversized saved preferences', () => {
  for (const w of [900, 980, 1280, 1600]) {
    const p = paneWidths(w, false, true, 1000, 1000);
    assert(!p.overlay);
    assert(p.inbox >= 220 && p.inbox <= 520);
    assert(p.ai >= 240 && p.ai <= 480);
    assert(w - 30 - p.inbox - p.ai >= 360);
    assert(p.inbox <= p.inboxMax && p.ai <= p.aiMax);
  }
});
test('small windows overlay AI and short drag distances cannot collapse either pane', () => {
  assert(paneWidths(620, false, true).overlay);
  assert(paneWidths(840, false, true).overlay);
  const p = paneWidths(1280, false, true, 1, 2);
  assert.equal(p.inbox, 220);
  assert.equal(p.ai, 240);
});
