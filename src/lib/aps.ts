export type Mark = { subject: string; percent: number | null; isLO?: boolean };

/** NSC seven-point scale used by universities. */
export function level(p: number): number {
  return p >= 80 ? 7 : p >= 70 ? 6 : p >= 60 ? 5 : p >= 50 ? 4 : p >= 40 ? 3 : p >= 30 ? 2 : 1;
}

/** Common APS: six subjects excluding Life Orientation, max 42.
 *  Some universities (e.g. UCT) use their own formulas: add per-institution scorers later. */
export function computeAps(marks: Mark[]): { aps: number | null; levels: Record<string, number> } {
  const levels: Record<string, number> = {};
  let sum = 0, n = 0;
  for (const m of marks) {
    if (m.percent === null || Number.isNaN(m.percent) || m.percent < 0 || m.percent > 100) continue;
    const l = level(m.percent);
    levels[m.subject] = l;
    if (!m.isLO) { sum += l; n++; }
  }
  return { aps: n >= 6 ? sum : null, levels };
}
