import { migrateQuery, migrateMailboxFilter } from '../../shared/query-syntax.js';
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  BootstrapData,
  InboxPage,
  InboxRow,
  ListQueryResult,
  MailFlags,
  RemoteSearchResult,
  Settings,
  SyncResult,
  UiPrefs,
  SavedView,
  MailGetResult,
  SyncStatus,
} from '../../shared/types.js';
import { inboxPage } from '../../shared/inbox.js';
import { readLocal, writeLocal, userViews, type Bookmark } from './reading-state.js';
import { appendRecentSearch } from '../../shared/search-history.js';
import { rpc } from '../api.js';
import { message } from './ui.js';

export type MailboxFilter = NonNullable<UiPrefs['readFilter']>;
export function saveUi(patch: Partial<UiPrefs>) {
  void rpc('ui.save', patch).catch(() => {});
}

// Keep the archive operation separate from local paging so slow network searches never hold the inbox.
export function useMailbox(boot: BootstrapData, formatError: (error: unknown) => string = message) {
  const [settings, setSettings] = useState(boot.settings);
  const [scope, setScope] = useState(boot.ui.selectedList || '');
  const [filter, setFilter] = useState<MailboxFilter>(migrateMailboxFilter(boot.ui.readFilter));
  const [query, setQuery] = useState(migrateQuery(boot.ui.searchQuery || ''));
  const [draft, setDraft] = useState(query);
  const [mode, setMode] = useState(boot.ui.listMode || settings.listMode);
  const [compact, setCompact] = useState(boot.ui.compact === true);
  const [flags, setFlags] = useState<MailFlags>(() => ({
    favorite: boot.flags.favorite ?? {},
    read: boot.flags.read ?? {},
    watch: boot.flags.watch ?? {},
  }));
  const [rows, setRows] = useState<InboxRow[]>([]);
  const [bookmark] = useState(() => readLocal<Bookmark | undefined>('reading', undefined));
  const [selected, setSelected] = useState<InboxRow | undefined>(bookmark?.row);
  const [diffMode, setDiffMode] = useState(boot.ui.diffMode || boot.settings.diffMode);
  const [views, setViews] = useState<SavedView[]>(userViews(boot.views));
  const [status, setStatus] = useState<SyncStatus>(boot.sync);
  const [scopeErrors, setScopeErrors] = useState<Record<string, string>>({});
  const [remoteState, setRemoteState] = useState<Record<string, { next?: number; error?: string }>>({});
  const [fault, setFault] = useState<'list' | 'older' | 'remote' | 'new' | 'flag'>('list');
  const retryFlag = useRef<() => void>();
  const pages = useRef(new Map<string, { rows: InboxRow[]; cursor?: string | null; more: boolean }>());
  const liveRows = useRef(rows);
  liveRows.current = rows;
  const firstLoad = useRef(true);
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const [more, setMore] = useState(false);
  const [loadedKey, setLoadedKey] = useState('');
  const [error, setError] = useState('');
  const [syncError, setSyncError] = useState('');
  const [failedLists, setFailedLists] = useState<string[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [pending, setPending] = useState(boot.sync.pendingNew);
  const [lastSync, setLastSync] = useState(boot.sync.lastSyncAt);
  const [searching, setSearching] = useState(false);
  const [searchingList, setSearchingList] = useState<string>();
  const [remoteDone, setRemoteDone] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = readLocal<unknown>('search-history', []);
    return Array.isArray(saved)
      ? saved.filter((item): item is string => typeof item === 'string').slice(0, 8)
      : [];
  });

  const pageCursor = useRef<string | null>();
  const firstMail = useRef(boot.ui.selectedId);
  const syncTask = useRef<Promise<SyncResult | undefined>>();
  const newRequest = useRef<AbortController>();
  const listRequest = useRef<AbortController>();
  const remoteRequest = useRef<AbortController>();
  const syncRequest = useRef<AbortController>();
  const mounted = useRef(true);
  const listKey = JSON.stringify([scope, query, mode, filter]);
  const identity = useRef(listKey);
  identity.current = listKey;

  useEffect(() => {
    const timer = setTimeout(() => setQuery(draft.trim()), 240);
    return () => clearTimeout(timer);
  }, [draft]);
  const applyQuery = (text: string) => {
    setDraft(text);
    setQuery(text.trim());
    rememberSearch(text);
  };
  function rememberSearch(text: string) {
    if (text.trim() === '') return;
    setSearchHistory((prev) => {
      const next = appendRecentSearch(prev, text);
      writeLocal('search-history', next);
      return next;
    });
  }
  useEffect(() => {
    saveUi({ selectedList: scope, searchQuery: query, readFilter: filter, listMode: mode, compact });
  }, [scope, query, filter, mode, compact]);

  const load = useCallback(
    async (append = false, merge = false) => {
      if (append && (listRequest.current || newRequest.current || !pageCursor.current)) return;
      listRequest.current?.abort();
      const controller = new AbortController();
      listRequest.current = controller;
      setBusy(true);
      setError('');
      try {
        async function readPage(cursor: string | null | undefined, older: boolean) {
          const response = await rpc<InboxPage | ListQueryResult>(
            'list.query',
            {
              projection: 'reader-v3',
              list: scope,
              query,
              mode,
              readFilter: filter,
              limit: settings.pageSize,
              cursor,
              loadOlder: older,
              includeNew: false,
            },
            controller.signal,
          );
          return 'rows' in response ? response : inboxPage(response);
        }
        let result = await readPage(append ? pageCursor.current : null, append);
        if (controller.signal.aborted || identity.current !== listKey) return;
        const existing = pages.current.get(listKey);
        const incoming = [...result.rows];
        // If more than one page arrived, bridge back to the old head before keeping its older cursor.
        const oldHead = merge && existing?.rows[0];
        const cursors = new Set<string>();
        while (oldHead && result.cursor && result.rows.length && !cursors.has(result.cursor)) {
          const last = result.rows[result.rows.length - 1];
          if (
            last.date < oldHead.date ||
            (last.date === oldHead.date && last.key.localeCompare(oldHead.key) >= 0)
          )
            break;
          cursors.add(result.cursor);
          result = await readPage(result.cursor, false);
          if (controller.signal.aborted || identity.current !== listKey) return;
          incoming.push(...result.rows);
        }
        const previous = existing?.rows ?? [];
        const keepPages = merge && previous.length > 0;
        const combined = new Map((append || keepPages ? previous : []).map((row) => [row.key, row]));
        for (const row of incoming) combined.set(row.key, row);
        const next = [...combined.values()].sort((a, b) => b.date - a.date || a.key.localeCompare(b.key));
        // An older host can return no cursor for a failed history fetch.
        if (append && !incoming.length && result.olderError) {
          setFault('older');
          setError(result.olderError);
          return false;
        }
        const cursor = keepPages ? existing?.cursor : result.cursor;
        const hasMore = keepPages ? existing!.more : result.hasMore && !!cursor;
        pageCursor.current = cursor;
        pages.current.set(listKey, { rows: next, cursor, more: hasMore });
        if (pages.current.size > 12) pages.current.delete(pages.current.keys().next().value!);
        setRows(next);
        setLoadedKey(listKey);
        setMore(hasMore);
        setPending(result.pending);
        if (firstLoad.current) {
          firstLoad.current = false;
          const wanted = firstMail.current;
          if (!bookmark?.row && wanted && !next.some((r) => r.id === wanted)) {
            const old = await rpc<MailGetResult>('mail.get', { id: wanted, fetch: false }, controller.signal);
            if (!controller.signal.aborted && old.mail) {
              const m = old.summary;
              setSelected(
                (prev) =>
                  prev ?? {
                    key: m.id,
                    id: m.id,
                    list: m.list,
                    title: m.baseSubject,
                    author: m.fromName,
                    date: m.date,
                    type: m.type,
                    replies: 0,
                  },
              );
            }
          } else if (!bookmark?.row && !query && filter === 'all') {
            setSelected((prev) => prev ?? next.find((r) => r.id === wanted) ?? next[0]);
          }
        }
        return true;
      } catch (err) {
        if (!controller.signal.aborted) {
          setFault(append ? 'older' : 'list');
          setError(formatError(err));
        }
      } finally {
        if (listRequest.current === controller) {
          listRequest.current = undefined;
          setBusy(false);
        }
      }
    },
    [scope, query, filter, mode, settings.pageSize, settings.hideBots, listKey, bookmark, formatError],
  );
  useEffect(() => {
    newRequest.current?.abort();
    newRequest.current = undefined;
    const saved = pages.current.get(listKey);
    setRows(saved?.rows ?? []);
    setLoadedKey(saved ? listKey : '');
    setMore(saved?.more ?? false);
    pageCursor.current = saved?.cursor;
    remoteRequest.current?.abort();
    remoteRequest.current = undefined;
    setRemoteState({});
    setSearching(false);
    setSearchingList(undefined);
    setRemoteDone(false);
  }, [listKey]);
  useEffect(() => {
    void load(false, !!pages.current.get(listKey));
    return () => listRequest.current?.abort();
  }, [load, revision]);
  useEffect(() => {
    if (selected) saveUi({ selectedId: selected.id });
  }, [selected?.id]);

  const remoteLists = scope ? [scope] : settings.watchedLists;
  async function searchArchive(failedOnly = false) {
    if (!query || remoteRequest.current) return;
    const controller = new AbortController();
    remoteRequest.current = controller;
    setSearching(true);
    setSearchingList(undefined);
    setError('');
    rememberSearch(query);
    const next = { ...remoteState };
    try {
      for (const list of remoteLists) {
        if (controller.signal.aborted) return;
        if (failedOnly && !next[list]?.error) continue;
        if (next[list] && !next[list].error && next[list].next === undefined) continue;
        setSearchingList(list);
        try {
          const result = await rpc<RemoteSearchResult>(
            'search.remote',
            { query, lists: [list], offset: next[list]?.next ?? 0, limit: settings.pageSize },
            controller.signal,
          );
          if (controller.signal.aborted) return;
          if (result.error) throw new Error(result.error);
          next[list] = { next: result.nextOffset };
        } catch (err) {
          if (controller.signal.aborted) return;
          next[list] = { next: next[list]?.next ?? 0, error: formatError(err) };
        }
        if (controller.signal.aborted) return;
        setRemoteState({ ...next });
      }
      if (controller.signal.aborted) return;
      const errors = remoteLists.filter((list) => next[list]?.error);
      setRemoteDone(
        remoteLists.every((list) => !!next[list] && !next[list].error && next[list].next === undefined),
      );
      setSearching(false);
      remoteRequest.current = undefined;
      await load(false, true);
      if (errors.length && identity.current === listKey) {
        setFault('remote');
        setError(errors.map((list) => list + ' · ' + next[list].error).join(' | '));
      }
    } finally {
      if (remoteRequest.current === controller) {
        remoteRequest.current = undefined;
        if (mounted.current) {
          setSearching(false);
          setSearchingList(undefined);
        }
      }
    }
  }
  const cancelSearch = useCallback(() => {
    remoteRequest.current?.abort();
    remoteRequest.current = undefined;
    setSearching(false);
    setSearchingList(undefined);
    setRemoteDone(false);
  }, []);
  const sync = useCallback(
    (lists?: string[]) => {
      if (syncTask.current) return syncTask.current;
      const controller = new AbortController();
      syncRequest.current = controller;
      setSyncing(true);
      const targets = lists ?? [...new Set([...settings.watchedLists, ...(scope ? [scope] : [])])];
      const run = rpc<SyncResult>(
        'sync.run',
        { lists: targets },
        controller.signal,
      )
        .then((result) => {
          if (controller.signal.aborted) return;
          setSyncError(result.errors.join(' · '));
          const failed = targets.filter((list) => result.errors.some((entry) => entry.startsWith(list + ':')));
          setFailedLists(result.errors.length === 0 ? [] : failed.length > 0 ? failed : targets);
          setStatus(result.status);
          setScopeErrors((old) => {
            const next = { ...old };
            for (const list of targets) {
              delete next[list];
              const found = result.errors.find((e) => e.startsWith(list + ':'));
              if (found) next[list] = found;
            }
            return next;
          });
          setLastSync(result.status.lastSyncAt);
          setPending(result.status.pendingNew);
          const tracking = JSON.parse(identity.current)[3] === 'favorite';
          if (result.fetched && (!liveRows.current.length || tracking) && !newRequest.current)
            setRevision((value) => value + 1);
          return result;
        })
        .catch((err) => {
          if (!controller.signal.aborted) {
            setSyncError(formatError(err));
            setFailedLists(targets);
          }
          return undefined;
        })
        .finally(() => {
          if (syncRequest.current === controller) {
            syncTask.current = undefined;
            syncRequest.current = undefined;
            if (mounted.current) setSyncing(false);
          }
        });
      syncTask.current = run;
      return run;
    },
    [scope, settings.watchedLists, formatError],
  );
  useEffect(() => {
    if (!settings.autoSync) return;
    let cancelled = false;
    async function initialSync() {
      if (syncTask.current) await syncTask.current;
      if (!cancelled) await sync();
    }
    void initialSync();
    const timer = setInterval(() => {
      if (!document.hidden) void sync();
    }, settings.syncIntervalMinutes * 60000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [sync, settings.syncIntervalMinutes, settings.autoSync]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      syncRequest.current?.abort();
      remoteRequest.current?.abort();
      newRequest.current?.abort();
    };
  }, []);
  const writeQueue = useRef(Promise.resolve());
  const favorite = useCallback((id: string, value: boolean) => {
    writeQueue.current = writeQueue.current
      .then(async () => {
        const result = await rpc<{ flags: MailFlags }>('flags.set', { id, kind: 'favorite', value });
        if (mounted.current) {
          setFlags(result.flags);
          for (const key of pages.current.keys()) {
            const [, q, , f] = JSON.parse(key);
            if (f === 'favorite' || /is:(?:starred|favorite)/.test(q)) pages.current.delete(key);
          }
          if (/favorite|is:starred/.test(identity.current)) setRevision((n) => n + 1);
        }
      })
      .catch((err) => {
        if (mounted.current) {
          setFault('flag');
          retryFlag.current = () => {
            void favorite(id, value);
          };
          setError(formatError(err));
        }
      });
    return writeQueue.current;
  }, [formatError]);
  const markRead = useCallback((ids: string | string[], value = true) => {
    const list = (Array.isArray(ids) ? ids : [ids]).filter((id) => id.trim() !== '');
    if (list.length === 0) return Promise.resolve();
    setFlags((prev) => {
      const read = { ...(prev.read ?? {}) };
      const now = Date.now();
      for (const id of list) {
        const key = id.toLowerCase();
        if (value) read[key] = now;
        else delete read[key];
      }
      return { ...prev, read };
    });
    return rpc<{ flags: MailFlags }>('flags.set', { ids: list, kind: 'read', value })
      .then((result) => {
        if (!mounted.current) return;
        setFlags(result.flags);
        const [, q, , f] = JSON.parse(identity.current);
        if (f !== 'unread' && /is:(?:unread|read)\b/i.test(q)) {
          for (const key of pages.current.keys()) {
            const [, pq, , pf] = JSON.parse(key);
            if (pf !== 'unread' && /is:(?:unread|read)\b/i.test(pq)) pages.current.delete(key);
          }
          setRevision((n) => n + 1);
        }
      })
      .catch((err) => {
        if (mounted.current) setError(formatError(err));
      });
  }, [formatError]);
  const markAllRead = useCallback(async () => {
    try {
      const [currentScope, currentQuery, currentMode, currentFilter] = JSON.parse(identity.current);
      const result = await rpc<{ flags: MailFlags; count: number }>('read.markAll', {
        ...(currentScope ? { list: currentScope } : {}),
        query: currentQuery ?? '',
        mode: currentMode,
        readFilter: currentFilter,
      });
      if (!mounted.current) return;
      setFlags(result.flags);
      for (const key of pages.current.keys()) {
        const [, q, , f] = JSON.parse(key);
        if (f === 'unread' || /is:(?:unread|read)\b/i.test(q)) pages.current.delete(key);
      }
      if (currentFilter === 'unread' || /is:(?:unread|read)\b/i.test(currentQuery ?? '')) {
        setRevision((n) => n + 1);
      }
    } catch (err) {
      if (mounted.current) setError(formatError(err));
    }
  }, [formatError]);
  const watch = useCallback((ids: string | string[], value: boolean) => {
    const list = (Array.isArray(ids) ? ids : [ids]).filter((id) => id.trim() !== '');
    if (list.length === 0) return Promise.resolve();
    setFlags((prev) => {
      const watched = { ...(prev.watch ?? {}) };
      const now = Date.now();
      for (const id of list) {
        const key = id.toLowerCase();
        if (value) watched[key] = now;
        else delete watched[key];
      }
      return { ...prev, watch: watched };
    });
    return rpc<{ flags: MailFlags }>('flags.set', { ids: list, kind: 'watch', value })
      .then((result) => {
        if (!mounted.current) return;
        setFlags(result.flags);
        const [, , , filter] = JSON.parse(identity.current);
        if (filter === 'watch') {
          for (const key of pages.current.keys()) {
            const [, , , f] = JSON.parse(key);
            if (f === 'watch') pages.current.delete(key);
          }
          setRevision((n) => n + 1);
        }
      })
      .catch((err) => {
        if (mounted.current) setError(formatError(err));
      });
  }, [formatError]);
  const cacheCleared = useCallback((nextStatus: SyncStatus) => {
    pages.current.clear();
    setRows([]);
    setPending(nextStatus.pendingNew);
    setStatus(nextStatus);
    setRevision((n) => n + 1);
  }, []);
  async function showNew(checkArchive = false): Promise<boolean> {
    if (newRequest.current || listRequest.current || remoteRequest.current || identity.current !== listKey)
      return false;
    const controller = new AbortController();
    newRequest.current = controller;
    try {
      let count = pending;
      if (checkArchive && !count) {
        const result = await sync(scope ? [scope] : undefined);
        if (!result || controller.signal.aborted || identity.current !== listKey) return false;
        count = result.status.pendingNew;
        if (!count && !result.ok) return false;
      }
      if (count) await rpc('sync.applyNew', {}, controller.signal);
      if (controller.signal.aborted || identity.current !== listKey) return false;
      return !!(await load(false, true));
    } catch (err) {
      if (!controller.signal.aborted && identity.current === listKey) {
        setFault('new');
        setError(formatError(err));
      }
      return false;
    } finally {
      if (newRequest.current === controller) newRequest.current = undefined;
    }
  }
  function applySettings(next: Settings) {
    if (next.hideBots !== settings.hideBots) pages.current.clear();
    if (next.diffMode !== settings.diffMode) {
      setDiffMode(next.diffMode);
      saveUi({ diffMode: next.diffMode });
    }
    if (next.listMode !== settings.listMode) {
      setMode(next.listMode);
      saveUi({ listMode: next.listMode });
    }
    setSettings(next);
  }
  return {
    settings,
    bookmark,
    diffMode,
    setDiffMode,
    views,
    setViews,
    status,
    scopeErrors,
    remoteState,
    remoteLists,
    applyQuery,
    retry: () =>
      fault === 'remote'
        ? searchArchive(true)
        : fault === 'new'
          ? showNew()
          : fault === 'flag'
            ? retryFlag.current?.()
            : load(fault === 'older'),
    applySettings,
    scope,
    setScope,
    filter,
    setFilter,
    query,
    draft,
    setDraft,
    mode,
    setMode,
    compact,
    setCompact,
    flags,
    favorite,
    markRead,
    markAllRead,
    watch,
    cacheCleared,
    rows,
    loadedKey,
    selected,
    setSelected,
    load,
    more,
    busy,
    error,
    syncError,
    failedLists,
    sync,
    syncing,
    lastSync,
    pending,
    showNew,
    searchArchive,
    cancelSearch,
    searching,
    searchingList,
    remoteDone,
    searchHistory,
    listKey,
  };
}
