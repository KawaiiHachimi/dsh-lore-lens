export function hasQuotedCode(text) {
    return text.split('\n').some((line) => /^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(line));
}
/** Match contiguous, singly quoted lines within exactly one hunk of the referenced mail. */
export function matchReviewQuote(text, files) {
    const hits = [];
    let path;
    let hunkStart;
    let run = [];
    function matchRun() {
        const excerpt = run;
        run = [];
        if (!excerpt.length || !excerpt.some((s) => /[\w]{3}/.test(s) && (/^[+-]/.test(s) || /[();{}]|->/.test(s))))
            return;
        let match;
        for (const f of files) {
            if (path && path !== f.path && path !== f.oldPath && path !== f.newPath)
                continue;
            for (const h of f.hunks) {
                if (hunkStart !== undefined && h.newStart !== hunkStart)
                    continue;
                for (let i = 0; i + excerpt.length <= h.lines.length; i++) {
                    if (!excerpt.every((s, j) => {
                        const l = h.lines[i + j];
                        return s === l.type + l.text || (!/^[+-]/.test(s) && s === l.text);
                    }))
                        continue;
                    if (match)
                        return;
                    const at = h.lines[i + Math.max(0, excerpt.findIndex((s) => /^[+-]/.test(s)))];
                    const number = at.type === '-' ? at.oldNo : at.newNo;
                    if (number !== undefined)
                        match = { path: f.path, line: number, side: at.type === '-' ? 'old' : 'new' };
                }
            }
        }
        if (match)
            hits.push(match);
    }
    for (const line of text.split('\n')) {
        const quoted = /^> ?(.*)$/.exec(line)?.[1];
        if (quoted === undefined || quoted.startsWith('>') || !quoted.trim()) {
            matchRun();
            continue;
        }
        const file = /^diff --git a\/.+ b\/(.+)$/.exec(quoted);
        const header = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(quoted);
        if (file || header || /^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(quoted)) {
            matchRun();
            if (file) {
                path = file[1];
                hunkStart = undefined;
            }
            if (header)
                hunkStart = Number(header[1]);
            if (quoted.startsWith('+++ b/'))
                path = quoted.slice(6);
        }
        else if (/^[ +\-\t]|[();{}]|->/.test(quoted))
            run.push(quoted);
        else
            matchRun();
    }
    matchRun();
    return hits;
}
