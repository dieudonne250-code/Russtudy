export const MINUTE_MS = 60 * 1000;
export const DAY_MS = 24 * 60 * MINUTE_MS;

/** Local calendar date as YYYY-MM-DD (streaks follow the learner's own day, not UTC). */
export function dateKey(time = Date.now()) {
  const d = new Date(time);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDaysToKey(key, days) {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d + days, 12); // noon avoids DST edge cases
  return dateKey(date.getTime());
}

/** The last `n` day keys ending today, oldest first. */
export function lastNDays(n, now = Date.now()) {
  const today = dateKey(now);
  return Array.from({ length: n }, (_, i) => addDaysToKey(today, i - (n - 1)));
}

export function weekdayShort(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12).toLocaleDateString('en-GB', { weekday: 'short' });
}

/**
 * Streak of consecutive active days. A streak stays alive until the end of today:
 * if today has no activity yet, counting starts from yesterday.
 */
export function computeStreak(activeKeys, now = Date.now()) {
  const active = new Set(activeKeys);
  const today = dateKey(now);
  let cursor = active.has(today) ? today : addDaysToKey(today, -1);
  let current = 0;
  while (active.has(cursor)) {
    current += 1;
    cursor = addDaysToKey(cursor, -1);
  }
  const sorted = [...active].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const key of sorted) {
    run = prev && addDaysToKey(prev, 1) === key ? run + 1 : 1;
    best = Math.max(best, run);
    prev = key;
  }
  return { current, best: Math.max(best, current), activeToday: active.has(today) };
}

export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
