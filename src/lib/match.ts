import { Programme } from "@/data/programmes";
export type Match = { p: Programme; status: "Likely" | "Close" | "Reach"; gap: number };

export function matchProgrammes(aps: number, levels: Record<string, number>, list: Programme[]): Match[] {
  const lv = Object.fromEntries(Object.entries(levels).map(([k, v]) => [k.toLowerCase(), v]));
  return list.map((p) => {
    const gap = p.minAps - aps;
    const subjectsOk = p.required.every((r) => (lv[r.subject.toLowerCase()] ?? 0) >= r.minLevel);
    const status = gap <= 0 && subjectsOk ? "Likely" : gap <= 3 ? "Close" : "Reach";
    return { p, status, gap } as Match;
  }).sort((a, b) => a.gap - b.gap);
}
