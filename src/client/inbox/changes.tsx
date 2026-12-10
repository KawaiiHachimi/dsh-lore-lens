import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { DiffLine, DiffMode, ParsedMail } from '../../shared/types.js';
import type { Translate } from '../i18n.js';
import { copyText, downloadText } from '../api.js';
import { DisclosureTitle, Icon } from './ui.js';
import { exportName, readLocal, writeLocal } from './reading-state.js';

function pairChanges(lines: DiffLine[]) {
  const rows: { left?: DiffLine; right?: DiffLine }[] = [];
  let removed: DiffLine[] = [],
    added: DiffLine[] = [];
  function flush() {
    for (let i = 0; i < Math.max(removed.length, added.length); i++)
      rows.push({ left: removed[i], right: added[i] });
    removed = [];
    added = [];
  }
  for (const line of lines) {
    if (line.type === '-') {
      if (added.length) flush();
      removed.push(line);
    } else if (line.type === '+') added.push(line);
    else {
      flush();
      rows.push({ left: line, right: line });
    }
  }
  flush();
  return rows;
}
function SplitHunk({
  lines,
  wrap,
  t,
  onCopyLine,
}: {
  lines: DiffLine[];
  wrap: boolean;
  t: Translate;
  onCopyLine: (line?: DiffLine) => void;
}) {
  const pairs = useMemo(() => pairChanges(lines), [lines]);
  return (
    <table className="kp-paired-table" data-wrap={wrap}>
      <colgroup>
        <col />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">{t('修改前', 'Before')}</th>
          <th scope="col">{t('修改后', 'After')}</th>
        </tr>
      </thead>
      <tbody>
        {pairs.map(({ left, right }, i) => (
          <tr key={i} data-old-line={left?.oldNo} data-new-line={right?.newNo}>
            {[left, right].map((line, side) => (
              <td key={side} data-change={line?.type}>
                <div className="kp-paired-line">
                  {line ? (
                    <button
                      type="button"
                      className="kp-line-number"
                      title={t('复制行引用', 'Copy line reference')}
                      onClick={() => onCopyLine(line)}
                    >
                      {side === 0 ? line.oldNo : line.newNo}
                    </button>
                  ) : (
                    <span />
                  )}
                  <code>
                    {line?.type === '-' ? '− ' : line?.type === '+' ? '+ ' : ''}
                    {line?.text}
                  </code>
                </div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Changes({
  mail,
  path,
  selectPath,
  lineJump,
  mode,
  setMode,
  notify,
  t,
}: {
  mail: ParsedMail;
  path?: string;
  lineJump?: { path: string; line: number; side?: 'old' | 'new'; sequence?: number };
  selectPath: (path: string) => void;
  mode: DiffMode;
  setMode: (value: DiffMode) => void;
  notify: (text: string) => void;
  t: Translate;
}) {
  const files = mail.patch.files;
  const layoutAction = mode === 'split' ? t('切换为单列差异', 'Switch to unified diff') : t('切换为双列对照', 'Switch to side-by-side diff');
  const [nav, setNav] = useState(files.length > 1 && !lineJump);
  const [wrap, setWrap] = useState(() => readLocal('diff-wrap', false));
  const positions = useRef(readLocal<Record<string, number>>('diff-scroll/' + mail.id, {}));
  const workspace = useRef<HTMLDivElement>(null);
  const navToggle = useRef<HTMLButtonElement>(null);
  const directories = useMemo(() => {
    const groups = new Map<string, typeof files>();
    for (const f of files) {
      const slash = f.path.lastIndexOf('/');
      const directory = slash < 0 ? './' : f.path.slice(0, slash + 1);
      const group = groups.get(directory);
      if (group) group.push(f);
      else groups.set(directory, [f]);
    }
    return [...groups];
  }, [files]);
  const file = files.find((f) => f.path === path) || files[0];
  const [budget, setBudget] = useState(700);
  const [hunk, setHunk] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);
  const pendingJump = useRef(false);
  useLayoutEffect(() => {
    if (sheet.current && file) {
      sheet.current.scrollLeft = 0;
      sheet.current.scrollTop = positions.current[file.path] || 0;
    }
  }, [file?.path]);
  function jump(index: number) {
    if (!file || index < 0 || index >= file.hunks.length) return;
    const required = file.hunks.slice(0, index + 1).reduce((n, h) => n + h.lines.length, 0);
    setBudget((b) => Math.max(b, required));
    pendingJump.current = true;
    setHunk(index);
  }
  useEffect(() => {
    if (pendingJump.current) {
      pendingJump.current = false;
      const el = sheet.current?.querySelector<HTMLDetailsElement>('[data-hunk="' + hunk + '"]');
      if (el) {
        el.open = true;
        el.scrollIntoView({ block: 'start' });
      }
    }
  }, [hunk, budget]);
  useEffect(() => {
    setBudget(700);
    setHunk(0);
  }, [file?.path]);
  useEffect(() => {
    if (!lineJump || file?.path !== lineJump.path) return;
    const index = file.hunks.findIndex(
      (h) => h.lines.some((l) => (lineJump.side === 'old' ? l.oldNo : l.newNo) === lineJump.line),
    );
    if (index < 0) return;
    jump(index);
    if (workspace.current && workspace.current.clientWidth <= 620) setNav(false);
    const timer = requestAnimationFrame(() => {
      const side = lineJump.side || 'new';
      const el = sheet.current?.querySelector<HTMLElement>(`[data-${side}-line="${lineJump.line}"]`);
      if (el) {
        const section = el.closest('details');
        if (section) section.open = true;
        el.tabIndex = -1;
        el.focus({ preventScroll: true });
        const marker = el.querySelector(`td:nth-child(${side === 'old' ? 1 : 2}) .kp-paired-line > span`);
        (marker || el).scrollIntoView({ block: 'center', inline: 'nearest' });
      }
    });
    return () => cancelAnimationFrame(timer);
  }, [lineJump, file?.path, mode]);
  if (!file) return <p>{t('这封邮件没有附带文件差异。', 'This message contains no file diff.')}</p>;
  const copyReference = async (value: string) => {
    if (!value) return;
    notify((await copyText(value)) ? t('已复制引用', 'Reference copied') : t('复制失败', 'Copy failed'));
  };
  const copyLine = (line?: DiffLine) => {
    const lineNo = line?.newNo ?? line?.oldNo;
    if (lineNo !== undefined) void copyReference(`${file.path}:${lineNo}`);
  };
  let remaining = budget;
  const total = file.hunks.reduce((sum, hunk) => sum + hunk.lines.length, 0);
  return (
    <section className="kp-changes">
      <div className="kp-change-toolbar">
        <button
          ref={navToggle}
          aria-expanded={nav}
          onClick={() => setNav(!nav)}
          title={t('文件目录 · 按补丁原序分组', 'File directory · Grouped in patch order')}
        >
          <Icon name="files" />
          {t('文件', 'Files')} <small>{files.length}</small>
        </button>
        {file.hunks.length > 1 && (
          <>
            <button
              disabled={!hunk}
              onClick={() => jump(hunk - 1)}
              aria-label={t('上一改动块', 'Previous hunk')}
            >
              ↑
            </button>
            <small>
              {hunk + 1}/{file.hunks.length}
            </small>
            <button
              disabled={hunk === file.hunks.length - 1}
              onClick={() => jump(hunk + 1)}
              aria-label={t('下一改动块', 'Next hunk')}
            >
              ↓
            </button>
          </>
        )}
        <span className="kp-flex" />
        {mode === 'split' && (
          <button
            className="kp-wrap-control"
            aria-label={t('自动换行', 'Wrap lines')}
            title={t('自动换行', 'Wrap lines')}
            aria-pressed={wrap}
            onClick={() => {
              writeLocal('diff-wrap', !wrap);
              setWrap(!wrap);
            }}
          >
            <Icon name="wrap" size={14} />
            {t('换行', 'Wrap')}
          </button>
        )}
        <button
          aria-label={layoutAction}
          title={layoutAction}
          onClick={() => setMode(mode === 'split' ? 'unified' : 'split')}
        >
          <Icon name={mode === 'split' ? 'split' : 'unified'} />
        </button>
        <button
          title={t('复制文件路径', 'Copy file path')}
          aria-label={t('复制文件路径', 'Copy file path')}
          onClick={() => void copyReference(file.path)}
        >
          <Icon name="copy" />
        </button>
        <button
          title={t('导出补丁', 'Export patch')}
          aria-label={t('导出补丁', 'Export patch')}
          onClick={() =>
            downloadText(exportName(mail, 'patch'), mail.patch.diffText || mail.bodyText, 'text/x-patch')
          }
        >
          <Icon name="download" />
        </button>
      </div>
      <div className="kp-diff-workspace" ref={workspace}>
        <nav
          hidden={!nav}
          ref={(el) => {
            if (el) el.inert = !nav;
          }}
          className="kp-file-tree"
          aria-label={t('文件目录', 'File directory')}
        >
          {directories.map(([directory, entries]) => (
            <details open key={directory}>
              <DisclosureTitle title={directory}>{directory}</DisclosureTitle>
              {entries.map((f) => (
                <button
                  key={f.path}
                  aria-current={f.path === file.path}
                  title={f.path}
                  onClick={() => {
                    selectPath(f.path);
                    if (workspace.current && workspace.current.clientWidth <= 620) {
                      setNav(false);
                      navToggle.current?.focus({ preventScroll: true });
                    }
                  }}
                >
                  <Icon name="files" size={12} />
                  {f.path.split('/').pop()}
                </button>
              ))}
            </details>
          ))}
        </nav>
        <div
          className="kp-file-sheet"
          data-pan={mode === 'split' && !wrap}
          role="region"
          aria-label={t('文件差异', 'File diff')}
          tabIndex={0}
          ref={sheet}
          onScroll={(e) => {
            if (!e.currentTarget.clientHeight || positions.current[file.path] === e.currentTarget.scrollTop) return;
            positions.current[file.path] = e.currentTarget.scrollTop;
            writeLocal('diff-scroll/' + mail.id, positions.current);
          }}
        >
          <div className="kp-file-meta">
            <small>
              {
                {
                  added: t('新增', 'Added'),
                  removed: t('删除', 'Deleted'),
                  modified: t('修改', 'Modified'),
                  renamed: t('重命名', 'Renamed'),
                  copied: t('复制', 'Copied'),
                  binary: t('二进制', 'Binary'),
                }[file.status]
              }
            </small>
            <code>
              {file.oldPath !== file.newPath && file.status === 'renamed' ? file.oldPath + ' → ' : ''}
              {file.path}
            </code>
            <span className="kp-plus">+{file.additions}</span>
            <span className="kp-minus">−{file.deletions}</span>
          </div>
          {!file.hunks.length && (
            <p>
              {file.isBinary
                ? t('二进制文件', 'Binary file')
                : t('仅文件信息发生变化', 'File metadata change')}
            </p>
          )}
          {file.hunks.map((hunk, index) => {
            if (remaining <= 0) return null;
            const lines = hunk.lines.slice(0, remaining);
            remaining -= lines.length;
            return (
              <details open className="kp-hunk" data-hunk={index} key={file.path + '/' + index}>
                <DisclosureTitle>
                  @@ −{hunk.oldStart},{hunk.oldLines} +{hunk.newStart},{hunk.newLines} @@ {hunk.header}
                </DisclosureTitle>
                <div className="kp-code-scroll">
                  {mode === 'split' ? (
                    <SplitHunk lines={lines} wrap={wrap} t={t} onCopyLine={copyLine} />
                  ) : (
                    <table>
                      <tbody>
                        {lines.map((line, i) => (
                          <tr key={i} data-old-line={line.oldNo} data-new-line={line.newNo}>
                            <th>
                              {line.oldNo !== undefined && (
                                <button
                                  type="button"
                                  className="kp-line-number"
                                  title={t('复制行引用', 'Copy line reference')}
                                  onClick={() => void copyReference(`${file.path}:${line.oldNo}`)}
                                >
                                  {line.oldNo}
                                </button>
                              )}
                            </th>
                            <th>
                              {line.newNo !== undefined && (
                                <button
                                  type="button"
                                  className="kp-line-number"
                                  title={t('复制行引用', 'Copy line reference')}
                                  onClick={() => void copyReference(`${file.path}:${line.newNo}`)}
                                >
                                  {line.newNo}
                                </button>
                              )}
                            </th>
                            <td data-change={line.type}>
                              {line.type} {line.text}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </details>
            );
          })}
          {budget < total && (
            <button className="kp-btn" onClick={() => setBudget((n) => n + 700)}>
              {t('显示更多代码', 'Show more lines')}
            </button>
          )}
        </div>
      </div>
      {mail.patch.truncated && (
        <p className="kp-notice">
          {t(
            '当前解析结果已截断，可到 Lore 查看原始补丁。',
            'The parsed diff was truncated. Open Lore for the original patch.',
          )}
        </p>
      )}
    </section>
  );
}
