/** Minimal serialized NNTP client over TCP/TLS for nntp.lore.kernel.org. */
import { connect as netConnect, type Socket } from 'node:net';
import { connect as tlsConnect } from 'node:tls';

export interface NntpResponse {
  code: number;
  message: string;
  lines?: string[];
}

export class NntpError extends Error {
  readonly code: number;
  constructor(code: number, message: string) {
    super(message);
    this.name = 'NntpError';
    this.code = code;
  }
}

export interface NntpClientOptions {
  host: string;
  port: number;
  tls: boolean;
  timeoutMs: number;
}

function abortError(): Error {
  const error = new Error('The operation was aborted');
  error.name = 'AbortError';
  return error;
}

export class NntpClient {
  private socket: Socket | undefined;
  private buffer: Buffer = Buffer.alloc(0);
  private failure: Error | undefined;
  private waiters: Array<() => void> = [];
  private chain: Promise<unknown> = Promise.resolve();
  private closed = true;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly options: NntpClientOptions) {}

  isConnected(): boolean {
    return this.socket !== undefined && !this.closed;
  }

  async ensureConnected(signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) throw abortError();
    if (this.socket !== undefined && !this.closed) {
      this.touchIdle();
      return;
    }
    await this.connect(signal);
  }

  private clearIdle(): void {
    if (this.idleTimer !== undefined) {
      clearTimeout(this.idleTimer);
      this.idleTimer = undefined;
    }
  }

  private touchIdle(): void {
    this.clearIdle();
    this.idleTimer = setTimeout(() => {
      void this.close();
    }, 90_000);
    this.idleTimer.unref?.();
  }

  private async connect(signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) throw abortError();
    this.clearIdle();
    this.buffer = Buffer.alloc(0);
    this.failure = undefined;
    this.waiters = [];
    const { host, port, tls, timeoutMs } = this.options;
    await new Promise<void>((resolve, reject) => {
      let settled = false;
      let abortHandler: (() => void) | undefined;
      const cleanup = () => {
        clearTimeout(timer);
        if (abortHandler !== undefined) {
          signal?.removeEventListener('abort', abortHandler);
          abortHandler = undefined;
        }
      };
      const succeed = () => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve();
      };
      const fail = (error: Error) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(error);
      };
      const socketRef: Socket = tls
        ? tlsConnect({ host, port, servername: host, rejectUnauthorized: true, timeout: timeoutMs })
        : netConnect({ host, port, timeout: timeoutMs });
      const timer = setTimeout(() => {
        fail(new Error(`NNTP connection to ${host}:${port} timed out after ${timeoutMs}ms`));
        try { socketRef.destroy(); } catch { /* ignore */ }
      }, timeoutMs);
      if (signal !== undefined) {
        abortHandler = () => {
          fail(abortError());
          try { socketRef.destroy(); } catch { /* ignore */ }
        };
        if (signal.aborted) {
          abortHandler();
          return;
        }
        signal.addEventListener('abort', abortHandler, { once: true });
      }
      const onConnect = () => {
        this.socket = socketRef;
        this.closed = false;
        clearTimeout(timer);
        // Wait for greeting.
        void this.readLineWithTimeout(timeoutMs, signal).then(line => {
          const text = line.toString('utf8').trim();
          const code = Number(text.slice(0, 3));
          if (code !== 200 && code !== 201) {
            fail(new Error(`NNTP greeting rejected: ${text}`));
            void this.close();
            return;
          }
          succeed();
        }).catch(error => {
          fail(error instanceof Error ? error : new Error(String(error)));
          try { socketRef.destroy(); } catch { /* ignore */ }
        });
      };
      socketRef.once(tls ? 'secureConnect' : 'connect', onConnect);
      socketRef.on('data', (chunk: Buffer) => {
        this.buffer = this.buffer.length === 0 ? chunk : Buffer.concat([this.buffer, chunk]);
        this.wake();
      });
      const onGone = (error?: Error) => {
        if (this.socket !== socketRef) return;
        this.closed = true;
        this.failure = error ?? new Error('NNTP connection closed');
        this.wake();
        clearTimeout(timer);
      };
      socketRef.on('error', (error: Error) => {
        if (!settled) fail(error);
        else onGone(error);
      });
      socketRef.on('close', () => onGone());
      socketRef.on('timeout', () => {
        const err = new Error('NNTP socket timeout');
        if (!settled) fail(err);
        else onGone(err);
        socketRef.destroy();
      });
    });
    this.touchIdle();
  }

  private wake(): void {
    const list = this.waiters;
    this.waiters = [];
    for (const waiter of list) waiter();
  }

  private async readLineWithTimeout(timeoutMs: number, signal?: AbortSignal): Promise<Buffer> {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      if (signal?.aborted) throw abortError();
      const nl = this.buffer.indexOf(0x0a);
      if (nl >= 0) {
        let line = this.buffer.subarray(0, nl);
        this.buffer = this.buffer.subarray(nl + 1);
        if (line.length > 0 && line[line.length - 1] === 0x0d) line = line.subarray(0, line.length - 1);
        const copy = Buffer.from(line);
        this.touchIdle();
        return copy;
      }
      if (this.failure !== undefined) throw this.failure;
      if (this.closed) throw new Error('NNTP connection is closed');
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        const error = new Error(`NNTP response timed out after ${timeoutMs}ms`);
        try { this.socket?.destroy(); } catch { /* ignore */ }
        throw error;
      }
      await new Promise<void>((resolve, reject) => {
        let done = false;
        let onAbort: (() => void) | undefined;
        const cleanup = () => {
          clearTimeout(timer);
          if (onAbort !== undefined) signal?.removeEventListener('abort', onAbort);
        };
        const timer = setTimeout(() => {
          if (done) return;
          done = true;
          cleanup();
          reject(new Error(`NNTP response timed out after ${timeoutMs}ms`));
        }, remaining);
        onAbort = () => {
          if (done) return;
          done = true;
          cleanup();
          reject(abortError());
        };
        signal?.addEventListener('abort', onAbort, { once: true });
        this.waiters.push(() => {
          if (done) return;
          done = true;
          cleanup();
          resolve();
        });
      });
    }
  }

  private async writeLine(socket: Socket, line: string, signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) throw abortError();
    await new Promise<void>((resolve, reject) => {
      let done = false;
      let onAbort: (() => void) | undefined;
      const finish = (error?: Error) => {
        if (done) return;
        done = true;
        if (onAbort !== undefined) signal?.removeEventListener('abort', onAbort);
        if (error) reject(error);
        else resolve();
      };
      onAbort = () => finish(abortError());
      signal?.addEventListener('abort', onAbort, { once: true });
      socket.write(`${line}\r\n`, (error) => finish(error ?? undefined));
    });
  }

  private serialize<T>(operation: () => Promise<T>): Promise<T> {
    const run = this.chain.then(operation, operation);
    this.chain = run.then(() => undefined, () => undefined);
    return run;
  }

  /** Send one NNTP command and read its (possibly multi-line) response. */
  async command(line: string, multiline = false, signal?: AbortSignal): Promise<NntpResponse> {
    return this.serialize(async () => {
      if (signal?.aborted) throw abortError();
      await this.ensureConnected(signal);
      const socket = this.socket;
      if (socket === undefined) throw new Error('NNTP socket missing');
      this.touchIdle();
      await this.writeLine(socket, line, signal);
      const first = await this.readLineWithTimeout(this.options.timeoutMs, signal);
      const text = first.toString('utf8');
      const code = Number(text.slice(0, 3));
      if (!Number.isFinite(code)) {
        throw new Error(`Malformed NNTP response: ${text.slice(0, 120)}`);
      }
      const response: NntpResponse = { code, message: text.slice(4).trim() };
      if (multiline && text[0] >= '1' && text[0] <= '2') {
        const lines: string[] = [];
        for (;;) {
          if (signal?.aborted) throw abortError();
          const raw = await this.readLineWithTimeout(this.options.timeoutMs, signal);
          if (raw.length === 1 && raw[0] === 0x2e) break;
          let lineText = raw.toString('utf8');
          if (lineText.startsWith('..')) lineText = lineText.slice(1);
          lines.push(lineText);
          if (lines.length > 200_000) throw new Error('NNTP multi-line response exceeded safety limit');
        }
        response.lines = lines;
      }
      this.touchIdle();
      return response;
    });
  }

  /** Fetch a multi-line response as bytes, preserving content but joining lines with LF. */
  async commandRaw(line: string, multiline = true, signal?: AbortSignal): Promise<{ code: number; message: string; bytes: Buffer }> {
    return this.serialize(async () => {
      if (signal?.aborted) throw abortError();
      await this.ensureConnected(signal);
      const socket = this.socket;
      if (socket === undefined) throw new Error('NNTP socket missing');
      await this.writeLine(socket, line, signal);
      const first = await this.readLineWithTimeout(this.options.timeoutMs, signal);
      const text = first.toString('utf8');
      const code = Number(text.slice(0, 3));
      const message = text.slice(4).trim();
      if (!multiline || text[0] < '1' || text[0] > '2') return { code, message, bytes: Buffer.alloc(0) };
      const parts: Buffer[] = [];
      for (;;) {
        if (signal?.aborted) throw abortError();
        const raw = await this.readLineWithTimeout(this.options.timeoutMs, signal);
        if (raw.length === 1 && raw[0] === 0x2e) break;
        let lineBuffer = raw;
        if (raw.length >= 2 && raw[0] === 0x2e && raw[1] === 0x2e) lineBuffer = raw.subarray(1);
        parts.push(lineBuffer);
        parts.push(Buffer.from('\n'));
        if (parts.length > 100_000) throw new Error('NNTP article exceeded safety limit');
      }
      return { code, message, bytes: Buffer.concat(parts) };
    });
  }

  async close(): Promise<void> {
    this.clearIdle();
    const socket = this.socket;
    this.socket = undefined;
    this.closed = true;
    if (socket !== undefined) {
      try { socket.end('QUIT\r\n'); } catch { /* ignore */ }
      try { socket.destroy(); } catch { /* ignore */ }
    }
  }
}
