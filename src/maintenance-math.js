export function calculate(now, last, interval) {
  if (
    ![now, last, interval].every(Number.isFinite) ||
    interval <= 0 ||
    last > now
  )
    return null;
  const elapsed = now - last;
  return {
    elapsed,
    left: interval - elapsed,
    progress: Math.min(1, elapsed / interval),
  };
}

export function priority(items) {
  return [...items].sort(
    (a, b) =>
      (b.x ? b.x.elapsed / b.interval : -1) -
      (a.x ? a.x.elapsed / a.interval : -1),
  );
}
export function annual(log, year) {
  return log
    .filter((row) => !row.pending && row.date?.slice(0, 4) === String(year))
    .reduce((sum, row) => sum + (Number(row.cost) || 0), 0);
}
export function gauge(config, now, last, remaining) {
  if (config.remaining) {
    if (!Number.isFinite(remaining) || remaining < 0 || remaining > 100)
      return null;
    return calculate(100 - remaining, 0, 100);
  }
  return calculate(now, last, Number(config.interval));
}
