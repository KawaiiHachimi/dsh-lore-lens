import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { Translate } from '../i18n.js';
import type { ReadingTask } from './analysis-view.js';
import { Tool } from './ui.js';

interface Props {
  choices: ReadingTask[];
  current: ReadingTask;
  busy: boolean;
  showSuggestions?: boolean;
  t: Translate;
  send: (task: ReadingTask, question: string) => void;
}

export function FollowUp({ choices, current, busy, showSuggestions = true, t, send }: Props) {
  const [question, setQuestion] = useState('');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const context = JSON.stringify([current.scope, current.filePath]);
  const [chosen, setChosen] = useState<{ task: ReadingTask; context: string }>();
  const task = chosen?.context === context ? chosen.task : current;
  const input = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const needle = question.toLowerCase().trim();
  const ordered = [...choices].sort(
    (a, b) => Number(b.scope === current.scope) - Number(a.scope === current.scope),
  );
  const matches = showSuggestions
    ? ordered.filter((choice) => choice.label.toLowerCase().includes(needle))
    : [];
  const quick = showSuggestions ? ordered.slice(0, 3) : [];
  const expanded = showSuggestions && open && matches.length > 0;
  const highlighted = expanded && index >= 0 && index < matches.length ? index : -1;
  function choose(choice: ReadingTask) {
    setChosen({ task: choice, context });
    setQuestion(choice.label);
    setIndex(-1);
    input.current?.focus();
    setOpen(false);
  }
  function dismiss() {
    setOpen(false);
    setIndex(-1);
  }
  useLayoutEffect(() => {
    if (highlighted < 0 || !menu.current) return;
    const item = menu.current.children[highlighted] as HTMLElement;
    if (item.offsetTop < menu.current.scrollTop) menu.current.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > menu.current.scrollTop + menu.current.clientHeight)
      menu.current.scrollTop = item.offsetTop + item.offsetHeight - menu.current.clientHeight;
  }, [highlighted]);
  return (
    <>
      <p className="kp-question-scope">
        {t('提问对象', 'Ask about')} · <strong>{task.filePath || task.source}</strong>
      </p>
      {quick.length > 0 && (
        <div className="kp-quick-asks" aria-label={t('推荐追问', 'Suggested follow-ups')}>
          <span>{t('推荐追问', 'Suggestions')}</span>
          {quick.map((choice, i) => (
            <button
              key={choice.scope + '-' + choice.label + '-' + i}
              type="button"
              disabled={busy}
              onClick={() => choose(choice)}
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}
      <form
        className="kp-question"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) dismiss();
        }}
        onSubmit={(e) => {
          e.preventDefault();
          const text = question.trim();
          if (!text || busy) return;
          dismiss();
          send(task, text);
          setQuestion('');
          setChosen(undefined);
        }}
      >
        {expanded && (
          <div
            id={menuId}
            ref={menu}
            role="listbox"
            aria-label={t('推荐问题', 'Suggested questions')}
            className="kp-question-menu"
          >
            {matches.map((choice, i) => (
              <button
                key={choice.scope + '-' + choice.label + '-' + i}
                type="button"
                role="option"
                tabIndex={-1}
                id={menuId + '-' + i}
                aria-selected={highlighted === i}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(choice)}
              >
                {choice.label}
              </button>
            ))}
          </div>
        )}
        <input
          ref={input}
          role="combobox"
          aria-label={t('继续追问', 'Ask a follow-up')}
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={expanded ? menuId : undefined}
          aria-activedescendant={highlighted >= 0 ? menuId + '-' + highlighted : undefined}
          autoComplete="off"
          value={question}
          maxLength={900}
          placeholder={t('继续追问…', 'Ask a follow-up…')}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setQuestion(e.target.value);
            if (!e.target.value.trim()) setChosen(undefined);
            setOpen(true);
            setIndex(-1);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) {
              if (e.key === 'Enter') e.preventDefault();
              return;
            }
            if (e.key === 'Escape' && open) {
              e.preventDefault();
              e.stopPropagation();
              dismiss();
            } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && matches.length) {
              e.preventDefault();
              setOpen(true);
              setIndex(
                highlighted < 0
                  ? e.key === 'ArrowDown'
                    ? 0
                    : matches.length - 1
                  : (highlighted + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length,
              );
            } else if (e.key === 'Enter' && highlighted >= 0) {
              e.preventDefault();
              choose(matches[highlighted]);
            }
          }}
        />
        <Tool
          icon="send"
          type="submit"
          label={t('发送问题', 'Send question')}
          disabled={busy || !question.trim()}
        />
      </form>
    </>
  );
}
