export type B4Command = 'mbox' | 'am' | 'shazam';

export function isSafeMessageId(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === '' || trimmed.length > 500) return false;
  if (trimmed.startsWith('-') || /[\s<>"'\\\u0000-\u001f\u007f]/.test(trimmed)) return false;
  return trimmed.includes('@');
}

export function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

export function b4CommandText(command: B4Command, messageId: string): string {
  return `b4 ${command} ${shellQuote(messageId.trim())}`;
}

export function b4DiffCommandText(oldId: string, newId: string): string {
  return [
    `b4 am --no-cover -n ver1 ${shellQuote(oldId.trim())}`,
    `b4 am --no-cover -n ver2 ${shellQuote(newId.trim())}`,
    'b4 diff -m ver1.mbx ver2.mbx',
  ].join('\n');
}

export function isSafeSha(value: string): boolean {
  return /^[0-9a-f]{7,40}$/i.test(value.trim());
}

export function shaFromTrailer(value: string): string | undefined {
  const match = /\b[0-9a-f]{7,40}\b/i.exec(value.trim());
  const token = match?.[0] ?? '';
  return isSafeSha(token) ? token.toLowerCase() : undefined;
}

export function gitAmCommandText(file: string, threeWay = false): string {
  return `git am${threeWay ? ' --3way' : ''} ${shellQuote(file)}`;
}

export function gitShowCommandText(sha: string): string {
  if (!isSafeSha(sha)) throw new Error('Invalid commit hash');
  return `git show --stat ${sha.trim().toLowerCase()}`;
}
