import { spawn } from 'node:child_process';
import { isSafeSha } from '../shared/b4.js';
import { B4RunError, resolveWorkingDirectory } from './b4-run.js';

export interface GitInfo {
  branch: string;
  head: string;
  dirty: boolean;
  status: string;
  recent: string;
  baseCommit?: {
    sha: string;
    present: boolean;
    summary?: string;
  };
}

function git(
  args: string[],
  cwd: string,
  signal?: AbortSignal,
  timeoutMs = 15_000,
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn('git', args, {
      cwd,
      shell: false,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: process.env,
    });
    const cap = 64 * 1024;
    let stdout = '';
    let stderr = '';
    let settled = false;
    const finish = () => {
      if (settled) return false;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      return true;
    };
    const onAbort = () => child.kill('SIGTERM');
    const timer = setTimeout(() => child.kill('SIGKILL'), timeoutMs);
    timer.unref();
    signal?.addEventListener('abort', onAbort, { once: true });
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      if (stdout.length < cap) stdout += chunk.slice(0, cap - stdout.length);
    });
    child.stderr.on('data', (chunk: string) => {
      if (stderr.length < cap) stderr += chunk.slice(0, cap - stderr.length);
    });
    child.once('error', (error: NodeJS.ErrnoException) => {
      if (!finish()) return;
      reject(
        error.code === 'ENOENT'
          ? new B4RunError('lore-lens/git-missing', 'git is not installed or not on PATH')
          : error,
      );
    });
    child.once('close', (code) => {
      if (!finish()) return;
      if (signal?.aborted) {
        reject(new B4RunError('lore-lens/aborted', 'Check aborted'));
        return;
      }
      resolve({ code: code ?? -1, stdout, stderr });
    });
  });
}

export async function getGitInfo(options: {
  dir: string;
  baseCommit?: string;
  signal?: AbortSignal;
}): Promise<GitInfo> {
  const cwd = await resolveWorkingDirectory(options.dir);
  const inside = await git(['rev-parse', '--is-inside-work-tree'], cwd, options.signal);
  if (inside.code !== 0 || inside.stdout.trim() !== 'true') {
    throw new B4RunError('lore-lens/not-git-repo', 'Directory is not inside a Git working tree');
  }
  const head = await git(['rev-parse', '--short', 'HEAD'], cwd, options.signal);
  if (head.code !== 0) throw new B4RunError('lore-lens/not-git-repo', 'Repository has no HEAD commit');
  const branch = await git(['branch', '--show-current'], cwd, options.signal);
  const status = await git(['status', '--short'], cwd, options.signal);
  const recent = await git(['log', '--oneline', '-n', '5'], cwd, options.signal);
  const result: GitInfo = {
    branch: branch.stdout.trim() || '(detached HEAD)',
    head: head.stdout.trim(),
    dirty: status.stdout.trim() !== '',
    status: status.stdout.trim().slice(0, 4000),
    recent: recent.stdout.trim().slice(0, 4000),
  };
  if (options.baseCommit !== undefined) {
    if (!isSafeSha(options.baseCommit)) {
      throw new B4RunError('lore-lens/INVALID_INPUT', 'Invalid base commit hash');
    }
    const sha = options.baseCommit.trim().toLowerCase();
    const exists = await git(['cat-file', '-e', `${sha}^{commit}`], cwd, options.signal);
    if (exists.code === 0) {
      const summary = await git(['show', '--stat', '--oneline', '-n', '1', sha], cwd, options.signal);
      result.baseCommit = {
        sha,
        present: true,
        summary: summary.stdout.trim().slice(0, 4000),
      };
    } else {
      result.baseCommit = { sha, present: false };
    }
  }
  return result;
}
