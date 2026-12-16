import assert from "node:assert/strict";
import test from "node:test";
import type { SavedRound } from "./store.ts";
import { playerStats } from "./stats.ts";

function round(): SavedRound {
  const par4 = Array.from({ length: 18 }, (_, index) => ({ par: index === 0 ? 3 : index === 1 ? 5 : 4, si: index + 1 }));
  const score = (n: number) => Array.from({ length: 18 }, () => n);
  return {
    id: "r",
    date: "2026-01-01",
    course: "Test",
    pin: "Medium",
    format: "wolf",
    stake: 5,
    holes: par4,
    players: [
      { name: "A", tee: "Blue", slope: 113, rating: 72, courseHandicap: 0, scores: score(4) },
      { name: "B", tee: "Blue", slope: 113, rating: 72, courseHandicap: 0, scores: score(5) },
      { name: "C", tee: "Blue", slope: 113, rating: 72, courseHandicap: 0, scores: score(5) },
      { name: "D", tee: "Blue", slope: 113, rating: 72, courseHandicap: 0, scores: score(6) },
    ],
    wolf: Array.from({ length: 18 }, (_, hole) => (hole % 4 === 0 ? { partner: "D" } : { lone: true })),
  };
}

test("player stats split pars and wolf picks", () => {
  const stats = playerStats([round()], "A");
  assert.equal(stats.rounds, 1);
  assert.equal(stats.par3.holes, 1);
  assert.equal(stats.par3.toPar, 1);
  assert.equal(stats.par5.holes, 1);
  assert.equal(stats.par5.toPar, -1);
  assert.equal(stats.par4.holes, 16);
  assert.equal(stats.par4.pars, 16);
  assert.equal(stats.wolfPartner.holes, 5);
  assert.equal(stats.wolfPartner.wins, 5);
  assert.equal(stats.lone.holes, 0);
  assert.deepEqual(stats.pickedPartners, [{ name: "D", times: 5, wins: 5 }]);

  const fourth = playerStats([round()], "D");
  assert.equal(fourth.picked.holes, 5);
  assert.equal(fourth.picked.wins, 5);
  assert.equal(fourth.pickedBy[0]?.name, "A");
  assert.equal(fourth.lone.holes, 4);
  assert.equal(fourth.lone.losses, 4);
});
