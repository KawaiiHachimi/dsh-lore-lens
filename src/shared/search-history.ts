export function appendRecentSearch(history: readonly string[], query: string, max = 8): string[] {
  const value = query.trim();
  if (value === '') return history.slice(0, max);
  return [value, ...history.filter((item) => item !== value)].slice(0, max);
}
