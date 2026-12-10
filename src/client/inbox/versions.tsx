import { useEffect, useMemo, useRef, useState } from 'react';
import { diffLines } from 'diff';
import type { MailSummary, ParsedMail, RevisionsView } from '../../shared/types.js';
import {
  buildVersionRows,
  countVersionChanges,
  isUnchangedRow,
  type VersionLine,
  type VersionRow,
} from '../../shared/version-diff.js';
import { getMail, rpc } from '../api.js';
import type { Translate } from '../i18n.js';
import { Icon, message } from './ui.js';
import { letterBlocks } from './letter-blocks.js';
import { readLocal, writeLocal } from './reading-state.js';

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

type DiffLayout = 'unified' | 'split';

function RevisionLine({
  line,
  sign,
  side,
}: {
  line?: VersionLine;
  sign: string;
  side: 'new' | 'old' | 'both';
}) {
  return (
    <div className="kp-rev-line" data-side={line ? side : 'empty'}>
      <span className="kp-rev-no">{line?.no ?? ''}</span>
      <span className="kp-rev-sign" aria-hidden="true">{line ? sign : ''}</span>
      <code>{line?.text ?? ''}</code>
    </div>
  );
}

function SplitRevisionRow({ row }: { row: VersionRow }) {
  const same = isUnchangedRow(row);
  const leftSide: 'old' | 'both' = row.left && row.right && !same ? 'old' : 'both';
  const rightSide: 'new' | 'both' = row.left && row.right && !same ? 'new' : 'both';
  return (
    <div className="kp-rev-row">
      <div className="kp-rev-cell" data-side={row.left ? leftSide : 'empty'}>
        {row.left && <span className="kp-rev-no">{row.left.no}</span>}
        <code>{row.left?.text ?? ''}</code>
      </div>
      <div className="kp-rev-cell" data-side={row.right ? rightSide : 'empty'}>
        {row.right && <span className="kp-rev-no">{row.right.no}</span>}
        <code>{row.right?.text ?? ''}</code>
      </div>
    </div>
  );
}

function UnifiedRevisionRows({ row }: { row: VersionRow }) {
  const same = isUnchangedRow(row);
  if (same) return <RevisionLine line={row.left} sign=" " side="both" />;
  const lines = [];
  if (row.left) lines.push(<RevisionLine key="old" line={row.left} sign="-" side="old" />);
  if (row.right) lines.push(<RevisionLine key="new" line={row.right} sign="+" side="new" />);
  return <>{lines}</>;
}

export function Versions({
  compareFrom,
  mail,
  items,
  t,
  select,
  original,
  onSearchVersions,
}: {
  mail: ParsedMail;
  items: RevisionsView['items'];
  compareFrom?: string;
  t: Translate;
    select: (id: string, title?: string, revision?: RevisionsView['items'][number]) => void;
  original: () => void;
  onSearchVersions?: () => Promise<{
    hits: number;
    lists: string[];
    errors: string[];
  }>;
}) {
  const others = items
    .filter((r) => r.id !== mail.id && r.version !== mail.patchVersion)
    .sort((a, b) => (b.version ?? 0) - (a.version ?? 0));
  const [other, setOther] = useState(compareFrom || others[0]?.id || '');
  const [pair, setPair] = useState<[Map<string, string>, Map<string, string>]>();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [file, setFile] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchStatus, setSearchStatus] = useState('');
  const [searchError, setSearchError] = useState('');
  const [view, setView] = useState<'changes' | 'full'>('changes');
  const [layout, setLayout] = useState<DiffLayout>(() =>
    readLocal<DiffLayout>('rev-layout', 'unified') === 'split' ? 'split' : 'unified',
  );
  const active = useRef<AbortController>();
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (others.length > 0 && !others.some((r) => r.id === other)) setOther(others[0].id);
    else if (others.length === 0 && other !== '') setOther('');
  }, [others.map((r) => r.id).join(','), other]);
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
  const rows = useMemo(() => (chunks ? buildVersionRows(chunks) : undefined), [chunks]);
  const stats = useMemo(() => countVersionChanges(rows ?? []), [rows]);
  const groups = useMemo(() => {
    if (!rows) return [];
    const grouped: { same: boolean; rows: VersionRow[] }[] = [];
    for (const row of rows) {
      const same = isUnchangedRow(row);
      const last = grouped.at(-1);
      if (last && last.same === same) last.rows.push(row);
      else grouped.push({ same, rows: [row] });
    }
    return grouped;
  }, [rows]);
  const changedFiles = useMemo(
    () => pair
      ? [...new Set([...pair[0].keys(), ...pair[1].keys()])].filter((name) => pair[0].get(name) !== pair[1].get(name))
      : [],
    [pair],
  );
  const notes = letterBlocks(mail).filter((b) => b.kind === 'changelog');
  const fileNote = (name: string) => {
    if (!pair) return '';
    if (!pair[0].has(name)) return t('对比版本中新增', 'Only in current');
    if (!pair[1].has(name)) return t('当前版本中移除', 'Removed in current');
    return '';
  };
  async function searchVersions() {
    if (!onSearchVersions) return;
    setSearching(true);
    setSearchError('');
    setSearchStatus('');
    try {
      const result = await onSearchVersions();
      setSearchStatus(
        result.errors.length > 0
          ? t(
              `检索完成：命中 ${result.hits} 封，部分归档失败（${result.errors.join('; ')}）`,
              `Search finished: ${result.hits} hits, some archives failed (${result.errors.join('; ')})`,
            )
          : t(
              `已在 ${result.lists.length} 个归档中检索，命中 ${result.hits} 封。`,
              `Searched ${result.lists.length} archive(s), ${result.hits} hit(s).`,
            ),
      );
    } catch (e) {
      setSearchError(message(e, t));
    } finally {
      setSearching(false);
    }
  }
  return (
    <section className="kp-document">
      <div className="kp-section-head">
        <h3>{t('版本记录', 'Revision history')}</h3>
        <span className="kp-flex" />
        {onSearchVersions && (
          <button
            type="button"
            className="kp-btn"
            disabled={searching}
            onClick={() => void searchVersions()}
          >
            {searching ? t('正在检索…', 'Searching…') : t('检索其他版本', 'Find other revisions')}
          </button>
        )}
      </div>
      {(searchStatus || searchError) && (
        <p className={searchError ? 'kp-notice' : 'kp-muted'} role={searchError ? 'alert' : 'status'}>
          {searchError || searchStatus}
        </p>
      )}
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
            onClick={() => select(r.id, r.subject, r)}
          >
            <code>v{r.version ?? '?'}</code>
            <span>{r.subject}</span>
            {r.id === mail.id && <small>{t('当前', 'Current')}</small>}
          </button>
        ))}
      </div>
      {others.length === 0 && (
        <p className="kp-muted">
          {t(
            '本地尚未关联到其他版本，可点击“检索其他版本”按作者与标题从归档补充查找。',
            'No other revisions are linked locally yet. Use “Find other revisions” to search archives by author and title.',
          )}
        </p>
      )}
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
              <span className="kp-plus">+{stats.added}</span>
              <span className="kp-minus">-{stats.removed}</span>
              <span className="kp-flex" />
              <span className="kp-rev-segmented" role="group" aria-label={t('差异布局', 'Diff layout')}>
                <button
                  type="button"
                  aria-pressed={layout === 'unified'}
                  data-tooltip={t('单列差异', 'Unified diff')}
                  aria-label={t('单列差异', 'Unified diff')}
                  onClick={() => {
                    setLayout('unified');
                    writeLocal('rev-layout', 'unified');
                  }}
                >
                  <Icon name="unified" size={14} />
                </button>
                <button
                  type="button"
                  aria-pressed={layout === 'split'}
                  data-tooltip={t('双列差异', 'Side-by-side diff')}
                  aria-label={t('双列差异', 'Side-by-side diff')}
                  onClick={() => {
                    setLayout('split');
                    writeLocal('rev-layout', 'split');
                  }}
                >
                  <Icon name="split" size={14} />
                </button>
              </span>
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
                    onClick={() => setFile(name)}
                  >
                    {name}
                    {note && <small>{note}</small>}
                  </button>
                );
              })}
            </div>
            {rows ? (
              <div className="kp-rev-table-scroll">
                <div className="kp-rev-table" data-layout={layout}>
                  {layout === 'split' && (
                    <div className="kp-rev-head">
                      <span>{t('修改前', 'Before')}</span>
                      <span>{t('修改后', 'After')}</span>
                    </div>
                  )}
                  {groups.map((group, groupIndex) => {
                    const collapse = view === 'changes' && group.same && group.rows.length > 5;
                    if (collapse) {
                      return (
                        <details className="kp-rev-skip" key={groupIndex}>
                          <summary>
                            {t(
                              `展开 ${group.rows.length} 行未变化内容`,
                              `Show ${group.rows.length} unchanged lines`,
                            )}
                          </summary>
                          {group.rows.map((row, rowIndex) => (
                            <div key={rowIndex}>
                              {layout === 'split' ? <SplitRevisionRow row={row} /> : <UnifiedRevisionRows row={row} />}
                            </div>
                          ))}
                        </details>
                      );
                    }
                    return (
                      <div key={groupIndex}>
                        {group.rows.map((row, rowIndex) => (
                          <div key={rowIndex}>
                            {layout === 'split' ? <SplitRevisionRow row={row} /> : <UnifiedRevisionRows row={row} />}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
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
