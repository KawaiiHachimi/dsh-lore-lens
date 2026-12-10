import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
export function fileManagerCommand(target, platformName = process.platform) {
    if (platformName === 'darwin')
        return { command: 'open', args: [target] };
    if (platformName === 'win32')
        return { command: 'explorer.exe', args: [target] };
    if (platformName === 'linux')
        return { command: 'xdg-open', args: [target] };
    if (platformName === 'freebsd' || platformName === 'openbsd' || platformName === 'netbsd') {
        return { command: 'xdg-open', args: [target] };
    }
    return undefined;
}
export async function openInFileManager(target, platformName = process.platform) {
    if (!existsSync(target)) {
        const error = new Error(`Directory does not exist: ${target}`);
        error.code = 'ENOENT';
        throw error;
    }
    const spec = fileManagerCommand(target, platformName);
    if (!spec)
        throw new Error(`Unsupported platform: ${platformName}`);
    await new Promise((resolve, reject) => {
        const child = spawn(spec.command, spec.args, {
            detached: true,
            stdio: 'ignore',
            windowsHide: false,
        });
        let settled = false;
        const finish = (error) => {
            if (settled)
                return;
            settled = true;
            if (error)
                reject(error);
            else
                resolve();
        };
        child.once('error', (error) => finish(error));
        child.once('spawn', () => {
            child.unref();
            finish();
        });
    });
}
