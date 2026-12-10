import { useEffect, useMemo, useRef, useState } from 'react';
import type { ParsedMail } from '../../shared/types.js';
import { hasQuotedCode, matchReviewQuote, type ReviewLine } from '../../shared/review-quote.js';
import { getMail } from '../api.js';
import { letterBlocks } from './letter-blocks.js';

export interface ReviewTarget { mail: ParsedMail; location: ReviewLine; origin: HTMLElement }
export type InspectReview = (target: ReviewTarget) => void;
export interface ReviewMatch { location: ReviewLine; index: number; mail: ParsedMail }

export function useReviewMatches(mail: ParsedMail, visible: boolean): ReviewMatch[] {
  const quotes = useMemo(() => {
    const groups: { index: number; depth: number; lines: string[] }[] = [];
    for (const [index, block] of letterBlocks(mail).entries()) {
      if (block.kind !== 'quote') continue;
      for (const line of block.text.split('\n')) {
        const prefix = line.match(/^(?:> ?)+/)?.[0] ?? '';
        const depth = prefix.split('>').length - 1;
        const last = groups.at(-1);
        const text = '> ' + line.slice(prefix.length);
        if (last?.index === index && last.depth === depth) last.lines.push(text);
        else groups.push({ index, depth, lines: [text] });
      }
    }
    return groups.map(({ index, depth, lines }) => ({ index, depth, text: lines.join('\n') }))
      .filter((q) => hasQuotedCode(q.text));
  }, [mail]);
  const originals = useRef(new Map<string, ParsedMail>());
  const [resolved, setResolved] = useState<{ source: ParsedMail; matches: ReviewMatch[] }>();
  useEffect(() => {
    if (!visible || !quotes.length || resolved?.source === mail) return;
    const abort = new AbortController();
    async function resolve() {
      const matches: ReviewMatch[] = [];
      const seen = new Set([mail.id.toLowerCase()]);
      let child = mail;
      // Each extra ">" must have its own confirmed parent, including intermediate replies.
      const maxDepth = Math.max(...quotes.map((q) => q.depth));
      for (let depth = 1; depth <= maxDepth; depth++) {
        const id = child.inReplyTo || child.references?.at(-1);
        if (!id || seen.has(id.toLowerCase())) break;
        const key = id.toLowerCase();
        seen.add(key);
        const original = originals.current.get(key) ?? (await getMail({ id, fetch: true }, abort.signal)).mail;
        if (abort.signal.aborted) return;
        if (!original || original.id.toLowerCase() !== key) break;
        originals.current.set(key, original);
        if (original.isPatch && !original.patch.truncated) {
          for (const q of quotes.filter((part) => part.depth === depth)) {
            for (const location of matchReviewQuote(q.text, original.patch.files))
              matches.push({ index: q.index, location, mail: original });
          }
        }
        child = original;
      }
      if (!abort.signal.aborted) setResolved({ source: mail, matches });
    }
    // Reading the reply still works when its referenced patch is unavailable.
    resolve().catch(() => {});
    return () => abort.abort();
  }, [mail, quotes, visible, resolved]);
  return resolved?.source === mail ? resolved.matches : EMPTY_MATCHES;
}

const EMPTY_MATCHES: ReviewMatch[] = [];
