import type { PatchInfo } from '../../shared/types.js';
import { parsePatch as parseDiff, fileChangedText } from '../../shared/patch.js';
import { sha1Hex } from './encoding.js';

export { fileChangedText };

export function parsePatch(text: string): PatchInfo {
  const patch = parseDiff(text);
  const ids = patch.files.map((file) => {
    const changes = file.hunks.flatMap((h) =>
      h.lines.filter((l) => l.type === '+' || l.type === '-').map((l) => l.type + l.text),
    );
    return sha1Hex(file.path + '\n' + changes.join('\n'));
  });
  if (ids.length) patch.patchIds = [sha1Hex(ids.join('\n')), ...ids];
  return patch;
}
