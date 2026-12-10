import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  AI_SYSTEM_PROMPT,
  TRANSLATION_SYSTEM_PROMPT,
  actionInstruction,
  languageInstruction,
  systemPromptFor,
} from '../dist/host/ai/prompts.js';
import { defaultSettings, sanitizeSettingsInput, Store } from '../dist/host/store.js';
import { prepareAiCall, resolveModel } from '../dist/host/ai/service.js';
import { parseRawMail } from '../dist/host/mail/parser.js';

test('translation prompts stay concise and preserve formatting rules', () => {
  const translateSystem = systemPromptFor('translate');
  assert.equal(translateSystem, TRANSLATION_SYSTEM_PROMPT);
  assert.notEqual(translateSystem, AI_SYSTEM_PROMPT);
  assert.ok(TRANSLATION_SYSTEM_PROMPT.length < AI_SYSTEM_PROMPT.length);
  assert.ok(TRANSLATION_SYSTEM_PROMPT.includes('[[P1]]'));
  assert.ok(TRANSLATION_SYSTEM_PROMPT.includes('Output only the translation'));
  assert.equal(languageInstruction('zh', 'translate'), '目标语言：简体中文。');
  assert.ok(actionInstruction('translate', 'zh').task.includes('[[Pn]]'));
  assert.ok(!languageInstruction('zh', 'translate').includes('说明'));
  assert.ok(actionInstruction('explain', 'zh').task.length < 420);
});

test('AI settings default to low reasoning effort', () => {
  const base = defaultSettings();
  assert.equal(base.aiReasoningEffort, 'low');
  assert.equal(sanitizeSettingsInput({ aiReasoningEffort: 'high' }, base).aiReasoningEffort, 'high');
  assert.equal(sanitizeSettingsInput({ aiReasoningEffort: 'invalid' }, base).aiReasoningEffort, 'low');
  const resolved = resolveModel({}, { getSettings: () => ({ ...base, aiProvider: 'p', aiModel: 'm' }) });
  assert.equal(resolved.reasoningEffort, 'low');
});

test('selection translation skips unrelated mail context', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lore-lens-ai-'));
  const store = new Store({ dataDir: dir });
  await store.ready();
  try {
    const raw = Buffer.from([
      'From: Dev <dev@example.com>',
      'To: linux-block@vger.kernel.org',
      'Subject: [PATCH] demo',
      'Message-ID: <translate-test@example.com>',
      'Date: Wed, 09 Dec 2026 01:01:00 +0000',
      '',
      'UNIQUE_BODY_MARKER should not be sent for a passage translation.',
      '',
    ].join('\n'));
    const mail = parseRawMail(raw, { list: 'linux-block', source: 'test' });
    await store.upsertParsedMail(mail, raw);
    store.updateSettings({ aiProvider: 'provider', aiModel: 'model' });
    const request = {
      mailId: mail.id,
      action: 'translate',
      scope: 'selection',
      selectionText: '[[P1]] Hello world',
      language: 'zh',
    };
    const prepared = await prepareAiCall({}, store, request);
    assert.equal(prepared.system, TRANSLATION_SYSTEM_PROMPT);
    assert.ok(prepared.prompt.includes('[[P1]] Hello world'));
    assert.ok(!prepared.prompt.includes('UNIQUE_BODY_MARKER'));
    assert.equal(prepared.model.reasoningEffort, 'low');

    store.updateSettings({ aiReasoningEffort: 'high' });
    const high = await prepareAiCall({}, store, request);
    assert.equal(high.model.reasoningEffort, 'high');
    assert.notEqual(high.cacheKey, prepared.cacheKey);
  } finally {
    store.dispose();
    await rm(dir, { recursive: true, force: true });
  }
});
