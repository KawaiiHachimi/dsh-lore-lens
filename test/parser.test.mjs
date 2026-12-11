import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRawMail, splitMbox } from '../dist/host/mail/parser.js';
import { parsePatch } from '../dist/host/mail/patch.js';
import { parseSubject, isBotSender } from '../dist/host/mail/subject.js';
import { buildThreadView } from '../dist/host/mail/thread.js';
import { resolveSeries } from '../dist/host/mail/series.js';
import { parseAddressList, parseSingleAddress, decodeEncodedWords, htmlToText, extractReferencesHeader, parseLoreHref } from '../dist/host/mail/encoding.js';

test('subject classification parses versions, series index and types', () => {
  const s = parseSubject('[RFC PATCH v3 2/6] drm/amd: fix mailbox');
  assert.equal(s.type, 'rfc');
  assert.equal(s.isPatch, true);
  assert.equal(s.patchVersion, 3);
  assert.equal(s.patchIndex, 2);
  assert.equal(s.patchTotal, 6);
  assert.equal(s.isCover, false);
  const cover = parseSubject('[PATCH v2 0/4] block: improvements');
  assert.equal(cover.isCover, true);
  assert.equal(cover.patchTotal, 4);
  const pull = parseSubject('[GIT PULL] scheduler updates');
  assert.equal(pull.type, 'pull');
  const bug = parseSubject('[syzbot] KASAN: use-after-free in foo');
  assert.equal(bug.isBot, true);
  assert.equal(bug.type, 'ci');
  assert.equal(parseSubject('[PATCH] foo').patchVersion, 1);
  assert.equal(parseSubject('Re: [PATCH] foo').isReply, true);
  assert.equal(isBotSender('syzbot+abc@syzkaller.appspotmail.com', '', 'x'), true);
  assert.equal(isBotSender('torvalds@linux-foundation.org', 'Linus', '[GIT PULL] x'), false);
});

test('MIME parser decodes multipart, RFC2047, quoted-printable and addresses', () => {
  const raw = [
    'From mboxrd@z Thu Jan  1 00:00:00 1970',
    'From: =?UTF-8?B?5byg5LiJ?= <zhangsan@example.com>',
    'To: "Li Si" <lisi@example.com>, wang@example.com',
    'Cc: =?utf-8?Q?=E6=9D=8E=E5=9B=9B?= <lisi4@example.com>',
    'Subject: =?UTF-8?B?W1BBVENIIHYyXSDmtYvor5Xpgq7ku7booaXkuIE=?=',
    'Date: Wed, 09 Dec 2026 05:48:18 +0100',
    'Message-ID: <patch-2@example.com>',
    'In-Reply-To: <cover-0@example.com>',
    'References: <cover-0@example.com> <patch-1@example.com>',
    'List-Id: <linux-block.vger.kernel.org>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="BOUND"',
    '',
    'preamble',
    '--BOUND',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: quoted-printable',
    '',
    'Hello =E4=B8=96=E7=95=8C',
    'with patch below',
    '',
    '--BOUND',
    'Content-Type: application/octet-stream; name="demo.bin"',
    'Content-Disposition: attachment; filename="demo.bin"',
    'Content-Transfer-Encoding: base64',
    '',
    'AQIDBA==',
    '--BOUND--',
    '',
  ].join('\r\n');
  const mail = parseRawMail(Buffer.from(raw), { list: 'linux-block', source: 'test' });
  assert.equal(mail.fromName, '张三');
  assert.equal(mail.fromEmail, 'zhangsan@example.com');
  assert.equal(mail.subject, '[PATCH v2] 测试邮件补丁');
  assert.equal(mail.inReplyTo, 'cover-0@example.com');
  assert.equal(mail.references.length, 2);
  assert.equal(mail.id, 'patch-2@example.com');
  assert.equal(mail.list, 'linux-block');
  assert.equal(mail.isPatch, true);
  assert.equal(mail.patchVersion, 2);
  assert.equal(mail.bodyText.trim(), 'Hello 世界\nwith patch below');
  assert.equal(mail.mime.attachments.length, 1);
  assert.equal(mail.mime.attachments[0].name, 'demo.bin');
  assert.equal(mail.mime.attachments[0].bytes, 4);
  assert.equal(mail.mime.to.length, 2);
  assert.equal(mail.mime.cc.length, 1);
});

test('HTML-only mail falls back to text and records HTML', () => {
  const raw = [
    'From: A <a@example.com>',
    'Subject: HTML test',
    'Message-ID: <html@example.com>',
    'Date: Wed, 09 Dec 2026 05:48:18 +0100',
    'Content-Type: text/html; charset=utf-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    '<html><body><p>Hello <b>kernel</b></p><script>alert(1)</script><p>Second &amp; line</p></body></html>',
  ].join('\n');
  const mail = parseRawMail(Buffer.from(raw));
  assert.equal(mail.bodyFormat, 'html');
  assert.ok(mail.bodyHtml?.includes('<b>kernel</b>'));
  assert.ok(mail.bodyText.includes('Hello kernel'));
  assert.ok(!mail.bodyText.includes('alert'));
});

test('patch parser handles add, delete, rename, multiple hunks and binary', () => {
  const body = [
    'drm: improve stuff',
    '',
    'Explain the change.',
    '',
    'Signed-off-by: Dev <dev@example.com>',
    'Reviewed-by: Rev <rev@example.com>',
    '---',
    ' drivers/gpu/a.c | 3 ++-',
    ' old.txt         | 1 -',
    '',
    'diff --git a/drivers/gpu/a.c b/drivers/gpu/a.c',
    'index 111..222 100644',
    '--- a/drivers/gpu/a.c',
    '+++ b/drivers/gpu/a.c',
    '@@ -1,3 +1,3 @@ static int foo(void)',
    ' #include <linux/kernel.h>',
    '-int old = 1;',
    '+int newer = 2;',
    ' return 0;',
    '@@ -10,2 +10,3 @@',
    ' void bar(void)',
    '+  /* added */',
    ' }',
    'diff --git a/old.txt b/old.txt',
    'deleted file mode 100644',
    '--- a/old.txt',
    '+++ /dev/null',
    '@@ -1 +0,0 @@',
    '-bye',
    'diff --git a/oldname.c b/newname.c',
    'similarity index 92%',
    'rename from oldname.c',
    'rename to newname.c',
    '--- a/oldname.c',
    '+++ b/newname.c',
    '@@ -1 +1 @@',
    '-a',
    '+b',
    'diff --git a/blob.bin b/blob.bin',
    'new file mode 100644',
    'index 000..abc',
    'Binary files /dev/null and b/blob.bin differ',
  ].join('\n');
  const info = parsePatch(body);
  assert.equal(info.isPatch, true);
  assert.equal(info.files.length, 4);
  const a = info.files.find(f => f.path === 'drivers/gpu/a.c');
  assert.ok(a);
  assert.equal(a.status, 'modified');
  assert.equal(a.additions, 2);
  assert.equal(a.deletions, 1);
  assert.equal(a.hunks.length, 2);
  assert.equal(a.hunks[0].lines[1].oldNo, 2);
  assert.equal(a.hunks[0].lines[2].newNo, 2);
  const removed = info.files.find(f => f.path === 'old.txt');
  assert.equal(removed.status, 'removed');
  const renamed = info.files.find(f => f.path === 'newname.c');
  assert.equal(renamed.status, 'renamed');
  assert.equal(renamed.oldPath, 'oldname.c');
  const binary = info.files.find(f => f.path === 'blob.bin');
  assert.equal(binary.status, 'binary');
  assert.equal(binary.isBinary, true);
  assert.equal(info.commitMessage, 'drm: improve stuff\n\nExplain the change.\n\nSigned-off-by: Dev <dev@example.com>\nReviewed-by: Rev <rev@example.com>');
  assert.deepEqual(info.trailers['Signed-off-by'], ['Dev <dev@example.com>']);
  assert.deepEqual(info.trailers['Reviewed-by'], ['Rev <rev@example.com>']);
  const withBase = parsePatch(
    'Subject: [PATCH] demo\n\nBody text\n\nSigned-off-by: Dev <dev@example.com>\n---\n base.c | 1 +\n\nbase-commit: 0123456789abcdef0123456789abcdef01234567\nprerequisite-patch-id: fedcba9876543210fedcba9876543210fedcba98\nchange-id: 20261209-demo-abc123\n\ndiff --git a/base.c b/base.c\n--- a/base.c\n+++ b/base.c\n@@ -1 +1 @@\n-a\n+b\n',
  );
  assert.deepEqual(withBase.trailers['Base-commit'], ['0123456789abcdef0123456789abcdef01234567']);
  assert.deepEqual(withBase.trailers['Prerequisite-patch-id'], ['fedcba9876543210fedcba9876543210fedcba98']);
  assert.deepEqual(withBase.trailers['Change-Id'], ['20261209-demo-abc123']);
  assert.ok(info.patchIds.length >= 4);
});

test('encoding and address helpers', () => {
  assert.equal(decodeEncodedWords('=?UTF-8?B?5byg?= =?UTF-8?B?5LiJ?='), '张三');
  assert.equal(parseSingleAddress('"Zhang San" <z@example.com>').name, 'Zhang San');
  assert.equal(parseAddressList('a@x.com, B <b@y.com>').length, 2);
  assert.ok(htmlToText('<p>One</p><p>Two &amp; three</p>').includes('Two & three'));
  assert.deepEqual(extractReferencesHeader('<a@x> <b@y>'), ['a@x', 'b@y']);
  assert.deepEqual(parseLoreHref('https://lore.kernel.org/linux-block/2026.abc@example.com/'), { list: 'linux-block', id: '2026.abc@example.com' });
});

test('thread builder and series resolver', () => {
  const rawCover = Buffer.from('From: Dev <d@example.com>\nSubject: [PATCH v2 0/2] foo: cover\nMessage-ID: <cover@example.com>\nDate: Wed, 09 Dec 2026 01:00:00 +0000\n\nCover body\n');
  const rawP1 = Buffer.from('From: Dev <d@example.com>\nSubject: [PATCH v2 1/2] foo: part one\nMessage-ID: <p1@example.com>\nIn-Reply-To: <cover@example.com>\nReferences: <cover@example.com>\nDate: Wed, 09 Dec 2026 01:01:00 +0000\n\nPart one\n');
  const rawP2 = Buffer.from('From: Dev <d@example.com>\nSubject: [PATCH v2 2/2] foo: part two\nMessage-ID: <p2@example.com>\nIn-Reply-To: <cover@example.com>\nReferences: <cover@example.com>\nDate: Wed, 09 Dec 2026 01:02:00 +0000\n\nPart two\n');
  const rawReply = Buffer.from('From: Rev <r@example.com>\nSubject: Re: [PATCH v2 1/2] foo: part one\nMessage-ID: <reply@example.com>\nIn-Reply-To: <p1@example.com>\nReferences: <cover@example.com> <p1@example.com>\nDate: Wed, 09 Dec 2026 02:00:00 +0000\n\nLooks good, with comments on foo.c\n');
  const mails = [rawCover, rawP1, rawP2, rawReply].map(raw => parseRawMail(raw, { list: 'linux-block', source: 'test' }));
  const thread = buildThreadView(mails, 'p1@example.com');
  assert.equal(thread.count, 4);
  assert.equal(thread.rootId, 'cover@example.com');
  const resolved = resolveSeries(mails);
  const key = resolved.seriesKeyById.get('p1@example.com');
  assert.ok(key?.startsWith('series:'));
  assert.equal(resolved.groups.get(key).parts.length, 3);
  // Non-patch reply attaches to the thread but not to the series key.
  assert.ok(!resolved.seriesKeyById.get('reply@example.com'));
});

test('cover letters parse net diffstat totals and revisions link across lists', () => {
  const make = (id, version, list) =>
    parseRawMail(
      Buffer.from(
        `From: Dev <d@example.com>\nSubject: [PATCH v${version} 0/2] foo: improve driver\nMessage-ID: <${id}>\nDate: Wed, 09 Dec 202${version} 01:00:00 +0000\n\nImproves the driver.\n\nDev (2):\n      foo: part one\n      foo: part two\n\n foo.c | 10 +++++-----\n 1 file changed, 6 insertions(+), 4 deletions(-)\n`,
      ),
      { list, source: 'test' },
    );
  const v1 = make('cover-v1@example.com', 1, 'linux-usb');
  const v2 = make('cover-v2@example.com', 2, 'linux-arm-msm');
  assert.equal(v1.isCover, true);
  assert.equal(v1.additions, 6);
  assert.equal(v1.deletions, 4);
  const resolved = resolveSeries([v1, v2]);
  const seriesKey = resolved.seriesKeyById.get('cover-v1@example.com');
  const revisions = seriesKey === undefined ? undefined : resolved.revisionsByKey.get(seriesKey);
  assert.ok(revisions);
  assert.deepEqual(revisions.items.map(item => item.version).sort(), [1, 2]);
});

test('splitMbox splits mboxrd messages and unstuffs headers', () => {
  const mbox = Buffer.from('From mboxrd@z Thu Jan  1 00:00:00 1970\nFrom: a@x.com\nSubject: one\nMessage-ID: <1@x>\n\n>From quoted line\nFrom mboxrd@z Thu Jan  1 00:00:00 1970\nFrom: b@x.com\nSubject: two\nMessage-ID: <2@x>\n\nbody\n');
  const parts = splitMbox(mbox);
  assert.equal(parts.length, 2);
  const first = parseRawMail(parts[0], { format: 'raw' });
  assert.equal(first.subject, 'one');
  assert.ok(first.bodyText.includes('From quoted line'));
  const second = parseRawMail(parts[1], { format: 'raw' });
  assert.equal(second.subject, 'two');
});

test('cross-posted lore raw mbox counts a patch once and excludes the git signature', () => {
  const message = 'From mboxrd@z Thu Jan  1 00:00:00 1970\nFrom: Dev <d@example.org>\nSubject: [PATCH] adjust power state\nMessage-ID: <power@example.org>\n\nKeep power state.\n\ndiff --git a/a.c b/a.c\n--- a/a.c\n+++ b/a.c\n@@ -1 +1 @@\n-before\n+after\n-- \n2.48\n';
  const mail = parseRawMail(message + '\n' + message, {idFallback:'power@example.org'});
  assert.deepEqual(mail.files, ['a.c']);
  assert.equal(mail.patch.additions, 1);
  assert.equal(mail.patch.deletions, 1);
  assert.equal(mail.bodyText.match(/Keep power state\./g).length, 1);
});

test('separate sections for the same full path retain all hunks in a single file', () => {
  const section=(path,line)=>'diff --git a/'+path+' b/'+path+'\n--- a/'+path+'\n+++ b/'+path+'\n@@ -'+line+' +'+line+' @@\n-old\n+new\n';
  const diff=parsePatch(section('a/Makefile',1)+section('b/Makefile',1)+section('a/Makefile',10));
  assert.deepEqual(diff.files.map(f=>f.path),['a/Makefile','b/Makefile']);
  assert.deepEqual(diff.files[0].hunks.map(h=>h.newStart),[1,10]);
  assert.equal(diff.additions,3);
  assert.equal(diff.deletions,3);
});

test('legacy mail.get responses separate duplicate deliveries before computing diffstat or exporting', async () => {
  const {normalizeMailResult}=await import('../dist/shared/normalize-mail.js');
  const raw='From mboxrd@z Thu Jan  1 00:00:00 1970\nFrom: Dev <d@example.org>\nSubject: [PATCH] Example\nMessage-ID: <test@example.org>\n\nExample.\n\ndiff --git a/file.c b/file.c\n--- a/file.c\n+++ b/file.c\n@@ -1 +1 @@\n-old\n+new\n-- \n2.48\n';
  const clean=parseRawMail(raw);
  const legacy={...clean,parserVersion:undefined,bodyText:clean.bodyText+'\n'+raw,patch:{...clean.patch,files:[...clean.patch.files,...clean.patch.files]}};
  const result=normalizeMailResult({summary:clean,mail:legacy,cached:true});
  assert.equal(result.mail.patch.files.length,1);
  assert.equal(result.mail.patch.diffText.match(/diff --git/g).length,1);
  assert.equal(result.summary.additions,1);
  assert.equal(result.summary.deletions,1);
  assert.equal(legacy.patch.files.length,2);
});

test('patches posted by a co-developer in the cover thread join the series', () => {
  const cover = parseRawMail(Buffer.from('From: A <a@example.com>\nSubject: [PATCH v2 0/2] foo: cover\nMessage-ID: <cover2@example.com>\n\nCover\n'), { list: 'linux-block', source: 'test' });
  const p1 = parseRawMail(Buffer.from('From: A <a@example.com>\nSubject: [PATCH v2 1/2] foo: one\nMessage-ID: <c1@example.com>\nIn-Reply-To: <cover2@example.com>\nReferences: <cover2@example.com>\n\nOne\n'), { list: 'linux-block', source: 'test' });
  const p2 = parseRawMail(Buffer.from('From: B <b@example.com>\nSubject: [PATCH v2 2/2] foo: two\nMessage-ID: <c2@example.com>\nIn-Reply-To: <cover2@example.com>\nReferences: <cover2@example.com>\n\nTwo\n'), { list: 'linux-block', source: 'test' });
  const resolved = resolveSeries([cover, p1, p2]);
  assert.equal(resolved.seriesKeyById.get('cover2@example.com'), resolved.seriesKeyById.get('c2@example.com'));
  const group = resolved.groups.get(resolved.seriesKeyById.get('c1@example.com'));
  assert.equal(group.parts.length, 3);
});
