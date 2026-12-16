import { playingStrokes, strokesReceived, wolfHolePoints, type WolfCall } from "./engine.ts";
import type { SavedRound } from "./store.ts";

export type ScoringBand = {
  holes: number;
  strokes: number;
  toPar: number;
  under: number;
  pars: number;
  bogeys: number;
  doubles: number;
  worse: number;
};

export type SideRecord = { holes: number; wins: number; losses: number; ties: number };

export type PartnerRow = { name: string; times: number; wins: number };

export type RoundMark = { score: number; toPar: number; course: string; date: string };

export type PlayerStats = {
  rounds: number;
  holes: number;
  gross: number;
  par: number;
  toPar: number;
  netToPar: number;
  frontToPar: number;
  backToPar: number;
  frontHoles: number;
  backHoles: number;
  par3: ScoringBand;
  par4: ScoringBand;
  par5: ScoringBand;
  hard: ScoringBand;
  mid: ScoringBand;
  easy: ScoringBand;
  best: RoundMark | null;
  worst: RoundMark | null;
  wolfRounds: number;
  lone: SideRecord;
  wolfPartner: SideRecord;
  picked: SideRecord;
  otherSide: SideRecord;
  pickedPartners: PartnerRow[];
  pickedBy: PartnerRow[];
};

function band(): ScoringBand {
  return { holes: 0, strokes: 0, toPar: 0, under: 0, pars: 0, bogeys: 0, doubles: 0, worse: 0 };
}

function side(): SideRecord {
  return { holes: 0, wins: 0, losses: 0, ties: 0 };
}

function addScore(target: ScoringBand, score: number, par: number) {
  const over = score - par;
  target.holes += 1;
  target.strokes += score;
  target.toPar += over;
  if (over <= -1) target.under += 1;
  else if (over === 0) target.pars += 1;
  else if (over === 1) target.bogeys += 1;
  else if (over === 2) target.doubles += 1;
  else target.worse += 1;
}

function markSide(target: SideRecord, points: number) {
  target.holes += 1;
  if (points > 0) target.wins += 1;
  else if (points < 0) target.losses += 1;
  else target.ties += 1;
}

function bump(rows: Map<string, PartnerRow>, name: string, won: boolean) {
  const row = rows.get(name) ?? { name, times: 0, wins: 0 };
  row.times += 1;
  if (won) row.wins += 1;
  rows.set(name, row);
}

function byTimes(rows: Map<string, PartnerRow>): PartnerRow[] {
  return [...rows.values()].sort((a, b) => b.times - a.times || a.name.localeCompare(b.name));
}

export function playerStats(rounds: SavedRound[], name: string): PlayerStats {
  const stats: PlayerStats = {
    rounds: 0,
    holes: 0,
    gross: 0,
    par: 0,
    toPar: 0,
    netToPar: 0,
    frontToPar: 0,
    backToPar: 0,
    frontHoles: 0,
    backHoles: 0,
    par3: band(),
    par4: band(),
    par5: band(),
    hard: band(),
    mid: band(),
    easy: band(),
    best: null,
    worst: null,
    wolfRounds: 0,
    lone: side(),
    wolfPartner: side(),
    picked: side(),
    otherSide: side(),
    pickedPartners: [],
    pickedBy: [],
  };
  const picked = new Map<string, PartnerRow>();
  const pickedBy = new Map<string, PartnerRow>();

  for (const round of rounds) {
    const me = round.players.findIndex((player) => player.name === name);
    if (me < 0 || round.holes.length !== 18) continue;
    const player = round.players[me];
    if (player.scores.length !== 18 || player.scores.some((score) => !Number.isFinite(score))) continue;
    const playing = playingStrokes(round.players.map((item) => item.courseHandicap));
    const names = round.players.map((item) => item.name);
    const nets = round.players.map((item, index) =>
      item.scores.map((score, hole) => score - strokesReceived(playing[index] ?? 0, round.holes[hole]?.si ?? 0)),
    );

    stats.rounds += 1;
    let roundScore = 0;
    let roundPar = 0;
    for (let hole = 0; hole < 18; hole += 1) {
      const layout = round.holes[hole];
      const score = player.scores[hole];
      if (!layout || !Number.isFinite(score)) continue;
      const over = score - layout.par;
      const netOver = (nets[me]?.[hole] ?? score) - layout.par;
      stats.holes += 1;
      stats.gross += score;
      stats.par += layout.par;
      stats.toPar += over;
      stats.netToPar += netOver;
      roundScore += score;
      roundPar += layout.par;
      if (hole < 9) {
        stats.frontToPar += over;
        stats.frontHoles += 1;
      } else {
        stats.backToPar += over;
        stats.backHoles += 1;
      }
      if (layout.par === 3) addScore(stats.par3, score, layout.par);
      else if (layout.par === 4) addScore(stats.par4, score, layout.par);
      else if (layout.par === 5) addScore(stats.par5, score, layout.par);
      if (layout.si >= 1 && layout.si <= 6) addScore(stats.hard, score, layout.par);
      else if (layout.si <= 12) addScore(stats.mid, score, layout.par);
      else if (layout.si <= 18) addScore(stats.easy, score, layout.par);
    }
    const mark = { score: roundScore, toPar: roundScore - roundPar, course: round.course, date: round.date };
    if (!stats.best || mark.toPar < stats.best.toPar) stats.best = mark;
    if (!stats.worst || mark.toPar > stats.worst.toPar) stats.worst = mark;

    if (round.format !== "wolf" || !round.wolf) continue;
    stats.wolfRounds += 1;
    for (let hole = 0; hole < 18; hole += 1) {
      const call = round.wolf[hole] as WolfCall | null;
      const wolfName = names[hole % names.length];
      if (!call || !wolfName || nets.some((row) => row[hole] == null)) continue;
      const points = wolfHolePoints(
        names,
        nets.map((row) => row[hole]),
        wolfName,
        call,
      );
      const mine = points[me] ?? 0;
      const won = mine > 0;
      if ("lone" in call) {
        if (wolfName === name) markSide(stats.lone, mine);
        else markSide(stats.otherSide, mine);
        continue;
      }
      if (wolfName === name) {
        markSide(stats.wolfPartner, mine);
        bump(picked, call.partner, won);
      } else if (call.partner === name) {
        markSide(stats.picked, mine);
        bump(pickedBy, wolfName, won);
      } else {
        markSide(stats.otherSide, mine);
      }
    }
  }

  stats.pickedPartners = byTimes(picked);
  stats.pickedBy = byTimes(pickedBy);
  return stats;
}
