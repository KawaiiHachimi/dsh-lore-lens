import { useEffect, useRef, useState } from 'react';
import type {
  AiRequest,
  ListQueryResult,
  MailGetResult,
  MailSummary,
  RemoteSearchResult,
  ThreadView,
} from '../../shared/types.js';
import {
  DEFAULT_TIMELINE_DAYS,
  relatedMail,
  searchTerms,
  timelineWindow,
  type TimelineSource,
} from '../../shared/timeline.js';
import { getMail, rpc, streamAi } from '../api.js';
import { Markdown } from '../markdown.js';
import { normalizeCitationId, parseLoreCitation } from '../../shared/lore-link.js';
import { formatDateTime, type Translate } from '../i18n.js';
import { readLocal, writeLocal } from './reading-state.js';
import { Icon, DisclosureTitle, message } from './ui.js';

interface Props {
  data: MailGetResult;
  lists: string[];
  language: 'zh' | 'en';
  locale: 'zh' | 'en';
  budget: number;
  t: Translate;
  open: (id: string, title: string) => void;
}
const labels = {
  thread: ['同一讨论串', 'Same thread'],
  revision: ['关联版本', 'Linked revision'],
  series: ['同一补丁系列', 'Same series'],
  files: ['改动同一文件', 'Shared file'],
  subject: ['相同主题', 'Same subject'],
  terms: ['相关术语', 'Shared terms'],
} as const;

export function Timeline({ data, lists, language, locale, budget, t, open }: Props) {
  const [days, setDays] = useState(() => String(readLocal('timeline-days', DEFAULT_TIMELINE_DAYS)));
  const [busy, setBusy] = useState(false),
    [stage, setStage] = useState(''),
    [error, setError] = useState(''),
    [warnings, setWarnings] = useState<string[]>([]);
  const [matched, setMatched] = useState(0);
  const [items, setItems] = useState<TimelineSource[]>([]),
    [answer, setAnswer] = useState(''),
    [windowLabel, setWindowLabel] = useState('');
  const active = useRef<AbortController>();
  useEffect(() => () => active.current?.abort(), []);
  const number = Number(days),
    valid = Number.isSafeInteger(number) && number >= 1;
  async function run() {
    if (!valid || active.current) return;
    const c = new AbortController();
    active.current = c;
    const now = Date.now(),
      range = timelineWindow(number, now);
    const anchor = data.mail ?? data.summary;
    const sources = [...new Set([anchor.list, ...lists].filter(Boolean))];
    const known = new Map<string, TimelineSource['reason']>(),
      pool: MailSummary[] = [];
    function add(messages: MailSummary[], reason: TimelineSource['reason']) {
      for (const mail of messages) {
        known.set(mail.id.toLowerCase(), reason);
        pool.push(mail);
      }
    }
    function warn(s: string) {
      if (!c.signal.aborted) setWarnings((old) => [...old, s]);
    }
    function check() {
      c.signal.throwIfAborted();
    }
    async function model(req: AiRequest, delta: (text: string) => void) {
      let failed = '';
      await streamAi(
        req,
        {
          onDelta: (s) => {
            if (!c.signal.aborted) delta(s);
          },
          onError: (e) => {
            failed = e.message || t('模型调用失败', 'Model request failed');
          },
        },
        c.signal,
      );
      check();
      if (failed) throw Error(failed);
    }
    writeLocal('timeline-days', number);
    setBusy(true);
    setStage(t('AI 正在提取检索词…', 'Choosing search terms…'));
    setAnswer('');
    setItems([]);
    setMatched(0);
    setWarnings([]);
    setError('');
    setWindowLabel(formatDateTime(range.from, locale) + ' — ' + formatDateTime(range.to, locale));
    try {
      add(data.thread?.flat.map((n) => n.summary) ?? [], 'thread');
      add(data.seriesParts ?? [], 'series');
      for (const r of data.revisions?.items ?? []) {
        known.set(r.id.toLowerCase(), 'revision');
        pool.push({
          ...anchor,
          id: r.id,
          date: r.date,
          subject: r.subject,
          baseSubject: r.subject,
          fromName: r.author,
          excerpt: undefined,
          files: undefined,
        });
      }
      let plan = '';
      try {
        await model(
          {
            mailId: anchor.id,
            language,
            action: 'custom',
            scope: 'mail',
            question:
              'Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings.',
          },
          (s) => {
            plan += s;
          },
        );
      } catch (e) {
        check();
        warn(t('检索词使用标题和文件名。', 'Using subject and file terms.'));
      }
      let proposed: string[] = [];
      try {
        const values = JSON.parse(plan.match(/\[[\s\S]*?\]/)?.[0] || '[]');
        if (Array.isArray(values)) proposed = values.filter((v) => typeof v === 'string');
      } catch {}
      const terms = searchTerms(anchor, proposed);
      const since = 'since:' + new Date(range.from).toISOString().slice(0, 10);
      const subjectWords = terms.map((w) => 'subject:' + w);
      const localTerms = [
        ...subjectWords,
        ...(anchor.files || []).slice(0, 3).map((f) => 'path:"' + f.replace(/["()]/g, ' ') + '"'),
      ];
      const query = (conditions: string[]) =>
        conditions.map((condition) => '(' + since + ' ' + condition + ')').join(' OR ');
      setStage(t('检索本地缓存及 Lore 归档…', 'Searching cache and Lore…'));
      if (localTerms.length) {
        try {
          let cursor: string | null | undefined;
          for (let page = 0; page < 3; page++) {
            const result = await rpc<ListQueryResult>(
              'list.query',
              {
                mode: 'mail',
                limit: 200,
                query: query(localTerms),
                cursor,
                includeNew: true,
                loadOlder: false,
              },
              c.signal,
            );
            check();
            for (const item of result.items) if (item.kind === 'mail') pool.push(item.summary);
            if (result.items.length < 200 || !result.nextCursor || cursor === result.nextCursor) break;
            cursor = result.nextCursor;
          }
        } catch (e) {
          check();
          warn(t('本地检索失败 · ', 'Cache search failed · ') + message(e, t));
        }
      }
      try {
        const r =
          data.thread?.source === 'remote-thread'
            ? { thread: data.thread, error: undefined }
            : await rpc<{ thread?: ThreadView; error?: string }>(
                'thread.load',
                { id: anchor.id, fetchRemote: true },
                c.signal,
              );
        check();
        add(r.thread?.flat.map((n) => n.summary) ?? [], 'thread');
        if (r.error) warn(t('讨论串未完整拉取 · ', 'Partial thread · ') + r.error);
      } catch (e) {
        check();
        warn(t('讨论串未完整拉取 · ', 'Partial thread · ') + message(e, t));
      }
      if (subjectWords.length)
        for (const list of sources) {
          setStage(t('正在检索 ', 'Searching ') + list + '…');
          try {
            let offset = 0;
            for (let page = 0; page < 2; page++) {
              const r = await rpc<RemoteSearchResult>(
                'search.remote',
                { lists: [list], query: query(subjectWords), limit: 100, offset },
                c.signal,
              );
              check();
              pool.push(...r.items.map((hit) => hit.summary));
              if (r.error) {
                warn(list + ' · ' + r.error);
                break;
              }
              if (r.nextOffset === undefined || r.nextOffset <= offset) break;
              if (page === 1)
                warn(list + ' · ' + t('此归档还有更多匹配项', 'More matches exist in this archive'));
              offset = r.nextOffset;
            }
          } catch (e) {
            check();
            warn(list + ' · ' + message(e, t));
          }
        }
      check();
      const ranked = relatedMail(anchor, pool, known, number, now, terms);
      setMatched(ranked.length);
      // NNTP and older cached headers can lack an excerpt. Retrieve a few of the strongest originals.
      for (const hit of ranked.filter((s) => !s.mail.excerpt?.trim()).slice(0, 4)) {
        try {
          const full = await getMail({ id: hit.mail.id, fetch: true }, c.signal);
          check();
          if (full.mail) {
            const snippet = full.mail.bodyText
              .split(/^diff --git /m)[0]
              .split('\n')
              .filter((line) => !/^>|^Signed-off-by:|^-- $/.test(line))
              .join(' ')
              .trim();
            hit.mail = { ...hit.mail, excerpt: snippet.slice(0, 350) };
          }
        } catch {
          check();
        }
      }
      // Prioritize strong evidence, then put the selected messages back into chronological order.
      const maxContext = Math.min(19000, Math.floor((budget || 24000) * 0.24));
      let used = 0;
      const selected: TimelineSource[] = [];
      const record = (s: TimelineSource) =>
        JSON.stringify({
          date: new Date(s.mail.date).toISOString(),
          id: s.mail.id,
          from: s.mail.fromName,
          subject: s.mail.subject,
          relation: s.reason,
          excerpt: (s.mail.excerpt || '').slice(0, 350),
        });
      for (const candidate of ranked) {
        const length = record(candidate).length + 1;
        if (length + used > maxContext) continue;
        selected.push(candidate);
        used += length;
        if (selected.length === 16) break;
      }
      selected.sort((a, b) => a.mail.date - b.mail.date || a.mail.id.localeCompare(b.mail.id));
      setItems(selected);
      if (!selected.length) {
        setStage(t('此时间范围内没有找到关联邮件。', 'No related messages found in this period.'));
        return;
      }
      setStage(t('AI 正在核对关联和整理时间线…', 'Checking relevance and building the timeline…'));
      await model(
        {
          mailId: anchor.id,
          action: 'custom',
          scope: 'selection',
          language,
          selectionText: selected.map(record).join('\n'),
          question:
            'Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: ' +
            new Date(range.from).toISOString() +
            ' to ' +
            new Date(now).toISOString() +
            '. Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so.',
        },
        (s) => setAnswer((old) => old + s),
      );
      setStage('');
    } catch (e) {
      if (!c.signal.aborted) {
        setError(message(e, t));
        setStage('');
      }
    } finally {
      if (active.current === c) {
        active.current = undefined;
        if (!c.signal.aborted) setBusy(false);
      }
    }
  }
  function stop() {
    active.current?.abort();
    active.current = undefined;
    setBusy(false);
    setStage(t('已停止。', 'Stopped.'));
  }
  return (
    <section className="kp-timeline">
      <form
        className="kp-tools"
        onSubmit={(e) => {
          e.preventDefault();
          void run();
        }}
      >
        <label>
          {t('最近', 'Last')}{' '}
          <input
            type="number"
            min="1"
            step="1"
            required
            disabled={busy}
            value={days}
            aria-label={t('时间线天数', 'Timeline days')}
            onChange={(e) => setDays(e.target.value)}
          />{' '}
          {t('天', 'days')}
        </label>
        <button type="submit" disabled={busy || !valid}>
          <Icon name="search" />
          {t('查找关联邮件', 'Find related mail')}
        </button>
        {busy && (
          <button type="button" onClick={stop}>
            {t('停止', 'Stop')}
          </button>
        )}
      </form>
      <small>
        {windowLabel ||
          t(
            '从现在往前计算，搜索缓存、讨论串和订阅归档。',
            'Counts back from now across the cache, thread and subscribed archives.',
          )}
      </small>
      {stage && <p role="status">{stage}</p>}
      {error && (
        <p className="kp-notice" role="alert">
          {error}
        </p>
      )}
      {!!warnings.length && (
        <details>
          <DisclosureTitle>
            {t('检索说明', 'Search notes')} ({warnings.length})
          </DisclosureTitle>
          {warnings.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </details>
      )}
      {answer && (
        <div
          onClick={(e) => {
            const a = (e.target as HTMLElement).closest('a');
            if (!a) return;
            const citation = parseLoreCitation(a.href);
            if (!citation) return;
            const mid = normalizeCitationId(citation.id);
            const hit = items.find((s) => normalizeCitationId(s.mail.id) === mid);
            if (hit) {
              e.preventDefault();
              open(hit.mail.id, hit.mail.subject);
            }
          }}
        >
          <Markdown text={answer} citations citationTitle={() => t('打开来源邮件', 'Open source mail')} />
        </div>
      )}
      {!!items.length && (
        <div className="kp-related">
          <h4>
            {t('候选原信', 'Source candidates')} · {items.length} / {matched}
          </h4>
          {items.map(({ mail, reason }) => (
            <button key={mail.id} onClick={() => open(mail.id, mail.baseSubject)}>
              <time>{formatDateTime(mail.date, locale)}</time>
              <span>{mail.baseSubject}</span>
              <small>{t(labels[reason][0], labels[reason][1])}</small>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
