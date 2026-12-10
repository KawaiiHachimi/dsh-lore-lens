import test from 'node:test';
import assert from 'node:assert/strict';
import { parseQuery, evaluateQuery, collectListFilters, translateForLore } from '../dist/host/search/query.js';

const now = Date.now();
const mail = {
  id: 'm1@example.com',
  list: 'amd-gfx',
  subject: '[PATCH v2] drm/amdgpu: fix power management',
  baseSubject: 'drm/amdgpu: fix power management',
  fromName: 'Alex',
  fromEmail: 'alex@amd.com',
  date: now - 2 * 86_400_000,
  references: [],
  source: 'lore-http',
  type: 'patch',
  isPatch: true,
  isCover: false,
  patchVersion: 2,
  files: ['drivers/gpu/drm/amd/amdgpu/smu.c'],
  hasDiff: true,
  searchText: 'power management fix details',
};

const ctx = (overrides = {}) => ({
  now,
  isFavorite: () => false,
  ...overrides,
});

test('advanced query syntax supports fields, negation and boolean operators', () => {
  assert.equal(evaluateQuery(parseQuery('list:amd-gfx type:patch'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('list:amd-gfx path:drivers/gpu'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('author:alex since:7d'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('-is:bot'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('author:nobody'), mail, ctx()), false);
  assert.equal(evaluateQuery(parseQuery('-list:amd-gfx'), mail, ctx()), false);
  assert.equal(evaluateQuery(parseQuery('(list:amd-gfx AND path:smu.c) OR author:nobody'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('NOT (list:amd-gfx)'), mail, ctx()), false);
  assert.equal(evaluateQuery(parseQuery('list:amd-gfx "power management"'), mail, ctx()), true);
  assert.equal(evaluateQuery(parseQuery('is:favorite'), mail, ctx({ isFavorite: () => true })), true);
  assert.equal(evaluateQuery(parseQuery('is:unread'), mail, ctx({ isRead: () => false })), true);
  assert.equal(evaluateQuery(parseQuery('is:unread'), mail, ctx({ isRead: () => true })), false);
  assert.equal(evaluateQuery(parseQuery('is:read'), mail, ctx({ isRead: () => true })), true);
  assert.equal(evaluateQuery(parseQuery('since:1d'), mail, ctx()), false);
});

test('query helpers collect lists and translate to lore syntax', () => {
  const ast = parseQuery('list:amd-gfx author:"Alex Smith" path:drivers/gpu since:7d -is:bot');
  assert.deepEqual(collectListFilters(ast), ['amd-gfx']);
  const translated = translateForLore(ast);
  assert.ok(translated.includes('f:"Alex Smith"'));
  assert.ok(translated.includes('d:7.days'));
  assert.ok(!translated.includes('amd-gfx'));
  assert.ok(!translated.includes('is:bot'));
  const negative = translateForLore(parseQuery('-author:spam@example.com'));
  assert.ok(negative.includes('-f:spam@example.com'));
});

test('malformed queries do not throw', () => {
  assert.doesNotThrow(() => parseQuery('((('));
  assert.doesNotThrow(() => parseQuery('"unterminated'));
  const ast = parseQuery('(((');
  assert.ok(ast === undefined || evaluateQuery(ast, mail, ctx()) !== undefined);
});
