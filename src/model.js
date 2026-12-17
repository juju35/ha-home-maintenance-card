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
