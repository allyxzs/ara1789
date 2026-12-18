// Fantasy League Planner core: budget, captain x2, transfer hits (generic rules).
export interface Input { budget: number; spent: number; captain_points: number; team_points: number; transfers: number; free_transfers: number; }
export interface Report { remaining: number; spent_pct: number; captain_effective: number; hit_cost: number; net_points: number; }
export const CHART: [string, number][] = [["GK", 9.0], ["DEF", 28.5], ["MID", 36.0], ["FWD", 23.0]];
export function demoInput(): Input {
  return { budget: 100, spent: 96.5, captain_points: 12, team_points: 68, transfers: 2, free_transfers: 1 };
}
const r1 = (x: number): number => Math.round(x * 10) / 10;
export function compute(v: Input): Report {
  for (const [k, x] of Object.entries(v)) {
    if (typeof x !== "number" || !Number.isFinite(x)) throw new Error(k + " must be a number");
  }
  if (v.budget <= 0) throw new Error("budget must be > 0");
  if (v.spent < 0 || v.spent > v.budget) throw new Error("spent must be 0..budget");
  if (v.transfers < 0 || v.free_transfers < 0) throw new Error("transfers must be >= 0");
  const hit = Math.max(0, Math.trunc(v.transfers) - Math.trunc(v.free_transfers)) * 4;
  return {
    remaining: r1(v.budget - v.spent),
    spent_pct: r1(100 * v.spent / v.budget),
    captain_effective: 2 * v.captain_points,
    hit_cost: hit,
    net_points: v.team_points + v.captain_points - hit,
  };
}
