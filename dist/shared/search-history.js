export function appendRecentSearch(history, query, max = 8) {
    const value = query.trim();
    if (value === '')
        return history.slice(0, max);
    return [value, ...history.filter((item) => item !== value)].slice(0, max);
}
