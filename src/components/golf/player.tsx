import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { fmtDiff, fmtIndex, netDoubleBogey, todayISO, type HoleSetup, type Pin } from "@/lib/golf/engine";
import { useGolf, type SavedRound } from "@/lib/golf/store";
import { entryDifferential, indexFor, sheetRow } from "@/lib/golf/view";
import { playerStats, type PartnerRow, type ScoringBand, type SideRecord } from "@/lib/golf/stats";
import type { LedgerEntry } from "@/lib/golf/seed";
import { Button, controlClass, Field } from "./shell";
import { cn } from "@/lib/cn";

const PINS: Pin[] = ["Easy", "Medium", "Hard"];

export function Player({ name }: { name: string }) {
  const ledger = useGolf((state) => state.ledger);
  const courses = useGolf((state) => state.courses);
  const rounds = useGolf((state) => state.rounds);
  const addQuick = useGolf((state) => state.addQuick);
  const removeEntry = useGolf((state) => state.removeEntry);
  const result = indexFor(ledger, name);
  const rows = ledger
    .filter((entry) => entry.player === name)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1));
  const counting = new Set(result.counting);
  const [openId, setOpenId] = useState<string | null>(null);

  const start =
    courses.find((item) => item.name === rows[0]?.course) ??
    courses.find((item) => item.tees.length > 0) ??
    courses[0];
  const [date, setDate] = useState(todayISO);
  const [course, setCourse] = useState(start?.name ?? "");
  const [tee, setTee] = useState(start?.tees[0]?.name ?? "");
  const [slope, setSlope] = useState(start?.tees[0] ? String(start.tees[0].slope) : "");
  const [rating, setRating] = useState(start?.tees[0] ? String(start.tees[0].rating) : "");
  const [pin, setPin] = useState<Pin>("Medium");
  const [score, setScore] = useState("");
  const [note, setNote] = useState("");

  const chosen = courses.find((item) => item.name === course);

  function postQuick() {
    const gross = Number(score);
    const slopeN = Number(slope);
    const ratingN = Number(rating);
    if (!course || !Number.isInteger(gross) || gross < 40 || gross > 150) {
      setNote("Enter a gross between 40 and 150.");
      return;
    }
    if (slopeN < 55 || slopeN > 155 || ratingN < 50 || ratingN > 90) {
      setNote("Slope and rating look off.");
      return;
    }
    addQuick({
      date,
      player: name,
      course,
      tee: tee || "Tee",
      slope: slopeN,
      rating: ratingN,
      pin,
      score: gross,
    });
    setScore("");
    setNote("Posted.");
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link to="/" className="text-sm text-muted">
          Back to the book
        </Link>
        <h1 className="mt-2 font-display text-4xl">{name}</h1>
        <p className="mt-2 font-display text-6xl tabular-nums leading-none">{fmtIndex(result.index)}</p>
        <p className="mt-2 text-muted">
          {result.index == null
            ? `${result.n} posted score${result.n === 1 ? "" : "s"}. Three are required.`
            : `Best ${result.k} of the last ${result.n}${result.adj ? `, then ${result.adj}` : ""}.${result.esr ? ` Exceptional ${result.esr}.` : ""}${result.cap === "soft" ? ` Soft cap, from ${fmtIndex(result.raw)}.` : result.cap === "hard" ? ` Hard cap, from ${fmtIndex(result.raw)}.` : ""}`}
        </p>
      </div>

      <Advanced rounds={rounds} name={name} />

      <section className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="font-display text-2xl">Post a total</h2>
        <p className="mt-1 text-sm text-muted">
          No hole-by-hole card — just the gross, the tee, and the pins. A total cannot apply net double bogey, so the gross is what posts.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Date">
            <input className={controlClass} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </Field>
          <Field label="Course">
            <input
              className={controlClass}
              list="course-names"
              value={course}
              onChange={(event) => {
                const value = event.target.value;
                setCourse(value);
                const match = courses.find((item) => item.name === value);
                const first = match?.tees[0];
                if (first) {
                  setTee(first.name);
                  setSlope(String(first.slope));
                  setRating(String(first.rating));
                }
              }}
            />
            <datalist id="course-names">
              {courses.map((item) => (
                <option key={item.name} value={item.name} />
              ))}
            </datalist>
          </Field>
          <Field label="Tee">
            <input
              className={controlClass}
              list="tee-names"
              value={tee}
              onChange={(event) => {
                const value = event.target.value;
                setTee(value);
                const known = chosen?.tees.find((item) => item.name.toLowerCase() === value.toLowerCase());
                if (known) {
                  setSlope(String(known.slope));
                  setRating(String(known.rating));
                }
              }}
            />
            <datalist id="tee-names">
              {chosen?.tees.map((item) => (
                <option key={item.name} value={item.name} />
              ))}
            </datalist>
          </Field>
          <Field label="Gross">
            <input className={controlClass} inputMode="numeric" value={score} onChange={(event) => setScore(event.target.value)} />
          </Field>
          <Field label="Slope">
            <input className={controlClass} inputMode="decimal" value={slope} onChange={(event) => setSlope(event.target.value)} />
          </Field>
          <Field label="Rating">
            <input className={controlClass} inputMode="decimal" value={rating} onChange={(event) => setRating(event.target.value)} />
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PINS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPin(item)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm",
                pin === item ? "border-fairway bg-fairway text-on-fairway" : "border-line bg-bg",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Button onClick={postQuick}>Post to handicap</Button>
          {note ? <p className="text-sm text-muted">{note}</p> : null}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl">Differentials</h2>
          <button
            className="text-sm text-fairway-ink"
            onClick={() => void navigator.clipboard?.writeText(rows.map(sheetRow).join("\n"))}
          >
            Copy sheet rows
          </button>
        </div>
        <p className="mt-1 text-sm text-muted">
          Highlighted rows are the ones in the index. Tap a round posted on this browser to see the card.
        </p>
        <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-surface">
          {rows.map((entry) => {
            const diff = entryDifferential(entry);
            const inIndex = counting.has(entry.id);
            const card = cardFor(entry, rounds, courses);
            const open = openId === entry.id && card != null;
            return (
              <li key={entry.id} className="px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    className="min-h-11 flex-1 text-left"
                    disabled={card == null}
                    onClick={() => setOpenId(open ? null : entry.id)}
                  >
                    <p className={cn("font-medium", inIndex && "text-fairway-ink")}>
                      {format(parseISO(entry.date), "MMM d, yyyy")}
                      {card ? <span className="ml-2 text-xs text-muted">{open ? "Hide card" : "Card"}</span> : null}
                    </p>
                    <p className="text-sm text-muted">
                      {entry.course} · {entry.tee} · {entry.pin}
                    </p>
                  </button>
                  <div className="text-right">
                    <p className="tabular-nums">
                      {entry.score}
                      {entry.adjusted != null && entry.adjusted !== entry.score ? ` · posted ${entry.adjusted}` : ""} ·{" "}
                      {fmtDiff(diff)}
                    </p>
                    {entry.origin !== "sheet" ? (
                      <button className="text-sm text-muted" onClick={() => removeEntry(entry.id)}>
                        Remove
                      </button>
                    ) : (
                      <p className="text-xs text-muted">sheet</p>
                    )}
                  </div>
                </div>
                {open && card ? <PostedCard holes={card.holes} scores={card.scores} courseHandicap={card.courseHandicap} /> : null}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function Advanced({ rounds, name }: { rounds: SavedRound[]; name: string }) {
  const stats = playerStats(rounds, name);
  if (stats.rounds === 0) {
    return (
      <section className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="font-display text-2xl">From the cards</h2>
        <p className="mt-2 text-sm text-muted">
          Hole-by-hole scoring and wolf picks show up here after a round is posted on this computer.
        </p>
      </section>
    );
  }
  return (
    <section className="rounded-2xl border border-line bg-surface p-4">
      <h2 className="font-display text-2xl">From the cards</h2>
      <p className="mt-1 text-sm text-muted">
        {stats.rounds} posted card{stats.rounds === 1 ? "" : "s"} on this computer. Scoring is gross. Wolf results use the net.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <Stat label="Scoring avg" value={stats.rounds ? (stats.gross / stats.rounds).toFixed(1) : "—"} />
        <Stat label="To par" value={perRound(stats.toPar, stats.rounds)} />
        <Stat label="Net to par" value={perRound(stats.netToPar, stats.rounds)} />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted">
            <tr>
              <th className="py-1 font-medium">Scoring</th>
              <th className="py-1 text-right font-medium">Holes</th>
              <th className="py-1 text-right font-medium">Avg</th>
              <th className="py-1 text-right font-medium">To par</th>
              <th className="py-1 text-right font-medium">Birdie+</th>
              <th className="py-1 text-right font-medium">Par</th>
              <th className="py-1 text-right font-medium">Bogey+</th>
            </tr>
          </thead>
          <tbody>
            <BandRow label="Par 3" band={stats.par3} />
            <BandRow label="Par 4" band={stats.par4} />
            <BandRow label="Par 5" band={stats.par5} />
            <BandRow label="Hcp 1–6" band={stats.hard} />
            <BandRow label="Hcp 7–12" band={stats.mid} />
            <BandRow label="Hcp 13–18" band={stats.easy} />
            <tr className="border-t border-line">
              <td className="py-1">Front</td>
              <td className="py-1 text-right tabular-nums">{stats.frontHoles}</td>
              <td />
              <td className="py-1 text-right tabular-nums">{vs(stats.frontToPar, stats.frontHoles)}</td>
              <td colSpan={3} />
            </tr>
            <tr className="border-t border-line">
              <td className="py-1">Back</td>
              <td className="py-1 text-right tabular-nums">{stats.backHoles}</td>
              <td />
              <td className="py-1 text-right tabular-nums">{vs(stats.backToPar, stats.backHoles)}</td>
              <td colSpan={3} />
            </tr>
          </tbody>
        </table>
      </div>
      {stats.best && stats.worst ? (
        <p className="mt-3 text-sm text-muted">
          Best {signed(stats.best.toPar)} at {stats.best.course}. Worst {signed(stats.worst.toPar)} at {stats.worst.course}.
        </p>
      ) : null}

      <h3 className="mt-6 font-display text-xl">Wolf</h3>
      {stats.wolfRounds === 0 ? (
        <p className="mt-2 text-sm text-muted">No wolf rounds posted on this computer.</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted">
            {stats.wolfRounds} wolf round{stats.wolfRounds === 1 ? "" : "s"}. A win is the side with the better net. Ties score nothing.
          </p>
          <ul className="mt-2 divide-y divide-line">
            <Record label="Lone wolf" side={stats.lone} />
            <Record label="Wolf with a partner" side={stats.wolfPartner} />
            <Record label="Picked as partner" side={stats.picked} />
            <Record label="Other side" side={stats.otherSide} />
          </ul>
          <PartnerTable title={`Who ${name} picks`} empty="Has not picked a partner yet." rows={stats.pickedPartners} />
          <PartnerTable title={`Who picks ${name}`} empty="Has not been picked yet." rows={stats.pickedBy} />
        </>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line px-3 py-2">
      <p className="text-xs text-muted">{label}</p>
      <p className="font-display text-2xl tabular-nums">{value}</p>
    </div>
  );
}

function BandRow({ label, band }: { label: string; band: ScoringBand }) {
  const bogeyPlus = band.bogeys + band.doubles + band.worse;
  return (
    <tr className="border-t border-line">
      <td className="py-1">{label}</td>
      <td className="py-1 text-right tabular-nums">{band.holes || "—"}</td>
      <td className="py-1 text-right tabular-nums">{band.holes ? (band.strokes / band.holes).toFixed(2) : "—"}</td>
      <td className="py-1 text-right tabular-nums">{vs(band.toPar, band.holes)}</td>
      <td className="py-1 text-right tabular-nums">{band.under}</td>
      <td className="py-1 text-right tabular-nums">{band.pars}</td>
      <td className="py-1 text-right tabular-nums">{bogeyPlus}</td>
    </tr>
  );
}

function Record({ label, side }: { label: string; side: SideRecord }) {
  return (
    <li className="flex items-baseline justify-between gap-3 py-2">
      <span>{label}</span>
      <span className="text-sm tabular-nums text-muted">{sideLine(side)}</span>
    </li>
  );
}

function PartnerTable({ title, empty, rows }: { title: string; empty: string; rows: PartnerRow[] }) {
  return (
    <div className="mt-4">
      <h4 className="text-sm text-muted">{title}</h4>
      {rows.length === 0 ? (
        <p className="mt-1 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-1 divide-y divide-line">
          {rows.map((row) => (
            <li key={row.name} className="flex items-baseline justify-between gap-3 py-1 text-sm">
              <span>{row.name}</span>
              <span className="tabular-nums text-muted">
                {row.times} · {row.wins} win{row.wins === 1 ? "" : "s"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function perRound(total: number, rounds: number): string {
  if (!rounds) return "—";
  const n = total / rounds;
  if (Math.abs(n) < 0.05) return "E";
  return `${n > 0 ? "+" : ""}${n.toFixed(1)}`;
}

function vs(total: number, holes: number): string {
  if (!holes) return "—";
  const n = total / holes;
  if (Math.abs(n) < 0.05) return "E";
  return `${n > 0 ? "+" : ""}${n.toFixed(1)}`;
}

function signed(n: number): string {
  if (n === 0) return "E";
  return `${n > 0 ? "+" : ""}${n}`;
}

function sideLine(side: SideRecord): string {
  if (!side.holes) return "—";
  const pct = Math.round((100 * side.wins) / side.holes);
  return `${side.wins}–${side.losses}–${side.ties} · ${pct}%`;
}

function cardFor(
  entry: LedgerEntry,
  rounds: SavedRound[],
  courses: { name: string; holes: HoleSetup[] | null }[],
): { holes: HoleSetup[]; scores: number[]; courseHandicap: number | null } | null {
  const round = entry.roundId ? rounds.find((item) => item.id === entry.roundId) : undefined;
  const saved = round?.players.find((player) => player.name === entry.player);
  const scores = entry.holeScores ?? saved?.scores;
  if (!scores || scores.length !== 18) return null;
  const holes = round?.holes ?? courses.find((course) => course.name === entry.course)?.holes ?? null;
  if (!holes || holes.length !== 18) return null;
  return { holes, scores, courseHandicap: saved?.courseHandicap ?? null };
}

function PostedCard({
  holes,
  scores,
  courseHandicap,
}: {
  holes: HoleSetup[];
  scores: number[];
  courseHandicap: number | null;
}) {
  const nines = [0, 9];
  return (
    <div className="mt-3 flex flex-col gap-3">
      {nines.map((start) => {
        const indexes = Array.from({ length: 9 }, (_, offset) => start + offset);
        const played = indexes.reduce((total, index) => total + scores[index], 0);
        return (
          <div key={start} className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-center text-sm tabular-nums">
              <thead>
                <tr className="text-xs text-muted">
                  <th className="px-2 py-1 text-left font-medium">{start === 0 ? "Out" : "In"}</th>
                  {indexes.map((index) => (
                    <th key={index} className="px-1 py-1 font-medium">
                      {index + 1}
                    </th>
                  ))}
                  <th className="px-2 py-1 font-medium">{start === 0 ? "Out" : "In"}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-line text-muted">
                  <th className="px-2 py-1 text-left text-xs font-medium">Par</th>
                  {indexes.map((index) => (
                    <td key={index} className="px-1 py-1">
                      {holes[index].par}
                    </td>
                  ))}
                  <td className="px-2 py-1">{indexes.reduce((total, index) => total + holes[index].par, 0)}</td>
                </tr>
                <tr className="border-t border-line text-muted">
                  <th className="px-2 py-1 text-left text-xs font-medium">Hcp</th>
                  {indexes.map((index) => (
                    <td key={index} className="px-1 py-1">
                      {holes[index].si}
                    </td>
                  ))}
                  <td />
                </tr>
                <tr className="border-t border-line">
                  <th className="px-2 py-1 text-left text-sm font-medium">Score</th>
                  {indexes.map((index) => {
                    const cap =
                      courseHandicap == null
                        ? null
                        : netDoubleBogey(holes[index].par, holes[index].si, courseHandicap);
                    const reduced = cap != null && scores[index] > cap;
                    return (
                      <td key={index} className="px-1 py-1">
                        {scores[index]}
                        {reduced ? <span className="text-xs text-muted">→{cap}</span> : null}
                      </td>
                    );
                  })}
                  <td className="px-2 py-1 font-medium">{played}</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      })}
      <p className="text-xs text-muted">A score with an arrow was over net double bogey. The handicap uses the lower number.</p>
    </div>
  );
}
