/** Client-side localization helpers following the DSH locale plus plugin override. */
import { useCallback, useSyncExternalStore } from 'react';

export type Translate = (zh: string, en: string) => string;

export function createLocaleBridge(ctx: any): { useT: (override?: 'auto' | 'zh' | 'en') => Translate; useLocale: (override?: 'auto' | 'zh' | 'en') => { t: Translate; locale: 'zh' | 'en' }; localeSnapshot: () => any } {
  const subscribe = (listener: () => void) => ctx.locale.subscribe(listener);
  const localeSnapshot = () => ctx.locale.getSnapshot();
  function useT(override: 'auto' | 'zh' | 'en' = 'auto'): Translate {
    const snapshot = useSyncExternalStore(subscribe, localeSnapshot, localeSnapshot);
    const active = typeof snapshot?.active === 'string' ? snapshot.active : 'en';
    const resolved = override === 'auto' ? active : override;
    const zh = String(resolved).toLowerCase().startsWith('zh');
    return useCallback((zhText: string, enText: string) => (zh ? zhText : enText), [zh]);
  }
  function useLocale(override: 'auto' | 'zh' | 'en' = 'auto'): { t: Translate; locale: 'zh' | 'en' } {
    const snapshot = useSyncExternalStore(subscribe, localeSnapshot, localeSnapshot);
    const active = typeof snapshot?.active === 'string' ? snapshot.active : 'en';
    const resolved = override === 'auto' ? active : override;
    const zh = String(resolved).toLowerCase().startsWith('zh');
    const t = useCallback((zhText: string, enText: string) => (zh ? zhText : enText), [zh]);
    return { t, locale: zh ? 'zh' : 'en' };
  }
  return { useT, useLocale, localeSnapshot };
}

export function tr(readLocale: () => any, zh: string, en: string): string {
  try {
    const snapshot = readLocale();
    const active = typeof snapshot?.active === 'string' ? snapshot.active : 'en';
    return String(active).toLowerCase().startsWith('zh') ? zh : en;
  } catch {
    return en;
  }
}

export function formatRelativeTime(dateMs: number, t: Translate, now = Date.now()): string {
  if (!dateMs || !Number.isFinite(dateMs)) return '—';
  const diff = now - dateMs;
  if (diff < 0) return t('刚刚', 'just now');
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return t('刚刚', 'just now');
  if (minutes < 60) return t(`${minutes} 分钟前`, `${minutes}m ago`);
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t(`${hours} 小时前`, `${hours}h ago`);
  const days = Math.floor(hours / 24);
  if (days === 1) return t('昨天', 'yesterday');
  if (days < 30) return t(`${days} 天前`, `${days}d ago`);
  return formatShortDate(dateMs);
}

export function formatShortDate(dateMs: number): string {
  if (!dateMs || !Number.isFinite(dateMs)) return '—';
  const d = new Date(dateMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function formatDateTime(dateMs: number, locale: 'zh' | 'en' = 'zh'): string {
  if (!dateMs || !Number.isFinite(dateMs)) return '—';
  const d = new Date(dateMs);
  try {
    return d.toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return d.toISOString();
  }
}

export function dayBucket(dateMs: number, t: Translate, locale: 'zh' | 'en' = 'zh', now = new Date()): string {
  if (!dateMs || !Number.isFinite(dateMs)) return t('时间未知', 'Unknown date');
  const d = new Date(dateMs);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86_400_000;
  const startOfWeek = startOfToday - 6 * 86_400_000;
  if (dateMs >= startOfToday) return t('今天', 'Today');
  if (dateMs >= startOfYesterday) return t('昨天', 'Yesterday');
  if (dateMs >= startOfWeek) return t('本周', 'This week');
  if (d.getFullYear() === now.getFullYear()) {
    return d.toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', { month: 'long', day: 'numeric' });
  }
  return d.toLocaleDateString('en-CA');
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
}
