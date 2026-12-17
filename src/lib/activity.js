/** Recent learning events for display, newest first. */
export function recentActivity(progress, index, limit = 6) {
  const items = [];
  for (const s of progress.sessions) {
    items.push({ type: 'session', at: s.endedAt, title: 'Five-minute session', detail: `Quiz ${s.score}/${s.total} · ${s.newWords} new · ${s.reviewed} reviewed` });
  }
  for (const [id, l] of Object.entries(progress.lessons)) {
    const lesson = index.lessonsById.get(id);
    if (lesson && l.lastAttemptAt) {
      items.push({ type: 'lesson', at: l.lastAttemptAt, title: lesson.title, detail: `Lesson quiz ${l.lastScore}/${l.total}${l.lastPassed ? ' · passed' : ''}`, to: `/learn/${id}` });
    }
  }
  for (const [id, c] of Object.entries(progress.conversations)) {
    const conv = index.conversationsById.get(id);
    if (conv && c.lastAttemptAt) {
      items.push({ type: 'conversation', at: c.lastAttemptAt, title: conv.title, detail: `Conversation · ${c.lastScore}/${c.total} first-try answers`, to: `/conversations/${id}` });
    }
  }
  return items.sort((a, b) => b.at - a.at).slice(0, limit);
}

export function timeAgo(time, now = Date.now()) {
  const mins = Math.round((now - time) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}
