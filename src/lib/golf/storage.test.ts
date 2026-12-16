import assert from "node:assert/strict";
import test from "node:test";
import { mergeBooks, sheetIdFromInput } from "./place.ts";
import type { BookFile } from "./store.ts";

function book(partial: Partial<BookFile>): BookFile {
  return {
    version: 1,
    roster: partial.roster ?? [],
    ledger: partial.ledger ?? [],
    rounds: partial.rounds ?? [],
    courses: partial.courses ?? [],
  };
}

test("a sheet link or id both resolve", () => {
  assert.equal(sheetIdFromInput("abcd"), null);
  assert.equal(
    sheetIdFromInput("https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789/edit"),
    "1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789",
  );
});

test("opening a book keeps scores that exist on only one side", () => {
  const local = book({
    roster: ["Ada"],
    ledger: [
      {
        id: "local",
        roundId: null,
        date: "2026-02-01",
        player: "Ada",
        course: "Pine",
        tee: "Blue",
        slope: 113,
        rating: 72,
        pin: "Medium",
        score: 80,
        origin: "card",
      },
    ],
  });
  const incoming = book({
    roster: ["Bea"],
    ledger: [
      {
        id: "file",
        roundId: null,
        date: "2026-02-02",
        player: "Bea",
        course: "Pine",
        tee: "Blue",
        slope: 113,
        rating: 72,
        pin: "Medium",
        score: 82,
        origin: "card",
      },
    ],
  });
  const merged = mergeBooks(local, incoming);
  assert.deepEqual(merged.roster, ["Bea", "Ada"]);
  assert.deepEqual(
    merged.ledger.map((entry) => entry.id),
    ["local", "file"],
  );
});
