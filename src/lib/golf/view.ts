import {
  courseHandicap,
  coursePar,
  fmtDiff,
  handicapIndex,
  holePoints,
  ninesPoints,
  playingStrokes,
  pressBonus,
  scoreDifferential,
  strokesReceived,
  sum,
  wolfHolePoints,
  adjustedGross,
  type Format,
  type HoleSetup,
  type IndexResult,
  type Pin,
  type WolfCall,
} from "./engine";
import type { LedgerEntry } from "./seed";

export type CardPlayer = {
  name: string;
  tee: string;
  slope: number;
  rating: number;
  /** Blank means "use the calculated course handicap". */
  courseHandicap: string;
  scores: (number | null)[];
};

export type CardDraft = {
  date: string;
  course: string;
  pin: Pin;
  format: Format;
  stake: number;
  holes: HoleSetup[];
  players: CardPlayer[];
  /** One call per hole. Null unless the round is wolf. */
  wolf: (WolfCall | null)[] | null;
};

export function entryDifferential(entry: LedgerEntry): number {
  return scoreDifferential(entry.adjusted ?? entry.score, entry.rating, entry.slope, entry.pin);
}

export function indexFor(ledger: LedgerEntry[], player: string): IndexResult {
  return handicapIndex(
    ledger
      .filter((entry) => entry.player === player)
      .map((entry) => ({
        id: entry.id,
        date: entry.date,
        differential: entryDifferential(entry),
      })),
  );
}

export function resolveCourseHandicap(
  player: CardPlayer,
  index: number | null,
  holes: HoleSetup[],
): number {
  const typed = player.courseHandicap.trim();
  if (typed !== "" && Number.isFinite(Number(typed))) return Math.round(Number(typed));
  if (index == null || !Number.isFinite(player.slope) || !Number.isFinite(player.rating)) return 0;
  return courseHandicap(index, player.slope, player.rating, coursePar(holes));
}

export type ScoredPlayer = {
  name: string;
  index: number | null;
  courseHandicap: number;
  playing: number;
  scores: (number | null)[];
  nets: (number | null)[];
  strokes: number[];
  gross: number | null;
  /** Gross after net double bogey, once every hole has a score. */
  posted: number | null;
  front: number | null;
  back: number | null;
  holePoints: (number | null)[];
  pointTotal: number;
  presses: (number | null)[];
  money: number;
};

export type ScoredCard = {
  players: ScoredPlayer[];
  ready: string | null;
};

function nine(scores: (number | null)[], start: number): number | null {
  const slice = scores.slice(start, start + 9);
  if (slice.some((score) => score == null)) return null;
  return sum(slice as number[]);
}

export function scoreCard(draft: CardDraft, ledger: LedgerEntry[]): ScoredCard {
  const indexes = draft.players.map((player) => indexFor(ledger, player.name).index);
  const courseHcps = draft.players.map((player, i) =>
    resolveCourseHandicap(player, indexes[i], draft.holes),
  );
  const playing = playingStrokes(courseHcps.length ? courseHcps : [0]);
  const strokes = draft.players.map((_, i) =>
    draft.holes.map((hole) => strokesReceived(playing[i] ?? 0, hole.si)),
  );
  const nets = draft.players.map((player, i) =>
    player.scores.map((score, hole) => (score == null ? null : score - strokes[i][hole])),
  );
  const names = draft.players.map((player) => player.name);
  const perHole = draft.holes.map((_, hole) => {
    const row = nets.map((scores) => scores[hole]);
    if (row.some((net) => net == null)) return row.map(() => null as number | null);
    const scores = row as number[];
    if (draft.format === "nines") return ninesPoints(scores);
    if (draft.format === "wolf") {
      const call = draft.wolf?.[hole];
      if (!call) return scores.map(() => null as number | null);
      const wolfName = names[hole % names.length];
      return wolfHolePoints(names, scores, wolfName, call);
    }
    return holePoints(row, draft.format === "skins" ? "skins" : "points");
  });
  const pressesOn = draft.format === "points" && draft.players.length === 5;
  const presses = [0, 6, 12].map((start) => {
    if (!pressesOn) return draft.players.map(() => 0 as number | null);
    const slice = perHole.slice(start, start + 6);
    if (slice.some((row) => row.some((point) => point == null))) {
      return draft.players.map(() => null as number | null);
    }
    const totals = draft.players.map((_, i) => sum(slice.map((row) => row[i] as number)));
    return pressBonus(totals, draft.stake);
  });

  const players: ScoredPlayer[] = draft.players.map((player, i) => {
    const gross = player.scores.every((score) => score != null) ? sum(player.scores as number[]) : null;
    const posted = gross == null ? null : adjustedGross(player.scores as number[], draft.holes, courseHcps[i]);
    const holePts = perHole.map((row) => row[i]);
    const pointTotal = sum(holePts.filter((point): point is number => point != null));
    const playerPress = presses.map((row) => row[i]);
    const scoredHoles = holePts.filter((point) => point != null).length;
    const money =
      draft.format === "skins"
        ? pointTotal * draft.stake
        : draft.format === "points"
          ? sum(playerPress.filter((press): press is number => press != null))
          : draft.format === "nines"
            ? (pointTotal - 3 * scoredHoles) * draft.stake
            : pointTotal * draft.stake;
    return {
      name: player.name,
      index: indexes[i],
      courseHandicap: courseHcps[i],
      playing: playing[i] ?? 0,
      scores: player.scores,
      nets: nets[i],
      strokes: strokes[i],
      gross,
      posted,
      front: nine(player.scores, 0),
      back: nine(player.scores, 9),
      holePoints: holePts,
      pointTotal,
      presses: playerPress,
      money,
    };
  });

  return { players, ready: cardBlocker(draft) };
}

export function cardBlocker(draft: CardDraft): string | null {
  if (draft.format === "nines" && draft.players.length !== 3) return "9s needs exactly 3 players.";
  if (draft.format === "wolf" && draft.players.length !== 4) return "Wolf needs exactly 4 players.";
  if (draft.format === "points" && draft.players.length !== 5) return "The 5-man game needs exactly 5 players.";
  if (draft.format === "skins" && draft.players.length < 2) return "Add at least two players.";
  if (draft.holes.length !== 18) return "The card needs 18 holes.";
  for (const player of draft.players) {
    if (!Number.isFinite(player.slope) || player.slope < 55 || player.slope > 155) {
      return `${player.name} needs a slope between 55 and 155.`;
    }
    if (!Number.isFinite(player.rating) || player.rating < 50 || player.rating > 90) {
      return `${player.name} needs a course rating.`;
    }
    const open = player.scores.filter((score) => score == null).length;
    if (open > 0) return `${player.name} still has ${open} open hole${open === 1 ? "" : "s"}.`;
  }
  if (draft.format === "wolf") {
    for (let hole = 0; hole < draft.holes.length; hole += 1) {
      const call = draft.wolf?.[hole];
      const wolf = draft.players[hole % draft.players.length]?.name;
      if (!call) return `Hole ${hole + 1} still needs a wolf call.`;
      if ("partner" in call && (call.partner === wolf || !draft.players.some((player) => player.name === call.partner))) {
        return `Hole ${hole + 1} needs a partner other than the wolf.`;
      }
    }
  }
  return null;
}

export function sheetRow(entry: LedgerEntry): string {
  const diff = fmtDiff(entryDifferential(entry));
  const posted = entry.adjusted ?? entry.score;
  return [entry.date, entry.player, entry.course, entry.tee, entry.slope, entry.rating, entry.pin, posted, diff].join(
    "\t",
  );
}
