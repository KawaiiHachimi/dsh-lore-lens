import { useEffect, useMemo, useRef, useState } from 'react';
import { diffLines, type Change } from 'diff';
import type { MailSummary, ParsedMail, RevisionsView } from '../../shared/types.js';
import { getMail, rpc } from '../api.js';
import type { Translate } from '../i18n.js';
import { Icon, message } from './ui.js';
import { letterBlocks } from './letter-blocks.js';

async function loadRevision(id: string, signal: AbortSignal, t: Translate) {
  let root = await getMail({ id, fetch: true }, signal);
  if (!root.mail) throw Error(root.error || t('缺少版本原信', 'Missing revision message'));
  const total = root.summary.patchTotal || 1;
  const indexParts = (parts: MailSummary[]) =>
    new Map(parts.filter((p) => p.patchIndex && !p.isCover).map((p) => [p.patchIndex!, p]));
  let parts = indexParts(root.seriesParts || []);
  if ((total > 1 || root.summary.isCover) && parts.size < total) {
    await rpc('thread.load', { id, fetchRemote: true }, signal);
    root = await getMail({ id, fetch: false }, signal);
    parts = indexParts(root.seriesParts || []);
  }
  const ids =
    total === 1 && !root.summary.isCover
      ? [id]
      : Array.from({ length: total }, (_, i) => parts.get(i + 1)?.id);
  const missing = ids.flatMap((v, i) => (v ? [] : [i + 1]));
  if (missing.length)
    throw Error(t('此版本缺少子补丁 ', 'Missing patches in this revision: ') + missing.join(', '));
  const files = new Map<string, string>();
  for (const patchId of ids) {
    const mail = patchId === id ? root.mail : (await getMail({ id: patchId!, fetch: true }, signal)).mail;
    if (!mail?.patch.files.length || mail.patch.truncated)
      throw Error(t('缺少完整差异：', 'Missing complete diff: ') + patchId);
    for (const f of mail.patch.files) {
      if (f.isBinary)
        throw Error(
          t('此版本含二进制变更，需查看原始补丁：', 'Binary changes require the original patch: ') + f.path,
        );
      const lines = [
        ...f.headerLines,
        ...f.hunks.flatMap((h) => [
          '@@ -' + h.oldStart + ',' + h.oldLines + ' +' + h.newStart + ',' + h.newLines + ' @@ ' + h.header,
          ...h.lines.map((l) => l.type + l.text),
        ]),
      ];
      files.set(f.path, (files.get(f.path) || '') + lines.join('\n') + '\n');
    }
  }
  return files;
}

function adjacentDiffChunks(chunks: Change[]): Change[] {
  const merged: Change[] = [];
  for (const chunk of chunks) {
    const prev = merged[merged.length - 1];
    if (prev && (prev.added || prev.removed) && (chunk.added || chunk.removed)) {
      if (prev.added && chunk.added) {
        prev.value += chunk.value;
        continue;
      }
      if (prev.removed && chunk.removed) {
        prev.value += chunk.value;
        continue;
      }
    }
    merged.push({ ...chunk });
  }
  return merged;
}

export function Versions({
  compareFrom,
  mail,
  items,
  t,
  select,
  original,
}: {
  mail: ParsedMail;
  items: RevisionsView['items'];
  compareFrom?: string;
  t: Translate;
  select: (id: string, title?: string) => void;
  original: () => void;
}) {
  const others = items
    .filter((r) => r.id !== mail.id && r.version !== mail.patchVersion)
    .sort((a, b) => (b.version ?? 0) - (a.version ?? 0));
  const [other, setOther] = useState(compareFrom || others[0]?.id || '');
  const [pair, setPair] = useState<[Map<string, string>, Map<string, string>]>();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [file, setFile] = useState('');
  const [view, setView] = useState<'changes' | 'full'>('changes');
  const active = useRef<AbortController>();
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (compareFrom && others.some((r) => r.id === compareFrom)) void compare();
  }, [compareFrom]);
  async function compare() {
    const c = new AbortController();
    active.current = c;
    setBusy(true);
    setPair(undefined);
    setError('');
    try {
      const old = await loadRevision(other, c.signal, t);
      const current = await loadRevision(mail.id, c.signal, t);
      if (!c.signal.aborted) {
        setPair([old, current]);
        setFile(
          [...new Set([...old.keys(), ...current.keys()])].find((f) => old.get(f) !== current.get(f)) || '',
        );
      }
    } catch (e) {
      if (!c.signal.aborted) setError(message(e, t));
    } finally {
      if (!c.signal.aborted) setBusy(false);
    }
  }
  const chunks = useMemo(
    () =>
      pair && file
        ? diffLines(pair[0].get(file) || '', pair[1].get(file) || '', { timeout: 350 })
        : undefined,
    [pair, file],
  );
  const displayedChunks = useMemo(
    () => (chunks ? (view === 'changes' ? adjacentDiffChunks(chunks) : chunks) : undefined),
    [chunks, view],
  );
  const changedFiles = useMemo(
    () => pair
      ? [...new Set([...pair[0].keys(), ...pair[1].keys()])].filter((name) => pair[0].get(name) !== pair[1].get(name))
      : [],
    [pair],
  );
  const added = displayedChunks?.reduce((sum, chunk) => sum + (chunk.added ? chunk.value.split('\n').filter(Boolean).length : 0), 0) ?? 0;
  const removed = displayedChunks?.reduce((sum, chunk) => sum + (chunk.removed ? chunk.value.split('\n').filter(Boolean).length : 0), 0) ?? 0;
  const notes = letterBlocks(mail).filter((b) => b.kind === 'changelog');
  const fileNote = (name: string) => {
    if (!pair) return '';
    if (!pair[0].has(name)) return t('对比版本中新增', 'Only in current');
    if (!pair[1].has(name)) return t('当前版本中移除', 'Removed in current');
    return '';
  };
  return (
    <section className="kp-document">
      <div className="kp-section-head">
        <h3>{t('版本记录', 'Revision history')}</h3>
      </div>
      {notes.length > 0 ? (
        <div className="kp-rev-note">
          <strong>{t('作者的修订说明', "Author's change notes")}</strong>
          {notes.map((n, i) => (
            <pre key={i}>{n.text}</pre>
          ))}
          <button onClick={original}>{t('定位原段', 'Show in letter')}</button>
        </div>
      ) : (
        <p className="kp-muted">
          {t('当前邮件未识别到作者的修订说明。', 'No explicit changelog found in this message.')}
        </p>
      )}
      <div className="kp-related">
        {items.map((r) => (
          <button
            key={r.id}
            disabled={r.id === mail.id}
            aria-current={r.id === mail.id}
            onClick={() => select(r.id, r.subject)}
          >
            <code>v{r.version ?? '?'}</code>
            <span>{r.subject}</span>
            {r.id === mail.id && <small>{t('当前', 'Current')}</small>}
          </button>
        ))}
      </div>
      {others.length ? (
        <div className="kp-rev-compare">
          <div className="kp-tools">
            <select
              aria-label={t('对比基准版本', 'Base revision')}
              disabled={busy}
              value={other}
              onChange={(e) => {
                setPair(undefined);
                setError('');
                setOther(e.target.value);
              }}
            >
              {others.map((r) => (
                <option key={r.id} value={r.id}>
                  v{r.version} → v{mail.patchVersion ?? '?'}
                </option>
              ))}
            </select>
            <button className="kp-primary" disabled={busy} onClick={compare}>
              {busy
                ? t('读取两版补丁…', 'Loading both revisions…')
                : t('比较补丁文本', 'Compare patch text')}
            </button>
          </div>
          {pair && file && (
            <div className="kp-rev-summary">
              <span>
                <b>{changedFiles.length}</b> {t('个文件有变化', 'changed files')}
              </span>
              <span className="kp-plus">+{added}</span>
              <span className="kp-minus">-{removed}</span>
              <span className="kp-flex" />
              <span className="kp-rev-segmented" role="group" aria-label={t('差异视图', 'Diff view')}>
                <button
                  type="button"
                  aria-pressed={view === 'changes'}
                  onClick={() => setView('changes')}
                >
                  {t('仅变化', 'Changes')}
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'full'}
                  onClick={() => setView('full')}
                >
                  {t('完整文件', 'Full file')}
                </button>
              </span>
            </div>
          )}
        </div>
      ) : (
        <p>{t('尚未收录可关联的其他版本。', 'No other linked revision is cached.')}</p>
      )}
      {error && (
        <p role="alert" className="kp-notice">
          {error}
        </p>
      )}
      {pair &&
        (file ? (
          <>
            <div className="kp-rev-files">
              <span>{t('变更文件', 'Changed files')} · {changedFiles.length}</span>
              {changedFiles.map((name) => {
                const note = fileNote(name);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={file === name}
                    title={note ? name + ' · ' + note : name}
                    onClick={() => setFile(name)}
                  >
                    {name}
                    {note && <small>{note}</small>}
                  </button>
                );
              })}
            </div>
            {displayedChunks ? (
              <pre className="kp-rev-code" data-view={view}>
                {displayedChunks.map((chunk, index) => {
                  if (view === 'full') {
                    return (
                      <span key={index} data-side={chunk.added ? 'new' : chunk.removed ? 'old' : 'both'}>
                        {chunk.value}
                      </span>
                    );
                  }
                  if (!chunk.added && !chunk.removed) {
                    const lines = chunk.value.split('\n');
                    return (
                      <span key={index} className="kp-rev-unchanged" data-side="both">
                        {lines.length <= 5 ? (
                          chunk.value
                        ) : (
                          <details>
                            <summary>{t(`展开 ${lines.length - 1} 行未变化内容`, `Show ${lines.length - 1} unchanged lines`)}</summary>
                            {chunk.value}
                          </details>
                        )}
                      </span>
                    );
                  }
                  return (
                    <span key={index} data-side={chunk.added ? 'new' : 'old'}>
                      {chunk.value}
                    </span>
                  );
                })}
              </pre>
            ) : (
              <p>
                {t('文件差异太大，可分别导出两版补丁比较。', 'Large diff. Export each patch to compare.')}
              </p>
            )}
          </>
        ) : (
          <p>{t('已比对完整补丁，文件差异文本一致。', 'Complete patch texts match.')}</p>
        ))}
    </section>
  );
}
