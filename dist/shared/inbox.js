function previewText(excerpt, title) {
    if (!excerpt)
        return;
    const text = excerpt
        .replace(/^From:\s*[^<\n]*<[^>]+>\s*/i, '')
        .replace(/^On [^\n]{1,200}? wrote:\s*/i, '')
        .replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i, '')
        .trim();
    if (text && !text.startsWith('>') && text.toLowerCase() !== title.toLowerCase())
        return text.length > 240 ? text.slice(0, 239).trimEnd() + '…' : text;
}
export function inboxRow(item) {
    const mail = item.kind === 'topic' ? item : item.summary;
    const title = mail.baseSubject || mail.subject;
    let preview = previewText(mail.excerpt, title);
    let previewSource;
    if (item.kind === 'topic') {
        const latest = item.messages.find((m) => m.id === item.latestId);
        if (preview && latest?.inReplyTo && latest.id !== item.rootId && latest.excerpt === mail.excerpt)
            previewSource = 'reply';
        if (!preview) {
            const part = item.parts?.find((m) => !m.isCover && m.baseSubject && m.baseSubject !== title);
            if (part) {
                preview = part.baseSubject;
                previewSource = 'part';
            }
        }
    }
    return {
        activity: item.activity,
        preview,
        previewSource,
        filePath: mail.files?.[0],
        fileCountLabel: item.kind === 'topic' && !item.fileCount && item.files?.length === 40
            ? '40+' : String((item.kind === 'topic' && item.fileCount) || mail.files?.length || 0),
        additions: mail.additions,
        deletions: mail.deletions,
        authorEmail: mail.fromEmail,
        memberIds: item.kind === 'topic'
            ? (item.memberIds ?? [
                ...new Set([
                    item.rootId,
                    ...item.messages.map((m) => m.id),
                    ...(item.parts ?? []).map((m) => m.id),
                ]),
            ])
            : [item.summary.id],
        matchId: item.kind === 'topic' ? item.latestId : item.summary.id,
        lastAuthor: item.kind === 'topic' && item.latestId !== item.rootId
            ? item.messages.find((m) => m.id === item.latestId)?.fromName
            : undefined,
        favorite: item.favorite,
        key: item.kind === 'topic' ? item.key : item.summary.id,
        id: item.kind === 'topic' ? item.rootId : item.summary.id,
        list: mail.list,
        title,
        author: mail.fromName || mail.fromEmail,
        date: mail.date,
        type: mail.type,
        version: mail.patchVersion,
        parts: mail.patchTotal,
        replies: item.replyCount,
    };
}
export function inboxPage(result) {
    return {
        rows: result.items.map(inboxRow),
        cursor: result.nextCursor,
        hasMore: result.hasMore,
        pending: result.pendingNew,
        olderError: result.olderError,
    };
}
