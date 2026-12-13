import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import type { ArchiveCatalog, BootstrapData, InboxRow, KnownList } from '../../shared/types.js';
import { rpc } from '../api.js';
import { formatRelativeTime, type Translate } from '../i18n.js';
import { Dialog, DisclosureTitle, Reveal, Icon, Tool, MailKind, TooltipLayer, message } from './ui.js';
import { inboxRow } from '../../shared/inbox.js';
import { inboxDates } from '../../shared/mail-date.js';
import { paneWidths, AI_MIN, INBOX_MIN } from '../../shared/pane-widths.js';
import { PaneDivider } from './pane-divider.js';
import { useEdgeScroll } from './use-edge-scroll.js';
import { useMailbox, saveUi } from './use-mailbox.js';
import {
  filterQuery,
  splitFilter,
  readLocal,
  writeLocal,
  type Location,
} from './reading-state.js';
import { Filters, Preferences } from './preferences.js';
import { Reader } from './reader.js';
import styles from './reader.css';

interface Props {
  useLocale: (value?: 'auto' | 'zh' | 'en') => { t: Translate; locale: 'zh' | 'en' };
  compact?: boolean;
}
export type Mailbox = ReturnType<typeof useMailbox>;

export function KernelPost(props: Props) {
  const { t } = props.useLocale();
  const [boot, setBoot] = useState<BootstrapData>();
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const abort = new AbortController();
    setError('');
    rpc<BootstrapData>('bootstrap', {}, abort.signal)
      .then((value) => {
        if (!abort.signal.aborted) setBoot(value);
      })
      .catch((err) => {
        if (!abort.signal.aborted) setError(message(err, t));
      });
    return () => abort.abort();
  }, [retry]);
  return (
    <div className="kp" data-compact={props.compact ? 'true' : undefined}>
      <style>{styles}</style>
      {boot ? (
        <Workspace boot={boot} {...props} />
      ) : error ? (
        <div className="kp-empty" role="alert">
          <Icon name="post" size={30} />
          <p>{error}</p>
          <button className="kp-btn" onClick={() => setRetry((n) => n + 1)}>
            {t('重试', 'Retry')}
          </button>
        </div>
      ) : (
        <BootSkeleton label={t('正在打开邮件归档…', 'Opening mail archive…')} />
      )}
    </div>
  );
}

function BootSkeleton({ label }: { label: string }) {
  return (
    <div className="kp-boot" role="status" aria-label={label}>
      <div className="kp-boot-bar">
        <span className="kp-skeleton kp-sk-scope" />
        <span className="kp-skeleton kp-sk-search" />
        <span className="kp-skeleton kp-sk-tool" />
        <span className="kp-skeleton kp-sk-tool" />
      </div>
      <div className="kp-boot-body">
        <div className="kp-boot-list">
          {Array.from({ length: 7 }, (_, i) => (
            <div className="kp-skeleton-row" key={i}>
              <span className="kp-skeleton kp-sk-title" />
              <span className="kp-skeleton kp-sk-meta" />
            </div>
          ))}
        </div>
        <div className="kp-boot-reader">
          <span className="kp-skeleton kp-sk-heading" />
          <span className="kp-skeleton kp-sk-line" />
          <span className="kp-skeleton kp-sk-line" />
          <span className="kp-skeleton kp-sk-line short" />
        </div>
      </div>
      <span className="kp-sr-only">{label}</span>
    </div>
  );
}

function Workspace({ boot, useLocale }: Props & { boot: BootstrapData }) {
  const tRef = useRef<Translate>((zh: string) => zh);
  const formatError = useCallback((err: unknown) => message(err, tRef.current), []);
  const box = useMailbox(boot, formatError);
  const { t, locale } = useLocale(box.settings.locale);
  tRef.current = t;
  const [catalogEntries, setCatalogEntries] = useState<KnownList[]>(() =>
    boot.listCatalog ?? boot.knownLists.map((name) => ({ name, description: '' })),
  );
  useEffect(() => {
    const abort = new AbortController();
    rpc<ArchiveCatalog>('catalog.get', {}, abort.signal)
      .then((result) => {
        if (abort.signal.aborted || !Array.isArray(result.entries) || result.entries.length === 0) return;
        setCatalogEntries(result.entries);
      })
      .catch(() => {});
    return () => abort.abort();
  }, [box.settings.http.baseUrl]);
  const [dialog, setDialog] = useState<'filter' | 'settings' | 'shortcuts'>();
  const [screen, setScreen] = useState<'inbox' | 'mail'>('inbox');
  const [collapsed, setCollapsed] = useState(false);
  const workspace = useRef<HTMLElement>(null);
  const [width, setWidth] = useState<number>();
  const narrow = width === undefined ? undefined : width <= 730;
  const [inboxWidth, setInboxWidth] = useState<number | undefined>(() => {
    const local = readLocal<number>('inbox-width', 0);
    if (typeof local === 'number' && local > 0) return local;
    const saved = boot.ui.inboxWidth;
    return typeof saved === 'number' && saved > 0 ? saved : undefined;
  });
  const [aiWidth, setAiWidth] = useState<number | undefined>(() => {
    const local = readLocal<number>('ai-width', 0);
    if (typeof local === 'number' && local > 0) return local;
    const saved = boot.ui.aiWidth;
    return typeof saved === 'number' && saved > 0 ? saved : undefined;
  });
  const [dragging, setDragging] = useState(false);
  const [aiFor, setAiFor] = useState<string>();
  const [readyId, setReadyId] = useState<string>();
  const aiToggle = useRef<HTMLButtonElement>(null);
  const moreMenu = useRef<HTMLDetailsElement>(null);
  const closeAi = useCallback(() => {
    setAiFor(undefined);
    requestAnimationFrame(() => aiToggle.current?.focus({ preventScroll: true }));
  }, []);
  useEffect(() => {
    const el = workspace.current!;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const el = moreMenu.current;
      if (el?.open && !el.contains(event.target as Node)) el.open = false;
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);
  const [trail, setTrail] = useState<Location[]>(box.bookmark?.trail ?? []);
  const [opened, setOpened] = useState(false);
  const [cursor, setCursor] = useState(0);
  const pendingEnter = useRef<string>();
  const focusReturn = useRef<(HTMLElement | null)[]>([]);
  const positions = useRef(new Map<string, number>());
  const savedPosition = useRef<number | undefined>();
  const viewsToggle = useRef<HTMLButtonElement>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const noticeTimer = useRef<ReturnType<typeof setTimeout>>();
  const search = useRef<HTMLInputElement>(null);
  const [searchPanel, setSearchPanel] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const inboxTools = useRef<HTMLDivElement>(null);
  const scopeNav = useRef<HTMLElement>(null);
  const catalogExtra = [
    ...new Set([
      ...box.settings.watchedLists,
      ...Object.keys(boot.listCounts || {}),
      ...(box.scope ? [box.scope] : []),
    ]),
  ]
    .filter((name) => !catalogEntries.some((entry) => entry.name === name));
  const ids = [...catalogEntries.map((entry) => entry.name), ...catalogExtra];
  const root = box.selected;
  const route: Location[] = root ? [{ id: root.id, title: root.title }, ...trail] : [];
  const activeId = route.at(-1)?.id;
  const seriesRow = trail.at(-1)?.seriesRow;
  const visibleRows = useMemo(() => {
    if (box.filter !== 'unread') return box.rows;
    const activeKey = activeId?.toLowerCase();
    return box.rows.filter((row) => {
      const members = row.memberIds ?? [row.id];
      if (members.some((id) => !box.flags.read?.[id.toLowerCase()])) return true;
      return (
        activeKey !== undefined &&
        (row.id.toLowerCase() === activeKey ||
          members.some((id) => id.toLowerCase() === activeKey))
      );
    });
  }, [box.rows, box.filter, box.flags.read, activeId]);
  const listing = useMemo(() => {
    const rows = visibleRows;
    const id = activeId?.toLowerCase();
    const exact = rows.findIndex((r) => r.id.toLowerCase() === id);
    if (exact !== -1) return { rows, current: exact };
    const member =
      id !== undefined
        ? rows.findIndex((r) => r.memberIds?.some((member) => member.toLowerCase() === id))
        : -1;
    const parent = seriesRow ? member : -1;
    const anchor = parent >= 0 ? parent : seriesRow && member >= 0 ? member : rows.findIndex((r) => r.key === root?.key);
    if (seriesRow && anchor >= 0) {
      const expanded = rows.slice();
      expanded.splice(anchor + 1, 0, seriesRow);
      return { rows: expanded, current: anchor + 1, nested: seriesRow };
    }
    if (!seriesRow && member >= 0) return { rows, current: member };
    return { rows, current: anchor };
  }, [visibleRows, activeId, root?.key, seriesRow]);
  const followSeries = useRef(false);
  const autoAi = box.settings.autoAiAnalysis === true;
  const aiOpen = !!activeId && (autoAi || aiFor === activeId) && (!narrow || screen === 'mail');
  const widths = paneWidths(width ?? 1000, collapsed, aiOpen, inboxWidth, aiWidth);
  function resizeInbox(value: number | undefined, commit: boolean) {
    setInboxWidth(value);
    if (commit) {
      writeLocal('inbox-width', value ?? 0);
      saveUi({ inboxWidth: value ?? 0 });
    }
  }
  function resizeAi(value: number | undefined, commit: boolean) {
    setAiWidth(value);
    if (commit) {
      writeLocal('ai-width', value ?? 0);
      saveUi({ aiWidth: value ?? 0 });
    }
  }
  function enter(id: string, title?: string, seriesRow?: InboxRow) {
    const found = route.findIndex((entry) => entry.id === id);
    if (found === route.length - 1) return;
    setAiFor(undefined);
    if (seriesRow) followSeries.current = true;
    if (found >= 0) focusReturn.current.length = found;
    else focusReturn.current.push(document.activeElement as HTMLElement);
    setTrail((old) => (found >= 0 ? old.slice(0, found) : [...old, { id, title: title || id, seriesRow }]));
    setOpened(true);
  }
  function back() {
    setAiFor(undefined);
    setTrail((v) => v.slice(0, -1));
    const target = focusReturn.current.pop();
    requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (root && (opened || box.bookmark?.row.id === root.id)) writeLocal('reading', { row: root, trail });
  }, [root, trail, opened]);
  useEffect(() => {
    if (!opened || !activeId) return;
    const lower = activeId.toLowerCase();
    const relatedRow =
      box.rows.find(
        (row) =>
          row.id.toLowerCase() === lower ||
          row.memberIds?.some((member) => member.toLowerCase() === lower),
      ) ??
      (box.selected &&
      (box.selected.id.toLowerCase() === lower ||
        box.selected.memberIds?.some((member) => member.toLowerCase() === lower))
        ? box.selected
        : undefined);
    const related = relatedRow?.memberIds ?? [activeId];
    if (box.settings.markReadOnOpen !== false) void box.markRead(related);
    const watched = related.filter((id) => box.flags.watch?.[id.toLowerCase()] !== undefined);
    if (watched.length > 0) void box.watch(watched, true);
  }, [opened, activeId, box.markRead, box.watch, box.settings.markReadOnOpen]);
  const fields = splitFilter(box.draft);
  const notify = useCallback((text: string) => {
    clearTimeout(noticeTimer.current);
    setNotice(text);
    noticeTimer.current = setTimeout(() => setNotice(''), 3000);
  }, []);
  useEffect(() => () => clearTimeout(noticeTimer.current), []);
  const lastActiveId = useRef(activeId);
  useLayoutEffect(() => {
    savedPosition.current = positions.current.get(box.listKey) ?? 0;
    setCursor(0);
  }, [box.listKey]);
  useLayoutEffect(() => {
    if (
      list.current &&
      box.loadedKey === box.listKey &&
      box.rows.length &&
      savedPosition.current !== undefined
    ) {
      list.current.scrollTop = savedPosition.current;
      savedPosition.current = undefined;
    }
  }, [box.rows, box.listKey, box.loadedKey]);
  useLayoutEffect(() => {
    const changed = activeId !== lastActiveId.current;
    lastActiveId.current = activeId;
    if (!changed && !seriesRow && !followSeries.current) return;
    if (listing.current < 0) return;
    setCursor(listing.current);
    const container = list.current;
    const el = container?.querySelector<HTMLElement>('[data-index="' + listing.current + '"]');
    if (!container?.clientHeight || !el) return;
    const rowRect = el.getBoundingClientRect();
    const bounds = container.getBoundingClientRect();
    if (rowRect.top < bounds.top) container.scrollTop += rowRect.top - bounds.top;
    else if (rowRect.bottom > bounds.bottom) container.scrollTop += rowRect.bottom - bounds.bottom;
    followSeries.current = !!seriesRow;
  }, [activeId, seriesRow, listing.current, collapsed, screen, narrow]);
  useEdgeScroll(list, box.listKey, (edge) => {
    if (box.draft.trim() !== box.query || box.loadedKey !== box.listKey || box.busy || box.searching) return;
    if (edge === 'older') {
      if (box.more) void box.load(true);
    } else {
      void box.showNew(true).then((updated) => {
        if (updated) notify(t('邮件列表已刷新', 'Inbox refreshed'));
      });
    }
  });
  function open(row: InboxRow) {
    if (row === listing.nested) {
      setScreen('mail');
      return;
    }
    followSeries.current = false;
    setAiFor(undefined);
    box.setSelected(row);
    setOpened(true);
    const match = row.matchId && row.matchId !== row.id && (box.filter === 'favorite' || !!box.query);
    setTrail(match ? [{ id: row.matchId!, title: row.title }] : []);
    focusReturn.current = [];
    setScreen('mail');
  }
  useEffect(() => {
    if (
      pendingEnter.current === undefined ||
      box.loadedKey !== box.listKey ||
      box.busy ||
      box.query !== pendingEnter.current
    )
      return;
    pendingEnter.current = undefined;
    if (box.rows[0]) open(box.rows[0]);
  }, [box.rows, box.listKey, box.query, box.loadedKey, box.busy]);
  function openActivity(row: InboxRow, target: Location) {
    open(row);
    setTrail(target.id === row.id ? [] : [{ ...target, activityVisit: Date.now() }]);
  }
  function focusRow(index: number) {
    const target = Math.max(0, Math.min(listing.rows.length - 1, index));
    setCursor(target);
    list.current?.querySelector<HTMLButtonElement>('[data-index="' + target + '"]')?.focus();
  }
  function scrollListToTop() {
    const el = list.current;
    if (!el) return;
    positions.current.set(box.listKey, 0);
    savedPosition.current = 0;
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      el.scrollTop = 0;
    }
    setCursor(0);
  }
  const quickSearches: { label: string; expr: string }[] = [
    { label: t('未读', 'Unread'), expr: 'is:unread' },
    { label: t('补丁', 'Patches'), expr: 'is:patch' },
    { label: t('有改动文件', 'With files'), expr: 'has:files' },
    { label: t('有回复', 'Replies'), expr: 'is:reply' },
    { label: t('已收藏', 'Starred'), expr: 'is:favorite' },
    { label: t('最近 7 天', 'Last 7 days'), expr: 'since:7d' },
    { label: t('自动测试', 'Bots / CI'), expr: 'is:bot' },
    { label: t('系列说明', 'Cover letters'), expr: 'is:cover' },
  ];
  const syntaxHints: { label: string; insert: string }[] = [
    { label: 'author:', insert: 'author:' },
    { label: 'subject:', insert: 'subject:' },
    { label: 'body:', insert: 'body:' },
    { label: 'path:', insert: 'path:' },
    { label: 'list:', insert: 'list:' },
    { label: 'type:', insert: 'type:' },
    { label: 'since:', insert: 'since:' },
    { label: 'v<版本>', insert: 'v2' },
    { label: 'has:diff', insert: 'has:diff' },
    { label: 'is:unread', insert: 'is:unread' },
  ];
  function applyQuickSearch(expr: string) {
    const current = box.draft.trim();
    const next = current === '' ? expr : `(${current}) AND ${expr}`;
    setSearchPanel(false);
    box.applyQuery(next);
  }
  function insertHint(token: string) {
    const current = box.draft;
    const spacer = current === '' || /\s$/.test(current) ? '' : ' ';
    box.setDraft(current + spacer + token);
    setSearchPanel(true);
    requestAnimationFrame(() => search.current?.focus());
  }
  function pickRecent(term: string) {
    setSearchPanel(false);
    box.applyQuery(term);
  }
  function clearFilters() {
    box.applyQuery('');
    box.setFilter('all');
    box.setMode('topic');
  }
  const refresh = () => void box.sync();
  const closeMenu = () => {
    if (moreMenu.current) moreMenu.current.open = false;
  };
  const shortcuts = [
    { keys: ['/'], label: t('聚焦搜索', 'Focus search') },
    { keys: ['J', 'K'], label: t('移动邮件焦点', 'Move through messages') },
    { keys: ['↑', '↓'], label: t('移动邮件焦点', 'Move through messages') },
    { keys: ['Enter'], label: t('打开邮件 / 立即搜索', 'Open message / run search') },
    { keys: ['Esc'], label: t('关闭菜单、弹窗或 AI 助手', 'Close menu, dialog, or AI reader') },
    { keys: ['?'], label: t('显示快捷键说明', 'Show keyboard shortcuts') },
  ];
  const [today, setToday] = useState(() => new Date());
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function schedule() {
      clearTimeout(timer);
      const now = new Date();
      setToday(now);
      const next = new Date(now);
      next.setHours(24, 0, 0, 0);
      timer = setTimeout(schedule, next.getTime() - now.getTime());
    }
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);
  const formatRowDate = useMemo(() => inboxDates(today, locale), [today, locale]);
  const hasUnread = listing.rows.some((row) =>
    (row.memberIds ?? [row.id]).some((id) => !box.flags.read?.[id.toLowerCase()]),
  );
  const hasSyncFailure = box.failedLists.length > 0 || box.syncError !== '';
  const moreLabel = box.syncing
    ? t('正在同步 · 更多操作', 'Syncing · More actions')
    : hasSyncFailure
      ? t('同步失败 · 更多操作', 'Sync failed · More actions')
      : t('更多操作', 'More actions');
  useLayoutEffect(() => {
    const tools = inboxTools.current;
    const nav = scopeNav.current;
    if (!tools || !nav) return;
    let frame = 0;
    const fit = () => {
      const candidates = ['full', 'selected', 'icons'] as const;
      for (const density of candidates) {
        nav.dataset.density = density;
        if (nav.scrollWidth <= nav.clientWidth + 0.5) return;
      }
      nav.dataset.density = 'icons';
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    fit();
    const observer = new ResizeObserver(schedule);
    observer.observe(tools);
    observer.observe(nav);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  });
  let day = '';
  return (
    <section
      ref={workspace}
      aria-label={t('内核透镜', 'Lore Lens')}
      className={'kp-space' + (collapsed ? ' kp-focused' : '')}
      data-screen={screen}
      data-dragging={dragging}
      data-ai-overlay={widths.overlay}
      style={{ '--kp-inbox-width': widths.inbox + 'px', '--kp-ai-width': widths.ai + 'px' } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && moreMenu.current?.open) {
          e.preventDefault();
          closeMenu();
          return;
        }
        if (e.key === 'Escape' && aiOpen && !autoAi && !dialog && !e.defaultPrevented && !e.nativeEvent.isComposing) {
          e.preventDefault();
          closeAi();
          return;
        }
        if (
          dialog ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)
        )
          return;
        if (e.key === '?') {
          e.preventDefault();
          setDialog('shortcuts');
          return;
        }
        if (e.key === '/') {
          e.preventDefault();
          setCollapsed(false);
          setScreen('inbox');
          requestAnimationFrame(() => search.current?.focus());
        }
        if (
          ['j', 'k', 'ArrowDown', 'ArrowUp'].includes(e.key) &&
          listing.rows.length &&
          list.current?.contains(e.target as Node)
        ) {
          e.preventDefault();
          focusRow(cursor + (['j', 'ArrowDown'].includes(e.key) ? 1 : -1));
        }
      }}
    >
      <TooltipLayer />
      <header className="kp-bar">
        {narrow ? (
          screen === 'mail' && (
            <button
              className="kp-btn"
              onClick={() => {
                setScreen('inbox');
                requestAnimationFrame(() => focusRow(cursor));
              }}
            >
              <Icon name="back" size={14} />
              {t('邮件列表', 'Mail list')}
            </button>
          )
        ) : (
          <Tool
            icon="panel"
            label={collapsed ? t('显示列表', 'Show list') : t('收起列表', 'Hide list')}
            onClick={() => setCollapsed(!collapsed)}
          />
        )}
        <label className="kp-scope">
          <Icon name="inbox" size={16} />
          <select
            aria-label={t('选择归档', 'Select archive')}
            value={box.scope}
            onChange={(e) => {
              box.setScope(e.target.value);
              setScreen('inbox');
              setCollapsed(false);
            }}
          >
            <option value="">{t('全部缓存', 'All cached mail')}</option>
            <option value="all">{t('全部归档 (all)', 'All archives (all)')}</option>
            <optgroup label={t('我的订阅', 'Subscriptions')}>
              {box.settings.watchedLists.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </optgroup>
            <optgroup label={t('其他归档', 'Other archives')}>
              {ids
                .filter((id) => id !== 'all' && !box.settings.watchedLists.includes(id))
                .map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
            </optgroup>
          </select>
          <Icon name="down" size={14} />
        </label>
        <div className="kp-search-row">
          <div
            className="kp-search-wrap"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setSearchPanel(false);
            }}
          >
          <label className="kp-search" title={t('按 / 快速聚焦搜索', 'Press / to focus search')}>
            <Icon name="search" />
            <input
              ref={search}
              onFocus={() => setSearchPanel(true)}
              onClick={() => setSearchPanel(true)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === 'Escape') {
                  pendingEnter.current = undefined;
                  setSearchPanel(false);
                  box.applyQuery('');
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  setSearchPanel(false);
                  const wanted = box.draft.trim();
                  if (box.loadedKey === box.listKey && wanted === box.query && !box.busy) {
                    if (box.rows[0]) open(box.rows[0]);
                  } else {
                    pendingEnter.current = wanted;
                    box.applyQuery(wanted);
                  }
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  focusRow(0);
                }
              }}
              type="search"
              value={box.draft}
              placeholder={t('搜索主题或发件人', 'Search subjects or senders')}
              aria-label={t('搜索邮件', 'Search mail')}
              aria-keyshortcuts="/"
              title={t('按 / 快速聚焦搜索', 'Press / to focus search')}
              onChange={(e) => {
                pendingEnter.current = undefined;
                box.setDraft(e.target.value);
                setSearchPanel(true);
                setScreen('inbox');
                setCollapsed(false);
              }}
            />
            <kbd className="kp-search-kbd" aria-hidden="true">/</kbd>
          </label>
          {searchPanel && (
            <div className="kp-search-panel" role="dialog" aria-label={t('高级搜索', 'Advanced search')}>
              <section>
                <h4>{t('快速筛选', 'Quick filters')}</h4>
                <div className="kp-search-chips">
                  {quickSearches.map((item) => (
                    <button
                      key={item.expr}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => applyQuickSearch(item.expr)}
                    >
                      {item.label} <code>{item.expr}</code>
                    </button>
                  ))}
                </div>
              </section>
              <section>
                <h4>{t('字段与语法', 'Fields and syntax')}</h4>
                <div className="kp-search-chips">
                  {syntaxHints.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => insertHint(item.insert)}
                    >
                      <code>{item.label}</code>
                    </button>
                  ))}
                </div>
                <p className="kp-muted">
                  {t(
                    '支持引号短语、AND / OR / NOT 和括号，例如 author:"li" AND is:patch。',
                    'Phrases, AND / OR / NOT and parentheses are supported, e.g. author:"li" AND is:patch.',
                  )}
                </p>
              </section>
              {box.searchHistory.length > 0 && (
                <section>
                  <h4>{t('最近搜索', 'Recent searches')}</h4>
                  <div className="kp-search-chips">
                    {box.searchHistory.slice(0, 6).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pickRecent(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
          </div>
        </div>
        <div className="kp-secondary-controls">
          <Tool
            icon="tune"
            label={t('筛选与视图', 'Filters and views')}
            onClick={() => setDialog('filter')}
          />
          <span className={box.syncing ? 'kp-syncing' : ''}>
            <Tool
              icon="refresh"
              label={
                box.syncing
                  ? t('正在同步', 'Syncing')
                  : box.lastSync
                    ? t('同步归档 · ', 'Sync archives · ') + formatRelativeTime(box.lastSync, t)
                    : t('同步归档', 'Sync archives')
              }
              disabled={box.syncing}
              onClick={refresh}
            />
          </span>
          <Tool
            icon="gear"
            label={t('订阅与设置', 'Subscriptions and settings')}
            onClick={() => setDialog('settings')}
          />
          <Tool
            icon="question"
            label={t('键盘快捷键', 'Keyboard shortcuts')}
            onClick={() => setDialog('shortcuts')}
          />
        </div>
        <details
          className="kp-more-controls"
          ref={moreMenu}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeMenu();
          }}
        >
          <summary
            className="kp-tool kp-more-toggle"
            aria-label={moreLabel}
            data-tooltip={moreLabel}
          >
            <Icon name="more" />
            {(box.syncing || hasSyncFailure) && (
              <span
                className="kp-sync-badge"
                data-tone={box.syncing ? 'sync' : 'error'}
                aria-hidden="true"
              />
            )}
          </summary>
          <div className="kp-more-menu">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                setDialog('filter');
              }}
            >
              <Icon name="tune" size={14} />
              {t('筛选与视图', 'Filters and views')}
            </button>
            <button
              type="button"
              disabled={box.syncing}
              onClick={() => {
                closeMenu();
                refresh();
              }}
            >
              <Icon name="refresh" size={14} />
              {box.syncing ? t('正在同步…', 'Syncing…') : t('同步归档', 'Sync archives')}
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                setDialog('settings');
              }}
            >
              <Icon name="gear" size={14} />
              {t('订阅与设置', 'Subscriptions and settings')}
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                setDialog('shortcuts');
              }}
            >
              <Icon name="question" size={14} />
              {t('键盘快捷键', 'Keyboard shortcuts')}
            </button>
          </div>
        </details>
        <button
          ref={aiToggle}
          className="kp-ai-toggle"
          aria-expanded={aiOpen}
          aria-label={t('AI 解读', 'AI reader')}
          disabled={!activeId || (readyId !== activeId && !(narrow && screen === 'inbox'))}
          onClick={() => {
            if (autoAi) {
              setScreen('mail');
              return;
            }
            if (aiOpen) closeAi();
            else {
              setScreen('mail');
              setAiFor(activeId);
            }
          }}
        >
          <Icon name="sparkles" size={16} />
          <span>{t('AI 解读', 'AI reader')}</span>
        </button>
      </header>
      {box.syncError && (
        <div className="kp-sync-notice" role="status">
          <details className="kp-notice">
            <DisclosureTitle>
              {box.failedLists.length > 0
                ? t(
                    '部分归档同步失败（' + box.failedLists.join('、') + '），可继续读缓存邮件',
                    'Some archives failed (' + box.failedLists.join(', ') + '). Cached mail is still available.',
                  )
                : t(
                    '部分归档同步失败，可继续读缓存邮件',
                    'Some archives could not sync. Cached mail is still available.',
                  )}
            </DisclosureTitle>
            <p>{box.syncError}</p>
          </details>
          {box.failedLists.length > 0 && (
            <button
              type="button"
              className={'kp-btn' + (box.syncing ? ' kp-syncing' : '')}
              disabled={box.syncing}
              onClick={() => void box.sync(box.failedLists)}
            >
              <Icon name="refresh" size={13} />
              {box.syncing ? t('正在重试…', 'Retrying…') : t('重试失败项', 'Retry failed')}
            </button>
          )}
        </div>
      )}
      <div className="kp-layout">
        <aside
          ref={(el) => {
            if (el) el.inert = !narrow && collapsed;
          }}
          className="kp-inbox"
          aria-label={t('邮件列表', 'Mail list')}
        >
          <div className="kp-inbox-tools" ref={inboxTools}>
            <nav className="kp-scopes" ref={scopeNav} aria-label={t('浏览范围', 'Mail scope')}>
              {(
                [
                  ['all', 'inbox', t('全部邮件', 'All mail')],
                  ['unread', 'envelope', t('未读', 'Unread')],
                  ['favorite', 'star', t('收藏', 'Starred')],
                  ['watch', 'bell', t('关注', 'Watched')],
                ] as const
              ).map(([id, icon, label]) => (
                <button
                  className="kp-scope-choice"
                  key={id}
                  aria-pressed={box.filter === id}
                  aria-label={label}
                  data-tooltip={label}
                  onClick={() => box.setFilter(id)}
                  onDoubleClick={(e) => {
                    e.preventDefault();
                    scrollListToTop();
                  }}
                >
                  <Icon name={icon} size={14} />
                  <span className="kp-scope-label">{label}</span>
                </button>
              ))}
              {box.filter === 'patch' && (
                <button aria-pressed="true" onClick={() => box.setFilter('all')}>
                  {t('补丁 ×', 'Patches ×')}
                </button>
              )}
              {box.views.length > 0 && (
                <button
                  className="kp-text"
                  ref={viewsToggle}
                  aria-expanded={savedOpen}
                  aria-label={t('视图', 'Views')}
                  data-tooltip={t('视图', 'Views')}
                  onClick={() => setSavedOpen(!savedOpen)}
                >
                  <span className="kp-scope-label kp-view-label">{t('视图', 'Views')}</span>{' '}
                  <Icon name="down" size={12} />
                </button>
              )}
            </nav>
            <Tool
              icon="check"
              label={t('当前列表全部已读', 'Mark current list as read')}
              disabled={box.busy || !hasUnread}
              onClick={() => void box.markAllRead()}
            />
            <Tool
              icon={box.compact ? 'dense' : 'detailed'}
              label={box.compact ? t('切换为详细列表', 'Switch to detailed list') : t('切换为紧凑列表', 'Switch to compact list')}
              onClick={() => box.setCompact((compact) => !compact)}
            />
          </div>
          {box.pending > 0 && (
            <div className="kp-pending-row">
              <button className="kp-new-inline" onClick={() => void box.showNew()}>
                {t('↑ ' + box.pending + ' 封新邮件', '↑ ' + box.pending + ' new')}
              </button>
            </div>
          )}
          <Reveal open={savedOpen && box.views.length > 0}>
            <div className="kp-view-list">
              {box.views.map((v) => (
                <button
                  key={v.id}
                  onClick={() => {
                    box.setMode(v.mode ?? 'topic');
                    box.setScope(v.scope ?? '');
                    box.setFilter(v.readFilter ?? 'all');
                    box.applyQuery(v.query);
                    setSavedOpen(false);
                    viewsToggle.current?.focus({ preventScroll: true });
                  }}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </Reveal>
          {(fields.author || fields.type || fields.since || box.mode !== 'topic') && (
            <div className="kp-chips">
              {(['author', 'type', 'since'] as const)
                .filter((k) => fields[k])
                .map((k) => (
                  <button
                    key={k}
                    title={t('移除条件', 'Remove filter')}
                    onClick={() => box.applyQuery(filterQuery({ ...fields, [k]: '' }))}
                  >
                    {fields[k]} ×
                  </button>
                ))}
              {box.mode !== 'topic' && (
                <button onClick={() => box.setMode('topic')}>
                  {box.mode === 'patch' ? t('仅补丁', 'Patches') : t('逐封邮件', 'Messages')} ×
                </button>
              )}
            </div>
          )}
          {box.query && (
            <div className="kp-search-scope">
              <span title={box.remoteLists.join(', ')}>
                {Object.keys(box.remoteState).length
                  ? t('已查归档', 'Searched') +
                    ' · ' +
                    Object.entries(box.remoteState)
                      .filter(([, v]) => !v.error)
                      .map(([id]) => id)
                      .join(', ')
                  : t('已缓存邮件', 'Cached mail')}
              </span>
              {box.searching ? (
                <span className="kp-search-actions">
                  <small role="status">
                    {box.searchingList
                      ? t('搜索中 · ' + box.searchingList, 'Searching · ' + box.searchingList)
                      : t('搜索中…', 'Searching…')}
                  </small>
                  <button type="button" onClick={box.cancelSearch}>{t('取消', 'Cancel')}</button>
                </span>
              ) : (
                <button disabled={box.remoteDone} onClick={() => box.searchArchive()}>
                  {box.remoteDone
                    ? t('归档已搜索', 'Archive searched')
                    : box.scope
                      ? t('搜索 ', 'Search ') + box.scope
                      : t(
                          '搜索 ' + box.remoteLists.length + ' 个订阅归档',
                          'Search ' + box.remoteLists.length + ' subscriptions',
                        )}
                </button>
              )}
            </div>
          )}
          <div
            className={'kp-inbox-scroll' + (box.compact ? ' kp-compact' : '')}
            ref={list}
            onScroll={(e) => {
              if (savedPosition.current === undefined)
                positions.current.set(box.listKey, e.currentTarget.scrollTop);
            }}
          >
            {box.error && (
              <div className="kp-notice" role="alert">
                {box.error} <button onClick={box.retry}>{t('重试', 'Retry')}</button>
              </div>
            )}
            {listing.rows.map((row, index) => {
              const members = row.memberIds ?? [row.id];
              const starred = members.some((id) => box.flags.favorite[id.toLowerCase()]);
              const unread = members.some((id) => !box.flags.read?.[id.toLowerCase()]);
              const watchNew = members.some((id) => {
                const watchedAt = box.flags.watch?.[id.toLowerCase()];
                return watchedAt !== undefined && row.date > watchedAt;
              });
              const stamp = formatRowDate(row.date);
              const next = stamp.heading;
              const nested = row === listing.nested;
              const heading = !nested && day !== next;
              if (!nested) day = next;
              const revision = row.activity?.revision;
              const latestReply = row.activity?.reply;
              const kindLabel = <MailKind type={row.type} t={t} version={row.version} />;
              return (
                <div key={row.key}>
                  {heading && (
                    <div className="kp-day">
                      {next} <span />
                    </div>
                  )}
                  <button
                    data-index={index}
                    tabIndex={index === Math.min(cursor, listing.rows.length - 1) ? 0 : -1}
                    onFocus={() => setCursor(index)}
                    className="kp-mail-row"
                    data-kind={row.type}
                    data-series-child={nested || undefined}
                    data-unread={unread || undefined}
                    aria-current={listing.current === index}
                    onClick={() => open(row)}
                  >
                    <span className="kp-subject">
                      {unread && <span className="kp-unread-dot" aria-hidden="true" />}
                      {!box.compact && kindLabel}
                      <strong title={row.title}>{row.title}</strong>
                    </span>
                    {!box.compact && row.preview && (
                      <span className="kp-row-preview">
                        {row.previewSource === 'reply' && t('最新回复 · ', 'Latest reply · ')}
                        {row.previewSource === 'part' && t('子补丁 · ', 'Series patch · ')}
                        {row.preview}
                      </span>
                    )}
                    {!box.compact && row.filePath && (
                      <span
                        className="kp-row-diff"
                        title={
                          row.fileCountLabel && row.fileCountLabel !== '1'
                            ? t(
                                '已缓存的变更 · ' + row.fileCountLabel + ' 个文件',
                                'Cached changes · ' + row.fileCountLabel + ' files',
                              )
                            : t('已缓存的变更 · ', 'Cached changes · ') + row.filePath
                        }
                      >
                        <Icon name="files" size={12} />
                        {row.fileCountLabel && row.fileCountLabel !== '1' ? (
                          <span>{t(row.fileCountLabel + ' 个文件', row.fileCountLabel + ' files')}</span>
                        ) : (
                          <code>{row.filePath.split('/').pop()}</code>
                        )}
                        {row.additions !== undefined && <span className="kp-plus">+{row.additions}</span>}
                        {row.deletions !== undefined && <span className="kp-minus">−{row.deletions}</span>}
                      </span>
                    )}
                    <span className="kp-row-meta">
                      {!box.compact && (row.parts ?? 0) > 1 && (
                        <span>{t(row.parts + ' 个补丁', row.parts + ' patches')}</span>
                      )}
                      {!box.scope && <span className="kp-row-archive">{row.list}</span>}
                      {box.compact && kindLabel}
                      <span className="kp-row-author">
                        {row.lastAuthor
                          ? (box.compact ? '' : row.author + ' · ') + t('回复 ', 'Reply · ') + row.lastAuthor
                          : row.author}
                        {!box.compact && !row.preview && !row.filePath && !row.lastAuthor &&
                          row.authorEmail && row.authorEmail !== row.author && ' <' + row.authorEmail + '>'}
                      </span>
                      <span className="kp-flex" />
                      {watchNew && (
                        <>
                          <span
                            className="kp-watch-new"
                            title={t('关注的讨论有新动态', 'New activity in watched discussion')}
                            aria-hidden="true"
                          />
                          <span className="kp-sr-only">
                            {t('关注的讨论有新动态', 'New activity in watched discussion')}
                          </span>
                        </>
                      )}
                      {starred && <Icon name="star" size={12} filled />}
                      <time dateTime={stamp.iso} title={stamp.full}>
                        {stamp.label}
                      </time>
                      {row.replies > 0 && (
                        <small>
                          <Icon name="reply" size={12} />
                          {row.replies}
                        </small>
                      )}
                    </span>
                  </button>
                  {box.filter === 'favorite' && (revision || latestReply) && (
                    <div className="kp-series-activity">
                      {revision && <button onClick={() => openActivity(row, revision)}>
                        <Icon name="versions" size={12} />
                        {t('比较新版 v', 'Compare v') + revision.version}
                      </button>}
                      {latestReply && <button title={latestReply.excerpt || latestReply.title}
                        onClick={() => openActivity(row, latestReply)}>
                        <Icon name="reply" size={12} />
                        <span>{t('最新回复 · ', 'Latest reply · ') + latestReply.author}
                          {latestReply.excerpt && ' · ' + latestReply.excerpt}</span>
                      </button>}
                    </div>
                  )}
                </div>
              );
            })}
            {!listing.rows.length &&
              (box.busy || box.syncing ? (
                <div
                  className="kp-list-skeleton"
                  role="status"
                  aria-label={t('正在读取归档…', 'Reading the archive…')}
                >
                  {Array.from({ length: 6 }, (_, i) => (
                    <div className="kp-skeleton-row" key={i}>
                      <span className="kp-skeleton kp-sk-title" />
                      <span className="kp-skeleton kp-sk-meta" />
                    </div>
                  ))}
                  <span className="kp-sr-only">{t('正在读取归档…', 'Reading the archive…')}</span>
                </div>
              ) : (
                <p className="kp-list-state">
                  {box.query
                    ? t('当前条件没有匹配邮件', 'No matches for these filters')
                    : box.filter === 'unread'
                      ? t('没有未读邮件', 'You are all caught up.')
                      : box.filter === 'watch'
                        ? t('还没有关注任何讨论', 'Nothing watched yet.')
                      : box.filter === 'favorite'
                        ? t('还没有收藏，读信时点星标即可收藏。', 'Star a message to save it here.')
                        : box.syncError
                          ? t('暂时无法读取归档', 'Archive unavailable')
                          : t('这个归档还没有缓存', 'No cached mail in this archive')}
                  {!box.busy && (box.query || box.filter !== 'all') && (
                    <button className="kp-btn" onClick={clearFilters}>
                      {t('清除筛选', 'Clear filters')}
                    </button>
                  )}
                  {!box.busy && !box.query && box.filter === 'all' && (
                    <button className="kp-btn" onClick={refresh}>
                      {t('同步归档', 'Sync archive')}
                    </button>
                  )}
                </p>
              ))}
            {box.more && (
              <button className="kp-load-more" disabled={box.busy} onClick={() => box.load(true)}>
                {box.busy ? t('正在读取…', 'Loading…') : t('加载更早的邮件', 'Load older mail')}
              </button>
            )}
          </div>
        </aside>
        {!narrow && !collapsed && (
          <PaneDivider
            label={t('调整邮件列表宽度', 'Resize mail list')}
            min={INBOX_MIN}
            max={widths.inboxMax}
            size={widths.inbox}
            resize={resizeInbox}
            dragging={setDragging}
            collapse={() => setCollapsed(true)}
          />
        )}
        <main className="kp-reader" aria-label={t('阅读器', 'Reader')}>
          {root && narrow !== undefined && (opened || !narrow || screen === 'mail') ? (
            route.map((entry, i) => (
              <div key={JSON.stringify([entry.id, entry.activityVisit])} className="kp-route" hidden={i !== route.length - 1}>
                <Reader
                  id={entry.id}
                  compareFrom={entry.compareFrom}
                  openLetter={!!entry.activityVisit && !entry.compareFrom}
                  active={i === route.length - 1}
                  onReady={setReadyId}
                  aiOpen={aiOpen && i === route.length - 1}
                  closeAi={closeAi}
                  overlay={widths.overlay}
                  parent={i > 0 ? route[i - 1]?.title : undefined}
                  back={back}
                  divider={
                    aiOpen && !widths.overlay && i === route.length - 1 ? (
                      <PaneDivider
                        reverse
                        label={t('调整 AI 解读宽度', 'Resize AI reader')}
                        size={widths.ai}
                        min={AI_MIN}
                        max={widths.aiMax}
                        resize={resizeAi}
                        dragging={setDragging}
                        collapse={closeAi}
                      />
                    ) : null
                  }
                  row={root}
                  box={box}
                  t={t}
                  locale={locale}
                  notify={notify}
                  select={enter}
                  selectPart={(mail) => enter(mail.id, mail.baseSubject, inboxRow({
                    kind: 'mail', summary: mail, favorite: false, replyCount: 0, isReply: !!mail.inReplyTo,
                  }))}
                />
              </div>
            ))
          ) : (
            <div className="kp-empty">
              <Icon name="envelope" size={36} />
              <p>
                {box.busy
                  ? t('正在整理邮件…', 'Loading mail…')
                  : t('选择邮件开始阅读', 'Select a message to read')}
              </p>
            </div>
          )}
        </main>
      </div>
      {dialog === 'settings' && (
        <Preferences
          boot={boot}
          knownLists={ids}
          box={box}
          t={t}
          close={() => setDialog(undefined)}
        />
      )}
      {dialog === 'filter' && <Filters boot={boot} box={box} t={t} close={() => setDialog(undefined)} />}
      {dialog === 'shortcuts' && (
        <Dialog
          title={t('键盘快捷键', 'Keyboard shortcuts')}
          closeLabel={t('关闭', 'Close')}
          close={() => setDialog(undefined)}
        >
          <dl className="kp-shortcuts">
            {shortcuts.map((entry) => (
              <div key={entry.keys.join('+') + entry.label}>
                <dt>
                  {entry.keys.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </dt>
                <dd>{entry.label}</dd>
              </div>
            ))}
          </dl>
        </Dialog>
      )}
      {notice && (
        <div className="kp-toast" role="status">
          {notice}
        </div>
      )}
    </section>
  );
}
