export interface DiffChunk {
  value: string;
  added?: boolean;
  removed?: boolean;
}

export interface VersionLine {
  no: number;
  text: string;
}

export interface VersionRow {
  left?: VersionLine;
  right?: VersionLine;
}

function chunkLines(value: string): string[] {
  const lines = value.split('\n');
  if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

export function buildVersionRows(chunks: readonly DiffChunk[]): VersionRow[] {
  const rows: VersionRow[] = [];
  let oldNo = 1;
  let newNo = 1;
  let removed: VersionLine[] = [];
  let added: VersionLine[] = [];
  const flush = () => {
    const count = Math.max(removed.length, added.length);
    for (let index = 0; index < count; index += 1) {
      const row: VersionRow = {};
      if (removed[index]) row.left = removed[index];
      if (added[index]) row.right = added[index];
      rows.push(row);
    }
    removed = [];
    added = [];
  };
  for (const chunk of chunks) {
    if (chunk.removed) {
      for (const text of chunkLines(chunk.value)) removed.push({ no: oldNo++, text });
    } else if (chunk.added) {
      for (const text of chunkLines(chunk.value)) added.push({ no: newNo++, text });
    } else {
      flush();
      for (const text of chunkLines(chunk.value)) {
        rows.push({ left: { no: oldNo++, text }, right: { no: newNo++, text } });
      }
    }
  }
  flush();
  return rows;
}

export function countVersionChanges(rows: readonly VersionRow[]): { added: number; removed: number } {
  let added = 0;
  let removed = 0;
  for (const row of rows) {
    if (row.right && (!row.left || row.left.text !== row.right.text)) added += 1;
    if (row.left && (!row.right || row.left.text !== row.right.text)) removed += 1;
  }
  return { added, removed };
}

export function isUnchangedRow(row: VersionRow): boolean {
  return Boolean(row.left && row.right && row.left.text === row.right.text);
}
