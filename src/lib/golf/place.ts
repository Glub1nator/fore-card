import type { BookFile } from "./store";

export function sheetIdFromInput(value: string): string | null {
  const trimmed = value.trim();
  const fromUrl = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/.exec(trimmed);
  if (fromUrl?.[1]) return fromUrl[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

export function sheetUrl(id: string): string {
  return `https://docs.google.com/spreadsheets/d/${id}/edit#gid=715199549`;
}

export function mergeBooks(local: BookFile, incoming: BookFile): BookFile {
  const ledger = new Map(local.ledger.map((entry) => [entry.id, entry]));
  for (const entry of incoming.ledger) ledger.set(entry.id, entry);
  const rounds = new Map(local.rounds.map((round) => [round.id, round]));
  for (const round of incoming.rounds) rounds.set(round.id, round);
  const roster = [...incoming.roster];
  for (const name of local.roster) {
    if (!roster.some((item) => item.toLowerCase() === name.toLowerCase())) roster.push(name);
  }
  const courses = [...incoming.courses];
  for (const course of local.courses) {
    if (!courses.some((item) => item.name.toLowerCase() === course.name.toLowerCase())) courses.push(course);
  }
  return { version: 1, roster, ledger: [...ledger.values()], rounds: [...rounds.values()], courses };
}
