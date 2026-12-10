import test from 'node:test';
import assert from 'node:assert/strict';
import { createEdgeGesture } from '../dist/shared/edge-gesture.js';

const bounds = (scrollTop) => ({ scrollTop, clientHeight: 100, scrollHeight: 500 });

test('reaching the top by inertia only refreshes on a fresh upward gesture', () => {
  const gesture = createEdgeGesture();
  assert.equal(gesture.wheel(-100, bounds(80), 0), undefined);
  assert.equal(gesture.wheel(-80, bounds(0), 20), undefined);
  assert.equal(gesture.wheel(-60, bounds(0), 250), 'newer');
  assert.equal(gesture.wheel(-30, bounds(0), 280), undefined);
});
test('continuing down at the bottom appends only one page per wheel burst', () => {
  const gesture = createEdgeGesture();
  assert.equal(gesture.wheel(100, bounds(320), 0), undefined);
  assert.equal(gesture.wheel(9, bounds(399.5), 20), undefined);
  assert.equal(gesture.wheel(17, bounds(400), 40), 'older');
  assert.equal(gesture.wheel(100, bounds(400), 65), undefined);
});
test('touch requires deliberate outward travel and resets between swipes', () => {
  const gesture = createEdgeGesture();
  gesture.beginTouch(bounds(60));
  assert.equal(gesture.touch(-70, bounds(0)), undefined);
  gesture.beginTouch(bounds(0));
  assert.equal(gesture.touch(-20, bounds(0)), undefined);
  assert.equal(gesture.touch(-25, bounds(0)), 'newer');
  assert.equal(gesture.touch(-70, bounds(0)), undefined);
  gesture.beginTouch(bounds(400));
  assert.equal(gesture.touch(55, bounds(400)), 'older');
});
