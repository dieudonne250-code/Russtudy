export function shuffle(items, rng = Math.random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Pick `count` distinct items, each chosen with probability proportional to weight(item). */
export function weightedSample(items, count, weight, rng = Math.random) {
  const pool = items.map((item) => ({ item, w: Math.max(0.0001, weight(item)) }));
  const out = [];
  while (out.length < count && pool.length) {
    const total = pool.reduce((sum, p) => sum + p.w, 0);
    let r = rng() * total;
    let idx = 0;
    for (; idx < pool.length - 1; idx += 1) {
      r -= pool[idx].w;
      if (r <= 0) break;
    }
    out.push(pool[idx].item);
    pool.splice(idx, 1);
  }
  return out;
}
