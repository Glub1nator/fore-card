import assert from "node:assert/strict";
import test from "node:test";
import { parseGviz } from "./sheet.ts";

test("handicap sheet rows become ledger entries", () => {
  const rows = parseGviz({
    status: "ok",
    table: {
      cols: [
        { label: "Date" },
        { label: "Player" },
        { label: "Course" },
        { label: "Tee" },
        { label: "Slope" },
        { label: "Rating" },
        { label: "Pin" },
        { label: "Score" },
        { label: "Differential" },
      ],
      rows: [
        { c: [{ v: "Date(2026,0,18)" }, { v: "Ada" }, { v: "Pine" }, { v: "Gold" }, { v: 151 }, { v: 80.5 }, { v: "Easy" }, { v: 88 }, { v: 5.6 }] },
        { c: [null, null, null, null, null, null, null, null, null] },
      ],
    },
  });
  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.date, "2026-01-18");
  assert.equal(rows[0]?.player, "Ada");
  assert.equal(rows[0]?.pin, "Easy");
  assert.equal(rows[0]?.origin, "sheet");
});
