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
  assert.equal(base.translationReasoningEffort, 'low');
  assert.equal(base.autoSync, true);
  assert.equal(base.markReadOnOpen, true);
  assert.equal(base.showFollowUpSuggestions, true);
  assert.equal(base.autoTranslate, false);
  assert.equal(base.autoTranslateLetter, false);
  assert.equal(base.autoTranslateThread, false);
  assert.equal(base.autoAiAnalysis, false);
  assert.equal(sanitizeSettingsInput({ aiReasoningEffort: 'high' }, base).aiReasoningEffort, 'high');
  assert.equal(
    sanitizeSettingsInput({ translationReasoningEffort: 'medium' }, base).translationReasoningEffort,
    'medium',
  );
  assert.equal(
    sanitizeSettingsInput({ showFollowUpSuggestions: false }, base).showFollowUpSuggestions,
    false,
  );
  assert.equal(sanitizeSettingsInput({ aiReasoningEffort: 'invalid' }, base).aiReasoningEffort, 'low');
  const resolved = resolveModel({}, { getSettings: () => ({ ...base, aiProvider: 'p', aiModel: 'm' }) });
  assert.equal(resolved.reasoningEffort, 'low');
  const translated = resolveModel(
    {},
    {
      getSettings: () => ({
        ...base,
        aiProvider: 'ap',
        aiModel: 'am',
        translationProvider: 'tp',
        translationModel: 'tm',
        translationReasoningEffort: 'high',
      }),
    },
    undefined,
    'translate',
  );
  assert.deepEqual(translated, { provider: 'tp', model: 'tm', reasoningEffort: 'high' });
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
    store.updateSettings({
      aiProvider: 'analysis-provider',
      aiModel: 'analysis-model',
      aiReasoningEffort: 'low',
      translationProvider: 'translate-provider',
      translationModel: 'translate-model',
      translationReasoningEffort: 'low',
    });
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
    assert.equal(prepared.model.provider, 'translate-provider');
    assert.equal(prepared.model.model, 'translate-model');

    const analysis = await prepareAiCall({}, store, {
      mailId: mail.id,
      action: 'explain',
      scope: 'mail',
      language: 'zh',
    });
    assert.equal(analysis.model.provider, 'analysis-provider');
    assert.equal(analysis.model.model, 'analysis-model');
    assert.equal(analysis.model.reasoningEffort, 'low');

    store.updateSettings({ translationReasoningEffort: 'high' });
    const high = await prepareAiCall({}, store, request);
    assert.equal(high.model.reasoningEffort, 'high');
    assert.equal(high.model.provider, 'translate-provider');
    assert.notEqual(high.cacheKey, prepared.cacheKey);

    const analysisAfter = await prepareAiCall({}, store, {
      mailId: mail.id,
      action: 'explain',
      scope: 'mail',
      language: 'zh',
    });
    assert.equal(analysisAfter.model.reasoningEffort, 'low');
  } finally {
    store.dispose();
    await rm(dir, { recursive: true, force: true });
  }
});
