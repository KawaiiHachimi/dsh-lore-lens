/** Small safe Markdown renderer for AI answers and commit messages (no raw HTML execution). */
import { createElement, Fragment, type ReactNode } from 'react';

function safeHref(url: string): string | undefined {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return trimmed;
  return undefined;
}

function inlineNodes(text: string, keyPrefix = ''): ReactNode[] {
  const nodes: ReactNode[] = [];
  let rest = text;
  let index = 0;
  const pushText = (value: string) => {
    if (value !== '') nodes.push(value);
  };
  while (rest.length > 0) {
    const codeMatch = /`([^`]+)`/.exec(rest);
    const linkMatch = /\[([^\]]+)\]\(([^)\s]+)\)/.exec(rest);
    const boldMatch = /\*\*([^*]+)\*\*/.exec(rest);
    const italicMatch = /(?:^|[^*])\*([^*\n]+)\*/.exec(rest);
    const candidates: Array<{ start: number; len: number; type: string; match: RegExpExecArray }> = [];
    if (codeMatch) candidates.push({ start: codeMatch.index, len: codeMatch[0].length, type: 'code', match: codeMatch });
    if (linkMatch) candidates.push({ start: linkMatch.index, len: linkMatch[0].length, type: 'link', match: linkMatch });
    if (boldMatch) candidates.push({ start: boldMatch.index, len: boldMatch[0].length, type: 'bold', match: boldMatch });
    if (italicMatch) {
      const start = italicMatch[0].startsWith('*') ? italicMatch.index : italicMatch.index + 1;
      const raw = italicMatch[0].replace(/^[^*]/, '');
      candidates.push({ start, len: raw.length, type: 'italic', match: { ...italicMatch, 0: raw } as RegExpExecArray });
    }
    if (candidates.length === 0) {
      pushText(rest);
      break;
    }
    candidates.sort((a, b) => a.start - b.start || a.len - b.len);
    const first = candidates[0];
    pushText(rest.slice(0, first.start));
    const key = `${keyPrefix}-${index++}`;
    if (first.type === 'code') {
      nodes.push(createElement('code', { key }, first.match[1]));
    } else if (first.type === 'link') {
      const href = safeHref(first.match[2]);
      if (href !== undefined) {
        nodes.push(createElement('a', { key, href, target: '_blank', rel: 'noopener noreferrer nofollow' }, ...inlineNodes(first.match[1], key)));
      } else {
        nodes.push(first.match[1]);
      }
    } else if (first.type === 'bold') {
      nodes.push(createElement('strong', { key }, ...inlineNodes(first.match[1], key)));
    } else if (first.type === 'italic') {
      nodes.push(createElement('em', { key }, ...inlineNodes(first.match[1], key)));
    }
    rest = rest.slice(first.start + first.len);
  }
  return nodes;
}

function renderBlocks(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') {
      i += 1;
      continue;
    }
    const fence = /^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(line.trim());
    if (fence !== null) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      out.push(createElement('pre', { key: `code-${key++}` }, createElement('code', { className: fence[1] ? `language-${fence[1]}` : undefined }, codeLines.join('\n'))));
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading !== null) {
      out.push(createElement(`h${heading[1].length}`, { key: `h-${key++}` }, ...inlineNodes(heading[2], `h${key}`)));
      i += 1;
      continue;
    }
    if (/^\s*(?:---|\*\*\*|___)\s*$/.test(line)) {
      out.push(createElement('hr', { key: `hr-${key++}` }));
      i += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(createElement('blockquote', { key: `q-${key++}` }, ...renderBlocks(quoteLines.join('\n'))));
      continue;
    }
    if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*(?:[-*+]|\d+[.)])\s+/.test(lines[i])) {
        const content = lines[i].replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '');
        const itemKey = `li-${key++}`;
        const nested: string[] = [];
        i += 1;
        while (i < lines.length && /^\s{2,}/.test(lines[i]) && !/^\s*(?:[-*+]|\d+[.)])\s+/.test(lines[i])) {
          nested.push(lines[i].replace(/^\s{2,}/, ''));
          i += 1;
        }
        items.push(createElement('li', { key: itemKey },
          ...inlineNodes(content, itemKey),
          ...(nested.length > 0 ? [createElement(Fragment, { key: `${itemKey}-n` }, ...renderBlocks(nested.join('\n')))] : []),
        ));
      }
      out.push(createElement(ordered ? 'ol' : 'ul', { key: `list-${key++}` }, ...items));
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const headerCells = line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
      i += 2;
      const rows: ReactNode[] = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
        rows.push(createElement('tr', { key: `tr-${key++}` }, ...cells.map((cell, idx) => createElement('td', { key: idx }, ...inlineNodes(cell, `td-${key}-${idx}`)))));
        i += 1;
      }
      out.push(createElement('table', { key: `table-${key++}` },
        createElement('thead', null, createElement('tr', null, ...headerCells.map((cell, idx) => createElement('th', { key: idx }, ...inlineNodes(cell, `th-${idx}`))))),
        createElement('tbody', null, ...rows),
      ));
      continue;
    }
    const paragraph: string[] = [];
    while (i < lines.length && lines[i].trim() !== '' && !/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(lines[i])) {
      paragraph.push(lines[i]);
      i += 1;
    }
    if (!paragraph.length) paragraph.push(lines[i++]);
    const pid = `p-${key++}`;
    out.push(createElement('p', { key: pid }, ...inlineNodes(paragraph.join('\n'), pid)));
  }
  return out;
}

export function Markdown({ text, className = '' }: { text: string; className?: string }): ReactNode {
  if (!text) return null;
  return createElement('div', { className: `lr-md ${className}`.trim() }, ...renderBlocks(text));
}
