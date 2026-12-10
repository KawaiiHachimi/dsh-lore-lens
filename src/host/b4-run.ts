import { spawn } from 'node:child_process';
import { stat } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { isSafeMessageId } from '../shared/b4.js';

export type B4RunCommand = 'mbox' | 'am' | 'shazam';
export const B4_RUN_COMMANDS: readonly B4RunCommand[] = ['mbox', 'am', 'shazam'];
export const MUTATING_B4_COMMANDS: readonly B4RunCommand[] = ['am', 'shazam'];

export interface B4RunResult {
  command: string;
  code: number;
  stdout: string;
  stderr: string;
  timedOut: boolean;
}

export class B4RunError extends Error {
  constructor(readonly code: string, message: string) {
    super(message);
  }
}

export function b4RunArgv(command: B4RunCommand, messageId: string): string[] {
  if (!B4_RUN_COMMANDS.includes(command)) throw new B4RunError('lore-lens/INVALID_INPUT', 'Unsupported b4 command');
  if (!isSafeMessageId(messageId)) throw new B4RunError('lore-lens/INVALID_INPUT', 'Invalid Message-ID');
  return [command, messageId.trim()];
}

export async function resolveWorkingDirectory(dir: string): Promise<string> {
  const trimmed = dir.trim();
  if (trimmed === '' || trimmed.length > 4096 || !isAbsolute(trimmed)) {
    throw new B4RunError('lore-lens/INVALID_INPUT', 'Directory must be an absolute path');
  }
  try {
    const info = await stat(trimmed);
    if (!info.isDirectory()) throw new B4RunError('lore-lens/INVALID_INPUT', 'Path is not a directory');
    return trimmed;
  } catch (error) {
    if (error instanceof B4RunError) throw error;
    throw new B4RunError('lore-lens/INVALID_INPUT', 'Directory does not exist');
  }
}

function runProcess(
  executable: string,
  args: string[],
  cwd: string,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<{ code: number; stdout: string; stderr: string; timedOut: boolean }> {
  return new Promise((resolve, reject) => {
    const child = spawn(executable, args, { cwd, shell: false, stdio: ['ignore', 'pipe', 'pipe'] });
    const cap = 128 * 1024;
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      fn();
    };
    const onAbort = () => {
      child.kill('SIGTERM');
    };
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGTERM');
      setTimeout(() => child.kill('SIGKILL'), 2000).unref();
    }, timeoutMs);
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
      finish(() =>
        reject(
          error.code === 'ENOENT'
            ? new B4RunError('lore-lens/b4-missing', 'b4 is not installed or not on PATH')
            : new B4RunError('lore-lens/run-failed', error.message),
        ),
      );
    });
    child.once('close', (code) => {
      finish(() => {
        if (signal?.aborted) {
          reject(new B4RunError('lore-lens/aborted', 'Command aborted'));
          return;
        }
        resolve({ code: code ?? -1, stdout, stderr, timedOut });
      });
    });
  });
}

export async function checkGitRepo(dir: string, signal?: AbortSignal): Promise<{ clean: boolean; detail: string }> {
  const inside = await runProcess('git', ['rev-parse', '--is-inside-work-tree'], dir, 15_000, signal).catch(
    (error) => {
      if (error instanceof B4RunError && error.code === 'lore-lens/b4-missing') {
        throw new B4RunError('lore-lens/git-missing', 'git is not installed or not on PATH');
      }
      throw error;
    },
  );
  if (inside.code !== 0 || inside.stdout.trim() !== 'true') {
    throw new B4RunError('lore-lens/not-git-repo', 'Directory is not inside a Git working tree');
  }
  const status = await runProcess('git', ['status', '--porcelain'], dir, 15_000, signal);
  return { clean: status.code === 0 && status.stdout.trim() === '', detail: status.stdout.trim() };
}

export async function runB4(options: {
  dir: string;
  command: B4RunCommand;
  messageId: string;
  confirm: boolean;
  signal?: AbortSignal;
  timeoutMs?: number;
}): Promise<B4RunResult> {
  const cwd = await resolveWorkingDirectory(options.dir);
  const args = b4RunArgv(options.command, options.messageId);
  if (MUTATING_B4_COMMANDS.includes(options.command)) {
    const repo = await checkGitRepo(cwd, options.signal);
    if (!repo.clean) {
      throw new B4RunError('lore-lens/dirty-tree', 'Git working tree has uncommitted changes');
    }
    if (options.confirm !== true) {
      throw new B4RunError('lore-lens/confirm-required', 'Confirmation is required for this command');
    }
  }
  const result = await runProcess(
    'b4',
    args,
    cwd,
    Math.min(300_000, Math.max(10_000, options.timeoutMs ?? 120_000)),
    options.signal,
  );
  if (result.timedOut) throw new B4RunError('lore-lens/timeout', 'b4 command timed out');
  return { command: `b4 ${args.join(' ')}`, ...result };
}
