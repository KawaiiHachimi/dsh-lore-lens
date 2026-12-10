import { streamAi } from '../api.js';
import type { Translate } from '../i18n.js';

export interface TranslationOptions {
  language: 'zh' | 'en';
  budget: number;
  t: Translate;
}

export function passageLimit(budget: number) {
  return Math.min(3600, Math.max(600, Math.floor((budget || 24000) * 0.22)));
}

export async function* translatePassages(
  texts: string[], mailId: string, { language, budget, t }: TranslationOptions, signal: AbortSignal,
) {
  const cap = passageLimit(budget);
  let single = false;
  for (let offset = 0; offset < texts.length && !signal.aborted;) {
    const batch: string[] = [];
    let size = 0;
    for (let i = offset; i < texts.length; i++) {
      const text = '[[P' + (batch.length + 1) + ']]\n' + texts[i];
      if (batch.length && (single || size + text.length + 2 > cap)) break;
      batch.push(text);
      size += text.length + 2;
    }
    let answer = '', failure = '';
    await streamAi({
      mailId, action: 'translate', scope: 'selection', language, selectionText: batch.join('\n\n'),
      question: 'Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text.',
    }, {
      onDelta: (s) => { answer += s; },
      onError: (e) => { failure = e.message || t('翻译失败', 'Translation failed'); },
    }, signal);
    if (signal.aborted) return;
    if (failure) throw Error(failure);
    const matches = [...answer.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)];
    let values = matches.map((m) => m[2].trim());
    if (matches.length !== batch.length || matches.some((m, i) => Number(m[1]) !== i + 1) || values.some((v) => !v)) {
      if (batch.length > 1) {
        single = true;
        continue;
      }
      const value = answer.replace(/\[\[P\d+\]\]/g, '').trim();
      if (!value) throw Error(t('译文为空，请重试。', 'Empty translation. Please retry.'));
      values = [value];
    }
    yield { offset, values };
    offset += values.length;
  }
}
