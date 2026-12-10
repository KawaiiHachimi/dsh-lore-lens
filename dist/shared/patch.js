const TRAILER_RE = /^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/;
const TRAILER_NAMES = new Set([
    'signed-off-by',
    'reviewed-by',
    'acked-by',
    'tested-by',
    'reported-by',
    'co-developed-by',
    'suggested-by',
    'helped-by',
    'cc',
    'link',
    'fixes',
    'closes',
    'based-on',
    'change-id',
    'base-commit',
    'prerequisite-patch-id',
    'noticed-by',
    'requested-by',
    'debugged-by',
    'investigated-by',
    'acked',
    'reviewed',
]);
const TRAILER_LABELS = {
    'signed-off-by': 'Signed-off-by',
    'reviewed-by': 'Reviewed-by',
    'acked-by': 'Acked-by',
    'tested-by': 'Tested-by',
    'reported-by': 'Reported-by',
    'co-developed-by': 'Co-developed-by',
    'suggested-by': 'Suggested-by',
    'helped-by': 'Helped-by',
    'noticed-by': 'Noticed-by',
    'requested-by': 'Requested-by',
    'debugged-by': 'Debugged-by',
    'investigated-by': 'Investigated-by',
    'based-on': 'Based-on',
    'change-id': 'Change-Id',
    'base-commit': 'Base-commit',
    'prerequisite-patch-id': 'Prerequisite-patch-id',
    cc: 'Cc',
    link: 'Link',
    fixes: 'Fixes',
    closes: 'Closes',
    acked: 'Acked',
    reviewed: 'Reviewed',
};
function guessLanguage(path) {
    const lower = path.toLowerCase();
    const base = lower.split('/').pop() ?? lower;
    if (/\.(c|h)$/.test(base))
        return 'c';
    if (/\.(cc|cpp|hpp|cxx)$/.test(base))
        return 'cpp';
    if (/\.(rs)$/.test(base))
        return 'rust';
    if (/\.(py)$/.test(base))
        return 'python';
    if (/\.(sh)$/.test(base))
        return 'sh';
    if (base === 'kconfig' || /\.(mk)$/.test(base) || base === 'makefile')
        return 'make';
    if (/\.(yaml|yml)$/.test(base))
        return 'yaml';
    if (/\.(json)$/.test(base))
        return 'json';
    if (/\.(ts|tsx|js|jsx)$/.test(base))
        return 'javascript';
    if (/\.(md|rst|txt)$/.test(base))
        return 'text';
    return 'text';
}
function cleanPath(raw) {
    let path = raw.trim();
    if (path.startsWith('"') && path.endsWith('"')) {
        path = path.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
    if (path === '/dev/null')
        return path;
    if (path.startsWith('a/') || path.startsWith('b/'))
        return path.slice(2);
    return path;
}
function splitDiffFromHeader(text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    let diffStart = -1;
    for (let i = 0; i < lines.length; i += 1) {
        if (/^diff --git /.test(lines[i])) {
            diffStart = i;
            break;
        }
        if (/^--- /.test(lines[i]) &&
            i + 2 < lines.length &&
            /^\+\+\+ /.test(lines[i + 1]) &&
            /^@@ /.test(lines[i + 2])) {
            diffStart = i;
            break;
        }
    }
    if (diffStart < 0) {
        // A bare diff without ---/+++ header starts at the first @@ hunk.
        const hunk = lines.findIndex((line) => /^@@ -\d/.test(line));
        if (hunk >= 0) {
            let start = hunk;
            while (start > 0 && (/^--- /.test(lines[start - 1]) || /^\+\+\+ /.test(lines[start - 1])))
                start -= 1;
            diffStart = start;
        }
    }
    if (diffStart < 0)
        return { diffText: '', commitMessage: text.trim() };
    const headerText = lines.slice(0, diffStart).join('\n');
    const diffText = lines.slice(diffStart).join('\n');
    // Strip the git format-patch "---" separator and diffstat from the commit message.
    const commitLines = [];
    for (const line of headerText.split('\n')) {
        if (/^---\s*$/.test(line))
            break;
        commitLines.push(line);
    }
    return { diffText, commitMessage: commitLines.join('\n').trim() };
}
function extractTrailers(text) {
    const trailers = {};
    const beforeDiff = text.split(/^diff --git /m)[0] ?? text;
    const lines = beforeDiff.split('\n');
    // Search from the end for a trailer block; keep scanning through known trailers.
    for (const line of lines) {
        const match = TRAILER_RE.exec(line.trim());
        if (match === null)
            continue;
        const key = match[1];
        if (!TRAILER_NAMES.has(key.toLowerCase()))
            continue;
        const canonical = TRAILER_LABELS[key.toLowerCase()] ?? key;
        if (trailers[canonical] === undefined)
            trailers[canonical] = [];
        if (!trailers[canonical].includes(match[2].trim()))
            trailers[canonical].push(match[2].trim());
    }
    return trailers;
}
/** Parse a git diffstat summary line such as "1 file changed, 2 insertions(+)". */
export function parseDiffstatSummary(text) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    for (let i = lines.length - 1; i >= 0; i -= 1) {
        const match = /^\s*\d+\s+files?\s+changed(?:\s*,\s*(\d+)\s+insertions?\(\+\))?(?:\s*,\s*(\d+)\s+deletions?\(-\))?\s*$/.exec(lines[i]);
        if (match)
            return { additions: Number(match[1] ?? 0), deletions: Number(match[2] ?? 0) };
    }
    return undefined;
}
function parseFileHeaderPaths(line) {
    // diff --git a/foo b/foo ; try quoted paths first
    const quoted = '^diff --git "a/(.+)" "b/(.+)"$';
    const mq = new RegExp(quoted).exec(line);
    if (mq !== null)
        return { oldPath: mq[1], newPath: mq[2] };
    const unquoted = /^diff --git a\/(.+) b\/(.+)$/.exec(line);
    if (unquoted !== null) {
        let oldPath = unquoted[1];
        let newPath = unquoted[2];
        // If the halves are identical (common case) that validates the split.
        if (oldPath === newPath)
            return { oldPath, newPath };
        // Paths containing " b/" can confuse non-greedy parsing; find the split where suffix matches.
        const raw = line.slice('diff --git '.length);
        const parts = raw.split(' b/');
        if (parts.length >= 2) {
            oldPath = parts[0].replace(/^a\//, '');
            newPath = parts.slice(1).join(' b/');
            return { oldPath, newPath };
        }
        return { oldPath, newPath };
    }
    return undefined;
}
/** Parse a git format-patch / unified diff body into structured files and hunks. */
export function parsePatch(text) {
    const normalized = (text ?? '').replace(/\r\n/g, '\n');
    const { diffText, commitMessage } = splitDiffFromHeader(normalized);
    const trailers = extractTrailers(normalized);
    const isPatch = diffText.trim() !== '';
    if (!isPatch) {
        return {
            isPatch: false,
            files: [],
            additions: 0,
            deletions: 0,
            subjectTags: [],
            commitMessage,
            trailers,
            patchIds: [],
            diffText: '',
        };
    }
    const MAX_DIFF_CHARS = 1_500_000;
    const truncated = diffText.length > MAX_DIFF_CHARS;
    const diffBody = truncated ? diffText.slice(0, MAX_DIFF_CHARS) : diffText;
    const lines = diffBody.split('\n');
    const files = [];
    let current;
    let currentHunk;
    let oldLine = 0;
    let newLine = 0;
    let inBinary = false;
    let sawOldHeader = false;
    const finishFile = () => {
        if (current !== undefined)
            files.push(current);
        current = undefined;
        currentHunk = undefined;
    };
    const startFile = (oldPath, newPath) => {
        finishFile();
        const path = newPath === '/dev/null' ? oldPath : newPath;
        const file = {
            oldPath,
            newPath,
            path,
            status: 'modified',
            isBinary: false,
            additions: 0,
            deletions: 0,
            headerLines: [],
            hunks: [],
            language: guessLanguage(path),
        };
        current = file;
        inBinary = false;
        sawOldHeader = false;
        return file;
    };
    for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        if (line.startsWith('diff --git ')) {
            const paths = parseFileHeaderPaths(line);
            const oldPath = paths?.oldPath ?? 'unknown';
            const newPath = paths?.newPath ?? 'unknown';
            const file = startFile(oldPath, newPath);
            file.headerLines.push(line);
            continue;
        }
        // Handle plain unified diffs without a diff --git line.
        if (line.startsWith('--- ') && i + 1 < lines.length && lines[i + 1].startsWith('+++ ')) {
            const oldPath = cleanPath(line.slice(4).split('\t')[0]);
            const newPath = cleanPath(lines[i + 1].slice(4).split('\t')[0]);
            const isContinuation = current !== undefined && current.hunks.length === 0 && !sawOldHeader;
            if (!isContinuation) {
                startFile(oldPath, newPath);
            }
            else if (current !== undefined) {
                current.oldPath =
                    current.oldPath !== 'unknown' && oldPath === '/dev/null' ? current.oldPath : oldPath;
                current.newPath = newPath;
                current.path =
                    newPath === '/dev/null' ? (current.oldPath !== '/dev/null' ? current.oldPath : oldPath) : newPath;
                current.language = guessLanguage(current.path);
            }
            sawOldHeader = true;
            if (current !== undefined) {
                if (current.newPath === '/dev/null' || current.status === 'removed') {
                    current.status = 'removed';
                    current.path = current.oldPath === '/dev/null' ? current.path : current.oldPath;
                }
                else if (current.oldPath === '/dev/null' || current.status === 'added') {
                    current.status = 'added';
                }
                current.headerLines.push(line);
                current.headerLines.push(lines[i + 1]);
            }
            i += 1;
            continue;
        }
        if (current === undefined) {
            // Standalone hunk lines after a bare @@ header.
            if (/^@@ -\d/.test(line)) {
                startFile('unknown', 'unknown');
            }
            else {
                continue;
            }
        }
        const file = current;
        if (file === undefined)
            continue;
        if (line.startsWith('new file mode')) {
            file.status = 'added';
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('deleted file mode')) {
            file.status = 'removed';
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('rename from ')) {
            file.status = 'renamed';
            file.oldPath = line.slice('rename from '.length).trim();
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('rename to ')) {
            file.status = 'renamed';
            file.newPath = line.slice('rename to '.length).trim();
            file.path = file.newPath;
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('copy from ')) {
            file.status = 'copied';
            file.oldPath = line.slice('copy from '.length).trim();
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('copy to ')) {
            file.status = 'copied';
            file.newPath = line.slice('copy to '.length).trim();
            file.path = file.newPath;
            file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('GIT binary patch') ||
            (line.startsWith('Binary files ') && line.endsWith(' differ'))) {
            file.isBinary = true;
            file.status = 'binary';
            file.headerLines.push(line);
            inBinary = true;
            continue;
        }
        if (inBinary) {
            if (file.headerLines.length < 40)
                file.headerLines.push(line);
            continue;
        }
        if (line.startsWith('index ') ||
            line.startsWith('similarity index ') ||
            line.startsWith('dissimilarity index ') ||
            line.startsWith('old mode ') ||
            line.startsWith('new mode ')) {
            file.headerLines.push(line);
            continue;
        }
        const hunkMatch = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(line);
        if (hunkMatch !== null) {
            currentHunk = {
                oldStart: Number(hunkMatch[1]),
                oldLines: hunkMatch[2] === undefined ? 1 : Number(hunkMatch[2]),
                newStart: Number(hunkMatch[3]),
                newLines: hunkMatch[4] === undefined ? 1 : Number(hunkMatch[4]),
                header: hunkMatch[5].trim(),
                lines: [],
            };
            file.hunks.push(currentHunk);
            oldLine = currentHunk.oldStart;
            newLine = currentHunk.newStart;
            continue;
        }
        if (currentHunk === undefined)
            continue;
        if (oldLine >= currentHunk.oldStart + currentHunk.oldLines &&
            newLine >= currentHunk.newStart + currentHunk.newLines &&
            !line.startsWith('\\')) {
            currentHunk = undefined;
            continue;
        }
        if (line.startsWith('+') && !line.startsWith('+++ ')) {
            const content = line.slice(1);
            currentHunk.lines.push({ type: '+', text: content, newNo: newLine });
            newLine += 1;
            file.additions += 1;
        }
        else if (line.startsWith('-') && !line.startsWith('--- ')) {
            const content = line.slice(1);
            currentHunk.lines.push({ type: '-', text: content, oldNo: oldLine });
            oldLine += 1;
            file.deletions += 1;
        }
        else if (line.startsWith(' ')) {
            const content = line.slice(1);
            currentHunk.lines.push({ type: ' ', text: content, oldNo: oldLine, newNo: newLine });
            oldLine += 1;
            newLine += 1;
        }
        else if (line.startsWith('\\')) {
            currentHunk.lines.push({ type: '\\', text: line.slice(1).trim() });
        }
        else if (line === '') {
            // Empty context line sometimes appears at end of hunk.
            currentHunk.lines.push({ type: ' ', text: '', oldNo: oldLine, newNo: newLine });
            oldLine += 1;
            newLine += 1;
        }
    }
    finishFile();
    // A plain unified diff can contain several sections for the same full path.
    // Keep distinct hunks in order and expose a single file to every reader.
    const byPath = new Map();
    for (const file of files) {
        const first = byPath.get(file.path);
        if (!first) {
            byPath.set(file.path, file);
            continue;
        }
        first.hunks.push(...file.hunks);
        first.headerLines.push(...file.headerLines);
        first.additions += file.additions;
        first.deletions += file.deletions;
        first.isBinary ||= file.isBinary;
    }
    const uniqueFiles = [...byPath.values()];
    let additions = 0;
    let deletions = 0;
    for (const file of uniqueFiles) {
        additions += file.additions;
        deletions += file.deletions;
        // Normalize paths for rename consistency.
        if (file.status === 'added')
            file.oldPath = '/dev/null';
        if (file.status === 'removed')
            file.newPath = '/dev/null';
        if (file.isBinary)
            file.language = 'binary';
    }
    // Pair deleted/created files in the same hunk into renames when git said so via header.
    for (const file of uniqueFiles) {
        if (file.status === 'modified' &&
            file.hunks.length === 0 &&
            file.headerLines.some((line) => line.startsWith('rename from'))) {
            file.status = 'renamed';
        }
    }
    return {
        isPatch: true,
        files: uniqueFiles,
        additions,
        deletions,
        subjectTags: [],
        commitMessage,
        trailers,
        patchIds: [],
        diffText,
        ...(truncated ? { truncated: true } : {}),
    };
}
/** Concatenate changed lines of a file for lightweight matching/export. */
export function fileChangedText(file) {
    const out = [];
    for (const hunk of file.hunks) {
        out.push(`@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@ ${hunk.header}`.trimEnd());
        for (const line of hunk.lines)
            out.push(`${line.type}${line.text}`);
    }
    return out.join('\n');
}
