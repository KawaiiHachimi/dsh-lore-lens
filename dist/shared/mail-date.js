function dateKey(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
export function inboxDates(now, locale) {
    const today = dateKey(now);
    const previous = new Date(now);
    previous.setDate(previous.getDate() - 1);
    const yesterday = dateKey(previous);
    const clock = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return (ms) => {
        const date = new Date(ms);
        if (!ms || !Number.isFinite(date.getTime()))
            return { heading: '—', label: '—', full: '—', iso: undefined };
        const key = dateKey(date);
        const heading = key === today
            ? locale === 'zh'
                ? '今天'
                : 'Today'
            : key === yesterday
                ? locale === 'zh'
                    ? '昨天'
                    : 'Yesterday'
                : key;
        const time = clock.format(date);
        return {
            heading,
            label: key === today || key === yesterday ? heading + ' ' + time : key,
            full: key + ' ' + time,
            iso: date.toISOString(),
        };
    };
}
