import { parsePatch } from './patch.js';
/** Linked desktops may load a new client before their host's in-memory cache is upgraded. */
export function normalizeMailResult(result) {
    const mail = result.mail;
    if (!mail?.patch?.isPatch || (mail.parserVersion ?? 0) >= 3)
        return result;
    const paths = mail.patch.files.map((file) => file.path);
    if (new Set(paths).size === paths.length)
        return result;
    let bodyText = mail.bodyText;
    const envelope = /^From mboxrd@z [^\r\n]+\r?\n/gm;
    for (const match of bodyText.matchAll(envelope)) {
        const start = match.index + match[0].length;
        const header = bodyText.slice(start).split(/\r?\n\r?\n/, 1)[0];
        const id = /^Message-ID:\s*<([^>]+)>/im.exec(header)?.[1];
        if (id?.toLowerCase() === mail.id.toLowerCase()) {
            bodyText = bodyText.slice(0, match.index);
            break;
        }
    }
    const patch = parsePatch(bodyText);
    if (!patch.isPatch)
        return result;
    const stats = {
        files: patch.files.map((f) => f.path),
        additions: patch.additions,
        deletions: patch.deletions,
    };
    return {
        ...result,
        summary: { ...result.summary, ...stats },
        mail: { ...mail, ...stats, bodyText, patch },
    };
}
