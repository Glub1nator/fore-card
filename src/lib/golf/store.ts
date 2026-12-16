import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";
import { adjustedGross, coursePar, scoreDifferential, todayISO, type Format, type Pin, type WolfCall } from "./engine";
import { initialCourses, initialLedger, mergeCourses, ROSTER, type Course, type HoleSetup, type LedgerEntry } from "./seed";
import { cardBlocker, indexFor, resolveCourseHandicap, type CardDraft, type CardPlayer } from "./view";
import { persistBook } from "./book-file";

export type SavedRound = {
  id: string;
  date: string;
  course: string;
  pin: Pin;
  format: Format;
  stake: number;
  holes: HoleSetup[];
  players: {
    name: string;
    tee: string;
    slope: number;
    rating: number;
    courseHandicap: number;
    scores: number[];
  }[];
  wolf: (WolfCall | null)[] | null;
};

export type ReceiptLine = {
  player: string;
  score: number;
  adjusted: number | null;
  differential: number;
  before: number | null;
  after: number | null;
};

export type BookFile = {
  version: 1;
  roster: string[];
  ledger: LedgerEntry[];
  rounds: SavedRound[];
  courses: Course[];
};

export function bookFile(state: {
  roster: string[];
  ledger: LedgerEntry[];
  rounds: SavedRound[];
  courses: Course[];
}): BookFile {
  return {
    version: 1,
    roster: state.roster,
    ledger: state.ledger,
    rounds: state.rounds,
    courses: state.courses.filter((course) => course.holesCustom),
  };
}

export function parseBook(text: string): BookFile {
  const data = JSON.parse(text) as Partial<BookFile>;
  if (data.version !== 1 || !Array.isArray(data.ledger) || !Array.isArray(data.roster)) {
    throw new Error("That file is not a book from this app.");
  }
  return {
    version: 1,
    roster: data.roster.filter((name) => typeof name === "string" && name.trim()),
    ledger: data.ledger,
    rounds: Array.isArray(data.rounds) ? data.rounds : [],
    courses: Array.isArray(data.courses) ? data.courses : [],
  };
}

export type Receipt = {
  roundId: string;
  date: string;
  course: string;
  pin: Pin;
  lines: ReceiptLine[];
};

type GolfState = {
  ledger: LedgerEntry[];
  courses: Course[];
  roster: string[];
  draft: CardDraft | null;
  rounds: SavedRound[];
  receipt: Receipt | null;
  startDraft: (draft: CardDraft) => void;
  setScore: (playerIndex: number, hole: number, score: number | null) => void;
  setHandicapOverride: (playerIndex: number, value: string) => void;
  setWolf: (hole: number, call: WolfCall | null) => void;
  setHoleHandicap: (hole: number, strokeIndex: number) => void;
  discardDraft: () => void;
  postDraft: () => Receipt | null;
  addQuick: (entry: Omit<LedgerEntry, "id" | "roundId" | "origin">) => Receipt;
  removeEntry: (id: string) => void;
  removeRound: (roundId: string) => void;
  saveCourse: (course: Course) => void;
  addPlayer: (name: string) => void;
  replaceBook: (book: BookFile) => void;
  applySheet: (rows: LedgerEntry[]) => void;
  sheetNote: string;
  setSheetNote: (note: string) => void;
  dismissReceipt: () => void;
};

function rememberTee(courses: Course[], name: string, tee: string, slope: number, rating: number) {
  const key = tee.toLowerCase();
  const existing = courses.find((course) => course.name === name);
  if (!existing) return [...courses, { name, holes: null, tees: [{ name: tee, slope, rating }] }];
  if (existing.tees.some((item) => item.name.toLowerCase() === key)) return courses;
  return courses.map((course) =>
    course.name === name ? { ...course, tees: [...course.tees, { name: tee, slope, rating }] } : course,
  );
}

function blankScores(): (number | null)[] {
  return Array.from({ length: 18 }, () => null);
}

export function emptyPlayer(name: string, course: Course | undefined): CardPlayer {
  const tee = course?.tees[0];
  return {
    name,
    tee: tee?.name ?? "",
    slope: tee?.slope ?? 113,
    rating: tee?.rating ?? 72,
    courseHandicap: "",
    scores: blankScores(),
  };
}

export const useGolf = create<GolfState>()(
  persist(
    (set, get) => ({
      ledger: initialLedger(),
      courses: initialCourses(),
      roster: [...ROSTER],
      draft: null,
      rounds: [],
      receipt: null,
      sheetNote: "",
      startDraft: (draft) => set({ draft }),
      setScore: (playerIndex, hole, score) =>
        set((state) => {
          if (!state.draft) return state;
          return {
            draft: {
              ...state.draft,
              players: state.draft.players.map((player, index) => {
                if (index !== playerIndex) return player;
                const scores = player.scores.slice();
                scores[hole] = score;
                return { ...player, scores };
              }),
            },
          };
        }),
      setHandicapOverride: (playerIndex, value) =>
        set((state) => {
          if (!state.draft) return state;
          return {
            draft: {
              ...state.draft,
              players: state.draft.players.map((player, index) =>
                index === playerIndex ? { ...player, courseHandicap: value } : player,
              ),
            },
          };
        }),
      setWolf: (hole, call) =>
        set((state) => {
          if (!state.draft) return state;
          const wolf = (state.draft.wolf ?? Array.from({ length: 18 }, () => null)).slice();
          wolf[hole] = call;
          return { draft: { ...state.draft, wolf } };
        }),
      setHoleHandicap: (hole, strokeIndex) =>
        set((state) => {
          if (!state.draft || hole < 0 || hole > 17) return state;
          if (!Number.isInteger(strokeIndex) || strokeIndex < 1 || strokeIndex > 18) return state;
          const holes = state.draft.holes.map((item, index) =>
            index === hole ? { ...item, si: strokeIndex } : item,
          );
          const name = state.draft.course;
          const existing = state.courses.find((course) => course.name === name);
          const courses = existing
            ? state.courses.map((course) =>
                course.name === name ? { ...course, holes, holesCustom: true } : course,
              )
            : [...state.courses, { name, holes, holesCustom: true, tees: [] }];
          return { draft: { ...state.draft, holes }, courses };
        }),
      discardDraft: () => set({ draft: null }),
      postDraft: () => {
        const { draft, ledger } = get();
        if (!draft || cardBlocker(draft)) return null;
        const roundId = `card-${crypto.randomUUID()}`;
        const before = new Map(draft.players.map((player) => [player.name, indexFor(ledger, player.name).index]));
        const entries: LedgerEntry[] = draft.players.map((player, index) => {
          const scores = player.scores as number[];
          const courseHandicap = resolveCourseHandicap(player, before.get(player.name) ?? null, draft.holes);
          const adjusted = adjustedGross(scores, draft.holes, courseHandicap);
          return {
            id: `${roundId}-${index}`,
            roundId,
            date: draft.date || todayISO(),
            player: player.name,
            course: draft.course,
            tee: player.tee || "Tee",
            slope: player.slope,
            rating: player.rating,
            pin: draft.pin,
            score: scores.reduce((total, score) => total + score, 0),
            adjusted,
            holeScores: scores,
            origin: "card" as const,
          };
        });
        const nextLedger = [...ledger, ...entries];
        const lines: ReceiptLine[] = entries.map((entry) => ({
          player: entry.player,
          score: entry.score,
          adjusted: entry.adjusted ?? entry.score,
          differential: scoreDifferential(entry.adjusted ?? entry.score, entry.rating, entry.slope, entry.pin),
          before: before.get(entry.player) ?? null,
          after: indexFor(nextLedger, entry.player).index,
        }));
        const saved: SavedRound = {
          id: roundId,
          date: draft.date || todayISO(),
          course: draft.course,
          pin: draft.pin,
          format: draft.format,
          stake: draft.stake,
          holes: draft.holes,
          players: draft.players.map((player) => ({
            name: player.name,
            tee: player.tee || "Tee",
            slope: player.slope,
            rating: player.rating,
            courseHandicap: resolveCourseHandicap(
              player,
              before.get(player.name) ?? null,
              draft.holes,
            ),
            scores: player.scores as number[],
          })),
          wolf: draft.wolf,
        };
        let courses = get().courses;
        for (const entry of entries) courses = rememberTee(courses, entry.course, entry.tee, entry.slope, entry.rating);
        const known = courses.find((course) => course.name === draft.course);
        if (known && !known.holes) {
          courses = courses.map((course) =>
            course.name === draft.course ? { ...course, holes: draft.holes } : course,
          );
        }
        const receipt: Receipt = {
          roundId,
          date: saved.date,
          course: saved.course,
          pin: saved.pin,
          lines,
        };
        set({ ledger: nextLedger, rounds: [saved, ...get().rounds], draft: null, courses, receipt });
        persistBook(bookFile(get()));
        return receipt;
      },
      addQuick: (entry) => {
        const id = `quick-${crypto.randomUUID()}`;
        const before = indexFor(get().ledger, entry.player).index;
        const row: LedgerEntry = { ...entry, id, roundId: null, origin: "quick" };
        const ledger = [...get().ledger, row];
        const courses = rememberTee(get().courses, row.course, row.tee, row.slope, row.rating);
        const receipt: Receipt = {
          roundId: id,
          date: row.date,
          course: row.course,
          pin: row.pin,
          lines: [
            {
              player: row.player,
              score: row.score,
              adjusted: null,
              differential: scoreDifferential(row.score, row.rating, row.slope, row.pin),
              before,
              after: indexFor(ledger, row.player).index,
            },
          ],
        };
        set({ ledger, courses, receipt });
        persistBook(bookFile(get()));
        return receipt;
      },
      removeEntry: (id) => {
        set((state) => ({
          ledger: state.ledger.filter((entry) => entry.id !== id || entry.origin === "sheet"),
        }));
        persistBook(bookFile(get()));
      },
      removeRound: (roundId) => {
        set((state) => ({
          rounds: state.rounds.filter((round) => round.id !== roundId),
          ledger: state.ledger.filter((entry) => entry.roundId !== roundId),
        }));
        persistBook(bookFile(get()));
      },
      saveCourse: (course) =>
        set((state) => ({
          courses: state.courses.some((item) => item.name === course.name)
            ? state.courses.map((item) => (item.name === course.name ? course : item))
            : [...state.courses, course].sort((a, b) => a.name.localeCompare(b.name)),
        })),
      addPlayer: (name) =>
        set((state) =>
          state.roster.some((player) => player.toLowerCase() === name.toLowerCase())
            ? state
            : { roster: [...state.roster, name] },
        ),
      replaceBook: (book) =>
        set({
          roster: book.roster,
          ledger: book.ledger,
          rounds: book.rounds,
          courses: mergeCourses(book.courses),
          draft: null,
          receipt: null,
        }),
      applySheet: (rows) => {
        if (rows.length === 0) return;
        const state = get();
        const key = (entry: LedgerEntry) =>
          `${entry.date}|${entry.player.toLowerCase()}|${entry.course.toLowerCase()}|${entry.score}`;
        const seen = new Set(rows.map(key));
        const kept = state.ledger.filter((entry) => entry.origin !== "sheet" && !seen.has(key(entry)));
        let courses = state.courses;
        for (const row of rows) courses = rememberTee(courses, row.course, row.tee, row.slope, row.rating);
        const roster = [...state.roster];
        const names = new Set(roster.map((name) => name.toLowerCase()));
        for (const row of rows) {
          if (names.has(row.player.toLowerCase())) continue;
          names.add(row.player.toLowerCase());
          roster.push(row.player);
        }
        set({ ledger: [...rows, ...kept], courses, roster, sheetNote: "" });
      },
      setSheetNote: (sheetNote) => set({ sheetNote }),
      dismissReceipt: () => set({ receipt: null }),
    }),
    {
      name: "forecard-v1",
      skipHydration: true,
      partialize: (state) => ({
        ledger: state.ledger,
        courses: state.courses,
        roster: state.roster,
        draft: state.draft,
        rounds: state.rounds,
        receipt: state.receipt,
      }),
    },
  ),
);

let hydrated = false;
let hydrating: Promise<void> | null = null;

export function useGolfReady() {
  const [ready, setReady] = useState(hydrated);
  useEffect(() => {
    if (hydrated) {
      setReady(true);
      return;
    }
    if (!hydrating) {
      hydrating = Promise.resolve(useGolf.persist.rehydrate()).then(() => {
        useGolf.setState({ courses: mergeCourses(useGolf.getState().courses) });
        hydrated = true;
      });
    }
    void hydrating.then(() => setReady(true));
  }, []);
  return ready;
}

export function parOf(holes: HoleSetup[] | null): number {
  return coursePar(holes);
}
