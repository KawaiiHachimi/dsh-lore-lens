import type { MailSummary, RevisionsView } from '../../shared/types.js';
import type { Translate } from '../i18n.js';
import {
  b4CommandText,
  b4DiffCommandText,
  gitAmCommandText,
  gitShowCommandText,
  isSafeMessageId,
  shaFromTrailer,
} from '../../shared/b4.js';
import { copyText, downloadText, rpc } from '../api.js';
import { exportName, readLocal, writeLocal } from './reading-state.js';
import { useState } from 'react';
import { Dialog, Icon, message } from './ui.js';

interface Props {
  id: string;
  parts: MailSummary[];
  revisions: RevisionsView['items'];
  patchVersion?: number;
  trailers?: Record<string, string[]>;
  t: Translate;
  notify: (text: string) => void;
  close: () => void;
}

export function DeveloperTools({ id, parts, revisions, patchVersion, trailers = {}, t, notify, close }: Props) {
  const [exporting, setExporting] = useState<'thread' | 'series'>();
  const [runDir, setRunDir] = useState(() => readLocal<string>('b4-dir', ''));
  const [running, setRunning] = useState(false);
  const [pending, setPending] = useState<{ command: 'am' | 'shazam' }>();
  const [output, setOutput] = useState<{
    command: string;
    code: number;
    stdout: string;
    stderr: string;
  }>();
  const [runError, setRunError] = useState('');
  const [gitInfoLoading, setGitInfoLoading] = useState(false);
  const [gitInfo, setGitInfo] = useState<{
    branch: string;
    head: string;
    dirty: boolean;
    status: string;
    recent: string;
    baseCommit?: { sha: string; present: boolean; summary?: string };
  }>();
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    clean: boolean;
    head: string;
    total: number;
    applied: number;
    failed?: { id: string; subject: string; error: string };
    baseCommit?: { sha: string; present: boolean };
    warnings: string[];
  }>();
  const cover = parts.find((part) => part.isCover);
  const seriesTarget = parts.length > 1 ? (cover?.id ?? parts[0]?.id ?? id) : id;
  const mboxName = exportName(
    { id, baseSubject: parts[0]?.baseSubject ?? id, patchVersion: undefined, patchIndex: undefined },
    'mbox',
  );
  const trailersValue = (name: string) =>
    trailers[name] ?? trailers[name.toLowerCase()] ?? Object.entries(trailers).find(
      ([key]) => key.toLowerCase() === name.toLowerCase(),
    )?.[1] ?? [];
  const baseCommit = trailersValue('base-commit').find((value) => shaFromTrailer(value) !== undefined);
  const fixes = trailersValue('fixes')
    .map((value) => shaFromTrailer(value))
    .find((value): value is string => value !== undefined);
  const commands: { key: string; label: string; description: string; text: string; target: string }[] = [
    {
      key: 'mbox',
      label: 'b4 mbox',
      description: t('下载完整讨论串 mbox', 'Download the full thread as mbox'),
      text: isSafeMessageId(id) ? b4CommandText('mbox', id) : '',
      target: id,
    },
    {
      key: 'am',
      label: 'b4 am',
      description: t('准备可 git am 的补丁 mbox', 'Prepare a patch mbox for git am'),
      text: isSafeMessageId(seriesTarget) ? b4CommandText('am', seriesTarget) : '',
      target: seriesTarget,
    },
    {
      key: 'shazam',
      label: 'b4 shazam',
      description: t('获取补丁系列并应用到当前 Git 树', 'Fetch and apply the series to the current Git tree'),
      text: isSafeMessageId(seriesTarget) ? b4CommandText('shazam', seriesTarget) : '',
      target: seriesTarget,
    },
    {
      key: 'git-am',
      label: 'git am',
      description: t('应用导出的系列 mbox', 'Apply the exported series mbox'),
      text: gitAmCommandText(mboxName),
      target: mboxName,
    },
    {
      key: 'git-am-3way',
      label: 'git am --3way',
      description: t('三方合并方式应用导出的 mbox', 'Apply the exported mbox with three-way merge'),
      text: gitAmCommandText(mboxName, true),
      target: mboxName,
    },
  ];
  if (baseCommit !== undefined) {
    const sha = shaFromTrailer(baseCommit);
    if (sha !== undefined) {
      commands.push({
        key: 'git-base',
        label: 'git show base-commit',
        description: t('查看补丁基线提交', 'Show the base commit of this patch'),
        text: gitShowCommandText(sha),
        target: sha,
      });
    }
  }
  if (fixes !== undefined) {
    commands.push({
      key: 'git-fixes',
      label: 'git show Fixes',
      description: t('查看修复提交', 'Show the fixed commit'),
      text: gitShowCommandText(fixes),
      target: fixes,
    });
  }
  const versions = revisions
    .filter((item) => isSafeMessageId(item.id))
    .sort((a, b) => (a.version ?? 1) - (b.version ?? 1) || a.date - b.date);
  if (versions.length >= 2) {
    const older = versions[versions.length - 2];
    const newer = versions[versions.length - 1];
    commands.push({
      key: 'diff',
      label: 'b4 diff',
      description: t(
        `比较 v${older.version ?? '?'} 与 v${newer.version ?? '?'}`,
        `Compare v${older.version ?? '?'} with v${newer.version ?? '?'}`,
      ),
      text: b4DiffCommandText(older.id, newer.id),
      target: newer.id,
    });
  }
  async function copy(text: string) {
    const ok = await copyText(text);
    notify(ok ? t('已复制命令', 'Command copied') : t('复制失败', 'Copy failed'));
  }
  async function exportMbox(scope: 'thread' | 'series') {
    setExporting(scope);
    try {
      const result = await rpc<{ content: string; count: number; missing: number }>('export.mbox', {
        id,
        scope,
      });
      downloadText(
        exportName({ id, baseSubject: parts[0]?.baseSubject ?? id, patchVersion: undefined, patchIndex: undefined }, 'mbox'),
        result.content,
        'application/mbox',
      );
      notify(
        result.missing > 0
          ? t(
              `已导出 ${result.count} 封，${result.missing} 封缺少原始邮件`,
              `Exported ${result.count}, ${result.missing} missing source`,
            )
          : t(`已导出 ${result.count} 封邮件`, `Exported ${result.count} messages`),
      );
    } catch (e) {
      notify(t('导出失败：', 'Export failed: ') + (e instanceof Error ? e.message : String(e)));
    } finally {
      setExporting(undefined);
    }
  }
  async function prepareRun(command: 'mbox' | 'am' | 'shazam') {
    setRunError('');
    const dir = runDir.trim();
    if (dir === '') {
      setRunError(t('请填写本地目录的绝对路径。', 'Enter an absolute local directory path.'));
      return;
    }
    writeLocal('b4-dir', dir);
    if (command === 'mbox') {
      await executeRun(command, false);
      return;
    }
    setRunning(true);
    try {
      const preview = await rpc<{ requiresConfirm: boolean; clean?: boolean }>('b4.run', {
        dir,
        id,
        command,
        previewOnly: true,
      });
      if (!preview.clean) {
        setRunError(
          t(
            '该 Git 工作树存在未提交改动，请先提交或暂存后再运行。',
            'This Git work tree has uncommitted changes. Commit or stash them first.',
          ),
        );
        return;
      }
      setPending({ command });
    } catch (e) {
      setRunError(message(e, t));
    } finally {
      setRunning(false);
    }
  }
  async function executeRun(command: 'mbox' | 'am' | 'shazam', confirm: boolean) {
    const dir = runDir.trim();
    writeLocal('b4-dir', dir);
    setRunError('');
    setRunning(true);
    setPending(undefined);
    try {
      const result = await rpc<{
        command: string;
        code: number;
        stdout: string;
        stderr: string;
      }>('b4.run', { dir, id: seriesTarget, command, confirm });
      setOutput(result);
    } catch (e) {
      setRunError(message(e, t));
    } finally {
      setRunning(false);
    }
  }
  async function checkApplies() {
    const dir = runDir.trim();
    if (dir === '') {
      setRunError(t('请填写本地目录的绝对路径。', 'Enter an absolute local directory path.'));
      return;
    }
    writeLocal('b4-dir', dir);
    setRunError('');
    setChecking(true);
    try {
      const result = await rpc<NonNullable<typeof checkResult>>('series.check', { id, dir });
      setCheckResult(result);
    } catch (e) {
      setRunError(message(e, t));
    } finally {
      setChecking(false);
    }
  }
  async function readGitInfo() {
    const dir = runDir.trim();
    if (dir === '') {
      setRunError(t('请填写本地目录的绝对路径。', 'Enter an absolute local directory path.'));
      return;
    }
    writeLocal('b4-dir', dir);
    setRunError('');
    setGitInfoLoading(true);
    try {
      const base = baseCommit === undefined ? undefined : shaFromTrailer(baseCommit);
      const info = await rpc<NonNullable<typeof gitInfo>>('git.info', {
        dir,
        ...(base === undefined ? {} : { baseCommit: base }),
      });
      setGitInfo(info);
    } catch (e) {
      setRunError(message(e, t));
    } finally {
      setGitInfoLoading(false);
    }
  }
  return (
    <Dialog
      title={t('开发工具', 'Developer tools')}
      closeLabel={t('关闭', 'Close')}
      close={close}
    >
      <section className="kp-dev-tools">
        <div className="kp-dev-command">
          <div className="kp-dev-command-head">
            <div>
              <strong>{t('在本机运行 b4', 'Run b4 locally')}</strong>
              <small>
                {t(
                  '只允许 mbox / am / shazam，使用参数数组调用，不经 shell',
                  'Whitelisted mbox / am / shazam, spawned without a shell',
                )}
              </small>
            </div>
          </div>
          <input
            className="kp-dev-dir"
            value={runDir}
            placeholder={t('本地内核仓库绝对路径，例如 /home/me/linux', '/absolute/path/to/linux')}
            aria-label={t('本地目录路径', 'Local directory path')}
            onChange={(e) => setRunDir(e.target.value)}
          />
          <div className="kp-dev-export-actions">
            {(['mbox', 'am', 'shazam'] as const).map((command) => (
              <button
                key={command}
                type="button"
                className="kp-btn"
                disabled={running || !runDir.trim() || !isSafeMessageId(seriesTarget)}
                onClick={() => void prepareRun(command)}
              >
                {running ? t('运行中…', 'Running…') : `b4 ${command}`}
              </button>
            ))}
          </div>
          {pending && (
            <div className="kp-dev-confirm" role="alert">
              <p>
                {pending.command === 'am'
                  ? t(
                      'b4 am 会在该目录写入提取出的补丁文件。',
                      'b4 am writes extracted patch files into this directory.',
                    )
                  : t(
                      'b4 shazam 会直接把补丁系列应用到当前 Git 分支。',
                      'b4 shazam applies the series directly to the current Git branch.',
                    )}
              </p>
              <code>{runDir.trim()}</code>
              <div className="kp-dev-export-actions">
                <button type="button" className="kp-btn" onClick={() => setPending(undefined)}>
                  {t('取消', 'Cancel')}
                </button>
                <button
                  type="button"
                  className="kp-btn kp-primary"
                  onClick={() => void executeRun(pending.command, true)}
                >
                  {t('确认运行', 'Confirm and run')}
                </button>
              </div>
            </div>
          )}
          {runError && (
            <p className="kp-notice" role="alert">
              {runError}
            </p>
          )}
          {output && (
            <div className="kp-dev-output">
              <div className="kp-dev-command-head">
                <code>{output.command}</code>
                <small>
                  {output.code === 0
                    ? t('成功', 'Success')
                    : t('退出码 ', 'Exit code ') + String(output.code)}
                </small>
              </div>
              {(output.stdout || output.stderr) && (
                <pre className="kp-dev-code">
                  {output.stdout + (output.stderr ? '\n' + output.stderr : '')}
                </pre>
              )}
            </div>
          )}
          <div className="kp-dev-check">
            <div className="kp-dev-command-head">
              <div>
                <strong>{t('检查能否干净应用', 'Check whether it applies')}</strong>
                <small>
                  {t(
                    '使用临时 Git 索引逐封检查，不会改动工作区和暂存区',
                    'Checks patches against a temporary Git index; leaves your tree untouched',
                  )}
                </small>
              </div>
              <button
                type="button"
                className="kp-btn"
                disabled={checking || !runDir.trim()}
                onClick={() => void checkApplies()}
              >
                {checking ? t('检查中…', 'Checking…') : t('检查应用', 'Check')}
              </button>
            </div>
            {checkResult && (
              <div className="kp-dev-output" role="status">
                <p>
                  {checkResult.clean
                    ? t(
                        `可在 HEAD ${checkResult.head} 上干净应用 ${checkResult.applied}/${checkResult.total} 个补丁。`,
                        `All ${checkResult.applied}/${checkResult.total} patches apply cleanly onto ${checkResult.head}.`,
                      )
                    : t(
                        `前 ${checkResult.applied}/${checkResult.total} 个补丁可应用，在“${checkResult.failed?.subject ?? ''}”失败。`,
                        `${checkResult.applied}/${checkResult.total} applied, failed at "${checkResult.failed?.subject ?? ''}".`,
                      )}
                </p>
                {checkResult.baseCommit && (
                  <small>
                    {checkResult.baseCommit.present
                      ? t('基线提交已在本地仓库中：', 'Base commit is present: ') +
                        checkResult.baseCommit.sha.slice(0, 12)
                      : t('基线提交不在本地仓库中：', 'Base commit is missing: ') +
                        checkResult.baseCommit.sha.slice(0, 12)}
                  </small>
                )}
                {checkResult.warnings.includes('dirty-worktree') && (
                  <small>
                    {t(
                      '提示：当前工作树有未提交改动，但检查使用临时索引，不受影响。',
                      'Note: your work tree has uncommitted changes; the check uses a temporary index.',
                    )}
                  </small>
                )}
                {checkResult.failed?.error && (
                  <pre className="kp-dev-code">{checkResult.failed.error}</pre>
                )}
              </div>
            )}
          </div>
          <div className="kp-dev-check">
            <div className="kp-dev-command-head">
              <div>
                <strong>{t('仓库信息（只读）', 'Repository info (read-only)')}</strong>
                <small>
                  {t(
                    '查看当前分支、HEAD、工作树状态和最近提交',
                    'Inspect branch, HEAD, work tree state and recent commits',
                  )}
                </small>
              </div>
              <button
                type="button"
                className="kp-btn"
                disabled={gitInfoLoading || !runDir.trim()}
                onClick={() => void readGitInfo()}
              >
                {gitInfoLoading ? t('读取中…', 'Reading…') : t('读取信息', 'Read info')}
              </button>
            </div>
            {gitInfo && (
              <div className="kp-dev-output" role="status">
                <p>
                  {t('分支：', 'Branch: ')}
                  <code>{gitInfo.branch}</code> · HEAD <code>{gitInfo.head}</code>
                  {' · '}
                  {gitInfo.dirty ? t('工作树有改动', 'Work tree has changes') : t('工作树干净', 'Work tree is clean')}
                </p>
                {gitInfo.dirty && gitInfo.status && <pre className="kp-dev-code">{gitInfo.status}</pre>}
                {gitInfo.recent && (
                  <>
                    <small>{t('最近提交', 'Recent commits')}</small>
                    <pre className="kp-dev-code">{gitInfo.recent}</pre>
                  </>
                )}
                {gitInfo.baseCommit && (
                  gitInfo.baseCommit.present ? (
                    <>
                      <small>
                        {t('基线提交：', 'Base commit: ')}
                        <code>{gitInfo.baseCommit.sha.slice(0, 12)}</code>
                      </small>
                      {gitInfo.baseCommit.summary && (
                        <pre className="kp-dev-code">{gitInfo.baseCommit.summary}</pre>
                      )}
                    </>
                  ) : (
                    <small>
                      {t('基线提交不在本地仓库：', 'Base commit is missing locally: ')}
                      <code>{gitInfo.baseCommit.sha.slice(0, 12)}</code>
                    </small>
                  )
                )}
              </div>
            )}
          </div>
        </div>
        <div className="kp-dev-export">
          <div className="kp-dev-command-head">
            <div>
              <strong>{t('导出 mbox', 'Export mbox')}</strong>
              <small>
                {t('离线保存讨论串和补丁系列，可直接用于 git am 或邮件客户端', 'Save threads and series for git am or mail clients')}
              </small>
            </div>
            <div className="kp-dev-export-actions">
              <button
                type="button"
                className="kp-btn"
                disabled={!!exporting}
                onClick={() => void exportMbox('thread')}
              >
                {exporting === 'thread' ? t('导出中…', 'Exporting…') : t('讨论串', 'Thread')}
              </button>
              {parts.length > 1 && (
                <button
                  type="button"
                  className="kp-btn"
                  disabled={!!exporting}
                  onClick={() => void exportMbox('series')}
                >
                  {exporting === 'series' ? t('导出中…', 'Exporting…') : t('补丁系列', 'Series')}
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="kp-dev-head">
          <strong>{t('b4 命令', 'b4 commands')}</strong>
          <small>
            {parts.length > 1
              ? t('使用系列 cover letter 作为目标', 'Using the series cover letter')
              : patchVersion
                ? `v${patchVersion}`
                : ''}
          </small>
        </div>
        {commands.map((item) => (
          <div className="kp-dev-command" key={item.key}>
            <div className="kp-dev-command-head">
              <div>
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </div>
              <button
                type="button"
                className="kp-btn"
                disabled={item.text === ''}
                onClick={() => void copy(item.text)}
              >
                <Icon name="copy" size={13} />
                {t('复制', 'Copy')}
              </button>
            </div>
            {item.text ? (
              <pre className="kp-dev-code">{item.text}</pre>
            ) : (
              <p className="kp-muted">{t('当前邮件缺少有效的 Message-ID', 'No valid Message-ID')}</p>
            )}
          </div>
        ))}
        <p className="kp-muted">
          {t(
            '命令需要在本机已安装 b4 后运行，复制后可在终端中执行。',
            'These commands require b4 on your machine. Copy and run them in a terminal.',
          )}
        </p>
      </section>
    </Dialog>
  );
}
