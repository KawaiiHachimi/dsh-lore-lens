import {migrateMailboxFilter, migrateQuery} from '../shared/query-syntax.js';
/** Local-first persistent store for Lore Lens (settings, index, mails, flags, views, cache). */
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, readdirSync, statSync, rmSync, unlinkSync, createWriteStream } from 'node:fs';
import { mkdir, readFile, writeFile, rename, rm, readdir, stat, unlink } from 'node:fs/promises';
import { gzip, gunzip, gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { homedir } from 'node:os';
import type {
  CacheStats,
  FollowUpPromptPreset,
  FollowUpPromptScope,
  KnownList,
  MailFlags,
  MailSummary,
  ParsedMail,
  ProviderSelection,
  RevisionsView,
  SavedView,
  SeriesActivity,
  Settings,
  SyncStatus,
  ThreadView,
  UiPrefs,
} from '../shared/types.js';
import { normalizeMsgIdKey, sha256Hex, sha1Hex } from './mail/encoding.js';
import { parseRawMail, unwrapLoreMail, MAIL_PARSE_VERSION } from './mail/parser.js';
import { buildThreadIndex, buildThreadView } from './mail/thread.js';
import { resolveSeries, type SeriesGroup, type SeriesResolution } from './mail/series.js';

export interface StoreConfig {
  dataDir?: string;
}

export interface KnownListInfo {
  name: string;
  description: string;
}

export const KNOWN_LISTS: KnownListInfo[] = [
  { name: 'lkml', description: 'Linux Kernel Mailing List (linux-kernel)' },
  { name: 'linux-block', description: 'Block layer and storage drivers' },
  { name: 'amd-gfx', description: 'AMD GPU driver (amdgpu/radeon)' },
  { name: 'dri-devel', description: 'Direct Rendering Infrastructure / DRM' },
  { name: 'intel-gfx', description: 'Intel graphics driver (i915/xe)' },
  { name: 'nouveau', description: 'Nouveau open NVIDIA driver' },
  { name: 'netdev', description: 'Networking subsystem' },
  { name: 'bpf', description: 'Linux BPF' },
  { name: 'linux-fsdevel', description: 'Filesystems development' },
  { name: 'linux-mm', description: 'Memory management' },
  { name: 'linux-btrfs', description: 'Btrfs filesystem' },
  { name: 'linux-xfs', description: 'XFS filesystem' },
  { name: 'linux-ext4', description: 'Ext4 filesystem' },
  { name: 'linux-nfs', description: 'NFS client and server' },
  { name: 'linux-nvme', description: 'NVMe drivers' },
  { name: 'linux-scsi', description: 'SCSI subsystem' },
  { name: 'linux-rdma', description: 'RDMA / InfiniBand' },
  { name: 'linux-media', description: 'V4L/DVB media subsystem' },
  { name: 'linux-input', description: 'Input subsystem' },
  { name: 'linux-usb', description: 'USB subsystem' },
  { name: 'linux-pm', description: 'Power management' },
  { name: 'linux-acpi', description: 'ACPI subsystem' },
  { name: 'linux-pci', description: 'PCI subsystem' },
  { name: 'linux-gpio', description: 'GPIO subsystem' },
  { name: 'linux-spi', description: 'SPI subsystem' },
  { name: 'linux-i2c', description: 'I2C subsystem' },
  { name: 'linux-mmc', description: 'MMC/SD subsystem' },
  { name: 'linux-mtd', description: 'Memory technology devices' },
  { name: 'linux-arm-msm', description: 'Qualcomm ARM/MSM platforms' },
  { name: 'linux-arm-kernel', description: 'Linux ARM architecture' },
  { name: 'linux-riscv', description: 'RISC-V architecture' },
  { name: 'linux-rockchip', description: 'Rockchip platforms' },
  { name: 'linux-samsung-soc', description: 'Samsung SoC platforms' },
  { name: 'linux-tegra', description: 'NVIDIA Tegra platforms' },
  { name: 'linux-mediatek', description: 'MediaTek platforms' },
  { name: 'linux-wireless', description: 'Wireless networking' },
  { name: 'linux-bluetooth', description: 'Bluetooth subsystem' },
  { name: 'linux-sound', description: 'ALSA / sound subsystem' },
  { name: 'alsa-devel', description: 'ALSA development' },
  { name: 'virtualization', description: 'KVM and virtualization' },
  { name: 'kvm', description: 'Kernel-based Virtual Machine' },
  { name: 'xen-devel', description: 'Xen development' },
  { name: 'rust-for-linux', description: 'Rust for Linux' },
  { name: 'linux-hardening', description: 'Kernel hardening' },
  { name: 'linux-security-module', description: 'Linux security modules' },
  { name: 'linux-crypto', description: 'Kernel cryptography' },
  { name: 'platform-driver-x86', description: 'x86 platform drivers' },
  { name: 'io-uring', description: 'io_uring subsystem' },
  { name: 'cgroups', description: 'Control groups' },
  { name: 'live-patching', description: 'Kernel live patching' },
];

export const DEFAULT_USER_AGENT = 'dsh-lore-lens/0.2 (Linux kernel mailing list reader)';

function gzipAsync(data: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    gzip(data, (error, result) => (error ? reject(error) : resolve(result)));
  });
}

function gunzipAsync(data: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    gunzip(data, (error, result) => (error ? reject(error) : resolve(result)));
  });
}

export function defaultSettings(): Settings {
  return {
    version: 1,
    primarySource: 'auto',
    fallbackSource: 'lore-http',
    http: {
      baseUrl: 'https://lore.kernel.org',
      userAgent: DEFAULT_USER_AGENT,
      timeoutMs: 15_000,
      minIntervalMs: 350,
    },
    nntp: {
      host: 'nntp.lore.kernel.org',
      port: 119,
      tls: false,
      timeoutMs: 15_000,
      minIntervalMs: 120,
    },
    syncIntervalMinutes: 5,
    autoSync: true,
    pageSize: 50,
    initialPageSize: 50,
    watchedLists: ['linux-pm', 'amd-gfx', 'linux-block', 'netdev'],
    listMode: 'topic',
    diffMode: 'unified',
    hideBots: false,
    loadRemoteImages: false,
    markReadOnOpen: true,
    showLeftEntry: true,
    showRightEntry: true,
    autoTranslate: false,
    autoTranslateLetter: false,
    autoTranslateThread: false,
    autoAiAnalysis: false,
    locale: 'auto',
    aiProvider: '',
    aiModel: '',
    aiLanguage: 'auto',
    aiReasoningEffort: 'low',
    aiContextBudget: 24_000,
    translationProvider: '',
    translationModel: '',
    translationReasoningEffort: 'low',
    showFollowUpSuggestions: true,
  };
}

export interface CursorRecord {
  providerId: string;
  cursor?: string;
  done: boolean;
  lastSeq?: number;
  updatedAt: number;
}

export interface SyncState {
  cursors: Record<string, CursorRecord>;
  lastSyncAt?: number;
  lastError?: string;
  pendingNew: string[];
  newPerList: Record<string, number>;
  rateLimited?: boolean;
}

interface AiCacheRecord {
  key: string;
  contentHash: string;
  mailId: string;
  action: string;
  scope: string;
  provider: string;
  model: string;
  language: string;
  text: string;
  createdAt: number;
  contextChars: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function atomicWriteJsonSync(file: string, data: unknown): void {
  const tmp = `${file}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
  writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  renameSync(tmp, file);
}

async function atomicWriteJson(file: string, data: unknown): Promise<void> {
  const tmp = `${file}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
  await writeFile(tmp, JSON.stringify(data), 'utf8');
  await rename(tmp, file);
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeProviderSelection(value: unknown, fallback: ProviderSelection, allowNone: boolean): ProviderSelection {
  if (value === 'auto' || value === 'lore-http' || value === 'lore-nntp' || (allowNone && value === 'none')) return value;
  return fallback;
}

export function sanitizeSettingsInput(input: unknown, current: Settings): Settings {
  const base = { ...defaultSettings(), ...current };
  if (!isRecord(input)) return base;
  const next: Settings = {
    ...base,
    version: base.version,
  };
  if (input.primarySource !== undefined) next.primarySource = sanitizeProviderSelection(input.primarySource, base.primarySource, false);
  if (input.fallbackSource !== undefined) next.fallbackSource = sanitizeProviderSelection(input.fallbackSource, base.fallbackSource, true);
  if (isRecord(input.http)) {
    const http = input.http;
    next.http = {
      baseUrl: typeof http.baseUrl === 'string' && /^https?:\/\//i.test(http.baseUrl.trim()) ? http.baseUrl.trim().replace(/\/+$/, '') : base.http.baseUrl,
      userAgent: typeof http.userAgent === 'string' && http.userAgent.trim() !== '' ? http.userAgent.trim().slice(0, 300) : base.http.userAgent,
      timeoutMs: clampNumber(http.timeoutMs, 2_000, 120_000, base.http.timeoutMs),
      minIntervalMs: clampNumber(http.minIntervalMs, 100, 10_000, base.http.minIntervalMs),
    };
  }
  if (isRecord(input.nntp)) {
    const nntp = input.nntp;
    next.nntp = {
      host: typeof nntp.host === 'string' && nntp.host.trim() !== '' ? nntp.host.trim() : base.nntp.host,
      port: Math.round(clampNumber(nntp.port, 1, 65_535, base.nntp.port)),
      tls: typeof nntp.tls === 'boolean' ? nntp.tls : base.nntp.tls,
      timeoutMs: clampNumber(nntp.timeoutMs, 2_000, 120_000, base.nntp.timeoutMs),
      minIntervalMs: clampNumber(nntp.minIntervalMs, 50, 10_000, base.nntp.minIntervalMs),
    };
  }
  if (input.syncIntervalMinutes !== undefined) next.syncIntervalMinutes = clampNumber(input.syncIntervalMinutes, 1, 1440, base.syncIntervalMinutes);
  if (typeof input.autoSync === 'boolean') next.autoSync = input.autoSync;
  if (input.pageSize !== undefined) next.pageSize = Math.round(clampNumber(input.pageSize, 20, 200, base.pageSize));
  if (input.initialPageSize !== undefined) next.initialPageSize = Math.round(clampNumber(input.initialPageSize, 20, 200, base.initialPageSize));
  if (Array.isArray(input.watchedLists)) {
    const lists = [
      ...new Set(
        input.watchedLists
          .filter((item): item is string => typeof item === 'string')
          .map(item => item.trim().toLowerCase().replace(/[^a-z0-9._+-]/g, ''))
          .filter(Boolean),
      ),
    ].slice(0, 20);
    if (lists.length > 0) next.watchedLists = lists;
  }
  if (input.listMode === 'topic' || input.listMode === 'mail' || input.listMode === 'patch') next.listMode = input.listMode;
  if (input.diffMode === 'unified' || input.diffMode === 'split') next.diffMode = input.diffMode;
  if (typeof input.hideBots === 'boolean') next.hideBots = input.hideBots;
  if (typeof input.loadRemoteImages === 'boolean') next.loadRemoteImages = input.loadRemoteImages;
  if (typeof input.markReadOnOpen === 'boolean') next.markReadOnOpen = input.markReadOnOpen;
  if (typeof input.showLeftEntry === 'boolean') next.showLeftEntry = input.showLeftEntry;
  if (typeof input.showRightEntry === 'boolean') next.showRightEntry = input.showRightEntry;
  if (typeof input.autoTranslate === 'boolean') next.autoTranslate = input.autoTranslate;
  if (typeof input.autoTranslateLetter === 'boolean') next.autoTranslateLetter = input.autoTranslateLetter;
  if (typeof input.autoTranslateThread === 'boolean') next.autoTranslateThread = input.autoTranslateThread;
  if (typeof input.autoAiAnalysis === 'boolean') next.autoAiAnalysis = input.autoAiAnalysis;
  if (!next.showLeftEntry && !next.showRightEntry) {
    // Keep at least one entry so the plugin UI remains reachable.
    if (base.showLeftEntry !== false) next.showLeftEntry = true;
    else next.showRightEntry = true;
  }
  if (input.locale === 'auto' || input.locale === 'zh' || input.locale === 'en') next.locale = input.locale;
  if (typeof input.aiProvider === 'string') next.aiProvider = input.aiProvider.trim();
  if (typeof input.aiModel === 'string') next.aiModel = input.aiModel.trim();
  if (typeof input.translationProvider === 'string') next.translationProvider = input.translationProvider.trim();
  if (typeof input.translationModel === 'string') next.translationModel = input.translationModel.trim();
  if (input.aiLanguage === 'auto' || input.aiLanguage === 'zh' || input.aiLanguage === 'en') next.aiLanguage = input.aiLanguage;
  if (input.aiReasoningEffort === 'low' || input.aiReasoningEffort === 'medium' || input.aiReasoningEffort === 'high') {
    next.aiReasoningEffort = input.aiReasoningEffort;
  }
  if (
    input.translationReasoningEffort === 'low' ||
    input.translationReasoningEffort === 'medium' ||
    input.translationReasoningEffort === 'high'
  ) {
    next.translationReasoningEffort = input.translationReasoningEffort;
  }
  if (typeof input.showFollowUpSuggestions === 'boolean') {
    next.showFollowUpSuggestions = input.showFollowUpSuggestions;
  }
  if ('followUpPrompts' in input) {
    if (input.followUpPrompts === null) {
      delete next.followUpPrompts;
    } else if (Array.isArray(input.followUpPrompts)) {
      const scopes = new Set<FollowUpPromptScope>(['mail', 'patch', 'discuss', 'series', 'thread', 'file']);
      const seen = new Set<string>();
      const prompts: FollowUpPromptPreset[] = [];
      for (const item of input.followUpPrompts) {
        if (!isRecord(item)) continue;
        const text = typeof item.text === 'string' ? item.text.trim().slice(0, 240) : '';
        const scope = typeof item.scope === 'string' && scopes.has(item.scope as FollowUpPromptScope)
          ? item.scope as FollowUpPromptScope
          : undefined;
        if (text === '' || scope === undefined) continue;
        let id = typeof item.id === 'string' && item.id.trim() !== ''
          ? item.id.trim().slice(0, 80)
          : `prompt-${prompts.length + 1}`;
        while (seen.has(id)) id = `${id.slice(0, 70)}-${prompts.length + 1}`;
        seen.add(id);
        prompts.push({ id, scope, text, visible: item.visible !== false });
        if (prompts.length >= 100) break;
      }
      next.followUpPrompts = prompts;
    }
  }
  if (input.aiContextBudget !== undefined) next.aiContextBudget = Math.round(clampNumber(input.aiContextBudget, 4_000, 200_000, base.aiContextBudget));
  if (next.primarySource === 'lore-nntp' && next.fallbackSource === 'lore-nntp') next.fallbackSource = 'lore-http';
  return next;
}

export class Store {
  readonly dataDir: string;
  private settingsPath: string;
  private flagsPath: string;
  private viewsPath: string;
  private uiPath: string;
  private syncPath: string;
  private indexPath: string;
  private indexPathGz: string;
  private mailsDir: string;
  private rawDir: string;
  private aiDir: string;

  private settings: Settings;
  private flags: MailFlags = { favorite: {}, read: {}, watch: {} };
  private customViews: SavedView[] = [];
  private ui: UiPrefs = {};
  private sync: SyncState = { cursors: {}, pendingNew: [], newPerList: {} };
  private summaries = new Map<string, MailSummary>();
  private parsedCache = new Map<string, ParsedMail>();
  private parsedCacheOrder: string[] = [];

  private dirty = false;
  private derivedThread: ReturnType<typeof buildThreadIndex> | undefined;
  private derivedSeries: SeriesResolution | undefined;
  private indexSaveTimer: ReturnType<typeof setTimeout> | undefined;
  private indexWriteChain: Promise<void> = Promise.resolve();
  private indexVersion = 0;
  private disposed = false;
  private indexReady = false;
  private readonly indexLoad: Promise<void>;

  constructor(config: StoreConfig = {}) {
    const home = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh');
    const configured = config.dataDir && config.dataDir.trim() !== '' ? config.dataDir.trim() : '';
    let base: string;
    if (configured !== '') {
      base = configured;
    } else {
      const legacy = join(home, 'lore-radar');
      const current = join(home, 'lore-lens');
      if (!existsSync(current) && existsSync(legacy)) {
        try {
          renameSync(legacy, current);
        } catch {
          // Keep reading the legacy directory if it cannot be moved.
        }
      }
      base = existsSync(current) || !existsSync(legacy) ? current : legacy;
    }
    this.dataDir = base;
    this.settingsPath = join(base, 'settings.json');
    this.flagsPath = join(base, 'flags.json');
    this.viewsPath = join(base, 'views.json');
    this.uiPath = join(base, 'ui.json');
    this.syncPath = join(base, 'sync.json');
    this.indexPath = join(base, 'index.json');
    this.indexPathGz = join(base, 'index.json.gz');
    this.mailsDir = join(base, 'mails');
    this.rawDir = join(base, 'raw');
    this.aiDir = join(base, 'ai-cache');
    mkdirSync(base, { recursive: true });
    mkdirSync(this.mailsDir, { recursive: true });
    mkdirSync(this.rawDir, { recursive: true });
    mkdirSync(this.aiDir, { recursive: true });
    this.settings = this.loadSettings();
    this.loadSmallFiles();
    this.indexLoad = this.loadIndexAsync();
    this.loadAiRecordsLazy();
  }

  private loadJson(file: string): unknown {
    if (!existsSync(file)) return undefined;
    try {
      return JSON.parse(readFileSync(file, 'utf8'));
    } catch {
      return undefined;
    }
  }

  readCatalog(baseUrl: string): { entries: KnownList[]; updatedAt: number } | undefined {
    const data = this.loadJson(join(this.dataDir, 'catalog-' + sha256Hex(baseUrl) + '.json'));
    if (!isRecord(data) || !Array.isArray(data.entries) || typeof data.updatedAt !== 'number') return;
    const entries = data.entries.filter((e): e is KnownList =>
      isRecord(e) && typeof e.name === 'string' && typeof e.description === 'string');
    if (entries.length) return { entries, updatedAt: data.updatedAt };
  }

  saveCatalog(baseUrl: string, entries: KnownList[], updatedAt: number): void {
    atomicWriteJsonSync(join(this.dataDir, 'catalog-' + sha256Hex(baseUrl) + '.json'), { entries, updatedAt });
  }

  private loadSettings(): Settings {
    const defaults = defaultSettings();
    const stored = this.loadJson(this.settingsPath);
    if (!isRecord(stored)) return defaults;
    const merged = sanitizeSettingsInput(stored, defaults);
    return { ...merged, version: defaults.version };
  }

  private loadSmallFiles(): void {
    const flags = this.loadJson(this.flagsPath);
    if (isRecord(flags)) {
      const favorite = isRecord(flags.favorite) ? flags.favorite : {};
      for (const [key, value] of Object.entries(favorite)) if (typeof value === 'number') this.flags.favorite[key] = value;
      const read = isRecord(flags.read) ? flags.read : {};
      for (const [key, value] of Object.entries(read)) if (typeof value === 'number') this.flags.read[key] = value;
      const watch = isRecord(flags.watch) ? flags.watch : {};
      for (const [key, value] of Object.entries(watch)) if (typeof value === 'number') this.flags.watch[key] = value;
    }
    const views = this.loadJson(this.viewsPath);
    if (isRecord(views) && Array.isArray(views.custom)) {
      this.customViews = views.custom.filter((view): view is SavedView => isRecord(view) && typeof view.id === 'string' && typeof view.name === 'string' && typeof view.query === 'string');
    }
    const ui = this.loadJson(this.uiPath);
    if (isRecord(ui)) this.ui = {...ui,readFilter:migrateMailboxFilter(ui.readFilter),searchQuery:migrateQuery(typeof ui.searchQuery==='string'?ui.searchQuery:'')};
    const sync = this.loadJson(this.syncPath);
    if (isRecord(sync)) {
      this.sync = {
        cursors: isRecord(sync.cursors) ? sync.cursors as Record<string, CursorRecord> : {},
        ...(typeof sync.lastSyncAt === 'number' ? { lastSyncAt: sync.lastSyncAt } : {}),
        ...(typeof sync.lastError === 'string' ? { lastError: sync.lastError } : {}),
        pendingNew: Array.isArray(sync.pendingNew) ? sync.pendingNew.filter((id): id is string => typeof id === 'string') : [],
        newPerList: isRecord(sync.newPerList) ? sync.newPerList as Record<string, number> : {},
        ...(typeof sync.rateLimited === 'boolean' ? { rateLimited: sync.rateLimited } : {}),
      };
    }
  }

  private async loadIndexAsync(): Promise<void> {
    try {
      let raw: string | undefined;
      if (existsSync(this.indexPathGz)) {
        raw = (await gunzipAsync(await readFile(this.indexPathGz))).toString('utf8');
      } else if (existsSync(this.indexPath)) {
        raw = await readFile(this.indexPath, 'utf8');
      }
      if (raw !== undefined) {
        const stored: unknown = JSON.parse(raw);
        let version = 1;
        if (isRecord(stored)) {
          if (typeof stored.version === 'number') version = stored.version;
          const list = Array.isArray(stored.summaries) ? stored.summaries : [];
          for (const item of list) {
            if (!isRecord(item) || typeof item.id !== 'string' || typeof item.subject !== 'string') continue;
            const summary = item as unknown as MailSummary;
            const key = normalizeMsgIdKey(summary.id);
            if (key) this.summaries.set(key, summary);
          }
        }
        if (version < 2) {
          for (const summary of this.summaries.values()) {
            if (!summary.isCover || (summary.additions !== undefined && summary.deletions !== undefined)) continue;
            const rawPath = join(this.rawDir, `${sha1Hex(normalizeMsgIdKey(summary.id))}.eml`);
            if (!existsSync(rawPath)) continue;
            try {
              const parsed = parseRawMail(await readFile(rawPath), {
                list: summary.list,
                source: summary.source,
                idFallback: summary.id,
                dateFallback: summary.date,
                msgNumber: summary.msgNumber,
              });
              if (parsed.additions !== undefined || parsed.deletions !== undefined) {
                summary.additions = parsed.additions;
                summary.deletions = parsed.deletions;
              }
            } catch {
              // Leave a cover without stats if its raw mail is unavailable or unreadable.
            }
          }
        }
      }
    } catch {
      // Ignore a corrupt or unreadable index; a later sync can rebuild it.
    } finally {
      this.indexReady = true;
      this.dirty = true;
    }
  }

  /** Resolve once the persisted summary index has been loaded. */
  async ready(): Promise<void> {
    await this.indexLoad;
  }

  private loadAiRecordsLazy(): void {
    // Records are loaded on demand by getAiCache.
  }

  // ----- settings & small state -----

  getSettings(): Settings {
    return { ...this.settings, http: { ...this.settings.http }, nntp: { ...this.settings.nntp }, watchedLists: [...this.settings.watchedLists] };
  }

  updateSettings(input: unknown): Settings {
    this.settings = sanitizeSettingsInput(input, this.settings);
    atomicWriteJsonSync(this.settingsPath, this.settings);
    return this.getSettings();
  }

  getFlags(): MailFlags {
    return { favorite: { ...this.flags.favorite }, read: { ...this.flags.read }, watch: { ...this.flags.watch } };
  }

  private saveFlags(): void {
    atomicWriteJsonSync(this.flagsPath, this.flags);
  }

  private flagKey(id: string): string {
    return normalizeMsgIdKey(id) || id;
  }

  isFavorite(id: string): boolean {
    return this.flags.favorite[this.flagKey(id)] !== undefined;
  }

  setFavorite(id: string, value: boolean): void {
    this.setFlags('favorite', [id], value);
  }

  isRead(id: string): boolean {
    return this.flags.read[this.flagKey(id)] !== undefined;
  }

  setRead(id: string, value: boolean): void {
    this.setFlags('read', [id], value);
  }

  setFlags(kind: 'favorite' | 'read' | 'watch', ids: string[], value: boolean): void {
    const map = kind === 'favorite' ? this.flags.favorite : kind === 'read' ? this.flags.read : this.flags.watch;
    for (const id of ids) {
      const key = this.flagKey(id);
      if (!key) continue;
      if (value) map[key] = Date.now();
      else delete map[key];
    }
    this.saveFlags();
  }

  listViews(): SavedView[] {
    // Only records the user actually saved belong in this collection.
    return this.customViews.map(({builtin: _legacy, ...view})=>({...view,query:migrateQuery(view.query),readFilter:migrateMailboxFilter(view.readFilter)}));
  }

  saveView(input: Pick<SavedView, 'name'|'query'|'mode'|'scope'|'readFilter'> & { id?: string }): SavedView {
    const name = input.name.trim().slice(0, 80);
    const query = input.query.trim().slice(0, 2000);
    if (!name) throw new Error('View name is required');
    const id = input.id?.trim() || `view-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const view: SavedView = {
      id,
      name,
      query,
      scope:input.scope, readFilter:input.readFilter,
      ...(input.mode === undefined ? {} : { mode: input.mode }),
      createdAt: Date.now(),
    };
    const index = this.customViews.findIndex(item => item.id === id);
    if (index >= 0) this.customViews[index] = view;
    else this.customViews.push(view);
    atomicWriteJsonSync(this.viewsPath, { custom: this.customViews });
    return view;
  }

  removeView(id: string): boolean {
    const filtered = this.customViews.filter(view => view.id !== id);
    if (filtered.length === this.customViews.length) return false;
    this.customViews = filtered;
    atomicWriteJsonSync(this.viewsPath, { custom: this.customViews });
    return true;
  }

  getUi(): UiPrefs {
    return { ...this.ui };
  }

  updateUi(patch: unknown): UiPrefs {
    if (isRecord(patch)) {
      const next: UiPrefs = { ...this.ui };
      const str = (v: unknown, max = 300) => typeof v === 'string' ? v.slice(0, max) : undefined;
      if ('selectedId' in patch) next.selectedId = str(patch.selectedId);
      if ('selectedList' in patch) next.selectedList = str(patch.selectedList, 120);
      if (patch.listMode === 'topic' || patch.listMode === 'mail' || patch.listMode === 'patch') next.listMode = patch.listMode;
      if (patch.diffMode === 'unified' || patch.diffMode === 'split') next.diffMode = patch.diffMode;
      if (typeof patch.listWidth === 'number' && Number.isFinite(patch.listWidth)) next.listWidth = Math.min(720, Math.max(240, Math.round(patch.listWidth)));
      if ('inboxWidth' in patch) {
        if (typeof patch.inboxWidth === 'number' && Number.isFinite(patch.inboxWidth) && patch.inboxWidth > 0) {
          next.inboxWidth = Math.min(520, Math.max(220, Math.round(patch.inboxWidth)));
        } else {
          delete next.inboxWidth;
        }
      }
      if ('aiWidth' in patch) {
        if (typeof patch.aiWidth === 'number' && Number.isFinite(patch.aiWidth) && patch.aiWidth > 0) {
          next.aiWidth = Math.min(480, Math.max(240, Math.round(patch.aiWidth)));
        } else {
          delete next.aiWidth;
        }
      }
      if (typeof patch.compact === 'boolean') next.compact = patch.compact;
      if (typeof patch.listCollapsed === 'boolean') next.listCollapsed = patch.listCollapsed;
      if ('readerTab' in patch) next.readerTab = str(patch.readerTab, 40);
      if (typeof patch.aiDocked === 'boolean') next.aiDocked = patch.aiDocked;
      if (typeof patch.aiExpanded === 'boolean') next.aiExpanded = patch.aiExpanded;
      if ('searchQuery' in patch) next.searchQuery = str(patch.searchQuery, 2000);
      if (patch.readFilter === 'all' || patch.readFilter === 'patch' || patch.readFilter === 'favorite' || patch.readFilter === 'unread' || patch.readFilter === 'watch') next.readFilter = patch.readFilter;
      if ('savedViewId' in patch) next.savedViewId = str(patch.savedViewId, 120);
      if (isRecord(patch.scrollPositions)) {
        const positions: Record<string, number> = {};
        for (const [key, value] of Object.entries(patch.scrollPositions)) {
          if (typeof value === 'number' && Number.isFinite(value)) positions[key.slice(0, 120)] = Math.max(0, value);
        }
        next.scrollPositions = positions;
      }
      this.ui = next;
      atomicWriteJsonSync(this.uiPath, this.ui);
    }
    return this.getUi();
  }

  // ----- summaries & mails -----

  getSummary(id: string): MailSummary | undefined {
    return this.summaries.get(normalizeMsgIdKey(id));
  }

  allSummaries(): MailSummary[] {
    this.ensureDerived();
    return [...this.summaries.values()];
  }

  summaryCount(): number {
    return this.summaries.size;
  }

  upsertSummaries(items: MailSummary[], options: { pending?: boolean } = {}): { added: MailSummary[]; updated: number } {
    const added: MailSummary[] = [];
    let updated = 0;
    for (const item of items) {
      const key = normalizeMsgIdKey(item.id);
      if (!key) continue;
      const existing = this.summaries.get(key);
      if (existing === undefined) {
        const copy: MailSummary = { ...item, id: item.id, references: [...item.references], ...(options.pending ? { pending: true } : {}) };
        this.summaries.set(key, copy);
        added.push(copy);
        this.dirty = true;
      } else if (!existing.fetched && !item.fetched) {
        // Merge summary metadata from overview/feed without losing richer fields.
        const merged: MailSummary = {
          ...existing,
          subject: existing.subject || item.subject,
          baseSubject: existing.baseSubject || item.baseSubject,
          fromName: existing.fromName || item.fromName,
          fromEmail: existing.fromEmail || item.fromEmail,
          date: existing.date || item.date,
          inReplyTo: existing.inReplyTo ?? item.inReplyTo,
          references: existing.references.length >= item.references.length ? existing.references : item.references,
          bytes: existing.bytes ?? item.bytes,
          lines: existing.lines ?? item.lines,
          msgNumber: existing.msgNumber ?? item.msgNumber,
          excerpt: existing.excerpt && existing.excerpt.length >= (item.excerpt?.length ?? 0) ? existing.excerpt : item.excerpt,
          list: existing.list || item.list,
          isPatch: existing.isPatch || item.isPatch,
          isCover: existing.isCover || item.isCover,
          type: existing.type !== 'discuss' ? existing.type : item.type,
          patchVersion: existing.patchVersion ?? item.patchVersion,
          patchIndex: existing.patchIndex ?? item.patchIndex,
          patchTotal: existing.patchTotal ?? item.patchTotal,
          isBot: existing.isBot || item.isBot,
          files: existing.files ?? item.files,
          additions: existing.additions ?? item.additions,
          deletions: existing.deletions ?? item.deletions,
          hasDiff: existing.hasDiff ?? item.hasDiff,
        };
        this.summaries.set(key, merged);
        updated += 1;
        this.dirty = true;
      } else if (existing.fetched && !item.fetched) {
        // Never downgrade a fetched mail with a feed duplicate.
        updated += 1;
      }
    }
    if (added.length > 0 || updated > 0) this.scheduleIndexSave();
    return { added, updated };
  }

  markPending(ids: string[], perList?: Record<string, number>): void {
    const pendingSet = new Set(this.sync.pendingNew.map(normalizeMsgIdKey));
    for (const id of ids) {
      const key = normalizeMsgIdKey(id);
      const summary = this.summaries.get(key);
      if (summary !== undefined) {
        summary.pending = true;
        pendingSet.add(key);
      }
    }
    this.sync.pendingNew = [...pendingSet];
    if (perList) {
      for (const [list, count] of Object.entries(perList)) {
        this.sync.newPerList[list] = (this.sync.newPerList[list] ?? 0) + count;
      }
    }
    this.saveSync();
    this.scheduleIndexSave();
  }

  applyPendingNew(): string[] {
    const ids = [...this.sync.pendingNew];
    for (const key of ids) {
      const summary = this.summaries.get(key);
      if (summary !== undefined) delete summary.pending;
    }
    this.sync.pendingNew = [];
    this.sync.newPerList = {};
    this.saveSync();
    this.scheduleIndexSave();
    return ids;
  }

  pendingCount(): number {
    return this.sync.pendingNew.length;
  }

  private toSummary(mail: ParsedMail, existing?: MailSummary): MailSummary {
    const {
      bodyText: _bodyText, bodyHtml: _bodyHtml, bodyFormat: _bodyFormat, mime: _mime, patch: _patch,
      parserVersion: _parserVersion, rawHeaders: _rawHeaders, archiveNote: _archiveNote, hash: _hash, fetchedAt: _fetchedAt, ...summary
    } = mail;
    const files = mail.patch.isPatch ? mail.patch.files.map(file => file.path) : undefined;
    return {
      ...summary,
      list: summary.list || existing?.list || '',
      msgNumber: summary.msgNumber ?? existing?.msgNumber,
      references: [...(summary.references ?? [])],
      inReplyTo: summary.inReplyTo ?? existing?.inReplyTo,
      pending: existing?.pending,
      fetched: true,
      ...(files === undefined ? {} : { files }),
      additions: mail.patch.isPatch ? mail.patch.additions : mail.additions,
      deletions: mail.patch.isPatch ? mail.patch.deletions : mail.deletions,
      hasDiff: mail.patch.isPatch ? true : undefined,
    };
  }

  async upsertParsedMail(mail: ParsedMail, rawBytes?: Buffer): Promise<MailSummary> {
    const key = normalizeMsgIdKey(mail.id);
    const existing = this.summaries.get(key);
    const summary = this.toSummary(mail, existing);
    // Clean undefined values so JSON stays small.
    for (const field of Object.keys(summary) as Array<keyof MailSummary>) {
      if (summary[field] === undefined) delete summary[field];
    }
    this.summaries.set(key, summary);
    this.dirty = true;
    const hash = sha1Hex(key);
    await atomicWriteJson(join(this.mailsDir, `${hash}.json`), mail);
    if (rawBytes !== undefined) {
      const rawPath = join(this.rawDir, `${hash}.eml`);
      const tmp = `${rawPath}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
      await writeFile(tmp, rawBytes);
      await rename(tmp, rawPath);
    }
    this.parsedCache.set(key, mail);
    this.parsedCacheOrder.push(key);
    this.trimParsedCache();
    this.scheduleIndexSave();
    return summary;
  }

  async getParsedMail(id: string): Promise<ParsedMail | undefined> {
    const key = normalizeMsgIdKey(id);
    if (this.parsedCache.has(key)) {
      const value = this.parsedCache.get(key)!;
      // refresh LRU order
      this.parsedCacheOrder = this.parsedCacheOrder.filter(item => item !== key);
      this.parsedCacheOrder.push(key);
      return value;
    }
    const file = join(this.mailsDir, `${sha1Hex(key)}.json`);
    if (!existsSync(file)) return undefined;
    try {
      const parsed = JSON.parse(await readFile(file, 'utf8')) as ParsedMail;
      if ((parsed.parserVersion ?? 0) < MAIL_PARSE_VERSION && (parsed.patch?.isPatch || parsed.isCover)) {
        const raw = await this.getRawMail(id);
        if (raw) {
          const repaired = parseRawMail(raw, { list: parsed.list, source: parsed.source, idFallback: parsed.id, dateFallback: parsed.date, msgNumber: parsed.msgNumber });
          await this.upsertParsedMail(repaired);
          return repaired;
        }
      }
      this.parsedCache.set(key, parsed);
      this.parsedCacheOrder.push(key);
      this.trimParsedCache();
      return parsed;
    } catch {
      return undefined;
    }
  }

  private trimParsedCache(): void {
    while (this.parsedCacheOrder.length > 60) {
      const oldest = this.parsedCacheOrder.shift();
      if (oldest !== undefined) this.parsedCache.delete(oldest);
    }
  }

  async getRawMail(id: string): Promise<Buffer | undefined> {
    const key = normalizeMsgIdKey(id);
    const file = join(this.rawDir, `${sha1Hex(key)}.eml`);
    if (!existsSync(file)) return undefined;
    try {
      return unwrapLoreMail(await readFile(file), id);
    } catch {
      return undefined;
    }
  }

  async hasRawMail(id: string): Promise<boolean> {
    return existsSync(join(this.rawDir, `${sha1Hex(normalizeMsgIdKey(id))}.eml`));
  }

  // ----- derived index (threads, series, revisions) -----

  private ensureDerived(): void {
    if (!this.dirty && this.derivedThread !== undefined && this.derivedSeries !== undefined) return;
    const all = [...this.summaries.values()];
    this.derivedThread = buildThreadIndex(all);
    this.derivedSeries = resolveSeries(all);
    for (const [key, summary] of this.summaries) {
      const seriesKey = this.derivedSeries.seriesKeyById.get(key);
      if (seriesKey) summary.seriesKey = seriesKey;
      else if (seriesKey === '') delete summary.seriesKey;
    }
    this.dirty = false;
  }

  threadViewFor(id: string, options: { source?: ThreadView['source']; hasMoreRemote?: boolean } = {}): ThreadView | undefined {
    this.ensureDerived();
    return buildThreadView(this.derivedThread!, id, options);
  }

  replyCount(id: string): number {
    this.ensureDerived();
    return this.derivedThread?.repliesOf.get(normalizeMsgIdKey(id)) ?? 0;
  }

  rootId(id: string): string {
    this.ensureDerived();
    const key = normalizeMsgIdKey(id);
    const rootKey = this.derivedThread?.rootOf.get(key) ?? key;
    return this.summaries.get(rootKey)?.id ?? id;
  }

  isDescendantOrSelf(ancestorId: string, id: string): boolean {
    this.ensureDerived();
    const anc = normalizeMsgIdKey(ancestorId);
    let cursor: string | undefined = normalizeMsgIdKey(id);
    let guard = 0;
    while (cursor !== undefined && guard < 200) {
      if (cursor === anc) return true;
      cursor = this.derivedThread?.parentOf.get(cursor);
      guard += 1;
    }
    return false;
  }

  seriesGroupFor(id: string): SeriesGroup | undefined {
    this.ensureDerived();
    const key = normalizeMsgIdKey(id);
    const summary = this.summaries.get(key);
    const seriesKey = summary?.seriesKey ?? this.derivedSeries?.seriesKeyById.get(key);
    if (!seriesKey) return undefined;
    return this.derivedSeries?.groups.get(seriesKey);
  }

  seriesPartsFor(id: string): MailSummary[] {
    const group = this.seriesGroupFor(id);
    if (group === undefined) return [];
    return [...group.parts];
  }

  revisionsFor(id: string): RevisionsView | undefined {
    this.ensureDerived();
    const key = normalizeMsgIdKey(id);
    const direct = this.derivedSeries?.revisionsByKey.get(key);
    if (direct !== undefined) return direct;
    const summary = this.summaries.get(key);
    if (summary?.seriesKey) {
      return this.derivedSeries?.revisionsByKey.get(summary.seriesKey);
    }
    return undefined;
  }

  favoriteSeriesActivity(anchor: MailSummary, hideBots: boolean): SeriesActivity | undefined {
    if (!anchor.isPatch) return;
    const version = anchor.patchVersion ?? 1;
    const revisions = this.revisionsFor(anchor.id);
    const linked = revisions?.confidence === 'high' ? revisions.items : [];
    // Multiple submissions with the same version number do not identify a unique revision.
    const counts = new Map<number, number>();
    for (const r of linked) counts.set(r.version ?? 1, (counts.get(r.version ?? 1) ?? 0) + 1);
    const unique = linked.filter((r) => counts.get(r.version ?? 1) === 1);
    const base = unique.find((r) => (r.version ?? 1) === version);
    const newer = base ? unique.filter((r) => (r.version ?? 1) > version) : [];
    const latest = newer.at(-1);
    const activity: SeriesActivity = {};
    if (latest && base)
      activity.revision = { id: latest.id, title: latest.subject, version: latest.version!, compareFrom: base.id };

    const queue: string[] = [];
    for (const id of [anchor.id, ...newer.map((r) => r.id)]) {
      queue.push(normalizeMsgIdKey(id));
      for (const part of this.seriesPartsFor(id)) queue.push(normalizeMsgIdKey(part.id));
    }
    const seen = new Set<string>();
    let reply: MailSummary | undefined;
    for (let i = 0; i < queue.length; i++) {
      const key = queue[i];
      if (seen.has(key)) continue;
      seen.add(key);
      for (const child of this.derivedThread?.childrenOf.get(key) ?? []) {
        const m = this.getSummary(child);
        if (!m || m.isPatch) continue;
        queue.push(child);
        if (m.date < anchor.date || (hideBots && (m.isBot || m.type === 'ci'))) continue;
        if (!reply || m.date > reply.date || (m.date === reply.date && m.id > reply.id)) reply = m;
      }
    }
    if (reply) activity.reply = { id: reply.id, title: reply.baseSubject || reply.subject,
      author: reply.fromName || reply.fromEmail, excerpt: reply.excerpt?.slice(0, 180) };
    return activity.revision || activity.reply ? activity : undefined;
  }

  seriesGroupEntries(): SeriesGroup[] {
    this.ensureDerived();
    return [...(this.derivedSeries?.groups.values() ?? [])];
  }

  // ----- sync state -----

  getSyncState(): SyncState {
    return {
      cursors: JSON.parse(JSON.stringify(this.sync.cursors)) as Record<string, CursorRecord>,
      ...(this.sync.lastSyncAt === undefined ? {} : { lastSyncAt: this.sync.lastSyncAt }),
      ...(this.sync.lastError === undefined ? {} : { lastError: this.sync.lastError }),
      pendingNew: [...this.sync.pendingNew],
      newPerList: { ...this.sync.newPerList },
      ...(this.sync.rateLimited === undefined ? {} : { rateLimited: this.sync.rateLimited }),
    };
  }

  getSyncStatus(running: boolean, phase: string): SyncStatus {
    const pending = this.pendingCount();
    return {
      running,
      phase,
      ...(this.sync.lastSyncAt === undefined ? {} : { lastSyncAt: this.sync.lastSyncAt }),
      ...(this.sync.lastError === undefined ? {} : { lastError: this.sync.lastError }),
      pendingNew: pending,
      cursors: JSON.parse(JSON.stringify(this.sync.cursors)) as Record<string, CursorRecord>,
      newPerList: { ...this.sync.newPerList },
      ...(this.sync.rateLimited === undefined ? {} : { rateLimited: this.sync.rateLimited }),
    };
  }

  getCursor(list: string): CursorRecord | undefined {
    return this.sync.cursors[list];
  }

  setCursor(list: string, record: CursorRecord): void {
    this.sync.cursors[list] = record;
    this.saveSync();
  }

  resetCursor(list: string): void {
    delete this.sync.cursors[list];
    this.saveSync();
  }

  setSyncMeta(meta: { lastSyncAt?: number; lastError?: string; rateLimited?: boolean }): void {
    if (meta.lastSyncAt !== undefined) this.sync.lastSyncAt = meta.lastSyncAt;
    if (meta.lastError !== undefined) {
      if (meta.lastError === '') delete this.sync.lastError;
      else this.sync.lastError = meta.lastError;
    }
    if (meta.rateLimited !== undefined) this.sync.rateLimited = meta.rateLimited;
    this.saveSync();
  }

  private saveSync(): void {
    atomicWriteJsonSync(this.syncPath, this.sync);
  }

  // ----- index persistence -----

  private scheduleIndexSave(): void {
    if (this.disposed) return;
    if (this.indexSaveTimer !== undefined) return;
    this.indexSaveTimer = setTimeout(() => {
      this.indexSaveTimer = undefined;
      void this.saveIndex();
    }, 400);
    this.indexSaveTimer.unref?.();
  }

  async saveIndex(): Promise<void> {
    if (!this.indexReady) await this.ready();
    if (this.disposed) return;
    const version = ++this.indexVersion;
    const payload = { version: 2, summaries: [...this.summaries.values()] };
    const chain = this.indexWriteChain.then(async () => {
      if (version < this.indexVersion) return;
      await this.atomicWriteIndex(payload);
    });
    this.indexWriteChain = chain.catch(() => undefined);
    await chain;
  }

  async flush(): Promise<void> {
    if (!this.indexReady) await this.ready();
    if (this.disposed) return;
    if (this.indexSaveTimer !== undefined) {
      clearTimeout(this.indexSaveTimer);
      this.indexSaveTimer = undefined;
    }
    await this.saveIndex();
    await this.indexWriteChain;
  }

  // ----- AI cache -----

  async getAiCache(key: string): Promise<AiCacheRecord | undefined> {
    const file = join(this.aiDir, `${sha256Hex(key)}.json`);
    if (!existsSync(file)) return undefined;
    try {
      const record = JSON.parse(await readFile(file, 'utf8')) as AiCacheRecord;
      if (record.key !== key) return undefined;
      return record;
    } catch {
      return undefined;
    }
  }

  async setAiCache(record: AiCacheRecord): Promise<void> {
    await atomicWriteJson(join(this.aiDir, `${sha256Hex(record.key)}.json`), record);
  }

  async deleteAiCache(key: string): Promise<void> {
    const file = join(this.aiDir, `${sha256Hex(key)}.json`);
    if (existsSync(file)) {
      try { await unlink(file); } catch { /* ignore */ }
    }
  }

  // ----- cache stats / cleanup -----

  async cacheStats(): Promise<CacheStats> {
    const dirStats = async (dir: string): Promise<{ count: number; bytes: number }> => {
      try {
        const entries = await readdir(dir);
        let bytes = 0;
        let count = 0;
        for (const entry of entries) {
          try {
            const info = await stat(join(dir, entry));
            if (info.isFile()) {
              bytes += info.size;
              count += 1;
            }
          } catch {
            // ignore
          }
        }
        return { count, bytes };
      } catch {
        return { count: 0, bytes: 0 };
      }
    };
    const raw = await dirStats(this.rawDir);
    const mails = await dirStats(this.mailsDir);
    const ai = await dirStats(this.aiDir);
    return {
      dataDir: this.dataDir,
      mailCount: this.summaries.size,
      rawCount: raw.count,
      rawBytes: raw.bytes,
      parsedBytes: mails.bytes,
      aiCount: ai.count,
      aiBytes: ai.bytes,
      totalBytes: raw.bytes + mails.bytes + ai.bytes,
      favorites: Object.keys(this.flags.favorite).length,
    };
  }

  async clearCache(scope: 'all' | 'mails' | 'ai'): Promise<void> {
    const clearDir = async (dir: string) => {
      try {
        const entries = await readdir(dir);
        for (const entry of entries) {
          try { await rm(join(dir, entry), { recursive: true, force: true }); } catch { /* ignore */ }
        }
      } catch {
        // ignore
      }
    };
    if (scope === 'ai' || scope === 'all') {
      await clearDir(this.aiDir);
    }
    if (scope === 'mails' || scope === 'all') {
      this.summaries.clear();
      this.parsedCache.clear();
      this.parsedCacheOrder = [];
      this.sync.cursors = {};
      delete this.sync.lastError;
      delete this.sync.rateLimited;
      this.sync.pendingNew = [];
      this.sync.newPerList = {};
      delete this.sync.lastSyncAt;
      this.saveSync();
      await clearDir(this.mailsDir);
      await clearDir(this.rawDir);
      this.dirty = true;
      this.derivedThread = undefined;
      this.derivedSeries = undefined;
      await this.flush();
    }
  }

  private writeIndexSync(): void {
    try {
      const data = gzipSync(Buffer.from(JSON.stringify({ version: 2, summaries: [...this.summaries.values()] }), 'utf8'));
      const tmp = `${this.indexPathGz}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
      writeFileSync(tmp, data);
      renameSync(tmp, this.indexPathGz);
      if (existsSync(this.indexPath)) {
        try { unlinkSync(this.indexPath); } catch { /* ignore */ }
      }
    } catch {
      // Best effort during teardown.
    }
  }

  private async atomicWriteIndex(payload: unknown): Promise<void> {
    const data = await gzipAsync(Buffer.from(JSON.stringify(payload), 'utf8'));
    const tmp = `${this.indexPathGz}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 8)}`;
    await writeFile(tmp, data);
    await rename(tmp, this.indexPathGz);
    if (existsSync(this.indexPath)) {
      await rm(this.indexPath, { force: true }).catch(() => undefined);
    }
  }

  /** Flush the latest summary snapshot before teardown. */
  dispose(): void {
    if (this.indexSaveTimer !== undefined) {
      clearTimeout(this.indexSaveTimer);
      this.indexSaveTimer = undefined;
    }
    if (this.disposed) return;
    this.disposed = true;
    this.indexVersion += 1;
    if (!this.indexReady) {
      if (!existsSync(this.indexPath)) this.writeIndexSync();
      else {
        void this.indexLoad.finally(() => {
          if (!this.disposed) return;
          this.indexVersion += 1;
          this.writeIndexSync();
        });
      }
      return;
    }
    this.writeIndexSync();
    void this.indexWriteChain.finally(() => {
      if (!this.disposed) return;
      this.indexVersion += 1;
      this.writeIndexSync();
    });
  }
}

void createWriteStream;
void unlinkSync;
void rmSync;
void statSync;
void readdirSync;
void mkdir;
void writeFileSync;
void mkdirSync;
