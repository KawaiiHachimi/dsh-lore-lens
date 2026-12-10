import type { ParsedMail } from '../../shared/types.js';
export type Block = { kind: 'prose' | 'quote' | 'code' | 'list' | 'signature' | 'changelog'; text: string };

export function letterBlocks(mail: ParsedMail): Block[] {
  const all = mail.bodyText.replace(/\r\n?/g, '\n');
  const content = mail.patch.files.length ? all.split(/^(?:diff --git |--- a\/)/m)[0] : all;
  const lines = content.split('\n'),
    blocks: Block[] = [];
  for (let i = 0; i < lines.length; ) {
    if (!lines[i].trim() || /^---\s*$/.test(lines[i])) {
      i++;
      continue;
    }
    const line = lines[i];
    if (/^--\s*$/.test(line)) {
      blocks.push({
        kind: 'signature',
        text: lines
          .slice(i + 1)
          .join('\n')
          .trim(),
      });
      break;
    }
    let kind: Block['kind'] = 'prose';
    if (/^>/.test(line)) kind = 'quote';
    else if (/^[\w-]+-by:|^Fixes:|^Link:/.test(line)) kind = 'signature';
    else if (
      /^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(
        line.trim(),
      )
    )
      kind = 'changelog';
    else if (/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(line)) kind = 'list';
    else if (/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(line)) kind = 'code';
    const start = i++;
    while (i < lines.length && lines[i].trim()) {
      const l = lines[i];
      if (/^---?\s*$/.test(l) || (kind === 'quote') !== /^>/.test(l)) break;
      if (kind === 'signature' && !/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(l)) break;
      if (kind === 'prose' && /^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(l)) break;
      i++;
    }
    blocks.push({ kind, text: lines.slice(start, i).join('\n') });
  }
  return blocks;
}
