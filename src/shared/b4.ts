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
