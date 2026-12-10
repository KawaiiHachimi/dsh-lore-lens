import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { AiAction, AiScope, AiRequest } from '../../shared/types.js';
import { copyText, streamAi } from '../api.js';
import type { Translate } from '../i18n.js';
import { Markdown } from '../markdown.js';
import { normalizeCitationId, parseLoreCitation } from '../../shared/lore-link.js';
import { DisclosureTitle, Icon, Tool, errorText, message } from './ui.js';

import { FollowUp } from './follow-up.js';

type Evidence = { id: string; title: string; author: string };
export interface ReadingTask {
  label: string;
  action: AiAction;
  scope: AiScope;
  filePath?: string;
  source: string;
  citationHint?: string;
}
interface Turn {
  task: ReadingTask;
  answer: string;
  model: string;
  cached: boolean;
  status: 'busy' | 'done' | 'failed' | 'stopped';
  error?: string;
  question?: string;
  request: AiRequest;
  sources: Evidence[];
}
interface Props {
  id: string;
  initial: ReadingTask;
  timeline: ReactNode;
  choices?: ReadingTask[];
  current: ReadingTask;
  evidence: Evidence[];
  showSuggestions?: boolean;
  viewSource: (id: string, path?: string, line?: number, quote?: string) => void;
  language: 'zh' | 'en';
  t: Translate;
  close?: () => void;
  notify: (s: string) => void;
}
export function AnalysisView({
  id,
  initial,
  timeline,
  choices,
  current,
  evidence,
  showSuggestions = true,
  viewSource,
  language,
  t,
  close,
  notify,
}: Props) {
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const active = useRef<AbortController>();
  const bottom = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const last = turns.at(-1);
  const lastProgress = last?.answer.length ?? 0;
  const hasTurns = turns.length > 0;
  const busy = last?.status === 'busy';
  function stop() {
    active.current?.abort();
    setTurns((prev) =>
      prev.map((v, i) => (i === prev.length - 1 && v.status === 'busy' ? { ...v, status: 'stopped' } : v)),
    );
  }
  function start(task: ReadingTask, prompt?: string, retry?: Turn) {
    active.current?.abort();
    const abort = new AbortController();
    active.current = abort;
    const earlier = turns
      .filter(
        (turn) =>
          turn.status === 'done' && turn.task.scope === task.scope && turn.task.filePath === task.filePath,
      )
      .slice(-2);
    const quoted = earlier
      .map((turn) => JSON.stringify([turn.question || turn.task.label, turn.answer.slice(0, 410)]))
      .join('\n');
    // Send the recent exchange with the question, including on older DSH hosts.
    const request: AiRequest = retry
      ? { ...retry.request, force: true }
      : {
          mailId: id,
          action: prompt ? 'custom' : task.action,
          scope: task.scope,
          filePath: task.filePath,
          language,
          question: [
            prompt,
            task.citationHint,
            quoted && prompt ? 'Earlier exchanges, context only: ' + quoted : undefined,
            'Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers.',
          ]
            .filter(Boolean)
            .join('\n'),
        };
    const next: Turn = {
      task,
      request,
      sources:
        retry?.sources ??
        (task.scope === 'thread' || task.scope === 'series' ? evidence : evidence.filter((s) => s.id === id)),
      question: prompt ?? retry?.question,
      answer: '',
      model: '',
      cached: false,
      status: 'busy',
    };
    stickToBottom.current = true;
    setTurns((prev) => [...(retry ? prev.slice(0, -1) : prev), next]);
    function update(fn: (prev: Turn) => Turn) {
      if (!abort.signal.aborted) setTurns((prev) => prev.map((v, i) => (i === prev.length - 1 ? fn(v) : v)));
    }
    streamAi(
      request,
      {
        onMeta: (meta) => {
          if (meta && typeof meta === 'object')
            update((v) => ({
              ...v,
              model: 'model' in meta ? String(meta.model) : '',
              cached: 'cached' in meta && meta.cached === true,
            }));
        },
        onDelta: (chunk) => update((v) => ({ ...v, answer: v.answer + chunk })),
        onDone: () => update((v) => ({ ...v, status: 'done' })),
        onError: (e) =>
          update((v) => ({
            ...v,
            status: 'failed',
            error: errorText(e.code, e.message || t('模型调用失败', 'Model request failed'), t),
          })),
      },
      abort.signal,
    ).catch((err) => update((v) => ({ ...v, status: 'failed', error: message(err, t) })));
  }
  // Mounted by an explicit reading action. Changing the active file only changes the options for the next turn.
  useEffect(() => {
    start(initial);
    return () => active.current?.abort();
  }, []);
  useEffect(() => {
    if (!hasTurns) return;
    const container = bottom.current?.closest('.kp-companion') as HTMLElement | null;
    if (!container) return;
    const onScroll = () => {
      stickToBottom.current = container.scrollHeight - container.scrollTop - container.clientHeight < 80;
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [hasTurns]);
  useEffect(() => {
    if ((turns.length > 1 || last?.status === 'busy') && stickToBottom.current) {
      bottom.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [turns.length, lastProgress, last?.status]);
  return (
    <>
      <header className="kp-section-head">
        <h3>
          <Icon name={initial.action === 'translate' ? 'translate' : 'sparkles'} />
          {initial.action === 'translate' ? t('邮件译文', 'Translation') : t('AI 解读', 'AI reader')}
        </h3>
        <span className="kp-flex" />
        {close && <Tool icon="close" label={t('收起解读', 'Close explanation')} onClick={close} />}
      </header>
      <nav className="kp-dialog-tabs" aria-label={t('AI 工具', 'AI tools')}>
        <button aria-pressed={!timelineOpen} onClick={() => setTimelineOpen(false)}>
          <Icon name="post" size={13} /> {t('邮件解读', 'Mail analysis')}
        </button>
        <button aria-pressed={timelineOpen} onClick={() => setTimelineOpen(true)}>
          <Icon name="versions" size={13} /> {t('关联时间线', 'Related timeline')}
        </button>
      </nav>
      <div hidden={!timelineOpen}>{timeline}</div>
      <div hidden={timelineOpen}>
        {turns.map((turn, i) => {
          const content = (
            <>
              <p className="kp-answer-source">
                {turn.task.source} {turn.cached && t(' · 已缓存', ' · Cached')}
              </p>
              {turn.answer && (
                <div
                  onClick={(e) => {
                    const link = (e.target as HTMLElement).closest('a');
                    if (!link) return;
                    const citation = parseLoreCitation(link.href);
                    if (!citation) return;
                    const target = normalizeCitationId(citation.id);
                    const source =
                      turn.sources.find((s) => normalizeCitationId(s.id) === target) ??
                      evidence.find((s) => normalizeCitationId(s.id) === target);
                    if (source) {
                      e.preventDefault();
                      viewSource(
                        source.id,
                        citation.anchor?.kind === 'L' ? turn.task.filePath : undefined,
                        citation.anchor?.value,
                      );
                    }
                  }}
                >
                  <Markdown
                    text={turn.answer}
                    citations
                    citationTitle={(citation) => {
                      if (citation.anchor?.kind === 'P') {
                        return t(
                          `跳转到段落 P${citation.anchor.value}`,
                          `Jump to paragraph P${citation.anchor.value}`,
                        );
                      }
                      if (citation.anchor?.kind === 'L') {
                        return t(
                          `跳转到文件第 ${citation.anchor.value} 行`,
                          `Jump to file line ${citation.anchor.value}`,
                        );
                      }
                      const key = normalizeCitationId(citation.id);
                      const source =
                        turn.sources.find((item) => normalizeCitationId(item.id) === key) ??
                        evidence.find((item) => normalizeCitationId(item.id) === key);
                      return source
                        ? t(`打开来源：${source.title}`, `Open source: ${source.title}`)
                        : t('打开来源', 'Open source');
                    }}
                  />
                </div>
              )}
              {turn.status === 'busy' && (
                <div className="kp-inline-state" role="status">
                  <span className="kp-spinner" />
                  {turn.answer ? t('正在生成…', 'Writing…') : t('等待模型回复…', 'Waiting for the model…')}
                  <Tool
                    icon="stop"
                    iconSize={12}
                    className="kp-inline-tool"
                    label={t('停止', 'Stop')}
                    onClick={stop}
                  />
                </div>
              )}
              {(turn.status === 'failed' || turn.status === 'stopped') && (
                <p className="kp-notice" role="status">
                  {turn.error || t('已停止', 'Stopped')}{' '}
                  {i === turns.length - 1 && (
                    <Tool
                      icon="refresh"
                      label={t('重试', 'Retry')}
                      onClick={() => start(turn.task, undefined, turn)}
                    />
                  )}
                </p>
              )}
              {turn.status === 'done' && (
                <div className="kp-answer-meta">
                  <button
                    className="kp-text"
                    onClick={() =>
                      viewSource(
                        id,
                        turn.task.filePath,
                        undefined,
                        turn.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1],
                      )
                    }
                  >
                    {turn.task.filePath ? t('定位文件', 'Open cited file') : t('核对原信', 'Check original')}
                  </button>
                  <small>{turn.model}</small>
                  <Tool
                    icon="copy"
                    label={t('复制回答', 'Copy answer')}
                    onClick={async () =>
                      notify(
                        (await copyText(turn.answer)) ? t('已复制', 'Copied') : t('复制失败', 'Copy failed'),
                      )
                    }
                  />
                </div>
              )}
            </>
          );
          const title = turn.question || turn.task.label;
          return i === turns.length - 1 ? (
            <article key={i} ref={bottom}>
              <h4>{title}</h4>
              {content}
            </article>
          ) : (
            <details className="kp-prior" key={i}>
              <DisclosureTitle>{title}</DisclosureTitle>
              {content}
            </details>
          );
        })}
        {choices && (
          <FollowUp
            choices={choices}
            current={current}
            busy={!!busy}
            showSuggestions={showSuggestions}
            t={t}
            send={start}
          />
        )}
      </div>
    </>
  );
}
