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

function aliasIndex(courses: Course[]): Map<string, Course> {
  const map = new Map<string, Course>();
  const byName = new Map(courses.map((course) => [course.name.toLowerCase(), course]));
  for (const course of CATALOG) {
    const target = byName.get(course.name.toLowerCase());
    if (!target) continue;
    map.set(course.name.toLowerCase(), target);
    for (const alias of course.aliases) map.set(alias.toLowerCase(), target);
  }
  for (const course of courses) {
    if (!map.has(course.name.toLowerCase())) map.set(course.name.toLowerCase(), course);
  }
  return map;
}

/** Built-in holes win, unless this computer has a corrected card. Saved rounds only add tees the card doesn't already list. */
export function mergeCourses(saved: Course[]): Course[] {
  const courses = CATALOG.map(cloneCourse);
  const map = aliasIndex(courses);
  const owned = new Map(courses.map((course) => [course.name, course]));
  for (const course of saved) {
    const canonical = map.get(course.name.toLowerCase());
    if (!canonical) {
      if (!owned.has(course.name)) owned.set(course.name, course);
      continue;
    }
    if (course.holesCustom && course.holes && course.holes.length === 18) {
      canonical.holes = course.holes.map((hole) => ({ ...hole }));
      canonical.holesCustom = true;
    } else if (!canonical.holes && course.holes && course.name.toLowerCase() === canonical.name.toLowerCase()) {
      canonical.holes = course.holes;
    }
    for (const tee of course.tees) {
      if (!canonical.tees.some((item) => item.name.toLowerCase() === tee.name.toLowerCase())) {
        canonical.tees.push(tee);
      }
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
