export type Pin = "Easy" | "Medium" | "Hard";
export type Format = "nines" | "wolf" | "points" | "skins";
export type WolfCall = { partner: string } | { lone: true };

export type HoleSetup = { par: number; si: number };

/**
 * World Handicap System, Rule 5.2a.
 * How many differentials count, and the adjustment added to that average.
 * The retired 0.96 "bonus for excellence" is not part of the current rules.
 */
export function whsTable(n: number): { k: number; adj: number } | null {
  if (n < 3) return null;
  if (n >= 20) return { k: 8, adj: 0 };
  const k =
    n === 19 ? 7 : n >= 17 ? 6 : n >= 15 ? 5 : n >= 12 ? 4 : n >= 9 ? 3 : n >= 6 ? 2 : 1;
  const adj = n === 3 ? -2 : n === 4 ? -1 : n === 6 ? -1 : 0;
  return { k, adj };
}

/** Round half away from zero to one decimal — how a differential and an index are published. */
export function roundTenth(n: number): number {
  const sign = n < 0 ? -1 : 1;
  return (sign * Math.round(Math.abs(n) * 10)) / 10;
}

/** Round half away from zero to a whole number — course handicap. */
export function roundWhole(n: number): number {
  const sign = n < 0 ? -1 : 1;
  return sign * Math.round(Math.abs(n));
}

/**
 * League pin tweak, not part of the public system (there is no PCC indoors).
 * Easy pins add a stroke to the score. Hard pins take one off. Medium is straight.
 */
export function pinAdjustment(pin: Pin): number {
  if (pin === "Easy") return 1;
  if (pin === "Hard") return -1;
  return 0;
}

/** Score Differential = (113 / slope) × (score − rating + pin), rounded to the nearest tenth. */
export function scoreDifferential(
  score: number,
  rating: number,
  slope: number,
  pin: Pin,
): number {
  return roundTenth(((score - rating + pinAdjustment(pin)) * 113) / slope);
}

export type DiffRow = { id: string; date: string; differential: number };

export type IndexResult = {
  index: number | null;
  /** Rule 5.2a result, before exceptional-score reduction and the caps. */
  raw: number | null;
  n: number;
  k: number;
  adj: number;
  /** Total exceptional-score reduction still in the last 20. Zero or negative. */
  esr: number;
  /** Lowest index in the 365 days before the latest score. */
  low: number | null;
  cap: "soft" | "hard" | null;
  /** Ids of the differentials that actually count, best first. */
  counting: string[];
  /** Most recent 20 (or fewer), newest first. */
  recent: DiffRow[];
};

const MAX_INDEX = 54;

function byDate(a: DiffRow, b: DiffRow): number {
  if (a.date < b.date) return -1;
  if (a.date > b.date) return 1;
  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
}

function daysBefore(later: string, earlier: string): number {
  const end = Date.parse(`${later}T00:00:00Z`);
  const start = Date.parse(`${earlier}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}

function rawIndex(recent: DiffRow[]): { index: number | null; k: number; adj: number; counting: string[] } {
  const table = whsTable(recent.length);
  if (!table) return { index: null, k: 0, adj: 0, counting: [] };
  const best = [...recent].sort((a, b) => a.differential - b.differential).slice(0, table.k);
  const avg = best.reduce((sum, row) => sum + row.differential, 0) / table.k;
  return {
    index: roundTenth(avg + table.adj),
    k: table.k,
    adj: table.adj,
    counting: best.map((row) => row.id),
  };
}

/** Rule 5.8. Soft cap halves any rise above 3.0; hard cap stops the rise at 5.0. */
export function capIndex(
  calculated: number,
  low: number | null,
): { index: number; cap: "soft" | "hard" | null } {
  let index = calculated;
  let cap: "soft" | "hard" | null = null;
  if (low != null && index > roundTenth(low + 3)) {
    const soft = roundTenth(low + 3 + (index - (low + 3)) / 2);
    const hard = roundTenth(low + 5);
    if (soft > hard) {
      index = hard;
      cap = "hard";
    } else {
      index = soft;
      cap = "soft";
    }
  }
  if (index > MAX_INDEX) index = MAX_INDEX;
  return { index, cap };
}

export function handicapIndex(rows: DiffRow[]): IndexResult {
  const ordered = [...rows].sort(byDate);
  const issued: { date: string; index: number }[] = [];
  const esrById = new Map<string, number>();
  let last: IndexResult | null = null;

  for (let i = 0; i < ordered.length; i += 1) {
    const row = ordered[i];
    const previous = issued.length ? issued[issued.length - 1].index : null;
    let esr = 0;
    if (previous != null) {
      const better = previous - row.differential;
      if (better >= 10) esr = -2;
      else if (better >= 7) esr = -1;
    }
    esrById.set(row.id, esr);

    const window = ordered.slice(0, i + 1).slice(-20);
    const base = rawIndex(window);
    if (base.index == null) continue;
    const esrSum = window.reduce((sum, item) => sum + (esrById.get(item.id) ?? 0), 0);
    const uncapped = roundTenth(base.index + esrSum);
    const low = issued.reduce<number | null>((best, item) => {
      const age = daysBefore(row.date, item.date);
      if (age < 1 || age > 365) return best;
      return best == null || item.index < best ? item.index : best;
    }, null);
    const capped = capIndex(uncapped, low);
    issued.push({ date: row.date, index: capped.index });
    last = {
      index: capped.index,
      raw: base.index,
      n: window.length,
      k: base.k,
      adj: base.adj,
      esr: esrSum,
      low,
      cap: capped.cap,
      counting: base.counting,
      recent: [...window].reverse(),
    };
  }

  if (!last) {
    return {
      index: null,
      raw: null,
      n: Math.min(ordered.length, 20),
      k: 0,
      adj: 0,
      esr: 0,
      low: null,
      cap: null,
      counting: [],
      recent: [...ordered].reverse().slice(0, 20),
    };
  }
  return last;
}

export function courseHandicap(
  index: number,
  slope: number,
  rating: number,
  par: number,
): number {
  return roundWhole(index * (slope / 113) + (rating - par));
}

export function coursePar(holes: HoleSetup[] | null): number {
  if (!holes || holes.length !== 18) return 72;
  return holes.reduce((sum, hole) => sum + hole.par, 0);
}

/** Strokes received on one hole from a playing handicap (already relative to the low player). */
export function strokesReceived(playing: number, strokeIndex: number): number {
  if (playing <= 0 || strokeIndex <= 0) return 0;
  let n = 0;
  let mark = strokeIndex;
  while (mark <= playing && n < 4) {
    n += 1;
    mark += 18;
  }
  return n;
}

/**
 * Strokes for a handicap cap, including strokes a plus player gives back.
 * A course handicap of −2 gives one stroke on stroke indexes 1 and 2.
 */
export function allocationStrokes(courseHandicap: number, strokeIndex: number): number {
  if (strokeIndex <= 0) return 0;
  const hcp = Math.trunc(courseHandicap);
  if (hcp >= 0) return strokesReceived(hcp, strokeIndex);
  return -strokesReceived(-hcp, strokeIndex);
}

/** Rule 3.1. Net double bogey is par + 2 plus the strokes that hole receives. */
export function netDoubleBogey(par: number, strokeIndex: number, courseHandicap: number): number {
  return par + 2 + allocationStrokes(courseHandicap, strokeIndex);
}

/** Adjusted gross score: each hole is capped at net double bogey. */
export function adjustedGross(
  scores: number[],
  holes: HoleSetup[],
  courseHandicap: number,
): number {
  return scores.reduce((total, score, index) => {
    const hole = holes[index];
    if (!hole) return total + score;
    return total + Math.min(score, netDoubleBogey(hole.par, hole.si, courseHandicap));
  }, 0);
}

export function playingStrokes(courseHandicaps: number[]): number[] {
  const low = Math.min(...courseHandicaps);
  return courseHandicaps.map((hcp) => hcp - low);
}

/** Place points from a schedule. Tied places average the points they cover. */
export function schedulePoints(scores: number[], schedule: number[]): number[] {
  const n = scores.length;
  const order = scores
    .map((score, index) => ({ score, index }))
    .sort((a, b) => a.score - b.score || a.index - b.index);
  const points = new Array<number>(n).fill(0);
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && order[j + 1].score === order[i].score) j += 1;
    let sum = 0;
    for (let place = i; place <= j; place += 1) sum += schedule[place] ?? 0;
    const share = sum / (j - i + 1);
    for (let place = i; place <= j; place += 1) points[order[place].index] = share;
    i = j + 1;
  }
  return points;
}

/** Place points N, N−1, … 1. Tied places average the points they cover. */
export function splitPlaces(scores: number[]): number[] {
  return schedulePoints(
    scores,
    scores.map((_, index) => scores.length - index),
  );
}

/** 9s: lowest net is 5, second is 3, third is 1. Ties split the points they cover. */
export function ninesPoints(scores: number[]): number[] {
  return schedulePoints(scores, [5, 3, 1]);
}

/**
 * 4-man wolf, best net ball.
 * Partner hole: winners +1, losers −1.
 * Lone wolf wins: wolf +3, the other three −1.
 * Lone wolf loses: wolf −3, the other three +1. There is no blind double.
 * Equal best balls are a tie: nobody scores, and the hole does not carry.
 */
export function wolfHolePoints(
  names: string[],
  nets: number[],
  wolfName: string,
  call: WolfCall,
): number[] {
  const points = names.map(() => 0);
  const wolf = names.indexOf(wolfName);
  if (wolf < 0) return points;
  const others = names.map((_, index) => index).filter((index) => index !== wolf);
  if ("partner" in call) {
    const partner = names.indexOf(call.partner);
    if (partner < 0 || partner === wolf) return points;
    const team = [wolf, partner];
    const opp = others.filter((index) => index !== partner);
    const teamBest = Math.min(...team.map((index) => nets[index]));
    const oppBest = Math.min(...opp.map((index) => nets[index]));
    if (teamBest === oppBest) return points;
    const winners = teamBest < oppBest ? team : opp;
    const losers = teamBest < oppBest ? opp : team;
    for (const index of winners) points[index] = 1;
    for (const index of losers) points[index] = -1;
    return points;
  }
  const oppBest = Math.min(...others.map((index) => nets[index]));
  if (nets[wolf] === oppBest) return points;
  const win = nets[wolf] < oppBest;
  points[wolf] = win ? 3 : -3;
  for (const index of others) points[index] = win ? -1 : 1;
  return points;
}

/** Lowest net (gross − strokes) wins. Ties share the win. */
export function holePoints(nets: (number | null)[], format: "skins" | "points"): (number | null)[] {
  if (nets.some((net) => net == null)) return nets.map(() => null);
  const scores = nets as number[];
  if (format === "skins") {
    const best = Math.min(...scores);
    return scores.map((score) => (score === best ? 1 : -1));
  }
  return splitPlaces(scores);
}

/**
 * 5-man six-hole press, matching the sheet's RANK.
 * Top two point totals get +stake, bottom two get −stake, the middle gets 0.
 * A full tie pays nothing. Ties take the better rank, same as RANK.EQ.
 */
export function pressBonus(segmentPoints: number[], stake: number): number[] {
  if (segmentPoints.length !== 5) return segmentPoints.map(() => 0);
  const high = Math.max(...segmentPoints);
  const low = Math.min(...segmentPoints);
  if (high === low) return segmentPoints.map(() => 0);
  return segmentPoints.map((value) => {
    const rank = 1 + segmentPoints.filter((other) => other > value).length;
    if (rank <= 2) return stake;
    if (rank >= 4) return -stake;
    return 0;
  });
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function formatLabel(format: Format): string {
  if (format === "nines") return "9s";
  if (format === "wolf") return "Wolf";
  if (format === "points") return "5-man";
  return "Skins";
}

export function fmtIndex(index: number | null): string {
  if (index == null) return "—";
  return index.toFixed(1);
}

export function fmtPoints(n: number): string {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function fmtMoney(n: number): string {
  const sign = n < 0 ? "−" : n > 0 ? "+" : "";
  const abs = Math.abs(Math.round(n * 100) / 100);
  const body = Number.isInteger(abs) ? abs.toFixed(0) : abs.toFixed(2);
  return `${sign}$${body}`;
}

export function fmtDiff(n: number): string {
  return roundTenth(n).toFixed(1);
}

export function todayISO(): string {
  const now = new Date();
  const z = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${z(now.getMonth() + 1)}-${z(now.getDate())}`;
}

export function excelToISO(serial: number): string {
  const ms = Date.UTC(1899, 11, 30) + Math.round(serial) * 86_400_000;
  return new Date(ms).toISOString().slice(0, 10);
}
