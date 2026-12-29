export function fuzzyScore(query: string, target: string): number {
  const q = query.trim().toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  const idx = t.indexOf(q);
  if (idx !== -1) return 60 - Math.min(idx, 20);

  // Subsequence fuzzy scoring
  let qi = 0;
  let score = 0;
  let consecutive = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      qi++;
      consecutive++;
      score += 2 + consecutive;
    } else {
      consecutive = 0;
    }
  }
  return qi === q.length ? Math.min(score, 39) : 0;
}

export function fuzzyMatchAny(query: string, fields: (string | undefined)[]): number {
  let best = 0;
  for (const field of fields) {
    if (!field) continue;
    const s = fuzzyScore(query, field);
    if (s > best) best = s;
  }
  return best;
}
