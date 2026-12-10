import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

export interface FileManagerCommand {
  command: string;
  args: string[];
}

export function fileManagerCommand(
  target: string,
  platformName: string = process.platform,
): FileManagerCommand | undefined {
  if (platformName === 'darwin') return { command: 'open', args: [target] };
  if (platformName === 'win32') return { command: 'explorer.exe', args: [target] };
  if (platformName === 'linux') return { command: 'xdg-open', args: [target] };
  if (platformName === 'freebsd' || platformName === 'openbsd' || platformName === 'netbsd') {
    return { command: 'xdg-open', args: [target] };
  }
  return undefined;
}

export async function openInFileManager(
  target: string,
  platformName: string = process.platform,
): Promise<void> {
  if (!existsSync(target)) {
    const error = new Error(`Directory does not exist: ${target}`);
    (error as any).code = 'ENOENT';
    throw error;
  }
  const spec = fileManagerCommand(target, platformName);
  if (!spec) throw new Error(`Unsupported platform: ${platformName}`);
  await new Promise<void>((resolve, reject) => {
    const child = spawn(spec.command, spec.args, {
      detached: true,
      stdio: 'ignore',
      windowsHide: false,
    });
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      if (error) reject(error);
      else resolve();
    };
    child.once('error', (error) => finish(error));
    child.once('spawn', () => {
      child.unref();
      finish();
    });
  });
}
