import { CATALOG } from "./catalog.ts";

export type Pin = "Easy" | "Medium" | "Hard";

export const ROSTER: string[] = [];

export type LedgerEntry = {
  id: string;
  roundId: string | null;
  date: string;
  player: string;
  course: string;
  tee: string;
  slope: number;
  rating: number;
  pin: Pin;
  /** Gross as played. */
  score: number;
  /** Gross after net double bogey. Used for the differential when the card was posted here. */
  adjusted?: number;
  /** Eighteen hole scores, kept on this browser when the card was posted here. */
  holeScores?: number[];
  origin: "sheet" | "card" | "quick";
};

export type Tee = { name: string; slope: number; rating: number };

export type HoleSetup = { par: number; si: number };

export type Course = {
  name: string;
  place?: string;
  aliases?: string[];
  holes: HoleSetup[] | null;
  /** True when someone corrected the stroke indexes on this computer. Those beat the built-in card. */
  holesCustom?: boolean;
  tees: Tee[];
};

function cloneCourse(course: (typeof CATALOG)[number]): Course {
  return {
    name: course.name,
    place: course.place ?? undefined,
    aliases: [...course.aliases],
    holes: course.holes ? course.holes.map((hole) => ({ ...hole })) : null,
    tees: course.tees.map((tee) => ({ ...tee })),
  };
}

function compactName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function isSameBuiltIn(savedName: string, builtIn: { name: string; aliases: string[] }): boolean {
  const saved = compactName(savedName);
  if (saved === compactName(builtIn.name)) return true;
  if (builtIn.aliases.some((alias) => compactName(alias) === saved)) return true;
  if (compactName(builtIn.name) !== "pinehurstno5") return false;
  const loose = saved.replace(/golf|course|resort|country|club/g, "");
  return /pinhurs?t/.test(loose) && /5$/.test(loose) && !/no[0-46-9]|number[0-46-9]/.test(loose);
}

/** Built-in holes and tees win. A local card with the same name, including a hand-typed Pinehurst No. 5, is not kept beside the real one. */
export function mergeCourses(saved: Course[]): Course[] {
  const courses = CATALOG.map(cloneCourse);
  const owned = new Map(courses.map((course) => [course.name, course]));
  for (const course of saved) {
    const builtIn = CATALOG.find((item) => isSameBuiltIn(course.name, item));
    const canonical = builtIn ? owned.get(builtIn.name) : undefined;
    if (!canonical || !builtIn) {
      if (!owned.has(course.name)) owned.set(course.name, course);
      continue;
    }
    const localPinehurst = compactName(builtIn.name) === "pinehurstno5";
    if (!localPinehurst && course.holesCustom && course.holes && course.holes.length === 18) {
      canonical.holes = course.holes.map((hole) => ({ ...hole }));
      canonical.holesCustom = true;
    }
  }
  return [...owned.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function initialLedger(): LedgerEntry[] {
  return [];
}

export function initialCourses(): Course[] {
  return CATALOG.map(cloneCourse).sort((a, b) => a.name.localeCompare(b.name));
}
