/** Shared data types for Host and Client halves of Lore Lens. */

export type ProviderId = 'lore-http' | 'lore-nntp';
export type ProviderSelection = 'auto' | ProviderId | 'none';
export type MailType = 'patch' | 'rfc' | 'pull' | 'bug' | 'review' | 'discuss' | 'ci';
export type ListMode = 'topic' | 'mail' | 'patch';
export type DiffMode = 'unified' | 'split';
export type FollowUpPromptScope = 'mail' | 'patch' | 'discuss' | 'series' | 'thread' | 'file';

export interface FollowUpPromptPreset {
  id: string;
  scope: FollowUpPromptScope;
  text: string;
  visible: boolean;
}

export interface HttpProviderConfig {
  baseUrl: string;
  userAgent: string;
  timeoutMs: number;
  minIntervalMs: number;
}

export interface NntpProviderConfig {
  host: string;
  port: number;
  tls: boolean;
  timeoutMs: number;
  minIntervalMs: number;
}

export interface Settings {
  version: number;
  primarySource: ProviderSelection;
  fallbackSource: ProviderSelection;
  http: HttpProviderConfig;
  nntp: NntpProviderConfig;
  syncIntervalMinutes: number;
  autoSync: boolean;
  pageSize: number;
  initialPageSize: number;
  watchedLists: string[];
  listMode: ListMode;
  diffMode: DiffMode;
  hideBots: boolean;
  loadRemoteImages: boolean;
  markReadOnOpen: boolean;
  showLeftEntry: boolean;
  showRightEntry: boolean;
  autoTranslate: boolean;
  autoTranslateLetter: boolean;
  autoTranslateThread: boolean;
  autoAiAnalysis: boolean;
  locale: 'auto' | 'zh' | 'en';
  aiProvider: string;
  aiModel: string;
  aiLanguage: 'zh' | 'en' | 'auto';
  aiReasoningEffort: 'low' | 'medium' | 'high';
  aiContextBudget: number;
  translationProvider: string;
  translationModel: string;
  translationReasoningEffort: 'low' | 'medium' | 'high';
  showFollowUpSuggestions: boolean;
  followUpPrompts?: FollowUpPromptPreset[];
}

export interface SavedView {
  scope?: string;
  readFilter?: UiPrefs['readFilter'];
  id: string;
  name: string;
  query: string;
  mode?: ListMode;
  builtin?: boolean;
  createdAt?: number;
}

export interface UiPrefs {
  compact?: boolean;
  selectedId?: string;
  selectedList?: string;
  listMode?: ListMode;
  diffMode?: DiffMode;
  listWidth?: number;
  inboxWidth?: number;
  aiWidth?: number;
  listCollapsed?: boolean;
  readerTab?: string;
  aiDocked?: boolean;
  aiExpanded?: boolean;
  scrollPositions?: Record<string, number>;
  searchQuery?: string;
  readFilter?: 'all' | 'patch' | 'favorite' | 'unread' | 'watch';
  savedViewId?: string;
}

export interface MailFlags {
  favorite: Record<string, number>;
  read: Record<string, number>;
  watch: Record<string, number>;
}

export interface DiffLine {
  type: '+' | '-' | ' ' | '\\';
  text: string;
  oldNo?: number;
  newNo?: number;
}

export interface DiffHunk {
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  header: string;
  lines: DiffLine[];
}

export interface DiffFile {
  oldPath: string;
  newPath: string;
  path: string;
  status: 'added' | 'removed' | 'modified' | 'renamed' | 'copied' | 'binary';
  isBinary: boolean;
  additions: number;
  deletions: number;
  headerLines: string[];
  hunks: DiffHunk[];
  language?: string;
}

export interface PatchInfo {
  isPatch: boolean;
  files: DiffFile[];
  additions: number;
  deletions: number;
  subjectTags: string[];
  commitMessage: string;
  trailers: Record<string, string[]>;
  patchIds: string[];
  diffText: string;
  truncated?: boolean;
}

export interface AttachmentInfo {
  name: string;
  contentType: string;
  bytes: number;
}

export interface MimeInfo {
  contentType: string;
  rawHeaders: Array<[string, string]>;
  to: string[];
  cc: string[];
  messageIdHeader: string;
  references: string[];
  inReplyTo?: string;
  parts: number;
  attachments: AttachmentInfo[];
  hasHtml: boolean;
}

export interface MailSummary {
  id: string;
  list: string;
  subject: string;
  baseSubject: string;
  fromName: string;
  fromEmail: string;
  date: number;
  to?: string[];
  inReplyTo?: string;
  references: string[];
  bytes?: number;
  lines?: number;
  source: string;
  msgNumber?: number;
  type: MailType;
  isPatch: boolean;
  isCover: boolean;
  patchVersion?: number;
  patchIndex?: number;
  patchTotal?: number;
  seriesKey?: string;
  files?: string[];
  additions?: number;
  deletions?: number;
  hasDiff?: boolean;
  isBot?: boolean;
  excerpt?: string;
  searchText?: string;
  fetched?: boolean;
  pending?: boolean;
  archivedAt?: number;
}

export interface ParsedMail extends MailSummary {
  parserVersion?: number;
  bodyText: string;
  bodyHtml?: string;
  bodyFormat: 'plain' | 'html';
  mime: MimeInfo;
  patch: PatchInfo;
  rawHeaders: Array<[string, string]>;
  archiveNote?: string;
  hash?: string;
  fetchedAt?: number;
}

export type MailBody = ParsedMail;

export interface ThreadNode {
  id: string;
  parentId?: string;
  children: ThreadNode[];
  summary: MailSummary;
  fetched?: boolean;
  excerpt?: string;
  isRoot: boolean;
}

export interface ThreadView {
  rootId: string;
  flat: ThreadNode[];
  count: number;
  source: 'local' | 'remote-thread' | 'partial';
  hasMoreRemote?: boolean;
}

export interface RevisionsView {
  seriesKey: string;
  baseSubject: string;
  items: Array<{
    id: string;
    version?: number;
    subject: string;
    date: number;
    author: string;
    isCover: boolean;
    index?: number;
    total?: number;
    source: string;
  }>;
  confidence: 'high' | 'medium';
}

export interface SeriesReviewPart {
  id: string;
  subject: string;
  baseSubject: string;
  isCover: boolean;
  isPatch: boolean;
  patchIndex?: number;
  patchTotal?: number;
  patchVersion?: number;
  author: string;
  authorEmail: string;
  date: number;
  fetched: boolean;
  reviewedBy: string[];
  ackedBy: string[];
  testedBy: string[];
  signedOffBy: string[];
  replyCount: number;
}

export interface SeriesReviewResult {
  seriesKey?: string;
  baseSubject: string;
  version?: number;
  parts: SeriesReviewPart[];
  missing: number;
  errors?: string[];
}

export interface SeriesActivity {
  revision?: { id: string; title: string; version: number; compareFrom: string };
  reply?: { id: string; title: string; author: string; excerpt?: string };
}

export interface TopicItem {
  activity?: SeriesActivity;
  fileCount?: number;
  memberIds?:string[];
  kind: 'topic';
  key: string;
  subject: string;
  baseSubject: string;
  list: string;
  fromName: string;
  fromEmail: string;
  date: number;
  type: MailType;
  isPatch: boolean;
  patchVersion?: number;
  patchIndex?: number;
  patchTotal?: number;
  replyCount: number;
  messageCount: number;
  hasPatch: boolean;
  favorite: boolean;
  isBot?: boolean;
  latestId: string;
  rootId: string;
  files?: string[];
  additions?: number;
  deletions?: number;
  excerpt?: string;
  messages: MailSummary[];
  parts?: MailSummary[];
  pending?: boolean;
}

export interface MailItem {
  activity?: SeriesActivity;
  kind: 'mail';
  summary: MailSummary;
  favorite: boolean;
  replyCount: number;
  isReply: boolean;
}

export type ListItem = TopicItem | MailItem;

export interface ListQueryRequest {
  mode?: ListMode;
  query?: string;
  list?: string;
  readFilter?: 'all' | 'patch' | 'favorite' | 'unread' | 'watch';
  cursor?: string | null;
  limit?: number;
  includeNew?: boolean;
  loadOlder?: boolean;
  savedViewId?: string;
  hideBots?: boolean;
}

export interface ListQueryResult {
  items: ListItem[];
  nextCursor?: string | null;
  hasMore: boolean;
  localCount: number;
  totalMatched: number;
  pendingNew: number;
  loadingOlder?: boolean;
  olderError?: string;
  listCounts?: Record<string, number>;
}

export interface ProviderProbe {
  providerId: ProviderId;
  ok: boolean;
  latencyMs: number;
  message: string;
  kind?: 'ok' | 'anubis' | 'rate-limited' | 'forbidden' | 'network' | 'timeout' | 'unsupported' | 'error';
  detail?: string;
  capabilities?: ProviderCapabilities;
  testedUrl?: string;
}

export interface ProviderCapabilities {
  recent: boolean;
  olderPaging: boolean;
  rawMail: boolean;
  fullThread: boolean;
  remoteSearch: boolean;
  incremental: boolean;
  crossListMessageId: boolean;
}

export interface ProviderStatus {
  id: ProviderId;
  name: string;
  role: 'primary' | 'fallback' | 'inactive';
  enabled: boolean;
  capabilities: ProviderCapabilities;
  lastProbe?: ProviderProbe;
  lastError?: string;
  lastSuccessAt?: number;
  servedRequests?: number;
}

export interface CacheStats {
  dataDir: string;
  mailCount: number;
  rawCount: number;
  rawBytes: number;
  parsedBytes: number;
  aiCount: number;
  aiBytes: number;
  totalBytes: number;
  favorites: number;
}

export interface BootstrapData {
  settings: Settings;
  flags: MailFlags;
  views: SavedView[];
  ui: UiPrefs;
  providers: ProviderStatus[];
  cache: CacheStats;
  sync: SyncStatus;
  knownLists: string[];
  listCatalog?: KnownList[];
  listCounts?: Record<string, number>;
}

export interface SyncStatus {
  running: boolean;
  phase: string;
  lastSyncAt?: number;
  lastError?: string;
  pendingNew: number;
  cursors: Record<string, { providerId: string; cursor?: string; done: boolean; lastSeq?: number; updatedAt: number }>;
  newPerList?: Record<string, number>;
  rateLimited?: boolean;
}

export interface SyncResult {
  ok: boolean;
  fetched: number;
  newCount: number;
  errors: string[];
  status: SyncStatus;
}

export interface MailGetRequest {
  id: string;
  fetch?: boolean;
  fetchThread?: boolean;
}

export interface MailGetResult {
  summary: MailSummary;
  mail?: ParsedMail;
  cached: boolean;
  error?: string;
  errorKind?: string;
  thread?: ThreadView;
  seriesParts?: MailSummary[];
  revisions?: RevisionsView;
  providerId?: string;
  sourceUrl?: string;
}

export interface RawMailResult {
  id: string;
  raw: string;
  available: boolean;
  archiveNote?: string;
  headers?: Array<[string, string]>;
  mime?: MimeInfo;
  source?: string;
  sourceUrl?: string;
}

export interface RemoteHit {
  summary: MailSummary;
  cached: boolean;
}

export interface RemoteSearchResult {
  items: RemoteHit[];
  providerId: string;
  providerName: string;
  query: string;
  translatedQuery: string;
  scope: 'remote';
  total?: number;
  offset: number;
  nextOffset?: number;
  error?: string;
}

export interface LocalSearchResult {
  items: ListItem[];
  total: number;
  scope: 'local';
  truncated?: boolean;
}

export interface ModelOption {
  provider: string;
  providerName: string;
  id: string;
  name: string;
  contextWindow?: number;
}

export interface ModelListResult {
  models: ModelOption[];
  defaultSelection?: { provider: string; model: string; reasoningEffort?: string };
  configured?: { provider: string; model: string };
}

export type AiAction =
  | 'explain'
  | 'plain'
  | 'translate'
  | 'thread-summary'
  | 'code-analysis'
  | 'impact'
  | 'compare-revisions'
  | 'custom';

export type AiScope = 'mail' | 'series' | 'thread' | 'file' | 'selection';

export interface AiRequest {
  mailId: string;
  action: AiAction;
  scope: AiScope;
  filePath?: string;
  selectionText?: string;
  question?: string;
  provider?: string;
  model?: string;
  language?: 'zh' | 'en' | 'auto';
  force?: boolean;
}

export interface AiStreamMeta {
  type: 'meta';
  cached: boolean;
  provider: string;
  model: string;
  action: AiAction;
  scope: AiScope;
  contextChars: number;
  cacheKey?: string;
}

export interface AiStreamEvent {
  event: 'meta' | 'delta' | 'done' | 'error';
  data: unknown;
}

export interface AiHistoryEntry {
  action: AiAction;
  scope: AiScope;
  question?: string;
  provider: string;
  model: string;
  language: string;
  text: string;
  createdAt: number;
  cached: boolean;
  contentHash: string;
}

export interface MailHeaderLine {
  name: string;
  value: string;
}

export interface RpcErrorShape {
  code: string;
  message: string;
  details?: unknown;
}

export type RpcResponse<T = unknown> =
  | { ok: true; value: T }
  | { ok: false; error: RpcErrorShape };

export interface ArchiveCatalog {
  entries: KnownList[];
  source: 'upstream' | 'cache' | 'builtin';
  updatedAt?: number;
  error?: string;
}

export interface KnownList {
  name: string;
  description?: string;
}

export interface AppVersionInfo {
  version: string;
  providerSelection: ProviderSelection;
}

/** A mailbox row. Full discussion trees and patch contents are fetched on open. */
export interface InboxRow {
  activity?: SeriesActivity;
  preview?: string;
  previewSource?: 'reply' | 'part';
  filePath?: string;
  fileCountLabel?: string;
  additions?: number;
  deletions?: number;
  authorEmail?: string;
  memberIds?:string[];
  matchId?: string;
  lastAuthor?: string;
  favorite?: boolean;
  key: string;
  id: string;
  list: string;
  title: string;
  author: string;
  date: number;
  type: MailType;
  version?: number;
  parts?: number;
  replies: number;
}

export interface InboxPage {
  rows: InboxRow[];
  cursor?: string | null;
  hasMore: boolean;
  pending: number;
  olderError?: string;
}
