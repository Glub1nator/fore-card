import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  courseHandicap,
  coursePar,
  fmtIndex,
  fmtMoney,
  fmtPoints,
  formatLabel,
  todayISO,
  type Format,
  type HoleSetup,
  type Pin,
  type WolfCall,
} from "@/lib/golf/engine";
import { emptyPlayer, useGolf } from "@/lib/golf/store";
import type { Course } from "@/lib/golf/seed";
import { cardBlocker, indexFor, scoreCard } from "@/lib/golf/view";
import { Button, controlClass, Field } from "./shell";

const PINS: Pin[] = ["Easy", "Medium", "Hard"];

function courseLabels(course: Course): string[] {
  return [course.name, ...(course.aliases ?? [])];
}

function courseMatches(course: Course, needle: string): boolean {
  const query = needle.trim().toLowerCase();
  if (!query) return true;
  return courseLabels(course).some((label) => label.toLowerCase().includes(query));
}

function exactCourse(courses: Course[], needle: string): Course | undefined {
  const query = needle.trim().toLowerCase();
  if (!query) return undefined;
  return courses.find((course) => courseLabels(course).some((label) => label.toLowerCase() === query));
}

function formatsFor(count: number): Format[] {
  if (count === 2) return ["skins"];
  if (count === 3) return ["skins", "nines"];
  if (count === 4) return ["wolf", "skins"];
  if (count === 5) return ["skins", "points"];
  return [];
}

const STANDARD: HoleSetup[] = [
  { par: 4, si: 7 },
  { par: 4, si: 3 },
  { par: 3, si: 15 },
  { par: 4, si: 1 },
  { par: 5, si: 11 },
  { par: 4, si: 5 },
  { par: 4, si: 13 },
  { par: 3, si: 17 },
  { par: 5, si: 9 },
  { par: 4, si: 8 },
  { par: 4, si: 4 },
  { par: 3, si: 16 },
  { par: 4, si: 2 },
  { par: 5, si: 12 },
  { par: 4, si: 6 },
  { par: 4, si: 14 },
  { par: 3, si: 18 },
  { par: 5, si: 10 },
];

function holesOf(holes: HoleSetup[] | null): HoleSetup[] {
  return holes && holes.length === 18 ? holes : STANDARD;
}

export function Play() {
  const draft = useGolf((state) => state.draft);
  if (draft) return <LiveCard />;
  return <Setup />;
}

function Setup() {
  const courses = useGolf((state) => state.courses);
  const roster = useGolf((state) => state.roster);
  const ledger = useGolf((state) => state.ledger);
  const startDraft = useGolf((state) => state.startDraft);
  const addPlayer = useGolf((state) => state.addPlayer);
  const saveCourse = useGolf((state) => state.saveCourse);

  const fallback =
    courses.find((course) => course.name === "Glorietta Golf Club") ??
    courses.find((course) => course.tees.length > 0) ??
    courses[0];

  const [date, setDate] = useState(todayISO());
  const [query, setQuery] = useState("");
  const [courseName, setCourseName] = useState(fallback?.name ?? "");
  const [pin, setPin] = useState<Pin>("Medium");
  const [format, setFormat] = useState<Format>("skins");
  const [stake, setStake] = useState("5");
  const [picked, setPicked] = useState<string[] | null>(null);
  const selected = picked ?? roster.slice(0, 4);
  const games = formatsFor(selected.length);

  useEffect(() => {
    const next = formatsFor(selected.length);
    if (next.length > 0 && !next.includes(format)) setFormat(next[0]);
  }, [selected.length, format]);
  const [tees, setTees] = useState<Record<string, string>>({});
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [newbie, setNewbie] = useState("");
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const course = courses.find((item) => item.name === courseName) ?? fallback;
  const shown = useMemo(() => courses.filter((item) => courseMatches(item, query)), [courses, query]);
  const listed = shown.some((item) => item.name === course?.name) || !course ? shown : [course, ...shown];
  const layout = holesOf(course?.holes ?? null);

  useEffect(() => {
    if (query.trim()) return;
    listRef.current?.querySelector<HTMLElement>("[data-current='true']")?.scrollIntoView({ block: "nearest" });
  }, [course?.name, query]);

  function chooseCourse(name: string) {
    setCourseName(name);
    setQuery(name);
  }

  function teeName(player: string) {
    const chosen = tees[player];
    if (chosen && course?.tees.some((tee) => tee.name === chosen)) return chosen;
    return course?.tees[0]?.name ?? "";
  }

  function openCard() {
    if (!course) {
      setError("Pick a course.");
      return;
    }
    const stakeN = Number(stake);
    if (!Number.isFinite(stakeN) || stakeN < 0) {
      setError("Stake needs to be a number.");
      return;
    }
    if (selected.length === 0 || selected.length > 5) {
      setError("The card holds one to five players.");
      return;
    }
    const players = selected.map((name) => {
      const base = emptyPlayer(name, course);
      const tee = course.tees.find((item) => item.name === teeName(name)) ?? course.tees[0];
      return {
        ...base,
        tee: tee?.name ?? base.tee,
        slope: tee?.slope ?? base.slope,
        rating: tee?.rating ?? base.rating,
        courseHandicap: overrides[name] ?? "",
      };
    });
    const draft = {
      date,
      course: course.name,
      pin,
      format,
      stake: stakeN,
      holes: layout,
      players,
      wolf: format === "wolf" ? Array.from({ length: 18 }, () => null) : null,
    };
    const blocker = cardBlocker({
      ...draft,
      players: draft.players.map((player) => ({ ...player, scores: Array.from({ length: 18 }, () => 4) })),
      wolf: format === "wolf" ? Array.from({ length: 18 }, () => ({ lone: true }) as WolfCall) : null,
    });
    if (blocker && !blocker.includes("open hole") && !blocker.includes("wolf call")) {
      setError(blocker);
      return;
    }
    startDraft(draft);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-4xl">New round</h1>
        <p className="mt-2 max-w-xl text-muted">
          Skins is the usual four-man card. Five players switches to points and six-hole presses. Posting the
          finished card writes every total into the handicap.
        </p>
      </div>

      <div className="grid gap-4 rounded-2xl border border-line bg-surface p-4">
        <Field label="Date">
          <input className={controlClass} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <Field label="Find a course">
          <input
            className={controlClass}
            value={query}
            placeholder="Type Spyglass Hill, or scroll the list"
            onChange={(event) => {
              const next = event.target.value;
              const exact = exactCourse(courses, next);
              if (exact) {
                setQuery(exact.name);
                setCourseName(exact.name);
                return;
              }
              setQuery(next);
              const hits = courses.filter((item) => courseMatches(item, next));
              if (next.trim() && hits.length === 1) setCourseName(hits[0].name);
            }}
          />
        </Field>
        <Field label={`Course · ${listed.length} in this list`}>
          <div ref={listRef} className="max-h-72 overflow-y-auto rounded-xl border border-line bg-bg">
            {listed.map((item) => {
              const current = item.name === course?.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  data-current={current ? "true" : "false"}
                  className={cn(
                    "block w-full px-3 py-2 text-left text-sm",
                    current ? "bg-fairway text-on-fairway" : "text-ink",
                  )}
                  onClick={() => chooseCourse(item.name)}
                >
                  {item.name}
                  {item.place ? <span className={current ? "opacity-80" : "text-muted"}> · {item.place}</span> : null}
                </button>
              );
            })}
            {listed.length === 0 ? <p className="px-3 py-2 text-sm text-muted">No course by that name.</p> : null}
          </div>
        </Field>
        {query.trim() ? (
          <button type="button" className="self-start text-sm text-fairway-ink" onClick={() => setQuery("")}>
            Show every course
          </button>
        ) : null}
        {course && !course.holes ? (
          <p className="text-sm text-muted">
            No hole map for this course, so strokes use a standard index. The handicap still uses slope and rating.
          </p>
        ) : (
          <p className="text-sm text-muted">
            {course?.place ? `${course.place} · ` : ""}Par {coursePar(layout)}
            {course?.holes ? " · mapped holes" : ""}
            {course?.holesCustom ? " · handicaps corrected on this computer" : ""}
          </p>
        )}
        {course ? (
          <HoleHandicaps
            holes={layout}
            onChange={(index, si) => {
              const holes = layout.map((hole, holeIndex) => (holeIndex === index ? { ...hole, si } : hole));
              saveCourse({ ...course, holes, holesCustom: true });
            }}
          />
        ) : null}
        {query.trim() && shown.length === 0 ? (
          <Button
            variant="ghost"
            onClick={() => {
              const name = query.trim();
              saveCourse({ name, holes: null, tees: [{ name: "White", slope: 130, rating: 71 }] });
              setCourseName(name);
            }}
          >
            Add {query.trim()}
          </Button>
        ) : null}

        <div>
          <p className="text-sm text-muted">Pins</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {PINS.map((option) => (
              <button
                key={option}
                type="button"
                className={cn(
                  "min-h-11 rounded-full text-sm",
                  pin === option ? "bg-fairway text-on-fairway" : "border border-line bg-bg text-ink",
                )}
                onClick={() => setPin(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">Easy adds a stroke to the differential. Hard takes one off.</p>
        </div>

        <Field label="Stake">
          <input className={controlClass} inputMode="decimal" value={stake} onChange={(event) => setStake(event.target.value)} />
        </Field>

        <div>
          <p className="text-sm text-muted">Players</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {roster.map((name) => {
              const on = selected.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  className={cn(
                    "min-h-11 rounded-full px-4 text-sm",
                    on ? "bg-fairway text-on-fairway" : "border border-line bg-bg text-ink",
                  )}
                  onClick={() =>
                    setPicked((current) => {
                      const list = current ?? roster.slice(0, 4);
                      if (list.includes(name)) return list.filter((item) => item !== name);
                      if (list.length >= 5) return list;
                      return [...list, name];
                    })
                  }
                >
                  {name}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              className={cn(controlClass, "min-w-0 flex-1")}
              placeholder="Add a name"
              value={newbie}
              onChange={(event) => setNewbie(event.target.value)}
            />
            <Button
              variant="ghost"
              onClick={() => {
                const name = newbie.trim();
                if (!name) return;
                addPlayer(name);
                setPicked((current) => {
                  const list = current ?? roster.slice(0, 4);
                  if (list.includes(name) || list.length >= 5) return list;
                  return [...list, name];
                });
                setNewbie("");
              }}
            >
              Add
            </Button>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted">Game</p>
          {games.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Pick two to five players. The games follow that number.</p>
          ) : (
            <div className={cn("mt-2 grid gap-2", games.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
              {games.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "min-h-11 rounded-full px-3 text-sm",
                    format === option ? "bg-fairway text-on-fairway" : "border border-line bg-bg text-ink",
                  )}
                  onClick={() => setFormat(option)}
                >
                  {formatLabel(option)}
                </button>
              ))}
            </div>
          )}
          {games.includes(format) ? <p className="mt-2 text-sm text-muted">{formatHint(format)}</p> : null}
        </div>

        {course && selected.length > 0 ? (
          <div className="grid gap-3">
            {selected.map((name) => {
              const index = indexFor(ledger, name).index;
              const tee = course.tees.find((item) => item.name === teeName(name));
              const cap =
                index == null || !tee ? null : courseHandicap(index, tee.slope, tee.rating, coursePar(layout));
              return (
                <div key={name} className="grid gap-2 rounded-xl border border-line bg-bg p-3 sm:grid-cols-[1fr_1fr]">
                  <Field label={`${name} · index ${fmtIndex(index)}${cap == null ? "" : ` · course ${cap}`}`}>
                    <select
                      className={controlClass}
                      value={teeName(name)}
                      onChange={(event) => setTees((current) => ({ ...current, [name]: event.target.value }))}
                    >
                      {course.tees.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name} · {item.slope} / {item.rating}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Course handicap override">
                    <input
                      className={controlClass}
                      inputMode="numeric"
                      placeholder="Blank uses the index"
                      value={overrides[name] ?? ""}
                      onChange={(event) => setOverrides((current) => ({ ...current, [name]: event.target.value }))}
                    />
                  </Field>
                </div>
              );
            })}
          </div>
        ) : null}

        {error ? <p className="text-sm text-fairway-ink">{error}</p> : null}
        <Button onClick={openCard}>Open the card</Button>
      </div>
    </div>
  );
}

function formatHint(format: Format) {
  if (format === "points") return "Exactly five players. Hole points are 5–1. Top two and bottom two press every six holes.";
  if (format === "nines") return "Exactly three players. Best net is 5, second is 3, last is 1, on each nine and the total.";
  if (format === "wolf")
    return "Exactly four players. The wolf rotates. A partner hole is +1/−1. Lone wolf is +3/−1, or −3/+1 if the wolf loses. A tie scores nothing.";
  return "Two or more. Best net is +1, everyone else is −1. Ties for best all get the point.";
}

function LiveCard() {
  const draft = useGolf((state) => state.draft);
  const ledger = useGolf((state) => state.ledger);
  const setScore = useGolf((state) => state.setScore);
  const setWolf = useGolf((state) => state.setWolf);
  const setHoleHandicap = useGolf((state) => state.setHoleHandicap);
  const discardDraft = useGolf((state) => state.discardDraft);
  const postDraft = useGolf((state) => state.postDraft);
  const navigate = useNavigate();
  const [hole, setHole] = useState(0);
  const [error, setError] = useState("");
  const [view, setView] = useState<"scoring" | "card">("scoring");
  const [abandoning, setAbandoning] = useState(false);

  const scored = useMemo(() => (draft ? scoreCard(draft, ledger) : null), [draft, ledger]);

  if (!draft || !scored) return null;

  const layout = draft.holes[hole];
  const wolfName = draft.players[hole % draft.players.length]?.name;
  const call = draft.wolf?.[hole] ?? null;
  const open = draft.players.reduce(
    (sum, player) => sum + player.scores.filter((score) => score == null).length,
    0,
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-wide text-fairway-ink uppercase">{formatLabel(draft.format)}</p>
          <h1 className="font-display text-3xl leading-tight">{draft.course}</h1>
          <p className="text-sm text-muted">
            Par {coursePar(draft.holes)} · {draft.pin} pins · ${draft.stake} stake
          </p>
        </div>
        <button
          type="button"
          className="min-h-11 shrink-0 rounded-full border border-line px-3 text-sm text-ink"
          onClick={() => setAbandoning(true)}
        >
          Abandon Round
        </button>
      </div>

      {abandoning ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Abandon this round? The scores on it will be dropped.</p>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                discardDraft();
                setAbandoning(false);
              }}
            >
              Abandon Round
            </Button>
            <Button variant="ghost" onClick={() => setAbandoning(false)}>
              Keep playing
            </Button>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className={cn(
            "min-h-11 rounded-full text-sm",
            view === "scoring" ? "bg-fairway text-on-fairway" : "border border-line",
          )}
          onClick={() => setView("scoring")}
        >
          Scoring
        </button>
        <button
          type="button"
          className={cn(
            "min-h-11 rounded-full text-sm",
            view === "card" ? "bg-fairway text-on-fairway" : "border border-line",
          )}
          onClick={() => setView("card")}
        >
          Scorecard
        </button>
      </div>

      {view === "card" ? (
        <Scorecard
          holes={draft.holes}
          players={scored.players}
          current={hole}
          onPick={(index) => {
            setHole(index);
            setView("scoring");
          }}
          onStrokeIndex={setHoleHandicap}
        />
      ) : (
        <>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {draft.holes.map((_, index) => {
          const complete = draft.players.every((player) => player.scores[index] != null);
          return (
            <button
              key={index}
              type="button"
              className={cn(
                "h-9 w-9 shrink-0 rounded-full text-sm tabular-nums",
                index === hole
                  ? "bg-fairway text-on-fairway"
                  : complete
                    ? "bg-fairway/15 text-ink"
                    : "border border-line text-muted",
              )}
              onClick={() => setHole(index)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      {layout ? (
        <section className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line"
              aria-label="Previous hole"
              onClick={() => setHole((current) => (current + 17) % 18)}
            >
              <ChevronLeft />
            </button>
            <div className="text-center">
              <p className="font-display text-3xl">Hole {hole + 1}</p>
              <p className="text-sm text-muted">
                Par {layout.par} · stroke index {layout.si}
              </p>
            </div>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line"
              aria-label="Next hole"
              onClick={() => setHole((current) => (current + 1) % 18)}
            >
              <ChevronRight />
            </button>
          </div>

          {draft.format === "wolf" && wolfName ? (
            <div className="mt-4">
              <p className="text-sm text-muted">{wolfName} is wolf</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {draft.players
                  .filter((player) => player.name !== wolfName)
                  .map((player) => {
                    const on = call != null && "partner" in call && call.partner === player.name;
                    return (
                      <button
                        key={player.name}
                        type="button"
                        className={cn(
                          "min-h-11 rounded-full px-3 text-sm",
                          on ? "bg-fairway text-on-fairway" : "border border-line",
                        )}
                        onClick={() => setWolf(hole, { partner: player.name })}
                      >
                        Partner {player.name}
                      </button>
                    );
                  })}
                <button
                  type="button"
                  className={cn(
                    "min-h-11 rounded-full px-3 text-sm",
                    call && "lone" in call ? "bg-fairway text-on-fairway" : "border border-line",
                  )}
                  onClick={() => setWolf(hole, { lone: true })}
                >
                  Lone
                </button>
              </div>
            </div>
          ) : null}

          <ul className="mt-2 flex flex-col gap-2">
            {scored.players.map((player, playerIndex) => {
              const gross = player.scores[hole];
              const strokes = player.strokes[hole] ?? 0;
              const net = player.nets[hole];
              const points = player.holePoints[hole];
              const isWolf = draft.format === "wolf" && player.name === wolfName;
              const isPartner = call != null && "partner" in call && call.partner === player.name;
              const lone = isWolf && call != null && "lone" in call;
              const marked = lone || isPartner || isWolf;
              return (
                <li
                  key={player.name}
                  className={cn(
                    "grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl px-3 py-3",
                    lone || isPartner ? "bg-partner text-black" : isWolf ? "bg-wolf-mark text-black" : "",
                  )}
                >
                  <div>
                    <p className="text-lg font-semibold">
                      {player.name}
                      {isWolf ? <span className="ml-2 text-sm font-medium">{lone ? "Lone wolf" : "Wolf"}</span> : null}
                      {isPartner ? <span className="ml-2 text-sm font-medium">Partner</span> : null}
                    </p>
                    <p className={cn("text-sm", marked ? "text-black/70" : "text-muted")}>
                      Course {player.courseHandicap}
                      {strokes > 0 ? ` · ${strokes} stroke${strokes > 1 ? "s" : ""}` : ""}
                      {net != null ? ` · net ${net}` : ""}
                      {points ? ` · ${fmtPoints(points)}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-line text-lg"
                      aria-label={`Lower ${player.name}`}
                      onClick={() => setScore(playerIndex, hole, stepScore(gross, -1, layout.par))}
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-display text-3xl tabular-nums">{gross ?? "–"}</span>
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-line text-lg"
                      aria-label={`Raise ${player.name}`}
                      onClick={() => setScore(playerIndex, hole, stepScore(gross, 1, layout.par))}
                    >
                      +
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
        </>
      )}

      <section className="rounded-2xl border border-line bg-surface p-3">
        <h2 className="font-display text-2xl">Running</h2>
        {draft.format === "skins" ? (
          <ul className="mt-2 divide-y divide-line">
            {scored.players.map((player) => {
              const thru = player.scores.filter((score) => score != null).length;
              const partial = player.scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
              return (
                <li key={player.name} className="flex items-baseline justify-between gap-3 py-2">
                  <span>
                    {player.name}
                    <span className="ml-2 text-sm text-muted">thru {thru}</span>
                  </span>
                  <span className="text-right text-sm tabular-nums">
                    {thru ? partial : "—"}
                    {player.pointTotal ? ` · ${fmtPoints(player.pointTotal)} pts` : ""}
                    {open === 0 ? ` · ${fmtMoney(player.money)}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <Standing
            players={scored.players}
            format={draft.format}
            onStep={
              layout && (draft.format === "wolf" || draft.format === "points")
                ? (playerIndex, delta) => {
                    const gross = scored.players[playerIndex]?.scores[hole] ?? null;
                    setScore(playerIndex, hole, stepScore(gross, delta, layout.par));
                  }
                : undefined
            }
          />
        )}
        <p className="mt-2 text-sm text-muted">
          The game uses the score you enter. The handicap drops any hole over net double bogey.
        </p>
      </section>

      {error ? <p className="text-sm text-fairway-ink">{error}</p> : null}
      <div className="sticky bottom-4">
        <Button
          className="w-full"
          disabled={open > 0}
          onClick={() => {
            const blocker = cardBlocker(draft);
            if (blocker) {
              setError(blocker);
              return;
            }
            const receipt = postDraft();
            if (!receipt) {
              setError("That card didn’t post.");
              return;
            }
            void navigate({ to: "/" });
          }}
        >
          {open === 0 ? "Post round to the handicap" : `${open} scores left`}
        </Button>
      </div>
    </div>
  );
}

function Standing({
  players,
  format,
  onStep,
}: {
  players: {
    name: string;
    scores: (number | null)[];
    money: number;
    pointTotal: number;
  }[];
  format: Format;
  onStep?: (playerIndex: number, delta: number) => void;
}) {
  const columns =
    format === "points" ? "grid-cols-1" : players.length === 3 ? "grid-cols-3" : "grid-cols-2";
  const presses = format === "points" && players.some((player) => player.money !== 0);
  const ranked = [...players].sort((a, b) => b.pointTotal - a.pointTotal || a.name.localeCompare(b.name));
  const place = new Map(ranked.map((player, index) => [player.name, index]));
  const roomy = format === "wolf" || format === "points";
  return (
    <div className={cn("mt-2 grid gap-2", columns)}>
      {players.map((player, playerIndex) => {
        const thru = player.scores.filter((score) => score != null).length;
        const partial = player.scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
        const rank = place.get(player.name) ?? 0;
        const scoredPoints = players.some((item) => item.pointTotal !== 0);
        const byMoney = format !== "points" || presses;
        const up = byMoney ? player.money > 0 : scoredPoints && rank < 2;
        const down = byMoney ? player.money < 0 : scoredPoints && rank >= players.length - 2;
        const big =
          format === "points" && !presses ? signed(player.pointTotal) : fmtMoney(player.money);
        return (
          <div
            key={player.name}
            className={cn(
              "rounded-xl px-3 py-2",
              up ? "bg-money-up text-black" : down ? "bg-money-down text-black" : "bg-bg text-ink",
            )}
          >
            {roomy ? (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-2xl font-bold leading-none">{player.name}</p>
                  <p className="mt-1 font-display text-4xl leading-none font-bold tabular-nums">{big}</p>
                </div>
                <div className="flex items-center gap-2">
                  {onStep ? (
                    <button
                      type="button"
                      className="grid size-12 place-items-center rounded-full border-2 border-current text-3xl font-bold"
                      aria-label={`Lower ${player.name}`}
                      onClick={() => onStep(playerIndex, -1)}
                    >
                      −
                    </button>
                  ) : null}
                  <p className="min-w-12 text-center font-display text-5xl leading-none font-bold tabular-nums">
                    {thru ? partial : "—"}
                  </p>
                  {onStep ? (
                    <button
                      type="button"
                      className="grid size-12 place-items-center rounded-full border-2 border-current text-3xl font-bold"
                      aria-label={`Raise ${player.name}`}
                      onClick={() => onStep(playerIndex, 1)}
                    >
                      +
                    </button>
                  ) : null}
                </div>
              </div>
            ) : (
              <>
                <p className="truncate text-2xl font-bold leading-none">{player.name}</p>
                <p className="mt-1 font-display text-4xl leading-none font-bold tabular-nums">{thru ? partial : "—"}</p>
                <p className="mt-1 font-display text-3xl leading-none font-bold tabular-nums">{big}</p>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

function signed(n: number): string {
  const body = fmtPoints(Math.abs(n));
  if (n > 0) return `+${body}`;
  if (n < 0) return `−${body}`;
  return "0";
}

function stepScore(current: number | null, delta: number, par: number): number {
  if (current == null) return Math.min(12, Math.max(1, par + (delta < 0 ? -1 : 0)));
  return Math.min(15, Math.max(1, current + delta));
}

function StrokeIndexField({
  value,
  onChange,
  className,
  label,
}: {
  value: number;
  onChange: (strokeIndex: number) => void;
  className: string;
  label: string;
}) {
  const [text, setText] = useState(String(value));
  const [focused, setFocused] = useState(false);
  if (!focused && text !== String(value)) setText(String(value));
  return (
    <input
      aria-label={label}
      className={className}
      inputMode="numeric"
      value={text}
      onFocus={(event) => {
        setFocused(true);
        const field = event.currentTarget;
        requestAnimationFrame(() => field.select());
      }}
      onMouseUp={(event) => event.preventDefault()}
      onChange={(event) => {
        const next = event.target.value.replace(/\D/g, "").slice(0, 2);
        setText(next);
        const parsed = Number(next);
        if (next !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 18) onChange(parsed);
      }}
      onBlur={() => {
        setFocused(false);
        const parsed = Number(text);
        if (text !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 18) onChange(parsed);
        else setText(String(value));
      }}
    />
  );
}

function enteredSum(scores: (number | null)[], start: number, count: number): number | null {
  const slice = scores.slice(start, start + count);
  const played = slice.filter((score): score is number => score != null);
  if (played.length === 0) return null;
  return played.reduce((sum, score) => sum + score, 0);
}

function Scorecard({
  holes,
  players,
  current,
  onPick,
  onStrokeIndex,
}: {
  holes: HoleSetup[];
  players: { name: string; scores: (number | null)[]; strokes: number[] }[];
  current: number;
  onPick: (hole: number) => void;
  onStrokeIndex: (hole: number, strokeIndex: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const warning = handicapWarning(holes);
  return (
    <section className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl">Scorecard</h2>
        <button
          type="button"
          className={cn(
            "min-h-11 rounded-full px-3 text-sm",
            editing ? "bg-fairway text-on-fairway" : "border border-line",
          )}
          onClick={() => setEditing((on) => !on)}
        >
          {editing ? "Done" : "Edit handicaps"}
        </button>
      </div>
      <div className="mt-3 flex flex-col gap-4">
        <NineTable
          title="Out"
          holes={holes}
          start={0}
          players={players}
          current={current}
          onPick={onPick}
          editing={editing}
          onStrokeIndex={onStrokeIndex}
        />
        <NineTable
          title="In"
          holes={holes}
          start={9}
          players={players}
          current={current}
          onPick={onPick}
          editing={editing}
          onStrokeIndex={onStrokeIndex}
        />
      </div>
      {warning ? <p className="mt-3 text-sm text-fairway-ink">{warning}</p> : null}
      {editing ? (
        <p className="mt-2 text-sm text-muted">
          Men’s hole handicap, 1 is the hardest. A change is saved for this course on this computer.
        </p>
      ) : null}
    </section>
  );
}

function handicapWarning(holes: HoleSetup[]): string | null {
  if (holes.length !== 18) return "This card does not have 18 hole handicaps.";
  const seen = new Set<number>();
  for (const hole of holes) {
    if (hole.si < 1 || hole.si > 18 || seen.has(hole.si)) {
      return "These handicaps repeat or skip a number. A men’s card uses 1 through 18 once.";
    }
    seen.add(hole.si);
  }
  return null;
}

function HoleHandicaps({
  holes,
  onChange,
}: {
  holes: HoleSetup[];
  onChange: (hole: number, strokeIndex: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const warning = handicapWarning(holes);
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Men’s hole handicap</p>
        <button type="button" className="min-h-11 text-sm text-fairway-ink" onClick={() => setEditing((on) => !on)}>
          {editing ? "Done" : "Edit"}
        </button>
      </div>
      <div className="mt-2 grid grid-cols-6 gap-2 sm:grid-cols-9">
        {holes.map((hole, index) => (
          <label key={index} className="text-center text-xs text-muted">
            {index + 1}
            {editing ? (
              <StrokeIndexField
                className="mt-1 h-11 w-full rounded-lg border border-line bg-bg text-center text-base text-ink"
                label={`Hole ${index + 1} handicap`}
                value={hole.si}
                onChange={(si) => onChange(index, si)}
              />
            ) : (
              <span className="mt-1 block text-base text-ink tabular-nums">{hole.si}</span>
            )}
          </label>
        ))}
      </div>
      {warning ? <p className="mt-2 text-sm text-fairway-ink">{warning}</p> : null}
    </div>
  );
}

function NineTable({
  title,
  holes,
  start,
  players,
  current,
  onPick,
  editing,
  onStrokeIndex,
}: {
  title: string;
  holes: HoleSetup[];
  start: number;
  players: { name: string; scores: (number | null)[]; strokes: number[] }[];
  current: number;
  onPick: (hole: number) => void;
  editing: boolean;
  onStrokeIndex: (hole: number, strokeIndex: number) => void;
}) {
  const indexes = Array.from({ length: 9 }, (_, offset) => start + offset);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-center text-sm tabular-nums">
        <thead>
          <tr className="text-xs text-muted">
            <th className="sticky left-0 bg-surface px-2 py-1 text-left font-medium">{title}</th>
            {indexes.map((index) => (
              <th key={index} className="px-1 py-1 font-medium">
                <button
                  type="button"
                  className={cn(
                    "h-7 w-7 rounded-full",
                    index === current ? "bg-fairway text-on-fairway" : "text-muted",
                  )}
                  onClick={() => onPick(index)}
                >
                  {index + 1}
                </button>
              </th>
            ))}
            <th className="px-2 py-1 font-medium">{title}</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-line text-muted">
            <th className="sticky left-0 bg-surface px-2 py-1 text-left text-xs font-medium">Par</th>
            {indexes.map((index) => (
              <td key={index} className="px-1 py-1">
                {holes[index]?.par ?? ""}
              </td>
            ))}
            <td className="px-2 py-1">
              {indexes.reduce((sum, index) => sum + (holes[index]?.par ?? 0), 0)}
            </td>
          </tr>
          <tr className="border-t border-line text-muted">
            <th className="sticky left-0 bg-surface px-2 py-1 text-left text-xs font-medium">Hcp</th>
            {indexes.map((index) => (
              <td key={index} className="px-1 py-1">
                {editing ? (
                  <StrokeIndexField
                    label={`Hole ${index + 1} handicap`}
                    className="h-9 w-10 rounded border border-line bg-bg text-center text-ink"
                    value={holes[index]?.si ?? 1}
                    onChange={(si) => onStrokeIndex(index, si)}
                  />
                ) : (
                  holes[index]?.si ?? ""
                )}
              </td>
            ))}
            <td />
          </tr>
          {players.map((player) => {
            const nine = enteredSum(player.scores, start, 9);
            return (
              <tr key={player.name} className="border-t border-line">
                <th className="sticky left-0 bg-surface px-2 py-1 text-left text-sm font-medium">{player.name}</th>
                {indexes.map((index) => {
                  const score = player.scores[index];
                  const strokes = player.strokes[index] ?? 0;
                  return (
                    <td key={index} className={cn("px-1 py-1", index === current && "bg-fairway/10")}>
                      {score == null ? "·" : score}
                      {strokes > 0 ? <span className="text-fairway-ink">{"*".repeat(Math.min(strokes, 3))}</span> : null}
                    </td>
                  );
                })}
                <td className="px-2 py-1 font-medium">{nine ?? "·"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
