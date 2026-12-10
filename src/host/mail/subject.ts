/** Kernel mailing-list subject classification: patch series, versions, types, bots. */
import type { MailType } from '../../shared/types.js';
import { decodeEncodedWords } from './encoding.js';

export interface ParsedSubject {
  raw: string;
  subject: string;
  baseSubject: string;
  isReply: boolean;
  type: MailType;
  isPatch: boolean;
  isCover: boolean;
  patchVersion?: number;
  patchIndex?: number;
  patchTotal?: number;
  tags: string[];
  isBot: boolean;
  normalizedTitle: string;
}

const BOT_PATTERNS: Array<{ email?: RegExp; name?: RegExp; subject?: RegExp }> = [
  { email: /(^|<)(syzbot|syzbot\+.*)@/i },
  { email: /(^|<)(lkp|kernel-test-robot|kbuild-all|oliver)@/i },
  { email: /(^|<)(notifications?|noreply|no-reply|bot|robots?)@/i },
  { email: /@.*(bot|robot|ci)\./i },
  { name: /\b(kernel test robot|kbuild test robot|syzbot|0day robot|lkp)\b/i },
  { subject: /^\s*(?:\[[^\]]*\]\s*)?(?:Re:\s*)?\[syzbot\]/i },
  { subject: /\bkernel test robot\b|\bkbuild test robot\b/i },
  { subject: /\breported-by:\s*syzbot\b/i },
  { subject: /^\s*\[PATCH(?:[^\]]*)\]\s*(?:Re:\s*)?(?:Build|CI)\b/i },
  { subject: /\blinux-next\b.*\bbuild\b/i },
];

/** Heuristically identify automated CI / bot notifications. */
export function isBotSender(fromEmail: string, fromName: string, subject: string): boolean {
  for (const pattern of BOT_PATTERNS) {
    if (pattern.email !== undefined && pattern.email.test(fromEmail)) return true;
    if (pattern.name !== undefined && pattern.name.test(fromName)) return true;
    if (pattern.subject !== undefined && pattern.subject.test(subject)) return true;
  }
  return false;
}

/**
 * Parse the Re:/Fwd: prefixes and leading bracket tags of a Linux kernel subject.
 */
export function parseSubject(rawInput: string, fromEmail = '', fromName = ''): ParsedSubject {
  const raw = decodeEncodedWords(rawInput ?? '').replace(/\s+/g, ' ').trim();
  let rest = raw;
  let isReply = false;
  for (;;) {
    const prefix = /^\s*(?:re|fwd?|aw|sv|答复|回复)\s*(?:\[\d+\])?\s*:\s*/i.exec(rest);
    if (prefix === null) break;
    if (/^re/i.test(prefix[0])) isReply = true;
    rest = rest.slice(prefix[0].length).trim();
  }

  const tags: string[] = [];
  for (;;) {
    const bracket = /^\s*\[([^\]]+)\]\s*/.exec(rest);
    if (bracket === null) break;
    tags.push(bracket[1].trim());
    rest = rest.slice(bracket[0].length).trim();
  }
  const tagText = tags.join(' ');
  const baseSubject = rest === '' ? raw : rest;

  const isPull = !isReply && (/\b(git\s*)?pull\b/i.test(tagText) || /\bGIT PULL\b/i.test(raw) || /^(?:\[[^\]]*\]\s*)?Pull request\b/i.test(rest));
  const hasPatchWord = !isReply && (/\bPATCH\b/i.test(tagText) || /\bPATCH\b/i.test(raw.slice(0, 80)));
  const hasRfc = !isReply && (/\bRFC\b/i.test(tagText) || /^\s*RFC\b/i.test(tagText) || /\bRFC\s+PATCH\b/i.test(raw));
  const isBug = /\bBUG\b/i.test(tagText)
    || /^(?:Re:\s*)?BUG\s*[:\]]/i.test(rest)
    || /\bBUG\s+REPORT\b/i.test(raw)
    || /\[syzbot\]/i.test(raw)
    || /\bWARNING:\s/.test(rest);
  const isPatch = hasPatchWord && !isPull;

  let patchVersion: number | undefined;
  if (isPatch || isPull) {
    const versionMatch = /\bv(\d+)\b/i.exec(tagText) ?? /\bv(\d+)\b/i.exec(raw.slice(0, 100));
    if (versionMatch !== null) patchVersion = Number(versionMatch[1]);
    else if (isPatch) patchVersion = 1;
  }

  let patchIndex: number | undefined;
  let patchTotal: number | undefined;
  let isCover = false;
  if (isPatch) {
    const series = /\b(\d{1,3})\s*\/\s*(\d{1,3})\b/.exec(tagText) ?? /\b(\d{1,3})\s*\/\s*(\d{1,3})\b/.exec(raw.slice(0, 120));
    if (series !== null) {
      patchIndex = Number(series[1]);
      patchTotal = Number(series[2]);
      if (patchIndex === 0) isCover = true;
    }
    if (/\bCOVER[- ]?LETTER\b/i.test(tagText)) isCover = true;
  }

  const isBot = isBotSender(fromEmail, fromName, raw);
  let type: MailType = 'discuss';
  if (isBot) type = 'ci';
  else if (isPull) type = 'pull';
  else if (isBug) type = 'bug';
  else if (isPatch && hasRfc) type = 'rfc';
  else if (isPatch) type = 'patch';
  else if (isReply && /\b(Reviewed-by|Acked-by|Tested-by|Looks good|LGTM)\b/i.test(raw)) type = 'review';

  const normalizedTitle = normalizeTitle(baseSubject);

  return {
    raw,
    subject: raw,
    baseSubject,
    isReply,
    type,
    isPatch,
    isCover,
    patchVersion,
    patchIndex,
    patchTotal,
    tags,
    isBot,
    normalizedTitle,
  };
}

/** Strip version markers and punctuation to compare patch titles conservatively. */
export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?]+$/g, '')
    .trim();
}
