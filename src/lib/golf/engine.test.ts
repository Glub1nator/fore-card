import assert from "node:assert/strict";
import test from "node:test";
import { adjustedGross, courseHandicap, handicapIndex, holePoints, netDoubleBogey, pressBonus, scoreDifferential, wolfHolePoints } from "./engine.ts";

test("differential uses slope, including rounds the sheet stored raw", () => {
  assert.equal(scoreDifferential(88, 80.5, 151, "Medium"), 5.6);
  assert.equal(scoreDifferential(87, 75.9, 138, "Medium"), 9.1);
  assert.equal(scoreDifferential(86, 68.1, 124, "Medium"), 16.3);
  assert.equal(scoreDifferential(80, 70, 113, "Easy"), 11);
  assert.equal(scoreDifferential(80, 70, 113, "Hard"), 9);
});

test("course handicap matches the worked example on the sheet", () => {
  assert.equal(courseHandicap(9.4, 116, 69.4, 72), 7);
});

test("net double bogey caps the score used for a handicap", () => {
  const holes = [
    { par: 4, si: 1 },
    { par: 4, si: 5 },
    { par: 3, si: 18 },
  ];
  assert.equal(netDoubleBogey(4, 5, 12), 7);
  assert.equal(netDoubleBogey(4, 15, 12), 6);
  assert.equal(netDoubleBogey(4, 1, 20), 8);
  assert.equal(netDoubleBogey(4, 1, -2), 5);
  assert.equal(netDoubleBogey(4, 3, -2), 6);
  assert.equal(adjustedGross([9, 8, 3], holes, 12), 7 + 7 + 3);
  assert.equal(adjustedGross([4, 4, 3], holes, 0), 11);
});

test("skins and the five-man press", () => {
  assert.deepEqual(holePoints([4, 5, 4, 6], "skins"), [1, -1, 1, -1]);
  assert.deepEqual(pressBonus([15, 20, 17.5, 22, 15.5], 5), [-5, 5, 0, 5, -5]);
});

test("wolf partner holes are +1/−1, lone wolf is +3/−1, and a tie scores nothing", () => {
  const names = ["A", "B", "C", "D"];
  assert.deepEqual(wolfHolePoints(names, [4, 5, 6, 7], "A", { partner: "B" }), [1, 1, -1, -1]);
  assert.deepEqual(wolfHolePoints(names, [5, 4, 6, 7], "A", { partner: "B" }), [1, 1, -1, -1]);
  assert.deepEqual(wolfHolePoints(names, [6, 6, 4, 5], "A", { partner: "B" }), [-1, -1, 1, 1]);
  assert.deepEqual(wolfHolePoints(names, [4, 5, 4, 6], "A", { partner: "B" }), [0, 0, 0, 0]);
  assert.deepEqual(wolfHolePoints(names, [4, 5, 5, 6], "A", { lone: true }), [3, -1, -1, -1]);
  assert.deepEqual(wolfHolePoints(names, [5, 4, 6, 7], "A", { lone: true }), [-3, 1, 1, 1]);
  assert.deepEqual(wolfHolePoints(names, [4, 4, 5, 6], "A", { lone: true }), [0, 0, 0, 0]);
});

test("an index needs three scores and uses the best of them", () => {
  const rows = [
    { id: "a", date: "2026-01-01", differential: 12.4 },
    { id: "b", date: "2026-01-08", differential: 8.1 },
    { id: "c", date: "2026-01-15", differential: 10.2 },
  ];
  const result = handicapIndex(rows);
  assert.equal(result.index, 8.1 - 2);
  assert.equal(result.n, 3);
});
