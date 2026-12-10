import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { B4RunError, resolveWorkingDirectory } from './b4-run.js';

export interface PatchCandidate {
  id: string;
  subject: string;
  diffText: string;
}

export interface SeriesCheckResult {
  clean: boolean;
  head: string;
  total: number;
  applied: number;
  failed?: {
    id: string;
    subject: string;
    error: string;
  };
  baseCommit?: { sha: string; present: boolean };
  warnings: string[];
}

function exec(
  args: string[],
  cwd: string,
  env: Record<string, string | undefined>,
  signal?: AbortSignal,
  timeoutMs = 30_000,
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn('git', args, {
      cwd,
      shell: false,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, ...env },
    });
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
      if (stdout.length < 64_000) stdout += chunk.slice(0, 64_000 - stdout.length);
    });
    child.stderr.on('data', (chunk: string) => {
      if (stderr.length < 64_000) stderr += chunk.slice(0, 64_000 - stderr.length);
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

export async function checkSeriesApplies(options: {
  dir: string;
  patches: PatchCandidate[];
  baseCommit?: string;
  signal?: AbortSignal;
}): Promise<SeriesCheckResult> {
  const cwd = await resolveWorkingDirectory(options.dir);
  const inside = await exec(['rev-parse', '--is-inside-work-tree'], cwd, {}, options.signal, 15_000);
  if (inside.code !== 0 || inside.stdout.trim() !== 'true') {
    throw new B4RunError('lore-lens/not-git-repo', 'Directory is not inside a Git working tree');
  }
  const headResult = await exec(['rev-parse', '--short', 'HEAD'], cwd, {}, options.signal, 15_000);
  if (headResult.code !== 0) {
    throw new B4RunError('lore-lens/not-git-repo', 'Repository has no HEAD commit');
  }
  const warnings: string[] = [];
  const status = await exec(['status', '--porcelain'], cwd, {}, options.signal, 15_000);
  if (status.code === 0 && status.stdout.trim() !== '') {
    warnings.push('dirty-worktree');
  }
  const patches = options.patches.filter((patch) => patch.diffText.trim() !== '');
  if (patches.length === 0) {
    throw new B4RunError('lore-lens/INVALID_INPUT', 'No patch content found in this series');
  }
  if (patches.length > 200) {
    throw new B4RunError('lore-lens/too-large', 'Series has too many patches');
  }
  let baseCommit: SeriesCheckResult['baseCommit'];
  if (options.baseCommit !== undefined) {
    const present = await exec(
      ['cat-file', '-e', `${options.baseCommit}^{commit}`],
      cwd,
      {},
      options.signal,
      15_000,
    );
    baseCommit = { sha: options.baseCommit, present: present.code === 0 };
  }
  const temp = await mkdtemp(join(tmpdir(), 'lore-lens-check-'));
  try {
    const indexFile = join(temp, 'index');
    const env = { GIT_INDEX_FILE: indexFile };
    const read = await exec(['read-tree', 'HEAD'], cwd, env, options.signal);
    if (read.code !== 0) {
      throw new B4RunError('lore-lens/run-failed', read.stderr.trim() || 'git read-tree failed');
    }
    let applied = 0;
    for (const patch of patches) {
      options.signal?.throwIfAborted();
      const patchFile = join(temp, `patch-${applied}.diff`);
      await writeFile(patchFile, patch.diffText, 'utf8');
      const result = await exec(
        ['apply', '--cached', '--whitespace=nowarn', patchFile],
        cwd,
        env,
        options.signal,
      );
      if (result.code !== 0) {
        return {
          clean: false,
          head: headResult.stdout.trim(),
          total: patches.length,
          applied,
          failed: {
            id: patch.id,
            subject: patch.subject,
            error: (result.stderr || result.stdout).trim().slice(0, 4000),
          },
          ...(baseCommit ? { baseCommit } : {}),
          warnings,
        };
      }
      applied += 1;
    }
    return {
      clean: true,
      head: headResult.stdout.trim(),
      total: patches.length,
      applied,
      ...(baseCommit ? { baseCommit } : {}),
      warnings,
    };
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
