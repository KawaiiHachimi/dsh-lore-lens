import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Translate } from '../i18n.js';
import type { MailType } from '../../shared/types.js';
import { ApiError } from '../api.js';
import { solarIcons, type Glyph, type SolarIconShape } from './solar-icons.js';

export type { Glyph };
export function Icon({
  name,
  size = 16,
  filled = false,
  viewBox = '0 0 24 24',
}: {
  name: Glyph;
  size?: number;
  filled?: boolean;
  viewBox?: string;
}) {
  const shapes: readonly SolarIconShape[] = solarIcons[name];
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={viewBox}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      {shapes.map((shape, index) => {
        if (shape.tag === 'circle') {
          return <circle key={index} cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.fill} stroke={shape.stroke} strokeWidth={shape.strokeWidth} />;
        }
        if (shape.tag === 'ellipse') {
          return <ellipse key={index} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} fill={shape.fill} stroke={shape.stroke} strokeWidth={shape.strokeWidth} />;
        }
        return (
          <path
            key={index}
            d={shape.d}
            fill={shape.fill}
            stroke={shape.stroke}
            strokeLinejoin={shape.strokeLinejoin}
            strokeLinecap={shape.strokeLinecap}
            strokeWidth={shape.strokeWidth}
          />
        );
      })}
    </svg>
  );
}
export function TooltipLayer() {
  useEffect(() => {
    const node = document.createElement('div');
    node.className = 'kp-floating-tooltip';
    node.setAttribute('role', 'tooltip');
    node.setAttribute('popover', 'manual');
    document.body.appendChild(node);
    let current: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    const close = () => {
      node.dataset.visible = 'false';
      try {
        if (node.matches(':popover-open')) node.hidePopover?.();
      } catch {
        node.style.display = 'none';
      }
    };
    const hide = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      current = null;
      close();
    };
    const place = (el: HTMLElement, text: string) => {
      node.textContent = text;
      node.style.left = '0px';
      node.style.top = '0px';
      node.style.display = '';
      try {
        node.showPopover?.();
      } catch {
        /* Fall back to a fixed element when popovers are unavailable. */
      }
      node.dataset.visible = 'false';
      const rect = el.getBoundingClientRect();
      const box = node.getBoundingClientRect();
      const gap = 6;
      const margin = 8;
      let left = rect.left + rect.width / 2 - box.width / 2;
      left = Math.max(margin, Math.min(window.innerWidth - box.width - margin, left));
      const preferTop = Boolean(el.closest('.kp-question, .kp-answer-meta, .kp-inline-state'));
      let top = preferTop ? rect.top - box.height - gap : rect.bottom + gap;
      if (top < margin) top = rect.bottom + gap;
      if (top + box.height > window.innerHeight - margin) {
        top = Math.max(margin, rect.top - box.height - gap);
      }
      node.style.left = Math.round(left) + 'px';
      node.style.top = Math.round(top) + 'px';
      frame = requestAnimationFrame(() => {
        if (current === el) node.dataset.visible = 'true';
      });
    };
    const show = (el: HTMLElement) => {
      const text = el.dataset.tooltip;
      if (!text) return;
      const label = el.querySelector('.kp-scope-label, .kp-pending-label');
      if (label && label.getClientRects().length > 0) return;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      timer = setTimeout(() => {
        current = el;
        place(el, text);
      }, 60);
    };
    const targetOf = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>('[data-tooltip]') : null;
    const onOver = (event: PointerEvent) => {
      const el = targetOf(event.target);
      if (el === current) return;
      if (el) show(el);
      else if (current !== null) hide();
    };
    const onOut = (event: PointerEvent) => {
      const el = targetOf(event.target);
      if (!el) return;
      const next = event.relatedTarget;
      if (next instanceof Node && el.contains(next)) return;
      if (el === current || current === null) hide();
    };
    const onFocus = (event: FocusEvent) => {
      const el = targetOf(event.target);
      if (el && el.matches(':focus-visible')) show(el);
    };
    const onFocusOut = (event: FocusEvent) => {
      const el = targetOf(event.target);
      if (!el) return;
      const next = event.relatedTarget;
      if (next instanceof Node && el.contains(next)) return;
      hide();
    };
    const onScroll = () => {
      if (current !== null) hide();
    };
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener('pointerdown', hide, true);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('pointerdown', hide, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      node.remove();
    };
  }, []);
  return null;
}
export function DisclosureTitle({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <summary className="kp-disclosure" title={title}>
      <span className="kp-chevron" aria-hidden="true">
        <Icon name="right" size={15} />
      </span>
      {children}
    </summary>
  );
}
export function DisclosureAction({ expanded, onClick, children }: {
  expanded: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" className="kp-disclosure-action" aria-expanded={expanded} onClick={onClick}>
      <span className="kp-disclosure-label">
        <Icon name="right" size={13} />
        {children}
      </span>
    </button>
  );
}

/** Keep the outgoing contents until the fold finishes. A quick reopen cancels that removal. */
export function Reveal({ open, children }: { open: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [retained, setRetained] = useState(open);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.inert = !open;
    if (open) {
      setRetained(true);
      return;
    }
    if (!retained) return;
    const transitions = el.getAnimations?.() ?? [];
    if (!transitions.length) {
      setRetained(false);
      return;
    }
    let cancelled = false;
    Promise.allSettled(transitions.map((t) => t.finished)).then(() => {
      if (!cancelled) setRetained(false);
    });
    return () => {
      cancelled = true;
    };
  }, [open, retained]);
  return (
    <div ref={ref} className="kp-reveal" data-open={open} aria-hidden={!open}>
      <div>{(open || retained) && children}</div>
    </div>
  );
}

export function Tool({
  icon,
  label,
  className,
  onClick,
  active,
  expanded,
  disabled,
  count,
  iconSize,
  type = 'button',
}: {
  icon: Glyph;
  label: string;
  className?: string;
  onClick?: () => void;
  active?: boolean;
  expanded?: boolean;
  disabled?: boolean;
  count?: number;
  iconSize?: number;
  type?: 'button' | 'submit';
}) {
  return (
    <button
      type={type}
      className={'kp-tool' + (className ? ' ' + className : '')}
      aria-label={count ? label + ' (' + count + ')' : label}
      data-tooltip={count ? label + ' (' + count + ')' : label}
      aria-pressed={active}
      aria-expanded={expanded}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon name={icon} size={iconSize} filled={icon === 'star' && active} />
      {count !== undefined && count > 0 && <small aria-hidden="true">{count}</small>}
    </button>
  );
}
export function Dialog({
  title,
  closeLabel = 'Close',
  close,
  children,
}: {
  title: string;
  closeLabel?: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="kp-dialog"
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <header>
          <h2>{title}</h2>
          <Tool label={closeLabel} icon="close" onClick={close} />
        </header>
        {children}
      </div>
    </dialog>
  );
}
const kindIcons: Record<MailType, Glyph> = {
  patch: 'patch',
  discuss: 'chat',
  rfc: 'question',
  pull: 'merge',
  review: 'check',
  ci: 'robot',
  bug: 'bug',
};
export function MailKind({ type, t, version }: { type: MailType; t: Translate; version?: number }) {
  return (
    <span className="kp-kind-label" data-kind={type}>
      <Icon name={kindIcons[type]} size={13} />
      {kindLabel(type, t)}
      {version ? ' v' + version : ''}
    </span>
  );
}
function kindLabel(type: MailType, t: Translate) {
  switch (type) {
    case 'patch':
      return t('补丁', 'Patch');
    case 'rfc':
      return t('征求意见', 'RFC');
    case 'pull':
      return t('合入请求', 'Pull request');
    case 'bug':
      return t('问题报告', 'Bug report');
    case 'ci':
      return t('自动测试', 'CI');
    case 'review':
      return t('评审', 'Review');
    default:
      return t('讨论', 'Discussion');
  }
}
const ERROR_TEXT: Record<string, [string, string]> = {
  'provider/rate_limited': ['归档站点限流，请稍后重试。', 'Archive is rate limiting requests. Try again later.'],
  'provider/unsupported': ['当前来源不支持此操作。', 'The current source does not support this operation.'],
  'provider/not_found': ['归档中未找到该邮件。', 'The mail was not found in the archive.'],
  'provider/forbidden': ['归档站点拒绝了请求（403）。', 'The archive rejected the request (403).'],
  'provider/anubis': ['归档站点要求浏览器验证。', 'The archive requires browser verification.'],
  'provider/network': ['无法连接归档站点，请检查网络。', 'Cannot reach the archive. Check your network.'],
  'provider/timeout': ['归档站点响应超时。', 'The archive request timed out.'],
  'provider/http': ['归档站点返回错误。', 'The archive returned an error.'],
  'provider/parse': ['归档返回的内容无法解析。', 'The archive returned unparseable content.'],
  'provider/aborted': ['请求已取消。', 'Request canceled.'],
  'ai/no-model': [
    '尚未配置 AI 模型，请在设置中选择或设置 DSH 默认模型。',
    'No AI model is configured. Select one in settings or set a DSH default model.',
  ],
  'ai/unavailable': ['当前没有可用的 DSH 模型服务。', 'No DSH LLM service is available.'],
  'ai/mail-not-found': ['本地缓存中没有这封邮件。', 'This mail is not in the local cache.'],
  'ai/model-error': ['模型调用失败，请重试。', 'Model request failed. Please retry.'],
  'ai/empty': ['模型没有返回内容。', 'The model returned an empty reply.'],
  'ai/aborted': ['生成已停止。', 'Generation stopped.'],
  'ai/http': ['AI 请求失败，请重试。', 'AI request failed. Please retry.'],
  'ai/stream': ['AI 连接中断，请重试。', 'AI connection interrupted. Please retry.'],
  'ai/interrupted': ['AI 响应提前结束，请重试。', 'AI response ended early. Please retry.'],
  'lore-lens/http': ['后端请求失败，请重试。', 'Backend request failed. Please retry.'],
  'lore-lens/rpc': ['后端请求失败，请重试。', 'Backend request failed. Please retry.'],
  'lore-lens/b4-missing': ['未找到 b4 命令，请先在本机安装 b4。', 'b4 was not found. Install b4 on this machine first.'],
  'lore-lens/git-missing': ['未找到 git 命令。', 'git was not found.'],
  'lore-lens/not-git-repo': ['该目录不在 Git 工作树中。', 'The directory is not inside a Git working tree.'],
  'lore-lens/dirty-tree': [
    'Git 工作树存在未提交改动，请先提交或暂存。',
    'The Git working tree has uncommitted changes. Commit or stash them first.',
  ],
  'lore-lens/timeout': ['命令执行超时。', 'The command timed out.'],
  'lore-lens/too-large': ['导出内容超过大小限制。', 'Export exceeds the size limit.'],
};

export function errorText(code: string | undefined, fallback: string, t?: Translate): string {
  const entry = code === undefined ? undefined : ERROR_TEXT[code];
  if (entry !== undefined) return t ? t(entry[0], entry[1]) : entry[1];
  return fallback;
}

export function message(error: unknown, t?: Translate) {
  if (error instanceof ApiError) {
    if (error.code === 'lore-lens/network') {
      const detail = error.detail ?? error.message;
      return t
        ? t(`无法连接内核透镜后端：${detail}`, `Cannot reach Lore Lens backend: ${detail}`)
        : error.message;
    }
    return errorText(error.code, error.message, t);
  }
  return error instanceof Error ? error.message : String(error);
}
